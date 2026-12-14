import { describe, expect, test } from "bun:test";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { slug, UserStore } from "./users";

const PW = "correct-horse-battery";
const store = () => new UserStore(mkdtempSync(join(tmpdir(), "lf-users-")));

describe("UserStore", () => {
  test("add and sign in, name case does not matter", async () => {
    const s = store();
    const u = await s.add("Sam", PW);
    expect(u.id).toBe("sam");
    expect(u.learnerId).toBe("sam");
    expect(u.passwordHash).not.toContain(PW);
    expect((await s.verify("SAM", PW))?.id).toBe("sam");
    expect(await s.verify("sam", "wrong-password-here")).toBeNull();
    expect(await s.verify("nobody", PW)).toBeNull();
  });
  test("refuses short passwords, taken and reserved names", async () => {
    const s = store();
    await expect(s.add("Sam", "short")).rejects.toThrow("12");
    await s.add("Sam", PW);
    await expect(s.add("sam", PW)).rejects.toThrow("taken");
    await expect(s.add("Default", PW)).rejects.toThrow("reserved");
    await expect(s.add("!!!", PW)).rejects.toThrow("letters");
  });
  test("password change raises the session version", async () => {
    const s = store();
    await s.add("Sam", PW);
    const u = await s.setPassword("sam", "another-long-password");
    expect(u.sessionVersion).toBe(2);
    expect(await s.verify("sam", PW)).toBeNull();
    expect((await s.verify("sam", "another-long-password"))?.id).toBe("sam");
  });
  test("remove keeps the last admin and refuses self-removal", async () => {
    const s = store();
    await s.add("Owner", PW, "admin");
    await s.add("Sam", PW);
    expect(() => s.remove("owner", "sam")).toThrow("last admin");
    expect(() => s.remove("owner", "owner")).toThrow("yourself");
    s.remove("sam", "owner");
    expect(s.get("sam")).toBeUndefined();
  });
  test("bootstrap makes one admin who owns the default progress, once", async () => {
    const s = store();
    expect(await s.bootstrap("admin", undefined)).toBeNull();
    const a = await s.bootstrap("admin", PW);
    expect(a?.role).toBe("admin");
    expect(a?.learnerId).toBe("default");
    expect(await s.bootstrap("admin", PW)).toBeNull();
    expect(s.all()).toHaveLength(1);
  });
});

test("slug", () => {
  expect(slug("  Mary Ann  ")).toBe("mary-ann");
  expect(slug("José")).toBe("jose");
});

describe("email and Google", () => {
  test("Google-only user: no password sign-in (G7), found by email any case", async () => {
    const s = store();
    await s.add("Sam", undefined, "learner", undefined, "Sam@Example.com");
    expect(s.findByEmail("sam@example.COM")?.id).toBe("sam");
    expect(await s.verify("sam", "anything-long-enough")).toBeNull();
    s.linkGoogle("sam", "sub-1");
    expect(s.findByGoogleSub("sub-1")?.id).toBe("sam");
  });
  test("email must be unique and valid (G8); a user needs password or email", async () => {
    const s = store();
    await s.add("Sam", undefined, "learner", undefined, "sam@example.com");
    await expect(s.add("Jo", undefined, "learner", undefined, "SAM@example.com")).rejects.toThrow("taken");
    await expect(s.add("Jo", undefined, "learner", undefined, "not-an-email")).rejects.toThrow("email");
    await expect(s.add("Jo", undefined)).rejects.toThrow("password, an email");
  });
  test("changing the email unlinks the Google account; cannot clear the only way in", async () => {
    const s = store();
    await s.add("Sam", undefined, "learner", undefined, "sam@example.com");
    s.linkGoogle("sam", "sub-1");
    s.setEmail("sam", "new@example.com");
    expect(s.get("sam")?.googleSub).toBeUndefined();
    expect(() => s.setEmail("sam", "")).toThrow("need an email");
  });
});

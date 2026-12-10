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

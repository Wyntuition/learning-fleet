import { describe, expect, test } from "bun:test";
import { mkdtempSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { isPublicPath, loadSecret, readSession, safeNext, sessionCookie, sessionValue, startupProblem } from "./auth";

const SECRET = "test-secret";
const sam = { id: "sam", sessionVersion: 1 };
const lookup = (id: string) => (id === "sam" ? sam : undefined);

describe("startupProblem", () => {
  test("loopback needs nothing", () => expect(startupProblem("127.0.0.1", undefined, false)).toBeNull());
  test("public bind with no users and no password is refused", () =>
    expect(startupProblem("0.0.0.0", undefined, false)).toContain("LEARNING_FLEET_PASSWORD"));
  test("public bind with users is fine", () => expect(startupProblem("0.0.0.0", undefined, true)).toBeNull());
  test("public bind with bootstrap password is fine", () =>
    expect(startupProblem("0.0.0.0", "correct-horse-battery", false)).toBeNull());
  test("short bootstrap password is refused", () => expect(startupProblem("0.0.0.0", "short", false)).toContain("12"));
});

describe("sessions", () => {
  test("valid session reads back", () => expect(readSession(SECRET, sessionValue(SECRET, sam), lookup)).toBe("sam"));
  test("tampered id is refused", () => {
    const v = sessionValue(SECRET, sam).replace(/^sam/, "eve");
    expect(readSession(SECRET, v, () => ({ id: "eve", sessionVersion: 1 }))).toBeNull();
  });
  test("other secret is refused", () => expect(readSession("other", sessionValue(SECRET, sam), lookup)).toBeNull());
  test("expired is refused", () => {
    const old = sessionValue(SECRET, sam, Date.now() - 400 * 24 * 3600 * 1000);
    expect(readSession(SECRET, old, lookup)).toBeNull();
  });
  test("old password version is refused", () =>
    expect(readSession(SECRET, sessionValue(SECRET, sam), () => ({ id: "sam", sessionVersion: 2 }))).toBeNull());
  test("removed user is refused", () => expect(readSession(SECRET, sessionValue(SECRET, sam), () => undefined)).toBeNull());
  test("garbage is refused", () => {
    expect(readSession(SECRET, "abc", lookup)).toBeNull();
    expect(readSession(SECRET, null, lookup)).toBeNull();
  });
  test("cookie is Secure behind https proxy", () =>
    expect(sessionCookie(new Request("http://x/", { headers: { "x-forwarded-proto": "https" } }), "v")).toContain("Secure"));
});

test("secret is created once and reused", () => {
  const dir = mkdtempSync(join(tmpdir(), "lf-secret-"));
  const a = loadSecret(dir, undefined);
  expect(loadSecret(dir, undefined)).toBe(a);
  expect(readFileSync(join(dir, ".session-secret"), "utf8")).toBe(a);
  expect(loadSecret(dir, "from-env")).toBe("from-env");
});

test("public paths", () => {
  expect(isPublicPath("/healthz")).toBe(true);
  expect(isPublicPath("/icons/icon-192.png")).toBe(true);
  expect(isPublicPath("/api/overview")).toBe(false);
  expect(isPublicPath("/")).toBe(false);
});

test("safeNext keeps redirects on this site", () => {
  expect(safeNext("/#today")).toBe("/#today");
  expect(safeNext("//evil.test")).toBe("/");
  expect(safeNext("https://evil.test")).toBe("/");
  expect(safeNext(null)).toBe("/");
});

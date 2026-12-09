import { describe, expect, test } from "bun:test";
import { checkPassword, isPublicPath, isSignedIn, safeNext, sessionCookie, startupProblem } from "./auth";

const PW = "correct-horse-battery";

describe("startupProblem", () => {
  test("loopback needs no password", () => expect(startupProblem("127.0.0.1", undefined)).toBeNull());
  test("public bind needs a password", () => expect(startupProblem("0.0.0.0", undefined)).toContain("LEARNING_FLEET_PASSWORD"));
  test("short password is refused", () => expect(startupProblem("0.0.0.0", "short")).toContain("12"));
  test("public bind with password is fine", () => expect(startupProblem("0.0.0.0", PW)).toBeNull());
});

describe("session", () => {
  test("cookie from sign-in is accepted", () => {
    const cookie = sessionCookie(new Request("https://x.test/"), PW).split(";")[0];
    expect(isSignedIn(new Request("https://x.test/", { headers: { cookie } }), PW)).toBe(true);
  });
  test("cookie is Secure behind https proxy", () => {
    expect(sessionCookie(new Request("http://x/", { headers: { "x-forwarded-proto": "https" } }), PW)).toContain("Secure");
  });
  test("cookie for another password is refused", () => {
    const cookie = sessionCookie(new Request("http://x/"), "another-password-x").split(";")[0];
    expect(isSignedIn(new Request("http://x/", { headers: { cookie } }), PW)).toBe(false);
  });
  test("no cookie is refused", () => expect(isSignedIn(new Request("http://x/"), PW)).toBe(false));
  test("password check", () => {
    expect(checkPassword(PW, PW)).toBe(true);
    expect(checkPassword("nope", PW)).toBe(false);
  });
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

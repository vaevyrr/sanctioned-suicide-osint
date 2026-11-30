import test from "node:test";
import assert from "node:assert/strict";
import { readJsonLimited, safeEqual } from "../src/auth.js";

const request = (body, contentType = "application/json") => new Request("https://example.test/api/auth/login", {
  method: "POST",
  headers: contentType ? { "content-type": contentType } : {},
  body,
});

test("bounded JSON reader accepts an object", async () => {
  assert.deepEqual(await readJsonLimited(request(JSON.stringify({ email: "person@example.test" }))), {
    email: "person@example.test",
  });
});

test("bounded JSON reader rejects missing or incorrect content type", async () => {
  await assert.rejects(readJsonLimited(request("{}", "text/plain")), TypeError);
  await assert.rejects(readJsonLimited(request("{}", "")), TypeError);
});

test("bounded JSON reader rejects arrays and scalar JSON", async () => {
  await assert.rejects(readJsonLimited(request("[]")), SyntaxError);
  await assert.rejects(readJsonLimited(request('"text"')), SyntaxError);
});

test("bounded JSON reader rejects malformed JSON", async () => {
  await assert.rejects(readJsonLimited(request("{")), SyntaxError);
});

test("bounded JSON reader enforces the streamed 12 KiB limit", async () => {
  const oversized = "x".repeat(12 * 1024 + 1);
  await assert.rejects(readJsonLimited(request(oversized)), RangeError);
});

test("admin comparison helper accepts equal strings and rejects unequal strings", () => {
  assert.equal(safeEqual("admin-token", "admin-token"), true);
  assert.equal(safeEqual("admin-token", "admin-tokeN"), false);
  assert.equal(safeEqual("short", "longer"), false);
  assert.equal(safeEqual("", ""), true);
});

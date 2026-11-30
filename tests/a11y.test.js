import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const html = readFileSync("index.html", "utf8");

test("rotating role is not a live region (would re-announce every few seconds)", () => {
  const role = html.match(/<[a-z]+[^>]*id="role"[^>]*>/)[0];
  assert.doesNotMatch(role, /aria-live/);
  assert.match(html, /id="roles-sr"/); // static, screen-reader-only list of all roles
});

test("role card is a real button so tap, click and keyboard can flip it", () => {
  const role = html.match(/<[a-z]+[^>]*id="role"[^>]*>/)[0];
  assert.match(role, /^<button/);
  assert.match(role, /type="button"/);
  assert.match(role, /aria-label="[^"]+"/);
});

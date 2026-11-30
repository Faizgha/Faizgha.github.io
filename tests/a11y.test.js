import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const html = readFileSync("index.html", "utf8");

test("rotating role is not a live region (would re-announce every 2.5 s)", () => {
  const role = html.match(/<span[^>]*id="role"[^>]*>/)[0];
  assert.doesNotMatch(role, /aria-live/);
  assert.match(role, /aria-hidden="true"/);
  assert.match(html, /id="roles-sr"/); // static, screen-reader-only list of all roles
});

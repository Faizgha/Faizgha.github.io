import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { execSync } from "node:child_process";
import { site } from "../data.js";

test("four doors in spec order with 2-4 skills", () => {
  assert.deepEqual(site.doors.map(d => d.id), ["testing", "web", "apps", "leadership"]);
  for (const d of site.doors) assert.ok(d.skills.length >= 2 && d.skills.length <= 4);
  assert.equal(site.doors.find(d => d.id === "leadership").kind, "achievements");
  assert.ok(site.doors.find(d => d.id === "apps").skills.includes("Flutter"));
});

test("timeline newest first, 2026..2022", () => {
  assert.deepEqual(site.timeline.map(y => y.year), [2026, 2025, 2024, 2023, 2022]);
});

// The whole repo gets published on GitHub Pages, so scan every tracked/unignored file.
// Patterns, not literals, so this test never contains the data it guards against.
test("no private data in any repo file", () => {
  const files = execSync("git ls-files --cached --others --exclude-standard", { encoding: "utf8" })
    .split("\n").filter(Boolean).filter(f => !/\.(png|jpe?g|gif|webp|ico|pdf)$/i.test(f));
  const allowedEmails = new Set([site.email, "noreply@anthropic.com"]);
  const patterns = {
    "phone number": /(\+?60|\b0)1\d[- ]?\d{3}[- ]?\d{4,5}\b/,
    "NRIC": /\b\d{6}-\d{2}-\d{4}\b|\b\d{12}\b/,
    "matric number": /\b[A-Z]{2}\d{8}\b/,
  };
  for (const f of files) {
    const text = readFileSync(f, "utf8");
    for (const [what, re] of Object.entries(patterns)) assert.doesNotMatch(text, re, `${what} found in ${f}`);
    for (const m of text.match(/[\w.+-]+@[\w-]+(?:\.[\w-]+)+/g) || [])
      assert.ok(allowedEmails.has(m), `unexpected email ${m} in ${f}`);
  }
});

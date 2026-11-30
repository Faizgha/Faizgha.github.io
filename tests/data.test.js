import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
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

test("no private data in any shipped file", () => {
  const files = readdirSync(".").filter(f => /\.(html|css|js)$/.test(f));
  const banned = [/* redacted */];
  for (const f of files) for (const b of banned)
    assert.ok(!readFileSync(f, "utf8").includes(b), `${b} found in ${f}`);
});

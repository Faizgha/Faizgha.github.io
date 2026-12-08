import { test } from "node:test";
import assert from "node:assert/strict";
import * as L from "../lib.js";
import { site } from "../data.js";

test("escapeHtml", () => assert.equal(L.escapeHtml(`C++ & <b>"x"'`), "C++ &amp; &lt;b&gt;&quot;x&quot;&#39;"));

test("title-only card has no empty parts", () => {
  const h = L.renderProjectCard({ title: "Solo" });
  assert.match(h, /Solo/);
  assert.doesNotMatch(h, /undefined|<img|<ul|<a /);
});

test("card escapes data", () => {
  const h = L.renderProjectCard({ title: "<x>", tags: ["C++ & Dart"] });
  assert.ok(h.includes("&lt;x&gt;") && h.includes("C++ &amp; Dart") && !h.includes("<x>"));
});

test("full card renders all fields", () => {
  const h = L.renderProjectCard({ title: "T", description: "D", tags: ["a"], image: "i.png",
    links: [{ label: "GitHub", url: "https://g" }], date: "2026", role: "Lead" });
  for (const s of ["D", "i.png", 'href="https://g"', 'rel="noopener"', "2026", "Lead"]) assert.ok(h.includes(s), s);
});

test("empty projects room shows one Coming soon", () => {
  const h = L.renderRoom(site.doors[0]);
  assert.equal((h.match(/card--soon/g) || []).length, 1);
});

test("room shows a photo only when the door has an image, with the door name as alt", () => {
  const d = { ...site.doors[0], image: "assets/x.jpg" };
  const h = L.renderRoom(d);
  assert.match(h, /<img class="room-photo" src="assets\/x\.jpg" alt="Software Testing"/);
  assert.doesNotMatch(L.renderRoom({ ...site.doors[0], image: undefined }), /room-photo/);
});

test("room shows a highlights gallery only when the door has gallery images", () => {
  const d = { ...site.doors[0], gallery: [{ src: "a.jpg", alt: "A <b>" }, { src: "b.jpg", alt: "B" }] };
  const h = L.renderRoom(d);
  assert.equal((h.match(/class="gallery-photo"/g) || []).length, 2);
  assert.match(h, /Highlights/);
  assert.ok(h.includes('alt="A &lt;b&gt;"')); // escaped
  assert.doesNotMatch(L.renderRoom(site.doors[0]), /Highlights/);
});

test("achievements room shows no Coming soon", () => {
  assert.doesNotMatch(L.renderRoom(site.doors[3]), /card--soon/);
});

test("door shows skills outside the button", () => {
  const h = L.renderDoor(site.doors[2]);
  assert.match(h, /data-door="apps"/);
  assert.match(h, /<\/button>[\s\S]*Flutter/);
});

test("timeline years", () => assert.equal((L.renderTimeline(site.timeline).match(/class="year"/g) || []).length, 5));

test("doorFromHash", () => {
  assert.equal(L.doorFromHash("#door-web", site.doors).id, "web");
  for (const h of ["", "#", "#door-nope", "#web"]) assert.equal(L.doorFromHash(h, site.doors), null);
});

test("theme storage is safe", () => {
  const boom = { getItem() { throw new Error(); }, setItem() { throw new Error(); } };
  assert.equal(L.readTheme(boom), "light");
  assert.doesNotThrow(() => L.writeTheme(boom, "dark"));
  assert.equal(L.readTheme({ getItem: () => "dark" }), "dark");
  assert.equal(L.readTheme({ getItem: () => null }), "light");
});

test("activeYear picks the last section whose top has passed the line", () => {
  const rects = [{ year: 2026, top: -900 }, { year: 2025, top: 300 }, { year: 2024, top: 1200 }];
  assert.equal(L.activeYear(rects, 400), 2025);
  assert.equal(L.activeYear(rects, 200), 2026); // scrolled back up: 2025 below the line again
  assert.equal(L.activeYear([{ year: 2026, top: 500 }, { year: 2025, top: 900 }], 400), 2026); // nothing passed yet
});

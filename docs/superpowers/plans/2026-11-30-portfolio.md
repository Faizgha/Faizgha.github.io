# Portfolio Website Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build Ahmad Faiz's one-page internship portfolio: hero, doors, timeline and CTA, in the "B · Editorial" light-first design. All content lives in `data.js`.

**Architecture:**
- Static site using ES modules.
- `data.js` holds all content.
- `lib.js` holds pure functions: HTML string rendering and small helpers. They are unit-tested with Node's built-in test runner, with no DOM.
- `main.js` puts the rendered HTML into `index.html` and wires up the interactions.
- `styles.css` holds the design tokens for both themes.

**Tech Stack:**
- HTML, CSS and vanilla JavaScript (ES modules)
- `node --test` for unit tests
- No npm dependencies, no build step
- Hosted on GitHub Pages

**Spec:** `portfolio/docs/superpowers/specs/2026-11-30-portfolio-design.md`. Read it before starting.

**Working directory for all paths below:** `C:\Users\Asus ROG\OneDrive - ums.edu.my\Documents\Diagram\portfolio`

## Global Constraints

- No frameworks, no npm dependencies, no build step. `package.json` exists only to set `"type": "module"` and a `test` script.
- Never publish his phone number, NRIC, matric number or the referees' emails (values deliberately not written here). The only contact is `faiz37492@gmail.com`.
- Light theme is the default. A dark toggle exists, and the choice persists in `localStorage` under the key `theme`.
- Light tokens:
  - background `#f4efe6`
  - ink `#1c1a17`
  - muted `#5e574c`
  - accent `#c2410c`
- Door colours, light: green `#3f6b4f`, orange `#c2410c`, navy `#2f4a7a`, ochre `#b8963e`.
- Dark tokens:
  - background `radial-gradient(ellipse at 70% 0%, #3a2a18 0%, #16120e 60%)`
  - ink `#f1e8da`
  - muted `#b8a78f`
  - accent `#f08a4b`
  - doors `#4f8562`, `#d9541a`, `#3f5f99`, `#c9a447`
- Type:
  - serif display for name, headings and years (for example Fraunces or Instrument Serif from Google Fonts)
  - sans for body text (for example Inter)
  - body text at least 16px; functional text at least 12px; WCAG AA contrast
- Doors are tall arches: `border-radius: 999px 999px 0 0`, or a top radius of half the width. The photo slot uses the same shape.
- All copy is in English. Every motion is disabled under `@media (prefers-reduced-motion: reduce)`, and the JS checks `matchMedia` before animating.
- Interactions are limited to the spec's "Full interaction list". Add nothing else: no load intro, no custom cursor, no parallax.
- Must work at 360px width with no horizontal scroll.
- Never make Claude/Anthropic attribution part of site copy.
- Every commit message ends with `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`.

## Review Focus

1. **A project with only `title`.** The card shows just the title, with no empty tag row, no broken `<img>`, and no "undefined". Test in Task 2.
2. **Data text containing `<`, `>`, `&` or `"`** (for example "C++ & <Flutter>"). It renders as literal text, never as markup. Test in Task 2.
3. **A deep link to an unknown door** (`#door-nope`) or an empty hash. The page stays on the doors view with no error. Test in Task 2, `doorFromHash`.
4. **`localStorage` throws** (private mode or blocked storage). The theme defaults to light, the toggle still works for the session, and nothing is thrown. Test in Task 2, `readTheme` / `writeTheme`.
5. **Keyboard user opens a room.** Focus moves into the room, `Esc` and the back control close it, and focus returns to the door that opened it. Browser check in Task 4.

---

### Task 1: Scaffold, content data, privacy guard

**Files:**
- Create: `package.json`
- Create: `.gitignore` (contains `.superpowers/`)
- Create: `data.js`
- Test: `tests/data.test.js`

**Interfaces:**
- Produces: `export const site` in `data.js`, with this shape:

```js
{
  name: "Ahmad Faiz",
  fullName: "Ahmad Faiz Ghazali bin Amran",
  tagline: "I build & break software",    // the word "software" gets the accent underline
  email: "faiz37492@gmail.com",
  photo: null,                             // later: "assets/photo.jpg"
  roles: ["Software Tester", "Web Developer", "Flutter Developer", "Software Engineer"],
  availability: { from: "22 Feb 2027", to: "6 Aug 2027" },
  doors: [ /* Door */ ],
  timeline: [ /* Year */ ],
}
// Door:    { id, name, color: "green"|"orange"|"navy"|"ochre", skills: string[2..4],
//            intro: string, evidence: string[], kind: "projects"|"achievements", projects: Project[] }
// Project: { title, description?, tags?: string[], image?, links?: {label,url}[], date?, role? }
// Year:    { year: number, items: { title: string, detail?: string, date?: string }[] }
```

**Content to put in it, copied from the spec:**
- **Doors**, in this order:
  - `testing` (green): skills "Manual Testing", "Test Cases", "QA"
  - `web` (orange): skills "JavaScript", "HTML", "CSS"
  - `apps` (navy): skills "Flutter", "Python", "C++"
  - `leadership` (ochre): `kind: "achievements"`, skills "Leadership", "Teamwork", "Innovation"
- **Evidence:** taken from the spec's door table.
- **Projects:** `projects: []` everywhere.
- **Timeline:** 2026, 2025, 2024, 2023 and 2022 entries exactly as listed in the spec. Newest first.

- [ ] **Step 1:** `git init` in `portfolio/`. Create `package.json` as `{"name":"portfolio","private":true,"type":"module","scripts":{"test":"node --test tests/"}}`. Create `.gitignore`.
- [ ] **Step 2: Write the failing test** `tests/data.test.js`:

```js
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
  const files = ["data.js", ...readdirSync(".").filter(f => /\.(html|css|js)$/.test(f))];
  const banned = [/* redacted */];
  for (const f of files) for (const b of banned)
    assert.ok(!readFileSync(f, "utf8").includes(b), `${b} found in ${f}`);
});
```

- [ ] **Step 3:** Run `npm test`. Expected: FAIL, because `data.js` is missing.
- [ ] **Step 4:** Write `data.js` with the content above.
- [ ] **Step 5:** Run `npm test`. Expected: 3 pass.
- [ ] **Step 6:** Commit: `git add . && git commit -m "feat: content data and privacy guard"`

---

### Task 2: Pure render and helper functions

**Files:**
- Create: `lib.js`
- Test: `tests/lib.test.js`

**Interfaces:**
- Consumes: the `Door`, `Project` and `Year` shapes from Task 1.
- Produces, all named exports of `lib.js`:
  - `escapeHtml(s: string): string`, which escapes `& < > " '`
  - `renderProjectCard(p: Project): string`, returning `<article class="card">…`. It outputs only the fields that are present. `image` becomes `<img src alt="${title}">`. Each link becomes `<a href target="_blank" rel="noopener">`.
  - `renderDoor(d: Door): string`, returning `<button class="door door--${color}" data-door="${id}" aria-label="Open ${name}">`. The skill tags go in a `<ul class="door-skills">` **outside** the button, inside a wrapping `<li class="door-item">`.
  - `renderRoom(d: Door): string`, which builds:
    - `<section class="room" id="room-${id}" role="dialog" aria-modal="true" aria-labelledby="room-${id}-title" hidden>`
    - a back button `<button class="room-back">`
    - an `h2`, the intro, and the evidence as a `<ul>`
    - then, depending on `kind` and `projects`:
      - `kind: "projects"` with some projects: one card per project
      - `kind: "projects"` with an empty list: exactly one `<article class="card card--soon">Coming soon</article>`
      - `kind: "achievements"`: the evidence list only
  - `renderTimeline(t: Year[]): string`, which outputs one `<section class="year" data-year="${year}">` per year, holding an `<h3 class="year-num">` and an `<ol>` of items
  - `doorFromHash(hash: string, doors: Door[]): Door | null`, where `"#door-web"` returns the web door and anything else returns `null`
  - `readTheme(storage): "light" | "dark"`, which returns `"dark"` only when `storage.getItem("theme") === "dark"`; if it throws, it returns `"light"`
  - `writeTheme(storage, theme): void`, which swallows errors

- [ ] **Step 1: Write the failing tests** in `tests/lib.test.js`:

```js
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
```

- [ ] **Step 2:** Run `npm test`. Expected: FAIL, because `lib.js` is missing.
- [ ] **Step 3:** Implement `lib.js` with the signatures above.
- [ ] **Step 4:** Run `npm test`. Expected: all pass.
- [ ] **Step 5:** Commit: `git commit -am "feat: render helpers"` (add `lib.js` and the test first).

---

### Task 3: Page shell, styles, hero, theme toggle, role rotator

**Files:**
- Create: `index.html`, `styles.css`, `main.js`

**Interfaces:**
- Consumes: `site` from `data.js`, and from `lib.js`: `renderDoor`, `renderRoom`, `renderTimeline`, `readTheme`, `writeTheme`.
- Produces:
  - **DOM hooks for Tasks 4 and 5:** `#doors` (a `<ul>`), `#rooms`, `#timeline`. Body attribute `data-theme="light|dark"`.
  - **CSS:** class `.is-revealed`, and custom properties `--door-green`, `--door-orange`, `--door-navy`, `--door-ochre`.
  - **`main.js`:** `init()` runs on `DOMContentLoaded`.

**Page structure in `index.html`, in this order:**
1. **`<header>` nav:** "AF." monogram, links About (`#about`), Work (`#work`), Journey (`#journey`), and a theme toggle `<button id="theme-toggle" aria-label="Toggle dark mode">`.
2. **`<section id="about">` hero:**
   - "Hello, I'm" in serif italic
   - the name as `h1`
   - the tagline
   - the line "I am a <span id="role" aria-live="polite">"
   - an arch photo slot: a CSS placeholder while `site.photo` is null, `<img>` when it is set
   - a primary `mailto:` button "Email me"
3. **`<section id="work">`:** heading "Behind the doors", `<ul id="doors">`, `<div id="rooms">`.
4. **`<section id="journey">`:** heading "Let's go back in time", `<div id="timeline">`.
5. **`<section id="contact">`:**
   - heading "Looking for an intern? Let's talk."
   - the line "Available ${from} – ${to}"
   - a `mailto:` button
6. **`<footer>`** with the name and year.

`<script type="module" src="main.js">`.

**Behaviour in `main.js`:**
- **Theme:** `data-theme` is set from `readTheme(localStorage)` before first paint. To avoid a flash, also put a tiny inline `<script>` in `<head>` with its own try/catch. The toggle flips the theme and calls `writeTheme`.
- **Role rotator:** cycles `site.roles` every 2500 ms, with a short fade/slide swap. Under reduced motion it still swaps the text, but without animation.

- [ ] **Step 1:** Write the three files.
- [ ] **Step 2:** Serve locally with `python -m http.server 5173` from `portfolio/` (ES modules don't load from `file://`). Open `http://localhost:5173`.
- [ ] **Step 3: Verify in the browser.** Expected results:
  - name, tagline and rotating role visible
  - four arched doors in the four colours, with skill tags under each
  - five timeline years
  - CTA with both email buttons, `href="mailto:faiz37492@gmail.com"`
  - the toggle switches to the warm dark palette and survives a reload
  - no console errors
- [ ] **Step 4:** At 360px width, no horizontal scroll and the doors wrap to 2×2.
- [ ] **Step 5:** Run `npm test`. The privacy test now also scans `index.html`, `styles.css` and `main.js`, and all must pass.
- [ ] **Step 6:** Commit: `git add . && git commit -m "feat: page shell, hero, theme, roles"`

---

### Task 4: Door open → zoom → room, back, deep link

**Files:**
- Modify: `main.js`, `styles.css`

**Interfaces:**
- Consumes: `doorFromHash`; the `[data-door]` buttons, `#room-${id}` sections and `.room-back` buttons from Task 2/3 markup.
- Produces: `openRoom(id: string, { fromHash?: boolean }): void` and `closeRoom(): void` in `main.js`.

**Behaviour:**
- **Hover or focus on a door:** the door lifts slightly, about 4px of `translateY`, and the door panel rotates about 10° on its hinge edge.
- **Click on a door:**
  1. The panel swings open, rotating about 75°, over 400 ms.
  2. The whole door scales up toward the viewport, about 600 ms. The View Transitions API is used when `document.startViewTransition` exists; otherwise this is a CSS transform plus fade.
  3. The room is unhidden and covers the viewport.
  4. `location.hash = "#door-" + id`.
- **Closing:** the back control, `Esc`, or the browser back button (via a `hashchange` listener) reverses the transition. The room gets `hidden`, focus returns to the originating door, and the hash is cleared with `history.replaceState`.
- **Focus while a room is open:**
  - Focus moves to the room `h2`, which has `tabindex="-1"`.
  - Tab stays inside the room: a simple trap over the room's focusable elements.
  - The page behind gets `inert`.
- **Page load:** if `doorFromHash` matches, the room opens immediately with no animation.
- **Reduced motion:** no swing or zoom; the room shows instantly.

- [ ] **Step 1:** Implement.
- [ ] **Step 2: Verify in the browser, using the mouse.** For each door:
  - hover lifts it
  - clicking animates and opens the right room
  - the Testing, Web and Apps rooms show their evidence plus one "Coming soon" card
  - the Leadership room shows its achievements and no "Coming soon"
  - the back control closes the room
- [ ] **Step 3: Verify with the keyboard** (Review Focus 5):
  - Tab to a door, press Enter, and the room opens with focus on its heading
  - Tab cycles inside the room
  - Esc closes it, and focus lands back on the same door
- [ ] **Step 4: Verify deep links:**
  - Loading `/#door-apps` opens the Apps room directly.
  - Loading `/#door-nope` shows the doors view with no console error.
  - The browser back button closes an open room.
- [ ] **Step 5:** Emulate `prefers-reduced-motion: reduce`. Rooms open instantly.
- [ ] **Step 6:** Commit: `git commit -am "feat: door rooms with open/zoom transition"`

---

### Task 5: Timeline pinned year and section reveal

**Files:**
- Modify: `main.js`, `styles.css`

**Interfaces:**
- Consumes: `.year[data-year]` sections in `#timeline`, and the `.is-revealed` class.
- Produces: nothing new for other tasks.

**Behaviour:**
- **Timeline at 768px and wider:** a two-column layout.
  - The left column holds one large serif year, `font-size: clamp(4rem, 12vw, 9rem)`, which is `position: sticky`.
  - An `IntersectionObserver` with `rootMargin: "-45% 0px -45% 0px"` swaps the sticky year's text to the `data-year` of the entry crossing the middle of the viewport.
  - The swap uses a short vertical slide.
- **Timeline below 768px:** each `.year-num` shows inline above its items. There is no sticky column.
- **Reveal:** `#work`, `#journey` and `#contact` fade and rise 16px once, when 15% visible, by adding `.is-revealed`.
- **Reduced motion:** content shows without animation, and the sticky year still updates, without the slide.

- [ ] **Step 1:** Implement.
- [ ] **Step 2: Verify at desktop width.** Scrolling through Journey changes the big year 2026 → 2025 → 2024 → 2023 → 2022 in order, and back again when scrolling up.
- [ ] **Step 3: Verify at 360px.** Years appear inline, with no overlap and no horizontal scroll.
- [ ] **Step 4:** Commit: `git commit -am "feat: pinned timeline year and reveals"`

---

### Task 6: README, final checks

**Files:**
- Create: `README.md`

**What `README.md` covers, kept short:**
1. **How to run locally:** `python -m http.server 5173`.
2. **How to add a project:** a copy-paste `Project` example in `data.js`, listing which fields are optional.
3. **How to set the photo:** put `assets/photo.jpg` in place and set `photo: "assets/photo.jpg"`.
4. **How to deploy to GitHub Pages:**
   1. Create a repo named `<username>.github.io`.
   2. Push.
   3. Settings → Pages → Deploy from branch `main` / root.

The README is in English, with a short Bahasa Melayu note at the top.

- [ ] **Step 1:** Write `README.md`.
- [ ] **Step 2:** Run `npm test`. Expected: all pass, including the privacy scan.
- [ ] **Step 3:** Full pass in the browser, in light and dark, at 1440px and 360px:
  - hero
  - all four rooms
  - timeline
  - CTA mailto
  - no console errors
- [ ] **Step 4: Spot-check contrast.** Muted text on both backgrounds is at least 4.5:1, and door labels and skill tags are readable.
- [ ] **Step 5:** Commit: `git add . && git commit -m "docs: README with update and deploy steps"`

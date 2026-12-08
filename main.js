import { site } from "./data.js";
import { escapeHtml, renderDoor, renderRoom, renderTimeline, readTheme, writeTheme, doorFromHash, activeYear } from "./lib.js";

const $ = (sel) => document.querySelector(sel);
const reducedMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

function storage() {
  try { return window.localStorage; } catch { return null; }
}

function renderContent() {
  const mail = `mailto:${site.email}`;
  $("#name").textContent = site.name;
  // Accent-underline the last word of the tagline ("software").
  $("#tagline").innerHTML = escapeHtml(site.tagline).replace(/(\S+)$/, "<mark>$1</mark>");
  $("#hero-email").href = mail;
  $("#contact-email").href = mail;
  $("#email-plain").textContent = site.email;
  document.querySelectorAll(".js-linkedin").forEach((a) => (a.href = site.linkedin));
  $("#availability").textContent = `Available for industrial training · ${site.availability.from} – ${site.availability.to}`;
  $("#footer-text").textContent = `© ${new Date().getFullYear()} ${site.fullName}`;

  const photo = $("#photo");
  photo.innerHTML = site.photo
    ? `<img src="${escapeHtml(site.photo)}" alt="Portrait of ${escapeHtml(site.name)}">`
    : `<span class="photo-initials" aria-hidden="true">AF</span>`;

  $("#doors").innerHTML = site.doors.map(renderDoor).join("");
  $("#rooms").innerHTML = site.doors.map(renderRoom).join("");
  $("#timeline").innerHTML = renderTimeline(site.timeline);
}

function initTheme() {
  const store = storage();
  const apply = (t) => { document.documentElement.dataset.theme = t; };
  apply(store ? readTheme(store) : "light");
  $("#theme-toggle").addEventListener("click", () => {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    apply(next);
    if (store) writeTheme(store, next);
  });
}

function initRoles() {
  const card = $("#role"), page = card.querySelector(".role-page"), text = $("#role-text");
  let i = 0;
  text.textContent = site.roles[0];
  $("#roles-sr").textContent = `I am a ${site.roles.join(", ")}.`; // read once instead of on every swap

  const next = () => {
    i = (i + 1) % site.roles.length;
    if (reducedMotion()) { text.textContent = site.roles[i]; return; }
    page.classList.remove("is-flipping");
    void page.offsetWidth; // restart the animation on rapid clicks
    page.classList.add("is-flipping");
    setTimeout(() => { text.textContent = site.roles[i]; }, 250); // swap while the page is edge-on
  };
  // Flips on its own until the visitor takes over with a click/tap.
  const auto = reducedMotion() ? null : setInterval(next, 3000);
  card.addEventListener("click", () => { clearInterval(auto); next(); });
  page.addEventListener("animationend", () => page.classList.remove("is-flipping"));
}

// ---------- Doors → rooms ----------
let current = null; // { id, room, door, pushed }
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const backdrop = () => [$("#page"), $(".nav"), $(".footer")];
const focusables = (el) => [...el.querySelectorAll("button, a[href], [tabindex]:not([tabindex='-1'])")];

// Swap DOM state, morphing between door and room with the View Transitions API when available.
async function transition(fromEl, toEl, update) {
  if (reducedMotion()) return update();
  if (document.startViewTransition) {
    fromEl.style.viewTransitionName = "door-zoom";
    const vt = document.startViewTransition(() => {
      fromEl.style.viewTransitionName = "";
      update();
      toEl.style.viewTransitionName = "door-zoom";
    });
    vt.ready.catch(() => {}); // rejects harmlessly if a newer transition skips this one
    await vt.finished.catch(() => {});
    toEl.style.viewTransitionName = "";
    return;
  }
  update();
  toEl.classList.add("is-entering");
  await wait(500);
  toEl.classList.remove("is-entering");
}

export async function openRoom(id, { fromHash = false } = {}) {
  const room = document.getElementById(`room-${id}`);
  const door = document.querySelector(`[data-door="${CSS.escape(id)}"]`);
  if (!room || !door || current) return;
  const me = (current = { id, room, door, pushed: !fromHash });
  if (!fromHash) history.pushState(null, "", `#door-${id}`);

  const show = () => {
    if (current !== me) return; // closed (Esc/Back) during the opening animation
    room.hidden = false;
    backdrop().forEach((el) => (el.inert = true));
    document.body.style.overflow = "hidden";
  };
  if (fromHash) show();
  else {
    if (!reducedMotion()) { door.classList.add("is-opening"); await wait(400); }
    await transition(door.querySelector(".door-frame"), room, show);
  }
  if (current === me) room.querySelector(".room-title").focus();
}

export async function closeRoom({ fromHistory = false } = {}) {
  if (!current) return;
  const { room, door, pushed } = current;
  current = null;
  if (!fromHistory) {
    // Pop our own history entry so Back doesn't reopen the room; wait for it, since the
    // fragment navigation would otherwise steal focus from the door after we restore it.
    if (pushed) await new Promise((r) => { addEventListener("popstate", r, { once: true }); history.back(); });
    else history.replaceState(null, "", location.pathname + location.search);
  }
  await transition(room, door.querySelector(".door-frame"), () => {
    room.hidden = true;
    backdrop().forEach((el) => (el.inert = false));
    document.body.style.overflow = "";
    door.classList.remove("is-opening");
  });
  door.focus();
}

function initDoors() {
  $("#doors").addEventListener("click", (ev) => {
    const btn = ev.target.closest("[data-door]");
    if (btn) openRoom(btn.dataset.door);
  });
  $("#rooms").addEventListener("click", (ev) => {
    if (ev.target.closest(".room-back")) closeRoom();
  });
  document.addEventListener("keydown", (ev) => {
    if (!current) return;
    if (ev.key === "Escape") { ev.preventDefault(); closeRoom(); return; }
    if (ev.key === "Tab") {
      // Keep focus inside the open room.
      const items = focusables(current.room);
      const first = items[0], last = items[items.length - 1];
      if (ev.shiftKey && (document.activeElement === first || !current.room.contains(document.activeElement))) { ev.preventDefault(); last.focus(); }
      else if (!ev.shiftKey && document.activeElement === last) { ev.preventDefault(); first.focus(); }
    }
  });
  window.addEventListener("hashchange", () => {
    const door = doorFromHash(location.hash, site.doors);
    if (!door && current) closeRoom({ fromHistory: true });
    else if (door && !current) openRoom(door.id, { fromHash: true });
  });
  const initial = doorFromHash(location.hash, site.doors);
  if (initial) openRoom(initial.id, { fromHash: true });
}

// ---------- Timeline pinned year + reveals ----------
function initTimeline() {
  const el = $("#year-current");
  const sections = [...document.querySelectorAll(".year")];
  let target = site.timeline[0].year; // the year we're showing or swapping to
  el.textContent = target;
  const setYear = (y) => {
    if (y === target) return;
    target = y;
    if (reducedMotion()) { el.textContent = y; return; }
    el.classList.add("is-swapping");
    setTimeout(() => { el.textContent = target; el.classList.remove("is-swapping"); }, 200);
  };
  // Recompute from current positions on each scroll, so direction and speed can't leave it stale.
  let queued = false;
  addEventListener("scroll", () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => {
      queued = false;
      const rects = sections.map((s) => ({ year: +s.dataset.year, top: s.getBoundingClientRect().top }));
      setYear(activeYear(rects, innerHeight / 2));
    });
  }, { passive: true });
}

function initReveal() {
  if (!("IntersectionObserver" in window)) return; // sections simply stay visible
  document.documentElement.classList.add("js");
  const io = new IntersectionObserver(
    (entries) => entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add("is-revealed"); io.unobserve(en.target); }
    }),
    { threshold: 0.15 }
  );
  document.querySelectorAll(".reveal").forEach((s) => io.observe(s));
}

function init() {
  renderContent();
  initTheme();
  initRoles();
  initDoors();
  initTimeline();
  initReveal();
}

if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
else init();

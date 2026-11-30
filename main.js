import { site } from "./data.js";
import { escapeHtml, renderDoor, renderRoom, renderTimeline, readTheme, writeTheme } from "./lib.js";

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
  const el = $("#role");
  let i = 0;
  el.textContent = site.roles[0];
  setInterval(() => {
    i = (i + 1) % site.roles.length;
    if (reducedMotion()) { el.textContent = site.roles[i]; return; }
    el.classList.add("is-swapping");
    setTimeout(() => { el.textContent = site.roles[i]; el.classList.remove("is-swapping"); }, 250);
  }, 2500);
}

function init() {
  renderContent();
  initTheme();
  initRoles();
}

if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
else init();

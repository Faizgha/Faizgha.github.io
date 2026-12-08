// Pure helpers: turn data into HTML strings. No DOM access, so they run in Node tests too.

const ESC = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
export const escapeHtml = (s) => String(s).replace(/[&<>"']/g, (c) => ESC[c]);

const e = escapeHtml;
const list = (items, cls) => (items?.length ? `<ul class="${cls}">${items.map((i) => `<li>${e(i)}</li>`).join("")}</ul>` : "");

export function renderProjectCard(p) {
  const meta = [p.role, p.date].filter(Boolean).map(e).join(" · ");
  const links = p.links?.length
    ? `<p class="card-links">${p.links.map((l) => `<a href="${e(l.url)}" target="_blank" rel="noopener">${e(l.label)}</a>`).join("")}</p>`
    : "";
  return `<article class="card">
    ${p.image ? `<img class="card-img" src="${e(p.image)}" alt="${e(p.title)}" loading="lazy">` : ""}
    <h3 class="card-title">${e(p.title)}</h3>
    ${meta ? `<p class="card-meta">${meta}</p>` : ""}
    ${p.description ? `<p class="card-desc">${e(p.description)}</p>` : ""}
    ${list(p.tags, "tags")}
    ${links}
  </article>`;
}

export function renderDoor(d) {
  return `<li class="door-item">
    <button class="door door--${e(d.color)}" data-door="${e(d.id)}" aria-label="Open ${e(d.name)}">
      <span class="door-frame"><span class="door-panel"><span class="door-knob"></span></span></span>
    </button>
    <h3 class="door-name">${e(d.name)}</h3>
    ${list(d.skills, "door-skills")}
  </li>`;
}

const gallery = (g) =>
  g && g.length
    ? `<h3 class="gallery-title">Highlights</h3><div class="gallery">${g
        .map((p) => `<img class="gallery-photo" src="${e(p.src)}" alt="${e(p.alt)}"${p.pos ? ` style="object-position:${e(p.pos)}"` : ""} loading="lazy">`)
        .join("")}</div>`
    : "";

export function renderRoom(d) {
  let body = "";
  if (d.kind === "projects") {
    body = d.projects.length
      ? d.projects.map(renderProjectCard).join("")
      : `<article class="card card--soon">Coming soon</article>`;
    body = `<div class="cards">${body}</div>`;
  }
  return `<section class="room room--${e(d.color)}" id="room-${e(d.id)}" role="dialog" aria-modal="true" aria-labelledby="room-${e(d.id)}-title" hidden>
    <div class="room-inner">
      <button class="room-back" type="button">← Back to the doors</button>
      <h2 class="room-title" id="room-${e(d.id)}-title" tabindex="-1">${e(d.name)}</h2>
      <p class="room-intro">${e(d.intro)}</p>
      ${d.image ? `<img class="room-photo" src="${e(d.image)}" alt="${e(d.name)}" loading="lazy">` : ""}
      ${list(d.evidence, "evidence")}
      ${body}
      ${gallery(d.gallery)}
    </div>
  </section>`;
}

export function renderTimeline(t) {
  return t
    .map(
      (y) => `<section class="year" data-year="${y.year}">
    <h3 class="year-num">${y.year}</h3>
    <ol class="year-items">${y.items
      .map(
        (i) => `<li>${i.date ? `<span class="item-date">${e(i.date)}</span>` : ""}<strong>${e(i.title)}</strong>${
          i.detail ? `<span class="item-detail">${e(i.detail)}</span>` : ""
        }</li>`
      )
      .join("")}</ol>
  </section>`
    )
    .join("");
}

// rects: [{ year, top }] in page order; line: viewport y the year must have crossed.
export function activeYear(rects, line) {
  let year = rects[0]?.year;
  for (const r of rects) if (r.top <= line) year = r.year;
  return year;
}

export function doorFromHash(hash, doors) {
  const m = /^#door-(.+)$/.exec(hash || "");
  return (m && doors.find((d) => d.id === m[1])) || null;
}

export function readTheme(storage) {
  try {
    return storage.getItem("theme") === "dark" ? "dark" : "light";
  } catch {
    return "light";
  }
}

export function writeTheme(storage, theme) {
  try {
    storage.setItem("theme", theme);
  } catch {
    // storage blocked (private mode): theme still applies for this visit
  }
}

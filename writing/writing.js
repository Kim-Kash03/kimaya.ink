// Writing: the Devlog and Research lists (data/writing.json) and the page each piece is read on (#read/<id>).
// Each write-up: { id, page: "devlog" | "research", title, date: "2026-12-11", summary, tags, label, cover, words, hidden };
// its text is data/writing/<id>.md. One with no words yet (no text) is listed but can't be opened.
import { $, esc, fmtDate, store, visible, localTexts, asset, onData, onRoute, markNav, editTools, addButton, hiddenBadge } from "../shared/core.js";
import { render as renderInk } from "./ink.js";

export const textPath = id => `data/writing/${id}.md`;
const minutes = w => Math.max(1, Math.round(w / 200));
const posts = () => visible(store.writing).slice().sort((a, b) => String(b.date).localeCompare(String(a.date)));
const pageOf = p => (p?.page === "devlog" ? "devlog" : "research");
const NAMES = { devlog: "Devlog", research: "Research" };

const title = p => p.words ? `<a href="#read/${esc(p.id)}">${esc(p.title)}</a>` : esc(p.title);
const readLink = p => p.words ? `<a class="read" href="#read/${esc(p.id)}">Read · ${minutes(p.words)} min →</a>` : "";
const nothingYet = `<p class="empty">New writing is on its way.</p>`;
const smallCover = path => /^img\/writing\//.test(path) && asset(path) === path ? path.replace(/(\.\w+)$/, "-sm$1") : asset(path);

function renderLists() {
  const all = posts(), devlog = all.filter(p => pageOf(p) === "devlog"), research = all.filter(p => pageOf(p) === "research");
  $("devPosts").innerHTML = (store.admin ? `<li class="none">${addButton("writing:devlog", "New devlog post", "add-row")}</li>` : "")
    + (devlog.map(d => `<li class="${d.hidden ? "is-hidden" : ""}" id="writing-${esc(d.id)}"><time datetime="${esc(d.date)}">${esc(fmtDate(d.date))}</time>
      <div><h3>${title(d)} ${hiddenBadge(d)}</h3>${d.summary ? `<p>${esc(d.summary)}</p>` : ""}${readLink(d)}${editTools("writing", d.id)}</div><span class="tags">${esc(d.tags || "")}</span></li>`).join("")
      || (store.admin ? "" : `<li class="none">${nothingYet}</li>`));
  $("papers").innerHTML = addButton("writing:research", "New write-up", "add-row")
    + (research.map(r => `<article class="paper${r.hidden ? " is-hidden" : ""}" id="writing-${esc(r.id)}">${r.cover ? `<img class="cover" src="${esc(smallCover(r.cover))}" alt="" loading="lazy">` : ""}
      <p class="meta">${esc(r.label || "Essay")} · ${esc(fmtDate(r.date))}</p>
      <h3>${title(r)} ${hiddenBadge(r)}</h3>${r.summary ? `<p>${esc(r.summary)}</p>` : ""}${readLink(r)}${editTools("writing", r.id)}</article>`).join("")
      || (store.admin ? "" : nothingYet));
}

/* ---- Reading a piece: #read/<id> ---- */
const body = $("readBody");
let reading = null;
const SITE_TITLE = document.title;
async function openPiece(id) {
  reading = id;
  const p = visible(store.writing).find(x => x.id === id), page = pageOf(p);
  markNav(page);
  // The key at the top is the one from the piece's page.
  $("readKey").replaceChildren(document.querySelector(`#v-${page} .key`)?.cloneNode(true) || "");
  $("readBack").href = "#" + page;
  $("readBack").textContent = "← " + NAMES[page];
  $("readTitle").textContent = p ? p.title : "This piece isn't here";
  document.title = p ? `${p.title} · Kimaya` : SITE_TITLE;
  $("readMeta").textContent = p ? [page === "devlog" ? p.tags : p.label || "Essay", fmtDate(p.date), p.words && `${minutes(p.words)} min read`].filter(Boolean).join(" · ") : "";
  $("readSub").textContent = p?.summary || "";
  $("readSub").hidden = !p?.summary;
  const cover = $("readCover");
  cover.hidden = !p?.cover;
  if (p?.cover) cover.src = asset(p.cover); else cover.removeAttribute("src");
  $("readEnd").innerHTML = `<a href="#${page}">← More in ${NAMES[page]}</a>`;
  if (!p || !p.words) {
    body.innerHTML = `<p class="muted">${p ? "The full text isn't up yet." : "It may have moved, or it isn't published yet."}</p>`;
    return;
  }
  const path = textPath(p.id);
  let text = localTexts.get(path);
  if (text === undefined) {
    body.innerHTML = `<p class="muted">Loading…</p>`;
    try {
      const res = await fetch(path, { cache: "no-cache" });
      if (!res.ok) throw new Error(res.status);
      text = await res.text();
    } catch {
      if (reading === id) body.innerHTML = `<p class="muted">Couldn't load this piece. Check your connection and reload the page.</p>`;
      return;
    }
  }
  if (reading === id) body.replaceChildren(renderInk(text, asset));
}

onData(() => {
  renderLists();
  if (reading !== null) openPiece(reading);
});
onRoute((route, arg) => {
  if (route === "read") { if (arg !== reading) openPiece(arg); }
  else if (reading !== null) { reading = null; document.title = SITE_TITLE; }
});

// Shared by every section: small helpers, the data everything is drawn from, and the router (which page is showing).

export const $ = id => document.getElementById(id);
export const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
export const inr = n => "₹" + Number(n || 0).toLocaleString("en-IN");
export const fmtDate = d => {
  if (!d) return "";
  const [y, m, day] = String(d).split("-").map(Number);
  return new Date(y, (m || 1) - 1, day || 1).toLocaleDateString("en-IN", day ? { day: "numeric", month: "short", year: "numeric" } : { month: "short", year: "numeric" });
};
export const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---- The data ----
   data/art.json, data/wardrobe.json and data/writing.json, with each write-up's text in data/writing/<id>.md.
   They're edited from the site itself in admin mode (see admin/). Each section draws itself from `store`
   and draws itself again whenever it changes (onData). */
export const store = { art: [], wardrobe: [], writing: [], admin: false };
const dataListeners = [];
export const onData = fn => { dataListeners.push(fn); };
export function setData(next) {
  Object.assign(store, next);
  for (const fn of dataListeners) fn(store);
}
// Hidden items stay off the site, except in admin mode, where they show faded with a "Hidden" badge.
export const visible = list => (list || []).filter(x => store.admin || !x.hidden);

// Pictures and texts just added in admin mode, which the live site may not be serving yet (it takes a minute
// after publishing): path → blob URL for pictures, path → text for write-ups.
export const localImages = new Map(), localTexts = new Map();
export const asset = path => (path && localImages.get(path)) || path;

// Admin mode's controls, drawn into the lists; admin/admin.js handles the clicks. Visitors get nothing.
export const TOKEN_KEY = "kimaya-admin-token";
export const editTools = (kind, id, { move = false } = {}) => !store.admin ? "" : `<span class="edit-tools">${
  move ? `<button type="button" data-move="${kind}:${esc(id)}:-1" aria-label="Move earlier">←</button><button type="button" data-move="${kind}:${esc(id)}:1" aria-label="Move later">→</button>` : ""
}<button type="button" data-edit="${kind}:${esc(id)}">Edit</button><button type="button" data-delete="${kind}:${esc(id)}">Delete</button></span>`;
export const addButton = (what, label, cls = "") => store.admin ? `<button type="button" class="add-new ${cls}" data-add="${what}"><span>+</span> ${esc(label)}</button>` : "";
export const hiddenBadge = x => store.admin && x.hidden ? `<span class="badge is-hidden-badge">Hidden</span>` : "";

/* ---- Pages ----
   #home, #art, #wardrobe, #devlog, #research, #about, and #read/<id> for a piece of writing. */
const ROUTES = ["home", "art", "wardrobe", "devlog", "research", "about", "read"];
const routeListeners = [], focusListeners = [];
// fn(route, arg, previousRoute) runs whenever the page changes.
export const onRoute = fn => { routeListeners.push(fn); };
// fn(domId) runs before an item is scrolled to and flashed, so a section can clear a filter that hides it.
export const onFocus = fn => { focusListeners.push(fn); };
let current = null, currentArg = null;
export const currentRoute = () => current;
export function markNav(route) {
  document.querySelectorAll(".nav nav a").forEach(a => (a.hash === "#" + route ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current")));
}
export function go(hash = "", focusId) {
  const cut = hash.indexOf("/");
  let route = cut < 0 ? hash : hash.slice(0, cut), arg = "";
  try { arg = cut < 0 ? "" : decodeURIComponent(hash.slice(cut + 1)); } catch {}
  if (!ROUTES.includes(route) || (route === "read" && !arg)) { route = "home"; arg = ""; }
  if (route !== current) {
    document.querySelectorAll(".view").forEach(v => (v.hidden = v.dataset.view !== route));
    // Inner pages fit the screen and scroll inside; home and a piece being read scroll as a whole page.
    document.body.classList.toggle("locked", route !== "home" && route !== "read");
    // Which page is showing, for styles that differ by page (the painting behind Art, Wardrobe, Devlog, Research).
    document.body.dataset.page = route;
  }
  if (route !== current || arg !== currentArg) {
    const before = current;
    if (before !== null) window.scrollTo(0, 0);
    current = route; currentArg = arg;
    markNav(route);
    for (const fn of routeListeners) fn(route, arg, before);
  }
  if (focusId) {
    for (const fn of focusListeners) fn(focusId);
    const t = $(focusId);
    if (t) { t.scrollIntoView({ block: "nearest", inline: "start", behavior: reduce ? "auto" : "smooth" }); t.classList.add("flash"); setTimeout(() => t.classList.remove("flash"), 1600); }
  }
  $("links").classList.remove("open"); $("menuBtn").setAttribute("aria-expanded", "false");
}
export function startRouter() {
  addEventListener("hashchange", () => go(location.hash.slice(1)));
  go(location.hash.slice(1) || "home");
}
$("menuBtn").addEventListener("click", () => $("menuBtn").setAttribute("aria-expanded", $("links").classList.toggle("open")));

// Escape closes the topmost thing that's open: each handler returns true if it closed something.
const escapes = [];
export const onEscape = (fn, rank) => { escapes.push({ fn, rank }); escapes.sort((a, b) => b.rank - a.rank); };
document.addEventListener("keydown", e => { if (e.key === "Escape") for (const { fn } of escapes) if (fn(e)) break; });

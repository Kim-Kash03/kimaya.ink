// The full-screen view of a painting or a wardrobe piece. Scrolling zooms in, step by step (the item's `views`),
// on the spot under the pointer, and past the last step comes the item's write-up (its `story`).
import { $, esc, inr, reduce, store, onRoute, onEscape } from "../shared/core.js";
import { loom, bumpMotif } from "../shared/loom.js";
import { picHTML, photosOf } from "./cards.js";

// Without views of its own, an item gets: its main photo whole, then 2× and 4× close-ups of it, then its other photos.
const DEFAULT_VIEWS = [{ zoom: 1 }, { zoom: 2, x: 62, y: 34 }, { zoom: 4, x: 40, y: 64 }];
function viewsOf(p) {
  const photos = photosOf(p);
  const list = p.views?.length ? p.views : [...DEFAULT_VIEWS.map(v => ({ ...v, photo: photos[0] })), ...photos.slice(1).map(photo => ({ zoom: 1, photo }))];
  return list.map(v => ({ zoom: v.zoom || 1, x: v.x ?? 50, y: v.y ?? 50, note: v.note || "", photo: v.photo || photos[0] || "" }));
}

const peek = $("peek"), track = $("peekTrack"), stage = $("peekPic"), story = $("peekStory"), frame = peek.querySelector(".peek-frame");
let peekList = [], peekAt = 0, peekItem = null, peekKind = "art", peekViews = [], peekSrc, zoomRaf = 0, aim = null, org = null;
const fmtZoom = z => `${Math.round(z * 10) / 10}×`;
function zoomFrame() {
  const n = peekViews.length, span = track.offsetHeight - peek.clientHeight;
  const t = n > 1 && span > 0 ? Math.min(1, Math.max(0, peek.scrollTop / span)) * (n - 1) : 0;
  const i = Math.min(n - 1, Math.floor(t)), f = t - i, a = peekViews[i], b = peekViews[Math.min(n - 1, i + 1)];
  const same = a.photo === b.photo, v = same || f < .5 ? a : b;
  if (v.photo !== peekSrc) { peekSrc = v.photo; stage.innerHTML = picHTML(peekItem, peekKind, v.photo, true); }
  const z = same ? a.zoom * (b.zoom / a.zoom) ** f : v.zoom;
  const tx = aim ? aim.x : same ? a.x + (b.x - a.x) * f : v.x, ty = aim ? aim.y : same ? a.y + (b.y - a.y) * f : v.y;
  if (!org || reduce) org = { x: tx, y: ty };
  else { org.x += (tx - org.x) * .22; org.y += (ty - org.y) * .22; }
  stage.style.transformOrigin = `${org.x}% ${org.y}%`;
  stage.style.transform = `scale(${z})`;
  if (Math.abs(tx - org.x) + Math.abs(ty - org.y) > .05) { cancelAnimationFrame(zoomRaf); zoomRaf = requestAnimationFrame(zoomFrame); }
  $("peekZoom").textContent = `${z.toFixed(1)}×`;
  const inStory = !story.hidden && story.getBoundingClientRect().top < peek.clientHeight * .6, on = inStory ? "story" : String(Math.round(t));
  $("peekSteps").querySelectorAll("button").forEach(btn => btn.dataset.step === on ? btn.setAttribute("aria-current", "step") : btn.removeAttribute("aria-current"));
}
function showPeek() {
  const el = peekList[peekAt];
  peekKind = el.dataset.kind;
  peekItem = store[peekKind].find(x => x.id === el.dataset.id);
  const p = peekItem, words = Array.isArray(p.story) ? p.story : p.story ? [p.story] : [];
  peekViews = viewsOf(p);
  peekSrc = undefined;
  aim = org = null;
  track.style.setProperty("--steps", peekViews.length);
  $("peekCount").textContent = `${peekAt + 1} / ${peekList.length} · ${peekKind === "art" ? "Art" : "Wardrobe"}`;
  $("peekTitle").textContent = p.title;
  $("peekMeta").textContent = (peekKind === "art" ? [p.medium, p.size, p.type] : [p.detail, p.condition && `Condition: ${p.condition}`]).filter(Boolean).join(" · ");
  $("peekPrice").innerHTML = `<b>${inr(p.price)}</b>${p.sold ? `<span class="badge">Sold</span>` : `<button class="btn" data-buy="${peekKind}:${esc(p.id)}">Buy</button>`}`;
  $("peekSteps").innerHTML = peekViews.map((v, i) => `<li><button type="button" data-step="${i}">${fmtZoom(v.zoom)}${v.note ? ` · ${esc(v.note)}` : ""}</button></li>`).join("")
    + (words.length ? `<li><button type="button" data-step="story">Write-up</button></li>` : "");
  story.innerHTML = words.length ? `<p class="no">From Kimaya</p><h3>About ${esc(p.title)}</h3>${words.map(w => `<p>${esc(w)}</p>`).join("")}` : "";
  story.hidden = !words.length;
  $("peekPrev").hidden = $("peekNext").hidden = peekList.length < 2;
  peek.scrollTop = 0;
  zoomFrame();
}
function openPeek(item) {
  peekList = [...item.parentElement.querySelectorAll(".item")];
  peekAt = peekList.indexOf(item);
  peek.prepend(loom);
  peek.hidden = false;
  document.body.classList.add("peeking");
  showPeek();
  $("peekClose").focus();
}
function hidePeek() {
  peek.hidden = true;
  document.body.classList.remove("peeking");
  document.querySelector("main").append(loom);
}
function closePeek() {
  hidePeek();
  const el = peekList[peekAt];
  if (!el?.isConnected) return;
  el.scrollIntoView({ block: "nearest", inline: "nearest", behavior: reduce ? "auto" : "smooth" });
  el.querySelector(".pic").focus({ preventScroll: true });
}
const stepPeek = d => { peekAt = (peekAt + d + peekList.length) % peekList.length; showPeek(); bumpMotif(); };

document.addEventListener("click", e => {
  const item = e.target.closest(".rail .item");
  if (item && !e.target.closest("[data-buy]")) openPeek(item);
});
$("peekClose").addEventListener("click", closePeek);
$("peekPrev").addEventListener("click", () => stepPeek(-1));
$("peekNext").addEventListener("click", () => stepPeek(1));
const aimAt = e => {
  const r = frame.getBoundingClientRect(), clamp = v => Math.min(100, Math.max(0, v));
  aim = { x: clamp((e.clientX - r.left) / r.width * 100), y: clamp((e.clientY - r.top) / r.height * 100) };
  cancelAnimationFrame(zoomRaf);
  zoomRaf = requestAnimationFrame(zoomFrame);
};
frame.addEventListener("pointermove", e => { if (e.pointerType !== "touch") aimAt(e); });
frame.addEventListener("pointerdown", aimAt);
frame.addEventListener("wheel", e => {
  if (e.ctrlKey) return;
  e.preventDefault();
  aimAt(e);
  peek.scrollBy(0, e.deltaY * (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? peek.clientHeight : 1));
}, { passive: false });
$("peekSteps").addEventListener("click", e => {
  const b = e.target.closest("button");
  if (!b) return;
  aim = null;
  const top = b.dataset.step === "story" ? story.offsetTop : (track.offsetHeight - peek.clientHeight) * Number(b.dataset.step) / Math.max(1, peekViews.length - 1);
  peek.scrollTo({ top, behavior: reduce ? "auto" : "smooth" });
});
peek.addEventListener("scroll", () => { cancelAnimationFrame(zoomRaf); zoomRaf = requestAnimationFrame(zoomFrame); }, { passive: true });
peek.addEventListener("click", e => { if (e.target.classList.contains("peek-stage")) closePeek(); });
addEventListener("resize", () => { if (!peek.hidden) zoomFrame(); });

onRoute(() => { if (!peek.hidden) hidePeek(); });
onEscape(() => { if (peek.hidden) return false; closePeek(); return true; }, 2);
document.addEventListener("keydown", e => {
  if (peek.hidden || !$("sheet").hidden || (e.key !== "ArrowLeft" && e.key !== "ArrowRight")) return;
  e.preventDefault();
  stepPeek(e.key === "ArrowRight" ? 1 : -1);
});

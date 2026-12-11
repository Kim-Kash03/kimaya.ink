// The shop's cards, shared by Art and Wardrobe: the picture (a photo, or a drawn stand-in until there is one),
// title, details and price with a Buy button, and the sideways rail they sit in.
import { esc, inr, reduce, store, asset, editTools, hiddenBadge } from "../shared/core.js";
import { bumpMotif } from "../shared/loom.js";

// An item's photos: `photos` (from the admin), or the older single `photo`.
export const photosOf = p => p.photos?.length ? p.photos : p.photo ? [p.photo] : [];
// Photos uploaded in admin mode come in two sizes: name.webp (up to 2000px, for the full-screen view)
// and name-sm.webp (720px, for the cards).
const small = path => /^img\/(art|wardrobe|writing)\//.test(path) ? path.replace(/(\.\w+)$/, "-sm$1") : path;

// The stand-ins: abstract shapes in the painting's palette, or a garment's outline in its colour.
function artSVG(p) {
  const [a, b, c] = (p.palette?.length === 3 ? p.palette : ["#a3312b", "#ead6ab", "#0b0a09"]).map(esc), seed = store.art.indexOf(p) + 1;
  const r = n => (Math.sin(seed * 99 + n) + 1) / 2;
  let shapes = "";
  for (let i = 0; i < 5; i++) {
    const x = 40 + r(i) * 240, y = 60 + r(i + 9) * 260, s = 30 + r(i + 3) * 70;
    shapes += i % 2 ? `<path d="M${x} ${y - s} L${x + s} ${y} L${x} ${y + s} L${x - s} ${y}Z" fill="none" stroke="${b}" stroke-width="4"/>`
      : `<circle cx="${x}" cy="${y}" r="${s / 2}" fill="${c}"/>`;
  }
  return `<svg viewBox="0 0 320 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="320" height="400" fill="${a}"/>${shapes}<rect x="14" y="14" width="292" height="372" fill="none" stroke="${b}" stroke-opacity=".5"/></svg>`;
}
const garments = {
  top: `<path d="M110 90 L70 120 L50 180 L85 190 L100 160 L100 320 L220 320 L220 160 L235 190 L270 180 L250 120 L210 90 Q160 120 110 90Z"/>`,
  bottom: `<path d="M110 90 H210 L235 330 H180 L160 160 L140 330 H85Z"/>`,
  drape: `<path d="M100 80 Q160 110 220 80 L240 330 Q160 350 80 330Z"/><path d="M100 80 L60 260 L90 270 L120 120Z" opacity=".8"/>`,
};
const clothSVG = p => `<svg viewBox="0 0 320 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="320" height="400" fill="#1d1916"/><g fill="${esc(p.colour || "#a3312b")}">${garments[p.kind] || garments.top}</g><path d="M60 370 H260" stroke="#ead6ab" stroke-opacity=".25" stroke-dasharray="4 6"/></svg>`;

// big: the full-size photo (the full-screen view); otherwise the card size.
export function picHTML(p, kind, photo, big = false) {
  if (!photo) return kind === "art" ? artSVG(p) : clothSVG(p);
  if (big) return `<img src="${esc(asset(photo))}" alt="${esc(p.title)}">`;
  const sm = small(photo);
  return sm === photo || asset(photo) !== photo
    ? `<img src="${esc(asset(photo))}" alt="${esc(p.title)}" loading="lazy">`
    : `<img src="${esc(sm)}" srcset="${esc(sm)} 720w, ${esc(photo)} 2000w" sizes="(max-width: 900px) 70vw, 300px" alt="${esc(p.title)}" loading="lazy">`;
}

// kind: "art" or "wardrobe"; metaHTML: the lines under the title.
export const card = (p, kind, metaHTML) => `
  <article class="item${p.sold ? " sold" : ""}${p.hidden ? " is-hidden" : ""}" id="${kind}-${esc(p.id)}" data-kind="${kind}" data-id="${esc(p.id)}">${editTools(kind, p.id, { move: true })}<button class="pic" aria-label="View ${esc(p.title)} full screen">${picHTML(p, kind, photosOf(p)[0])}</button>
    <div class="body2"><h3>${esc(p.title)} ${hiddenBadge(p)}</h3>${metaHTML}
      <div class="price"><b>${inr(p.price)}</b>${p.sold ? `<span class="badge">Sold</span>` : `<button class="btn" data-buy="${kind}:${esc(p.id)}">Buy</button>`}</div>
    </div></article>`;

// A rail scrolls sideways one card at a time with the mouse wheel; moving to another card re-weaves the loom.
document.querySelectorAll(".rail").forEach(rail => {
  let at = 0, lock = 0;
  const stepPx = () => (rail.querySelector(".item")?.offsetWidth || rail.clientWidth) + (parseFloat(getComputedStyle(rail).columnGap) || 16);
  rail.addEventListener("scroll", () => { const i = Math.round(rail.scrollLeft / stepPx()); if (i !== at) { at = i; bumpMotif(); } }, { passive: true });
  rail.addEventListener("wheel", e => {
    if (Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;
    const dir = Math.sign(e.deltaY), max = rail.scrollWidth - rail.clientWidth;
    if (max <= 0 || (dir < 0 && rail.scrollLeft <= 0) || (dir > 0 && rail.scrollLeft >= max - 1)) return;
    e.preventDefault();
    const now = performance.now();
    if (now < lock) return;
    lock = now + 400;
    rail.scrollBy({ left: dir * stepPx(), behavior: reduce ? "auto" : "smooth" });
  }, { passive: false });
});

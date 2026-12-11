// The home page: the keychain (tap to open, tap a tag to go to its page), the "Everything, in one thread" list,
// and the red thread drawn through the keychain's ring, past the name and down the list.
import { $, esc, reduce, store, visible, onData, onRoute, onEscape, go } from "../shared/core.js";

const keys = $("keys");
function setKeys(open) {
  keys.dataset.open = open;
  const hint = $("keysHint");
  if (hint) hint.textContent = open ? "pick a tag" : "tap the keychain";
}
$("clasp").addEventListener("click", () => setKeys(keys.dataset.open !== "true"));
keys.querySelectorAll(".tag").forEach(t => t.addEventListener("click", e => {
  e.stopPropagation();
  if (keys.dataset.open !== "true") setKeys(true);
  else location.hash = t.dataset.go;
}));
document.addEventListener("click", e => { if (keys.dataset.open === "true" && !keys.contains(e.target)) setKeys(false); });
onRoute(route => { if (route === "home") setKeys(false); });
onEscape(() => { setKeys(false); return true; }, 0);
$("year").textContent = new Date().getFullYear();

/* ---- Everything, in one thread: every painting, piece and write-up in one curved, scrolling list ---- */
const arc = $("arc");
let all = [], arcItems = [];
onData(() => {
  all = [
    ...visible(store.art).map(a => ({ title: a.title, route: "art", domId: "art-" + a.id })),
    ...visible(store.wardrobe).map(c => ({ title: c.title, route: "wardrobe", domId: "wardrobe-" + c.id })),
    ...visible(store.writing).filter(w => w.page === "devlog").map(d => ({ title: d.title, route: "devlog", domId: "writing-" + d.id })),
    ...visible(store.writing).filter(w => w.page !== "devlog").map(r => ({ title: r.title, route: "research", domId: "writing-" + r.id })),
  ];
  arc.innerHTML = all.map((x, i) => `<button data-i="${i}">${esc(x.title)}<small>${esc(x.route)}</small></button>`).join("");
  arcItems = [...arc.children];
  bend();
});
// How far right an item sits at distance d from the middle of the list (the red thread follows the same curve).
const arcBend = (d, R) => (R - Math.sqrt(R * R - d * d)) * 1.3;
function bend() {
  const box = arc.getBoundingClientRect(), mid = box.top + box.height / 2, R = box.height * 0.9;
  let best = null, bestD = Infinity;
  for (const el of arcItems) {
    const r = el.getBoundingClientRect(), dy = r.top + r.height / 2 - mid, d = Math.min(Math.abs(dy), R - 1);
    if (!reduce) el.style.transform = `translateX(${arcBend(d, R).toFixed(1)}px) rotate(${(dy / R * 22).toFixed(2)}deg)`;
    if (Math.abs(dy) < bestD) { bestD = Math.abs(dy); best = el; }
  }
  arcItems.forEach(el => el.classList.toggle("on", el === best));
  if (best) $("idxNow").textContent = `${arcItems.indexOf(best) + 1} / ${arcItems.length} · ${all[best.dataset.i].route}`;
}
let arcRaf = 0;
arc.addEventListener("scroll", () => { cancelAnimationFrame(arcRaf); arcRaf = requestAnimationFrame(bend); });
const arcRO = new ResizeObserver(bend);
arcRO.observe(arc);
arc.addEventListener("keydown", e => {
  if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
  e.preventDefault();
  const i = arcItems.findIndex(el => el.classList.contains("on"));
  arcItems[Math.max(0, Math.min(arcItems.length - 1, i + (e.key === "ArrowDown" ? 1 : -1)))]?.scrollIntoView({ block: "center", behavior: reduce ? "auto" : "smooth" });
});
arc.addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return;
  const x = all[b.dataset.i];
  history.pushState(null, "", "#" + x.route);
  go(x.route, x.domId);
});

// The red thread on the home page: a still drawing, measured from the layout and redrawn when it changes.
// It runs through the middle of the keychain's ring, makes two cursive curls, drops past the name,
// then follows the curve of the "one thread" list and ends in a knot above the footer.
const home = $("v-home"), threadBack = $("threadBack"), threadFront = $("threadFront");
const lerp = (a, b, t) => a + (b - a) * t;
function catmullRom(P) {
  // A smooth (centripetal Catmull–Rom) curve through every point, as cubic Bézier segments.
  const len = (a, b) => Math.max(1e-3, Math.hypot(b[0] - a[0], b[1] - a[1]) ** .5);
  return P.slice(0, -1).map((p1, i) => {
    const p2 = P[i + 1];
    const p0 = P[i - 1] || [2 * p1[0] - p2[0], 2 * p1[1] - p2[1]];
    const p3 = P[i + 2] || [2 * p2[0] - p1[0], 2 * p2[1] - p1[1]];
    const a = len(p0, p1), b = len(p1, p2), c = len(p2, p3);
    const c1 = [0, 1].map(k => (a * a * p2[k] - b * b * p0[k] + (2 * a * a + 3 * a * b + b * b) * p1[k]) / (3 * a * (a + b)));
    const c2 = [0, 1].map(k => (c * c * p1[k] - b * b * p3[k] + (2 * c * c + 3 * c * b + b * b) * p2[k]) / (3 * c * (c + b)));
    return [p1, c1, c2, p2];
  });
}
function drawThread() {
  const W = home.clientWidth, H = home.offsetHeight;
  if (home.hidden || !W || !H) return;
  const pos = el => {
    let l = 0, t = 0;
    for (let e = el; e && e !== home; e = e.offsetParent) { l += e.offsetLeft; t += e.offsetTop; }
    return { l, t, r: l + el.offsetWidth, b: t + el.offsetHeight, w: el.offsetWidth, h: el.offsetHeight };
  };
  const q = sel => { const el = home.querySelector(sel); return el && pos(el); };
  // lede: the intro line beside the name, if there is one.
  const hf = q(".hero-foot"), h1 = q(".hero h1"), lede = q(".hero-foot > p"), hero = q(".hero"), idx = q(".idx-text"), A = pos(arc), foot = q(".foot");

  // The keychain scales and swings around its transform-origin, so that point is where the layout put it.
  const ks = getComputedStyle(keys), s = parseFloat(ks.scale) || 1;
  const [ox, oy] = ks.transformOrigin.split(" ").map(parseFloat);
  const [tx = 0, ty = 0] = ks.translate === "none" ? [] : ks.translate.split(" ").map(parseFloat);
  const kb = pos(keys), px = kb.l + ox + tx, py = kb.t + oy + ty;
  // The ring's sides are 24px either side of that point; 36px below it is the middle of their straight part.
  // The lowest tag tip, open or closed, is about 412px below it.
  const u = kb.w * s, yr = py + 36 * s, keysBottom = py + 412 * s;

  // Where the list's titles sit (see bend), less a 12px gap for the thread.
  const R = A.h * .9, mid = A.t + A.h / 2, sx = A.l + parseFloat(getComputedStyle(arc).paddingLeft) - 12;
  const spine = dy => [sx + (reduce ? 0 : arcBend(Math.min(Math.abs(dy), R - 1), R)), mid + dy];
  // Wide screens: drop just right of the name (and left of the intro, if it sits beside it),
  // straight into the top of the list. Narrow screens (everything stacked): run down the left margin.
  const wide = A.l > idx.r, beside = lede && lede.t < h1.b - 10;
  const xd = !wide ? parseFloat(getComputedStyle(keys.parentElement).paddingLeft) / 2
    : Math.min(Math.max(spine(-A.h / 2)[0] + 36, h1.r + 40), beside ? lede.l - 40 : W - 40);

  const P = [];
  const curl = (x, y, angle, size) => {
    // One cursive loop (a stretch of prolate cycloid), on the upper side of the direction of travel.
    const ca = Math.cos(angle), sa = Math.sin(angle), flip = ca < 0 ? -1 : 1;
    for (let k = 0; k <= 8; k++) {
      const t = Math.PI * (1 + k / 4), X = (.18 * (t - Math.PI) - .5 * Math.sin(t)) * size, Y = flip * (-.5 * Math.cos(t) - .5) * size;
      P.push([x + X * ca - Y * sa, y + X * sa + Y * ca]);
    }
    return P[P.length - 1];
  };
  P.push([-30, yr + .4 * u], [px - .6 * u, yr + .12 * u], [px - .27 * u, yr + .015 * u], [px - 44 * s, yr], [px + 44 * s, yr]);
  curl(px + .26 * u, yr + .02 * u, .44, .2 * u);
  const side = [Math.min(px + .62 * u, W - 28), keysBottom - .02 * u];
  P.push([Math.min(px + .8 * u, W - 18), yr + .42 * u], side);
  const c2 = [lerp(side[0], xd, .22), (keysBottom + hf.t) / 2];
  const end2 = curl(c2[0], c2[1], Math.atan2(hf.t - 16 - c2[1], xd - c2[0]), .17 * u);
  // Reach the drop line before the top of the name block, so it never cuts across the name.
  P.push([lerp(xd, end2[0], .35), hf.t - 40], [xd, hf.t - 4], [xd, hf.t + .45 * hf.h], [xd, hero.b - 20]);
  if (!wide) P.push([xd, hero.b + 20], [xd, idx.b]);
  for (let k = 0; k <= 8; k++) P.push(spine(lerp(wide ? -A.h / 2 : -.38 * A.h, A.h / 2, k / 8)));
  const last = P[P.length - 1], gap = foot.t - A.b;
  P.push([last[0] + 10, A.b + .3 * gap], [last[0] + 34, foot.t - Math.max(12, .22 * gap)]);

  // One plain red line, ending in a knot.
  const tw = W < 600 ? 3.75 : 4.5, f = n => n.toFixed(1), [ex, ey] = P[P.length - 1];
  const d = catmullRom(P).map(([a, b, c, e], i) => (i ? "" : `M${f(a[0])} ${f(a[1])}`) + `C${f(b[0])} ${f(b[1])} ${f(c[0])} ${f(c[1])} ${f(e[0])} ${f(e[1])}`).join("");
  const art = `<path class="s" d="${d}"/><circle class="k" cx="${f(ex)}" cy="${f(ey)}" r="${f(tw * 1.6)}"/>`;
  for (const svg of [threadBack, threadFront]) {
    svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
    svg.setAttribute("width", W);
    svg.setAttribute("height", H);
    svg.style.setProperty("--tw", tw + "px");
  }
  threadBack.innerHTML = art;
  // Over the ring's left side, under its right: the front copy only shows around that one crossing.
  threadFront.innerHTML = `<mask id="threadMask" maskUnits="userSpaceOnUse" x="0" y="0" width="${W}" height="${H}">`
    + `<circle cx="${f(px - 24 * s)}" cy="${f(yr)}" r="${f(7 * s + 3)}" fill="#fff"/></mask><g mask="url(#threadMask)">${art}</g>`;
}
new ResizeObserver(drawThread).observe(home);
document.fonts?.ready.then(drawThread);

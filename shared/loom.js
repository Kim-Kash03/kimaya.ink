// The pixel loom: a faint 32×32 drawing of an Assamese weaving motif behind the inner pages, which re-weaves itself
// (with a little glitch) into the next motif as you move between pages and items.
import { reduce, onRoute } from "./core.js";

// The motifs are original pixel drawings based on traditional ones: c cream, r red, m mustard, . nothing.
const MOTIFS = {
  gos: [
    "...............rr...............",
    "..............rrrr..............",
    ".............rrrrrr.............",
    "...............cc...............",
    "............r..cc..r............",
    "...........rmr.cc.rmr...........",
    "............rc.cc.cr............",
    "..........r...cccc...r..........",
    ".........rmr...cc...rmr.........",
    "..........rc...cc...cr..........",
    "........r...c..cc..c...r........",
    ".......rmr...c.cc.c...rmr.......",
    "........rc....cccc....cr........",
    "......r...c....cc....c...r......",
    ".....rmr...c...cc...c...rmr.....",
    "......rc....c..cc..c....cr......",
    "........c....c.cc.c....c........",
    ".........c....cccc....c.........",
    "..........c....cc....c..........",
    "...........c...cc...c...........",
    "............c..cc..c............",
    "........rr...c.cc.c...rr........",
    ".......rrcm...cccc...mcrr.......",
    "..r...rrrr.....cc.....rrrr...r..",
    "..rrrrrrrr.....cc.....rrrrrrrr..",
    "...rrrrrr......cc......rrrrrr...",
    ".....m..m......cc......m..m.....",
    "..........mmmmmmmmmmmm..........",
    "...........rrrrrrrrrr...........",
    "..........rcrcrccrcrcr..........",
    "...........rrrrrrrrrr...........",
    "........mmmmmmmmmmmmmmmm........",
  ],
  golButa: [
    "...............mm...............",
    "................................",
    "...........cccccccccc...........",
    ".........ccc........ccc.........",
    ".....m.ccc.....rr.....ccc.m.....",
    "....m.cc....m..rr..m....cc.m....",
    ".....cc....mm.rccr.mm....cc.....",
    "....cc.rr..m..rccr..m..rr.cc....",
    "....c..rrrr...rccr...rrrr..c....",
    "...cc...rcrr..rrrr..rrcr...cc...",
    "...c....rrcrr..rr..rrcrr....c...",
    "..cc..mm.rrcr......rcrr.mm..cc..",
    "..c..mm...rrr......rrr...mm..c..",
    "..c..........rmmmmr..........c..",
    "..c...rrrr...mmccmm...rrrr...c..",
    "m.c.rrcccrr..mccccm..rrcccrr.c.m",
    "m.c.rrcccrr..mccccm..rrcccrr.c.m",
    "..c...rrrr...mmccmm...rrrr...c..",
    "..c..........rmmmmr..........c..",
    "..c..mm...rrr......rrr...mm..c..",
    "..cc..mm.rrcr......rcrr.mm..cc..",
    "...c....rrcrr..rr..rrcrr....c...",
    "...cc...rcrr..rrrr..rrcr...cc...",
    "....c..rrrr...rccr...rrrr..c....",
    "....cc.rr..m..rccr..m..rr.cc....",
    ".....cc....mm.rccr.mm....cc.....",
    "....m.cc....m..rr..m....cc.m....",
    ".....m.ccc.....rr.....ccc.m.....",
    ".........ccc........ccc.........",
    "...........cccccccccc...........",
    "................................",
    "...............mm...............",
  ],
  japi: [
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "...............mm...............",
    "..............mmmm..............",
    "...............mm...............",
    "..............mccm..............",
    ".............mccccm.............",
    "............mccccccm............",
    "...........mccccccccm...........",
    "..........mrrrrrrrrrrm..........",
    ".........mccccccccccccm.........",
    "........mrrrrrrrrrrrrrrm........",
    "......mrrrcrrrcrrcrrrcrrrm......",
    ".....mccrcccrccccccrcccrccm.....",
    "....mrcrrrcrrrcrrcrrrcrrrcrm....",
    "...mrrrrrrrrrrrrrrrrrrrrrrrrm...",
    "..mccccccccccccccccccccccccccm..",
    ".mrrrrrrrrrrrrrrrrrrrrrrrrrrrrm.",
    "mmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmm",
    "..rrrrrrrrrrrrrrrrrrrrrrrrrrrr..",
    "........rrrrrrrrrrrrrrrr........",
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
  ],
  kingkhap: [
    "................................",
    "................................",
    "...............cc...............",
    "...............cc...............",
    "..............c..c..............",
    "..............c..c..............",
    "..........cccc.mm.cccc..........",
    ".......ccc....mrrm....ccc.......",
    ".....cc........mm........cc.....",
    "....c......................c....",
    "...c......mmm......mmm......c...",
    "..c..m...mmmmm....mmmmm...m..c..",
    "..c.mm...mmrrm....mrrmm...mm.c..",
    ".c..r....mmrcrr..rrcrmm....r..c.",
    ".c..r....mmrrrr..rrrrmm....r..c.",
    "c...rrrrrmmmrr....rrmmmrrrrr...c",
    "c...rrrrrrmm........mmrrrrrr...c",
    "c...rrrrrrrr........rrrrrrrr...c",
    "c...rr.r..rr........rr..r.rr...c",
    "c...r..r..r.r......r.r..r..r...c",
    ".c.mm.mm.mm.mm....mm.mm.mm.mm.c.",
    ".c..mmmmmmmmmmmmmmmmmmmmmmmm..c.",
    "..c..........................c..",
    "...cc..........rr..........cc...",
    ".....c........rmmr........c.....",
    "......ccc......rr......ccc......",
    ".........cccccc..cccccc.........",
    "...............mm...............",
    "...............mm...............",
    "...............mm...............",
    "...............mm...............",
    "...............mm...............",
  ],
};

export const loom = document.getElementById("loom");
const ctx = loom.getContext("2d"), N = 32, ORDER = Object.keys(MOTIFS);
const grid = name => MOTIFS[name].map(row => row.padEnd(N, ".").slice(0, N).split(""));
let S = 1, shown = Array.from({ length: N }, () => Array(N).fill(".")), motifAt = -1, morphRaf = 0, lastBump = 0, LC = {};
const loomColours = () => { const cs = getComputedStyle(document.documentElement); LC = Object.fromEntries(["c", "r", "m"].map(k => [k, cs.getPropertyValue("--loom-" + k).trim()])); };
loomColours();
function paint(cells, glitchRows) {
  ctx.clearRect(0, 0, loom.width, loom.height);
  const gap = Math.max(1, Math.round(S * .1)), size = Math.round(S) - gap;
  for (let y = 0; y < N; y++) {
    const dx = glitchRows?.[y] || 0;
    for (let x = 0; x < N; x++) {
      const k = cells[y][x];
      if (k === ".") continue;
      ctx.fillStyle = LC[k] || LC.c;
      ctx.fillRect(Math.round(x * S + dx), Math.round(y * S), size, size);
    }
  }
  if (glitchRows) { ctx.fillStyle = LC.c; ctx.fillRect(0, Math.floor(Math.random() * N) * S + S / 2, loom.width, Math.max(2, S / 6)); }
}
function morphTo(name) {
  const target = grid(name), from = shown.map(r => r.slice());
  cancelAnimationFrame(morphRaf);
  if (reduce) { shown = target; paint(shown); return; }
  const delays = target.map(r => r.map(() => Math.random() * 620)), start = performance.now(), DUR = 860;
  const step = now => {
    const t = now - start, cells = from.map((r, y) => r.map((v, x) => (t > delays[y][x] ? target[y][x] : v)));
    let glitch = null;
    if (t < DUR - 100) {
      glitch = {};
      const bands = 2 + Math.floor(Math.random() * 4);
      for (let b = 0; b < bands; b++) { const y0 = Math.floor(Math.random() * N), h = 1 + Math.floor(Math.random() * 4), dx = (Math.random() - .5) * S * 8; for (let y = y0; y < Math.min(N, y0 + h); y++) glitch[y] = dx; }
    }
    paint(cells, glitch);
    if (t < DUR) morphRaf = requestAnimationFrame(step); else { shown = target; paint(shown); }
  };
  morphRaf = requestAnimationFrame(step);
}
const nextMotif = () => { motifAt = (motifAt + 1) % ORDER.length; morphTo(ORDER[motifAt]); };
function weave(on) {
  loom.classList.toggle("show", on);
  if (on) nextMotif();
}
// Moving to another item re-weaves the motif, at most about once a second.
export function bumpMotif() {
  const now = performance.now();
  if (now - lastBump < 900 || !loom.classList.contains("show")) return;
  lastBump = now;
  nextMotif();
}
new ResizeObserver(() => {
  const px = Math.round(loom.clientWidth * devicePixelRatio);
  if (!px) return;
  loom.width = loom.height = px;
  S = px / N;
  paint(shown);
}).observe(loom);

// The loom drifts a few pixels away from the mouse, so it reads as sitting behind the page.
if (!reduce) {
  const DRIFT = 12;
  let want = { x: 0, y: 0 }, at = { x: 0, y: 0 }, driftRaf = 0;
  const drift = () => {
    at.x += (want.x - at.x) * .06;
    at.y += (want.y - at.y) * .06;
    loom.style.transform = `translate3d(${at.x.toFixed(2)}px, ${at.y.toFixed(2)}px, 0)`;
    driftRaf = Math.abs(want.x - at.x) + Math.abs(want.y - at.y) > .05 ? requestAnimationFrame(drift) : 0;
  };
  addEventListener("pointermove", e => {
    if (e.pointerType !== "mouse") return;
    want = { x: (.5 - e.clientX / innerWidth) * 2 * DRIFT, y: (.5 - e.clientY / innerHeight) * 2 * DRIFT };
    if (!driftRaf) driftRaf = requestAnimationFrame(drift);
  }, { passive: true });
}

// Shown behind the inner pages; not on home, and not behind a piece being read.
onRoute(route => weave(route !== "home" && route !== "read"));

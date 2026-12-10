{
  const EMAIL = "kimkash.official@gmail.com";

  const DEFAULT_VIEWS = [{ zoom: 1 }, { zoom: 2, x: 62, y: 34 }, { zoom: 4, x: 40, y: 64 }];

  const art = [
    { id: "a1", title: "Gamosa Grid", medium: "Acrylic on canvas", size: "40 × 50 cm", price: 6500, type: "Original", palette: ["#a3312b", "#ead6ab", "#0b0a09"], sold: false,
      views: [{ zoom: 1 }, { zoom: 2.5, x: 72, y: 24, note: "Edge" }, { zoom: 5, x: 30, y: 76, note: "Surface" }],
      story: ["A study of the gamosa's red-and-white border: how one thin band of pattern can hold a whole plain field together.", "Built up in layers of acrylic and scraped back between coats, so the surface keeps some of the unevenness of hand-woven cloth. The closer views show the scraped edges."] },
    { id: "a2", title: "River Night", medium: "Gouache on paper", size: "A4", price: 2800, type: "Original", palette: ["#1f3a4a", "#ead6ab", "#c8443b"], sold: false,
      story: ["A river at night in deep blues, with a few warm points of light along the far bank.", "Painted in gouache in a single sitting: soft and wet at the top, drier and sharper along the waterline."] },
    { id: "a3", title: "Loom Study No. 3", medium: "Giclée print, edition of 25", size: "A3", price: 1200, type: "Print", palette: ["#ead6ab", "#a3312b", "#3d2a1e"], sold: false,
      story: ["The third in a series that treats the loom as a drawing machine, with each shape placed the way a weaver counts threads.", "Printed as a giclée on heavy cotton rag paper in an edition of 25, each signed and numbered."] },
    { id: "a4", title: "Tea Garden Fog", medium: "Watercolour", size: "30 × 30 cm", price: 3400, type: "Original", palette: ["#4f6b4a", "#ead6ab", "#a3312b"], sold: true,
      story: ["Rows of tea bushes disappearing into morning fog, kept loose so the paper does most of the work.", "This original has found a home. Prints may follow."] },
  ];

  const clothes = [
    { id: "c1", title: "Red Mekhela Set", detail: "Cotton silk · Size M", condition: "Worn twice", price: 2200, colour: "#a3312b", kind: "drape", sold: false,
      views: [{ zoom: 1 }, { zoom: 2, x: 50, y: 28, note: "Drape" }, { zoom: 4, x: 55, y: 84, note: "Hem" }],
      story: ["A cotton-silk mekhela chador in a deep red, with a woven border along the hem and the edge of the chador.", "Worn twice and stored folded in muslin since. No marks or pulls; the closer views show the border."] },
    { id: "c2", title: "Cream Linen Shirt", detail: "Linen · Size S", condition: "Like new", price: 900, colour: "#ead6ab", kind: "top", sold: false,
      story: ["A relaxed linen shirt in natural cream that gets softer with every wash.", "Like new, worn only a handful of times. Fits a small with room to layer."] },
    { id: "c3", title: "Black Wide Trousers", detail: "Cotton · Waist 28", condition: "Gently used", price: 750, colour: "#4a423b", kind: "bottom", sold: false,
      story: ["High-waisted cotton trousers with a wide, straight leg and deep pockets.", "Gently used, with a little softening at the hem."] },
    { id: "c4", title: "Handloom Stole", detail: "Eri silk · One size", condition: "Like new", price: 1500, colour: "#c79a5a", kind: "drape", sold: true,
      story: ["A light eri silk stole woven on a handloom, warm without any weight.", "Sold, and on its way to a new home."] },
  ];

  const devlog = [
    { id: "d1", date: "2026-11-28", title: "Building this website from scratch", summary: "Why I skipped the templates, how the keychain works, and what I want to add next.", tags: "html · css · js" },
    { id: "d2", date: "2026-11-10", title: "A tiny inventory tracker for my shop", summary: "Keeping art and clothes listings in one file and generating pages from it.", tags: "python · json" },
    { id: "d3", date: "2026-10-22", title: "Drawing motifs as pixel art", summary: "Turning hand sketches of textile patterns into 32 by 32 pixel art.", tags: "pixel art · canvas" },
  ];

  const research = [
    { id: "r1", title: "Pattern as Code: Reading Assamese Weaving Motifs as Algorithms", date: "2026-11", status: "Working paper", abstract: "How repeating textile motifs can be described as simple generative rules, and what that means for preserving them digitally.", notes: "Methods, sources and early sketches will live here as the work develops." },
    { id: "r2", title: "Second-hand Fashion and Small Online Shops in Northeast India", date: "2026-09", status: "Notes", abstract: "Field notes on how independent sellers use social media to resell clothing, and the trust signals buyers look for.", notes: "Interview summaries and data to be added." },
  ];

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

  const ROUTES = ["home", "art", "wardrobe", "devlog", "research", "about"];
  const $ = id => document.getElementById(id);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const inr = n => "₹" + Number(n).toLocaleString("en-IN");
  const fmtDate = d => { const [y, m, day] = d.split("-").map(Number); return new Date(y, m - 1, day || 1).toLocaleDateString("en-IN", day ? { day: "numeric", month: "short", year: "numeric" } : { month: "short", year: "numeric" }); };
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  function artSVG(p, seed) {
    const [a, b, c] = p.palette.map(esc);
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
  const clothSVG = p => `<svg viewBox="0 0 320 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="320" height="400" fill="#1d1916"/><g fill="${esc(p.colour)}">${garments[p.kind] || garments.top}</g><path d="M60 370 H260" stroke="#ead6ab" stroke-opacity=".25" stroke-dasharray="4 6"/></svg>`;

  const picHTML = (p, kind, photo) => photo ? `<img src="${esc(photo)}" alt="${esc(p.title)}" loading="lazy">` : kind === "art" ? artSVG(p, art.indexOf(p) + 1) : clothSVG(p);

  const artTypes = ["All", ...new Set(art.map(a => a.type))];
  let artFilter = "All";
  const card = (p, img, metaHTML, kind) => `
    <article class="item${p.sold ? " sold" : ""}" id="${esc(p.id)}" data-kind="${kind}"><button class="pic" aria-label="View ${esc(p.title)} full screen">${img}</button>
      <div class="body2"><h3>${esc(p.title)}</h3>${metaHTML}
        <div class="price"><b>${inr(p.price)}</b>${p.sold ? `<span class="badge">Sold</span>` : `<button class="btn" data-buy="${kind}:${esc(p.id)}">Buy</button>`}</div>
      </div></article>`;
  function renderArt() {
    $("artFilters").innerHTML = artTypes.map(t => `<button class="chip" aria-pressed="${t === artFilter}" data-t="${esc(t)}">${esc(t)}</button>`).join("");
    $("artGrid").innerHTML = art.filter(a => artFilter === "All" || a.type === artFilter)
      .map(a => card(a, picHTML(a, "art", a.photo), `<span class="meta">${esc(a.medium)} · ${esc(a.size)}</span>`, "art")).join("");
  }
  $("artFilters").addEventListener("click", e => { const b = e.target.closest("button"); if (b) { artFilter = b.dataset.t; renderArt(); } });

  function renderClothes() {
    const list = clothes.filter(c => !($("hideSold").checked && c.sold));
    $("clothGrid").innerHTML = list.length
      ? list.map(c => card(c, picHTML(c, "cloth", c.photo), `<span class="meta">${esc(c.detail)}</span><span class="meta">Condition: ${esc(c.condition)}</span>`, "cloth")).join("")
      : `<p class="empty">Everything has found a new home. New pieces coming soon.</p>`;
  }
  $("hideSold").addEventListener("change", renderClothes);

  $("devPosts").innerHTML = devlog.map(d => `<li id="${esc(d.id)}"><time datetime="${esc(d.date)}">${esc(fmtDate(d.date))}</time>
    <div><h3>${esc(d.title)}</h3><p>${esc(d.summary)}</p></div><span class="tags">${esc(d.tags)}</span></li>`).join("");
  $("papers").innerHTML = research.map(r => `<article class="paper" id="${esc(r.id)}"><p class="meta">${esc(r.status)} · ${esc(fmtDate(r.date))}</p>
    <h3>${esc(r.title)}</h3><p>${esc(r.abstract)}</p><details><summary>Notes</summary><p class="muted">${esc(r.notes)}</p></details></article>`).join("");

  const loom = $("loom"), ctx = loom.getContext("2d"), N = 32, ORDER = Object.keys(MOTIFS);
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
  function bumpMotif() {
    const now = performance.now();
    if (now - lastBump < 900 || !loom.classList.contains("show")) return;
    lastBump = now;
    nextMotif();
  }
  const loomRO = new ResizeObserver(() => {
    const px = Math.round(loom.clientWidth * devicePixelRatio);
    if (!px) return;
    loom.width = loom.height = px;
    S = px / N;
    paint(shown);
  });
  loomRO.observe(loom);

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

  let current = null;
  function go(route, focusId) {
    if (!ROUTES.includes(route)) route = "home";
    if (route !== current) {
      document.querySelectorAll(".view").forEach(v => (v.hidden = v.dataset.view !== route));
      document.querySelectorAll(".nav nav a").forEach(a => (a.hash === "#" + route ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current")));
      weave(route !== "home");
      $("corners").hidden = route === "home";
      $("pageNo").textContent = `${String(ROUTES.indexOf(route)).padStart(2, "0")} / 05`;
      document.body.classList.toggle("locked", route !== "home");
      if (!peek.hidden) hidePeek();
      if (current !== null) window.scrollTo(0, 0);
      if (route === "home") setKeys(false);
      current = route;
    }
    if (focusId) {
      const t = $(focusId);
      if (t) { t.scrollIntoView({ block: "nearest", inline: "start", behavior: reduce ? "auto" : "smooth" }); t.classList.add("flash"); setTimeout(() => t.classList.remove("flash"), 1600); }
    }
    $("links").classList.remove("open"); $("menuBtn").setAttribute("aria-expanded", "false");
  }
  addEventListener("hashchange", () => go(location.hash.slice(1)));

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

  const all = [
    ...art.map(a => ({ id: a.id, title: a.title, route: "art" })),
    ...clothes.map(c => ({ id: c.id, title: c.title, route: "wardrobe" })),
    ...devlog.map(d => ({ id: d.id, title: d.title, route: "devlog" })),
    ...research.map(r => ({ id: r.id, title: r.title, route: "research" })),
  ];
  const arc = $("arc");
  arc.innerHTML = all.map((x, i) => `<button data-i="${i}">${esc(x.title)}<small>${esc(x.route)}</small></button>`).join("");
  const arcItems = [...arc.children];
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
    arcItems[Math.max(0, Math.min(arcItems.length - 1, i + (e.key === "ArrowDown" ? 1 : -1)))].scrollIntoView({ block: "center", behavior: reduce ? "auto" : "smooth" });
  });
  arc.addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    const x = all[b.dataset.i];
    if (x.route === "art" && artFilter !== "All") { artFilter = "All"; renderArt(); }
    if (x.route === "wardrobe" && $("hideSold").checked) { $("hideSold").checked = false; renderClothes(); }
    history.pushState(null, "", "#" + x.route);
    go(x.route, x.id);
  });

  // The red thread on the home page: a still drawing, measured from the layout and redrawn when it changes.
  // It runs through the middle of the keychain's ring, makes two cursive curls, goes under the woven border,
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
    const q = sel => pos(home.querySelector(sel));
    const hf = q(".hero-foot"), h1 = q(".hero h1"), lede = q(".hero-foot > p"), band = q(".border"), idx = q(".idx-text"), A = pos(arc), foot = q(".foot");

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
    // Wide screens: drop between the name and the intro, straight into the top of the list beside it.
    // Narrow screens (everything stacked): run down the left margin instead.
    const wide = A.l > idx.r, beside = lede.t < h1.b - 10;
    const xd = !wide ? parseFloat(getComputedStyle(keys.parentElement).paddingLeft) / 2
      : beside ? Math.min(Math.max(spine(-A.h / 2)[0] + 36, h1.r + 40), lede.l - 40) : spine(-A.h / 2)[0] + 36;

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
    // Reach the drop line before the top of the name block, so it never cuts across the pill.
    P.push([lerp(xd, end2[0], .35), hf.t - 40], [xd, hf.t - 4], [xd, hf.t + .45 * hf.h], [xd, band.t - 20], [xd, band.b + 20]);
    if (!wide) P.push([xd, idx.b]);
    for (let k = 0; k <= 8; k++) P.push(spine(lerp(wide ? -A.h / 2 : -.38 * A.h, A.h / 2, k / 8)));
    const last = P[P.length - 1], gap = foot.t - A.b;
    P.push([last[0] + 10, A.b + .3 * gap], [last[0] + 34, foot.t - Math.max(12, .22 * gap)]);

    // Each piece gets a page-coloured edge drawn first, so wherever the thread crosses itself
    // the later piece reads as lying on top.
    const tw = W < 600 ? 2 : 2.5, f = n => n.toFixed(1), [ex, ey] = P[P.length - 1];
    const art = catmullRom(P).map(([a, b, c, d]) => {
      const dd = `M${f(a[0])} ${f(a[1])}C${f(b[0])} ${f(b[1])} ${f(c[0])} ${f(c[1])} ${f(d[0])} ${f(d[1])}`;
      return `<path class="h" d="${dd}"/><path class="s" d="${dd}"/>`;
    }).join("") + `<circle class="kh" cx="${f(ex)}" cy="${f(ey)}" r="${f(tw * 1.6 + 2)}"/><circle class="k" cx="${f(ex)}" cy="${f(ey)}" r="${f(tw * 1.6)}"/>`;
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

  // The name lights up in dot-matrix letters, then each letter pops into comic lettering.
  // Pointing at it (or tapping it) turns it back into dots for a moment.
  const nameEl = $("name"), NAME = nameEl.textContent.trim(), TILT = [-3, 2.5, -1.5, 3, -2.5, 1.5];
  nameEl.innerHTML = `<span class="sr-only">${esc(NAME)}</span><span class="word" aria-hidden="true">${[...NAME].map((ch, i) =>
    `<span class="ch" style="--i:${i};--r:${TILT[i % TILT.length]}deg"><span class="d">${esc(ch)}</span><span class="c">${esc(ch)}</span></span>`).join("")}</span>`;
  const chs = [...nameEl.querySelectorAll(".ch")];
  function sizeName() {
    // Widths in em, so they scale with the heading. The dots are shrunk to make both words equally wide,
    // so the intro beside the name and the thread never move.
    nameEl.style.setProperty("--dk", 1);
    const em = parseFloat(getComputedStyle(nameEl).fontSize);
    const wd = chs.map(c => c.firstChild.offsetWidth), wc = chs.map(c => c.lastChild.offsetWidth);
    const k = wc.reduce((a, b) => a + b) / wd.reduce((a, b) => a + b);
    nameEl.style.setProperty("--dk", k.toFixed(3));
    chs.forEach((c, i) => { c.style.setProperty("--wd", (wd[i] * k / em).toFixed(3) + "em"); c.style.setProperty("--wc", (wc[i] / em).toFixed(3) + "em"); });
  }
  let nameTimer = 0;
  const toComic = on => { if (nameEl.classList.contains("lit")) nameEl.classList.toggle("comic", on); };
  const fontsIn = Promise.all([document.fonts.load("600 1em Array"), document.fonts.load("1em Comico")]).catch(() => {});
  Promise.race([fontsIn, new Promise(r => setTimeout(r, 3000))]).then(() => {
    sizeName();
    nameEl.classList.add("lit");
    if (reduce) nameEl.classList.add("comic");
    else nameTimer = setTimeout(() => toComic(!nameEl.matches(":hover")), 1500);
    drawThread();
  });
  nameEl.addEventListener("pointerenter", e => { if (e.pointerType === "mouse") { clearTimeout(nameTimer); toComic(false); } });
  nameEl.addEventListener("pointerleave", e => { if (e.pointerType === "mouse") toComic(true); });
  nameEl.addEventListener("click", () => {
    if (!matchMedia("(hover: none)").matches) return;
    clearTimeout(nameTimer);
    toComic(false);
    nameTimer = setTimeout(() => toComic(true), 1400);
  });

  const peek = $("peek"), track = $("peekTrack"), stage = $("peekPic"), story = $("peekStory");
  let peekList = [], peekAt = 0, peekItem = null, peekKind = "art", peekViews = [], peekSrc, zoomRaf = 0, aim = null, org = null;
  const frame = document.querySelector(".peek-frame");
  const findItem = (kind, id) => (kind === "art" ? art : clothes).find(x => x.id === id);
  const fmtZoom = z => `${Math.round(z * 10) / 10}×`;
  const viewsOf = p => (p.views?.length ? p.views : DEFAULT_VIEWS).map(v => ({ zoom: v.zoom || 1, x: v.x ?? 50, y: v.y ?? 50, note: v.note || "", photo: v.photo || p.photo || "" }));
  function zoomFrame() {
    const n = peekViews.length, span = track.offsetHeight - peek.clientHeight;
    const t = n > 1 && span > 0 ? Math.min(1, Math.max(0, peek.scrollTop / span)) * (n - 1) : 0;
    const i = Math.min(n - 1, Math.floor(t)), f = t - i, a = peekViews[i], b = peekViews[Math.min(n - 1, i + 1)];
    const same = a.photo === b.photo, v = same || f < .5 ? a : b;
    if (v.photo !== peekSrc) { peekSrc = v.photo; stage.innerHTML = picHTML(peekItem, peekKind, v.photo); }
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
    peekItem = findItem(peekKind, el.id);
    const p = peekItem, words = p.story || [];
    peekViews = viewsOf(p);
    peekSrc = undefined;
    aim = org = null;
    track.style.setProperty("--steps", peekViews.length);
    $("peekCount").textContent = `${peekAt + 1} / ${peekList.length} · ${peekKind === "art" ? "Art" : "Wardrobe"}`;
    $("peekTitle").textContent = p.title;
    $("peekMeta").textContent = peekKind === "art" ? `${p.medium} · ${p.size} · ${p.type}` : `${p.detail} · Condition: ${p.condition}`;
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
    $("corners").before(loom);
  }
  function closePeek() {
    hidePeek();
    const el = peekList[peekAt];
    if (!el) return;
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

  const modeQuery = matchMedia("(prefers-color-scheme: light)");
  const savedMode = () => { try { return localStorage.getItem("kimaya-mode"); } catch { return null; } };
  function setMode(mode, save) {
    document.documentElement.dataset.mode = mode;
    document.querySelectorAll(".mode button").forEach(b => b.setAttribute("aria-pressed", b.dataset.mode === mode));
    if (save) { try { localStorage.setItem("kimaya-mode", mode); } catch {} }
    loomColours();
    if (loom.classList.contains("show") && !reduce) { lastBump = 0; bumpMotif(); } else paint(shown);
  }
  document.querySelector(".mode").addEventListener("click", e => { const b = e.target.closest("button"); if (b) setMode(b.dataset.mode, true); });
  modeQuery.addEventListener("change", () => { if (!savedMode()) setMode(modeQuery.matches ? "day" : "night", false); });
  setMode(savedMode() || (modeQuery.matches ? "day" : "night"), false);

  const sheet = $("sheet");
  let lastFocus = null;
  function openSheet(kind, id) {
    const p = (kind === "art" ? art : clothes).find(x => x.id === id);
    if (!p) return;
    lastFocus = document.activeElement;
    $("sheetKind").textContent = kind === "art" ? "Art enquiry" : "Wardrobe enquiry";
    $("sheetTitle").textContent = p.title;
    $("sheetMeta").textContent = `${kind === "art" ? p.medium + " · " + p.size : p.detail + " · " + p.condition} · ${inr(p.price)}`;
    const msg = `Hi Kimaya, I'd like to buy "${p.title}" (${inr(p.price)}). Is it still available?`;
    $("sheetMsg").value = msg;
    $("mailBtn").href = `mailto:${EMAIL}?subject=${encodeURIComponent("Buying: " + p.title)}&body=${encodeURIComponent(msg)}`;
    $("copyStatus").textContent = "";
    sheet.hidden = false;
    $("sheetClose").focus();
  }
  const closeSheet = () => { sheet.hidden = true; lastFocus?.focus(); };
  document.addEventListener("click", e => { const b = e.target.closest("[data-buy]"); if (b) { const [k, id] = b.dataset.buy.split(":"); openSheet(k, id); } });
  $("sheetClose").addEventListener("click", closeSheet);
  sheet.addEventListener("click", e => { if (e.target === sheet) closeSheet(); });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape") { if (!sheet.hidden) closeSheet(); else if (!peek.hidden) closePeek(); else setKeys(false); }
    else if (!peek.hidden && sheet.hidden && (e.key === "ArrowLeft" || e.key === "ArrowRight")) { e.preventDefault(); stepPeek(e.key === "ArrowRight" ? 1 : -1); }
  });
  $("copyBtn").addEventListener("click", async () => {
    try { await navigator.clipboard.writeText($("sheetMsg").value); $("copyStatus").textContent = "Copied. Paste it in an email or DM."; }
    catch { $("sheetMsg").select(); $("copyStatus").textContent = "Select the text above and copy it."; }
  });

  $("menuBtn").addEventListener("click", () => $("menuBtn").setAttribute("aria-expanded", $("links").classList.toggle("open")));

  // "Available now" pill above the name, counted from the listings at the top of this file.
  const inStock = [["art", art], ["wardrobe", clothes]].map(([route, list]) => [route, list.filter(x => !x.sold).length]).filter(([, n]) => n);
  $("status").innerHTML = inStock.length
    ? `<i aria-hidden="true"></i>Available now${inStock.map(([route, n]) => `<span aria-hidden="true">·</span><a href="#${route}">${n} ${route}</a>`).join("")}`
    : `<i class="off" aria-hidden="true"></i>Everything has found a home · new pieces soon`;

  renderArt();
  renderClothes();
  $("year").textContent = new Date().getFullYear();
  go(location.hash.slice(1) || "home");
}

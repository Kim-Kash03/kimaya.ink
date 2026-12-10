{
  const EMAIL = "kimkash.official@gmail.com";

  const art = [
    { id: "a1", title: "Gamosa Grid", medium: "Acrylic on canvas", size: "40 × 50 cm", price: 6500, type: "Original", palette: ["#a3312b", "#ead6ab", "#0b0a09"], sold: false },
    { id: "a2", title: "River Night", medium: "Gouache on paper", size: "A4", price: 2800, type: "Original", palette: ["#1f3a4a", "#ead6ab", "#c8443b"], sold: false },
    { id: "a3", title: "Loom Study No. 3", medium: "Giclée print, edition of 25", size: "A3", price: 1200, type: "Print", palette: ["#ead6ab", "#a3312b", "#3d2a1e"], sold: false },
    { id: "a4", title: "Tea Garden Fog", medium: "Watercolour", size: "30 × 30 cm", price: 3400, type: "Original", palette: ["#4f6b4a", "#ead6ab", "#a3312b"], sold: true },
  ];

  const clothes = [
    { id: "c1", title: "Red Mekhela Set", detail: "Cotton silk · Size M", condition: "Worn twice", price: 2200, colour: "#a3312b", kind: "drape", sold: false },
    { id: "c2", title: "Cream Linen Shirt", detail: "Linen · Size S", condition: "Like new", price: 900, colour: "#ead6ab", kind: "top", sold: false },
    { id: "c3", title: "Black Wide Trousers", detail: "Cotton · Waist 28", condition: "Gently used", price: 750, colour: "#4a423b", kind: "bottom", sold: false },
    { id: "c4", title: "Handloom Stole", detail: "Eri silk · One size", condition: "Like new", price: 1500, colour: "#c79a5a", kind: "drape", sold: true },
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

  const LOOM_COL = { c: "#ead6ab", r: "#c8443b", m: "#c79a5a" };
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
      .map((a, i) => card(a, artSVG(a, i + 1), `<span class="meta">${esc(a.medium)} · ${esc(a.size)}</span>`, "art")).join("");
  }
  $("artFilters").addEventListener("click", e => { const b = e.target.closest("button"); if (b) { artFilter = b.dataset.t; renderArt(); } });

  function renderClothes() {
    const list = clothes.filter(c => !($("hideSold").checked && c.sold));
    $("clothGrid").innerHTML = list.length
      ? list.map(c => card(c, clothSVG(c), `<span class="meta">${esc(c.detail)}</span><span class="meta">Condition: ${esc(c.condition)}</span>`, "cloth")).join("")
      : `<p class="empty">Everything has found a new home. New pieces coming soon.</p>`;
  }
  $("hideSold").addEventListener("change", renderClothes);

  $("devPosts").innerHTML = devlog.map(d => `<li id="${esc(d.id)}"><time datetime="${esc(d.date)}">${esc(fmtDate(d.date))}</time>
    <div><h3>${esc(d.title)}</h3><p>${esc(d.summary)}</p></div><span class="tags">${esc(d.tags)}</span></li>`).join("");
  $("papers").innerHTML = research.map(r => `<article class="paper" id="${esc(r.id)}"><p class="meta">${esc(r.status)} · ${esc(fmtDate(r.date))}</p>
    <h3>${esc(r.title)}</h3><p>${esc(r.abstract)}</p><details><summary>Notes</summary><p class="muted">${esc(r.notes)}</p></details></article>`).join("");

  const loom = $("loom"), ctx = loom.getContext("2d"), N = 32, ORDER = Object.keys(MOTIFS), CYCLE = 6000;
  const grid = name => MOTIFS[name].map(row => row.padEnd(N, ".").slice(0, N).split(""));
  let S = 1, shown = Array.from({ length: N }, () => Array(N).fill(".")), motifAt = -1, morphRaf = 0, cycleTimer = 0;
  function paint(cells, glitchRows) {
    ctx.clearRect(0, 0, loom.width, loom.height);
    const gap = Math.max(1, Math.round(S * .1)), size = Math.round(S) - gap;
    for (let y = 0; y < N; y++) {
      const dx = glitchRows?.[y] || 0;
      for (let x = 0; x < N; x++) {
        const k = cells[y][x];
        if (k === ".") continue;
        ctx.fillStyle = LOOM_COL[k] || LOOM_COL.c;
        ctx.fillRect(Math.round(x * S + dx), Math.round(y * S), size, size);
      }
    }
    if (glitchRows) { ctx.fillStyle = LOOM_COL.c; ctx.fillRect(0, Math.floor(Math.random() * N) * S + S / 2, loom.width, Math.max(2, S / 6)); }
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
    clearInterval(cycleTimer);
    loom.classList.toggle("show", on);
    if (!on) return;
    nextMotif();
    if (!reduce) cycleTimer = setInterval(() => { if (!document.hidden) nextMotif(); }, CYCLE);
  }
  const loomRO = new ResizeObserver(() => {
    const px = Math.round(loom.clientWidth * devicePixelRatio);
    if (!px) return;
    loom.width = loom.height = px;
    S = px / N;
    paint(shown);
  });
  loomRO.observe(loom);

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
      $("peek").hidden = true;
      document.body.classList.remove("peeking");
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
  function bend() {
    const box = arc.getBoundingClientRect(), mid = box.top + box.height / 2, R = box.height * 0.9;
    let best = null, bestD = Infinity;
    for (const el of arcItems) {
      const r = el.getBoundingClientRect(), dy = r.top + r.height / 2 - mid, d = Math.min(Math.abs(dy), R - 1);
      if (!reduce) el.style.transform = `translateX(${((R - Math.sqrt(R * R - d * d)) * 1.3).toFixed(1)}px) rotate(${(dy / R * 22).toFixed(2)}deg)`;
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

  const peek = $("peek");
  let peekList = [], peekAt = 0;
  const findItem = (kind, id) => (kind === "art" ? art : clothes).find(x => x.id === id);
  function showPeek() {
    const el = peekList[peekAt], kind = el.dataset.kind, p = findItem(kind, el.id);
    $("peekPic").innerHTML = el.querySelector(".pic").innerHTML;
    $("peekCount").textContent = `${peekAt + 1} / ${peekList.length} · ${kind === "art" ? "Art" : "Wardrobe"}`;
    $("peekTitle").textContent = p.title;
    $("peekMeta").textContent = kind === "art" ? `${p.medium} · ${p.size} · ${p.type}` : `${p.detail} · Condition: ${p.condition}`;
    $("peekPrice").innerHTML = `<b>${inr(p.price)}</b>${p.sold ? `<span class="badge">Sold</span>` : `<button class="btn" data-buy="${kind}:${esc(p.id)}">Buy</button>`}`;
    $("peekPrev").hidden = $("peekNext").hidden = peekList.length < 2;
  }
  function openPeek(item) {
    peekList = [...item.parentElement.querySelectorAll(".item")];
    peekAt = peekList.indexOf(item);
    showPeek();
    peek.hidden = false;
    document.body.classList.add("peeking");
    $("peekClose").focus();
  }
  function closePeek() {
    peek.hidden = true;
    document.body.classList.remove("peeking");
    const el = peekList[peekAt];
    if (!el) return;
    el.scrollIntoView({ block: "nearest", inline: "nearest", behavior: reduce ? "auto" : "smooth" });
    el.querySelector(".pic").focus({ preventScroll: true });
  }
  const stepPeek = d => { peekAt = (peekAt + d + peekList.length) % peekList.length; showPeek(); };
  document.addEventListener("click", e => {
    const item = e.target.closest(".rail .item");
    if (item && !e.target.closest("[data-buy]")) openPeek(item);
  });
  $("peekClose").addEventListener("click", closePeek);
  $("peekPrev").addEventListener("click", () => stepPeek(-1));
  $("peekNext").addEventListener("click", () => stepPeek(1));
  peek.addEventListener("click", e => { if (e.target === peek || e.target.classList.contains("peek-card")) closePeek(); });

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

  renderArt();
  renderClothes();
  $("year").textContent = new Date().getFullYear();
  go(location.hash.slice(1) || "home");
}

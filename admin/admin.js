// Admin mode: edit the site from the site. Open kimaya.ink/#admin (or kimaya.ink/admin/) and sign in with your
// GitHub token; every page then shows Add, Edit and Delete buttons, and a bar at the bottom with what's happening.
// Each change is published by itself a moment after you make it, as one commit on main; GitHub Pages rebuilds
// the site, and visitors see it about a minute later. You see it straight away.
//
// The token is kept in this browser only (localStorage, or sessionStorage if you untick "Keep me signed in"),
// and only ever sent to api.github.com (see github.js). This file is only loaded for someone who signs in.
import { $, esc, store, setData, go, localTexts, TOKEN_KEY } from "../shared/core.js";
import { connect, gitSha, REPO } from "./github.js";
import { openEditor } from "./forms.js";
import { textPath } from "../writing/writing.js";

const DATA = { art: "data/art.json", wardrobe: "data/wardrobe.json", writing: "data/writing.json" };
const NOUN = { art: "painting", wardrobe: "wardrobe piece", writing: "write-up" };
const ROUTE = { art: "art", wardrobe: "wardrobe" };
const TOKEN_PAGE = `https://github.com/settings/personal-access-tokens/new?name=${encodeURIComponent("kimaya.ink admin")}`
  + `&description=${encodeURIComponent("Edit kimaya.ink from the site")}&target_name=${REPO.split("/")[0]}&expires_in=366&contents=write`;

let gh = null, started = false;
const known = new Map();     // each data file → its sha on GitHub when last seen (null if it isn't there yet)
let onGitHub = new Map();    // every file on GitHub → sha, as of the last look
const claimed = new Set();   // every file name given out this visit, so two pictures never get the same one
const texts = new Map();     // write-up id → its text, once loaded or saved
// Changes waiting to be published.
const queue = { files: new Map(), remove: new Set(), dirty: new Set(), notes: [] };
let timer = 0, busy = false, again = false;

const token = {
  get() { try { return localStorage.getItem(TOKEN_KEY) || sessionStorage.getItem(TOKEN_KEY); } catch { return null; } },
  set(value, remember) { try { (remember ? localStorage : sessionStorage).setItem(TOKEN_KEY, value); } catch {} },
  clear() { try { localStorage.removeItem(TOKEN_KEY); sessionStorage.removeItem(TOKEN_KEY); } catch {} },
};

export async function start(asked) {
  if (!started) {
    started = true;
    const css = document.createElement("link");
    css.rel = "stylesheet"; css.href = new URL("admin.css", import.meta.url).href;
    document.head.append(css);
    document.addEventListener("click", onClick, true);
    addEventListener("beforeunload", e => { if (busy || waiting()) { e.preventDefault(); e.returnValue = ""; } });
  }
  if (gh) { if (asked) status("You're already in admin mode", "done"); return; }
  const saved = token.get();
  if (saved) begin(saved);
  else signIn();
}

/* ---- Signing in ---- */
function signIn(message = "") {
  if ($("adSign")) return;
  const sheet = document.createElement("div");
  sheet.className = "ad-sheet"; sheet.id = "adSign";
  sheet.innerHTML = `<form class="ad-sign" role="dialog" aria-modal="true" aria-labelledby="adSignTitle">
    <button type="button" class="x" data-close aria-label="Close">×</button>
    <p class="ad-kicker">Admin mode</p>
    <h3 id="adSignTitle">Sign in to edit your site</h3>
    <p class="muted">Paste your GitHub token. It stays on this device, and is only ever sent to GitHub.</p>
    <div class="ad-field"><label class="ad-label" for="adToken">Token</label><input id="adToken" name="token" type="password" autocomplete="off" spellcheck="false" placeholder="github_pat_…"></div>
    <label class="ad-check"><input type="checkbox" name="remember" checked><span>Keep me signed in on this device<small>Untick on a computer that isn't yours.</small></span></label>
    <p class="ad-err" role="alert">${esc(message)}</p>
    <div class="row"><button class="btn" type="submit">Sign in</button><button type="button" class="btn ghost" data-close>Cancel</button></div>
    <details class="ad-help"><summary>Don't have a token yet?</summary><ol>
      <li><a href="${esc(TOKEN_PAGE)}" target="_blank" rel="noopener">Open GitHub's new-token page ↗</a>. The name, a year's expiry and the permission are filled in for you.</li>
      <li>Under <b>Repository access</b>, choose <b>Only select repositories</b> and pick <b>kimaya.ink</b>.</li>
      <li>Check that <b>Contents</b> says <b>Read and write</b>, then press <b>Generate token</b>.</li>
      <li>Copy it and paste it above. GitHub shows it only once; if you lose it, make another.</li>
    </ol></details>
  </form>`;
  document.body.append(sheet);
  const form = sheet.querySelector("form"), err = sheet.querySelector(".ad-err");
  sheet.addEventListener("click", e => { if (e.target === sheet || e.target.closest("[data-close]")) sheet.remove(); });
  sheet.addEventListener("keydown", e => { if (e.key === "Escape") { e.stopPropagation(); sheet.remove(); } });
  form.addEventListener("submit", async e => {
    e.preventDefault();
    const value = form.token.value.trim();
    if (!value) { err.textContent = "Paste your token first."; form.token.focus(); return; }
    const button = form.querySelector("[type=submit]");
    button.disabled = true; err.textContent = "Checking with GitHub…";
    try {
      await begin(value, true);
      token.set(value, form.remember.checked);
      sheet.remove();
    } catch (e2) {
      err.textContent = e2.message;
      button.disabled = false;
    }
  });
  setTimeout(() => form.token.focus(), 50);
}

// Connects, then loads the latest data from GitHub (the live site can be a minute behind) and turns on the controls.
async function begin(value, fresh = false) {
  const client = connect(value);
  bar();
  status("Connecting…", "busy");
  try {
    const login = await client.check(fresh);
    const snap = await client.snapshot();
    const next = {};
    for (const [kind, path] of Object.entries(DATA)) {
      const sha = snap.files.get(path) ?? null;
      if (sha) {
        try { next[kind] = JSON.parse(await client.readText(sha)); }
        catch { throw new Error(`${path} on GitHub isn't valid JSON, so it can't be edited here. Fix or restore it on GitHub first.`); }
      }
      known.set(path, sha);
    }
    gh = client;
    onGitHub = snap.files;
    $("adWho").textContent = login;
    setData({ ...next, admin: true });
    status("Ready: edit anything on the pages", "done");
  } catch (e) {
    if (fresh) { unbar(); throw e; }
    if (e.status === 401) { token.clear(); unbar(); signIn(e.message); return; }
    status(`Couldn't start admin mode: ${e.message}`, "error", [["Try again", () => begin(value)]]);
  }
}

/* ---- The bar at the bottom ---- */
function bar() {
  if ($("adBar")) return;
  const el = document.createElement("div");
  el.className = "ad-bar liquid"; el.id = "adBar";
  el.setAttribute("role", "region"); el.setAttribute("aria-label", "Admin mode");
  el.innerHTML = `<span class="ad-me"><i class="ad-dot"></i><b>Admin</b> <span id="adWho"></span></span>
    <span class="ad-status" id="adStatus" role="status" aria-live="polite"></span>
    <span class="ad-actions"><span class="ad-add"><button type="button" id="adAdd" aria-expanded="false" aria-controls="adMenu">+ Add</button>
      <span class="ad-menu" id="adMenu" hidden><button type="button" data-add="art">A painting</button><button type="button" data-add="wardrobe">A wardrobe piece</button><button type="button" data-add="writing:research">A write-up</button></span></span>
    <button type="button" class="ad-out" id="adOut">Sign out</button></span>`;
  document.body.append(el);
  document.body.classList.add("ad-on");
  $("adAdd").addEventListener("click", () => showMenu($("adMenu").hidden));
  document.addEventListener("click", e => { if (!e.target.closest(".ad-add")) showMenu(false); });
  $("adOut").addEventListener("click", () => {
    if ((busy || waiting()) && !confirm("Some changes aren't published yet. Sign out and lose them?")) return;
    token.clear();
    busy = false; queue.files.clear(); queue.remove.clear(); queue.dirty.clear();
    location.replace(location.pathname + location.search + "#home");
    location.reload();
  });
}
function showMenu(on) {
  const menu = $("adMenu");
  if (!menu) return;
  menu.hidden = !on;
  $("adAdd").setAttribute("aria-expanded", on);
}
function unbar() {
  $("adBar")?.remove();
  document.body.classList.remove("ad-on");
}
let fade = 0;
function status(text, kind = "", actions = []) {
  const el = $("adStatus");
  if (!el) return;
  clearTimeout(fade);
  el.dataset.kind = kind;
  el.innerHTML = `<span class="ad-msg">${esc(text)}</span>` + actions.map((_, i) => `<button type="button" data-act="${i}">${esc(actions[i][0])}</button>`).join("");
  el.querySelectorAll("[data-act]").forEach(b => b.addEventListener("click", () => actions[b.dataset.act][1]()));
  if (kind === "done") fade = setTimeout(() => { if (!busy && !waiting()) { el.dataset.kind = ""; el.innerHTML = `<span class="ad-msg">All published</span>`; } }, 9000);
}

/* ---- Add, edit, delete, move ---- */
const split = s => { const a = s.indexOf(":"); return a < 0 ? [s, ""] : [s.slice(0, a), s.slice(a + 1)]; };
function onClick(e) {
  const b = e.target.closest("[data-add],[data-edit],[data-delete],[data-move]");
  if (!b || !gh) return;
  e.preventDefault();
  e.stopPropagation();
  showMenu(false);
  if (b.dataset.add) { const [kind, page] = split(b.dataset.add); edit(kind, null, page); }
  else if (b.dataset.edit) { const [kind, id] = split(b.dataset.edit), item = store[kind]?.find(x => x.id === id); if (item) edit(kind, item); }
  else if (b.dataset.delete) { const [kind, id] = split(b.dataset.delete); remove(kind, store[kind]?.find(x => x.id === id)); }
  else { const [kind, rest] = split(b.dataset.move), cut = rest.lastIndexOf(":"); move(kind, rest.slice(0, cut), +rest.slice(cut + 1)); }
}

const slug = title => title.normalize("NFKD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 48).replace(/-+$/, "") || "untitled";
function newId(kind, title) {
  const base = slug(title), taken = new Set(store[kind].map(x => x.id));
  let id = base;
  for (let n = 2; taken.has(id); n++) id = `${base}-${n}`;
  return id;
}
const pathFree = path => !onGitHub.has(path) && !claimed.has(path);

async function loadText(id) {
  if (texts.has(id)) return texts.get(id);
  const path = textPath(id), sha = onGitHub.get(path);
  const text = queue.files.has(path) ? queue.files.get(path) : localTexts.has(path) ? localTexts.get(path) : sha ? await gh.readText(sha) : "";
  texts.set(id, text);
  return text;
}

function edit(kind, item, page) {
  if (!DATA[kind]) return;
  openEditor({
    kind, item, page,
    newId: title => newId(kind, title),
    pathFree,
    loadBody: loadText,
    onSave: ({ item: saved, files, remove: gone, body }) => {
      const list = store[kind].slice(), at = item ? list.findIndex(x => x.id === item.id) : -1;
      if (at >= 0) list[at] = saved; else list.unshift(saved);
      for (const [path, content] of files) { claimed.add(path); queue.files.set(path, content); queue.remove.delete(path); }
      for (const path of gone) drop(path);
      if (body !== undefined) { texts.set(saved.id, body); localTexts.set(textPath(saved.id), body); }
      queue.dirty.add(kind);
      queue.notes.push(`${item ? "Edit" : "Add"} ${NOUN[kind]} "${saved.title}"`);
      setData({ [kind]: list });
      // Show it where it lives.
      const route = ROUTE[kind] || (saved.page === "devlog" ? "devlog" : "research");
      if (location.hash.slice(1) !== route) history.pushState(null, "", "#" + route);
      go(route, `${kind}-${saved.id}`);
      publishSoon();
    },
    onDelete: done => remove(kind, item, done),
  });
}

// A file to delete: one never published just leaves the queue.
function drop(path) {
  queue.files.delete(path);
  if (onGitHub.has(path)) queue.remove.add(path);
}

async function remove(kind, item, done) {
  if (!item) return;
  const pics = [...(item.photos || (item.photo ? [item.photo] : [])), item.cover].filter(p => /^img\/(art|wardrobe|writing)\//.test(p || ""));
  if (!confirm(`Delete "${item.title}"? It comes off the site${pics.length ? `, and its ${pics.length > 1 ? "photos are" : "photo is"} deleted` : ""}. This can't be undone here.`)) return;
  const paths = pics.flatMap(p => [p, p.replace(/(\.\w+)$/, "-sm$1")]);
  if (kind === "writing") {
    paths.push(textPath(item.id));
    try { paths.push(...[...(await loadText(item.id)).matchAll(/\]\((img\/writing\/[^)\s]+)\)/g)].map(m => m[1])); } catch {}
    texts.delete(item.id);
    localTexts.delete(textPath(item.id));
  }
  paths.forEach(drop);
  queue.dirty.add(kind);
  queue.notes.push(`Delete ${NOUN[kind]} "${item.title}"`);
  setData({ [kind]: store[kind].filter(x => x.id !== item.id) });
  done?.();
  publishSoon();
}

function move(kind, id, step) {
  const list = store[kind].slice(), i = list.findIndex(x => x.id === id), j = i + step;
  if (i < 0 || j < 0 || j >= list.length) return;
  [list[i], list[j]] = [list[j], list[i]];
  queue.dirty.add(kind);
  queue.notes.push(`Reorder ${NOUN[kind]}s`);
  setData({ [kind]: list });
  document.querySelector(`[data-move="${kind}:${CSS.escape(id)}:${step}"]`)?.focus();
  publishSoon();
}

/* ---- Publishing ---- */
const waiting = () => queue.files.size + queue.remove.size + queue.dirty.size > 0;
function publishSoon() {
  clearTimeout(timer);
  status("Saving…", "busy");
  timer = setTimeout(publish, 800);
}
async function publish(overwrite = false) {
  if (busy) { again = true; return; }
  if (!waiting()) return;
  busy = true;
  // Take everything waiting; anything changed meanwhile waits for the next round.
  const batch = { files: new Map(queue.files), remove: new Set(queue.remove), dirty: new Set(queue.dirty), notes: [...new Set(queue.notes)] };
  queue.files.clear(); queue.remove.clear(); queue.dirty.clear(); queue.notes = [];
  const files = new Map(batch.files), expect = new Map();
  for (const kind of batch.dirty) {
    files.set(DATA[kind], JSON.stringify(store[kind], null, 2) + "\n");
    if (!overwrite) expect.set(DATA[kind], known.get(DATA[kind]) ?? null);
  }
  status("Publishing…", "busy");
  try {
    const message = batch.notes.length === 1 ? batch.notes[0] : `Update the site from admin mode\n\n${batch.notes.map(n => "- " + n).join("\n")}`;
    await gh.publish({ files, remove: [...batch.remove], expect, message });
    for (const [path, content] of files) {
      const sha = typeof content === "string" ? await gitSha(content) : "uploaded";
      onGitHub.set(path, sha);
      if (Object.values(DATA).includes(path)) known.set(path, sha);
    }
    for (const path of batch.remove) onGitHub.delete(path);
    status("Published · live in about a minute", "done");
  } catch (e) {
    // Put it all back (anything changed since wins), so nothing is lost.
    for (const [path, content] of batch.files) if (!queue.files.has(path) && !queue.remove.has(path)) queue.files.set(path, content);
    for (const path of batch.remove) if (!queue.files.has(path)) queue.remove.add(path);
    batch.dirty.forEach(k => queue.dirty.add(k));
    queue.notes.unshift(...batch.notes);
    if (e.status === 409) status("Not published: this was changed on another device (or on GitHub) after you opened the page.", "error", [["Reload to get the latest", () => location.reload()], ["Publish mine anyway", () => publish(true)]]);
    else if (e.status === 401) status("Not published: GitHub no longer accepts your token (it may have expired). Sign out and in again with a new one.", "error");
    else status(`Not published: ${e.message}`, "error", [["Try again", () => publish()]]);
  } finally {
    busy = false;
    if (again) { again = false; publish(); }
  }
}

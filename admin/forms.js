// The editor that slides in from the right in admin mode: one form each for a painting, a wardrobe piece and a
// write-up. Photos are shrunk on this device as they're added, and named after the item when it's saved.
// Nothing here talks to GitHub: saving hands the item and its files to admin.js, which publishes them.
import { esc, localImages, onEscape } from "../shared/core.js";
import { prepare } from "./photos.js";
import { render as renderInk, words } from "../writing/ink.js";
import { textPath } from "../writing/writing.js";

const FOLDER = { art: "img/art", wardrobe: "img/wardrobe", writing: "img/writing" };
const NOUN = { art: "painting", wardrobe: "piece", writing: "write-up" };
const SIZES = { photo: [2000, 720], cover: [1600, 720], inText: [1600] }; // longest side of each copy
const ZOOMS = [1, 1.5, 2, 3, 4, 6];
const today = () => new Date().toLocaleDateString("en-CA"); // 2026-12-11, in your time zone
const show = path => localImages.get(path) || path;
const small = path => path.replace(/(\.\w+)$/, "-sm$1");
const ours = path => /^img\/(art|wardrobe|writing)\//.test(path || ""); // only pictures added here are ever deleted
const picturesIn = md => [...String(md || "").matchAll(/\]\((img\/writing\/[^)\s]+)\)/g)].map(m => m[1]);

let current = null;
onEscape(() => { if (!current) return false; current.close(); return true; }, 5);

function blank(kind, page) {
  if (kind === "art") return { title: "", type: "Original", medium: "", size: "", price: "", sold: false, hidden: false, photos: [], story: [] };
  if (kind === "wardrobe") return { title: "", detail: "", condition: "Like new", price: "", sold: false, hidden: false, photos: [], story: [] };
  return { page: page === "devlog" ? "devlog" : "research", title: "", date: today(), summary: "", tags: "", label: "Essay", cover: "", hidden: false };
}

// The pieces of a form.
const input = (name, label, value, { type = "text", required, placeholder = "", picks, hint, cls = "" } = {}) => `
  <div class="ad-field ${cls}"><label class="ad-label" for="ad-${name}">${label}${required ? "" : ` <em>optional</em>`}</label>
    <input id="ad-${name}" name="${name}" type="${type}" value="${esc(value ?? "")}" placeholder="${esc(placeholder)}" autocomplete="off"${type === "number" ? ` min="0" step="1" inputmode="numeric"` : ""}>
    ${picks ? `<span class="ad-picks">${picks.map(p => `<button type="button" data-pick="${name}" data-value="${esc(p)}">${esc(p)}</button>`).join("")}</span>` : ""}
    ${hint ? `<small>${hint}</small>` : ""}</div>`;
const area = (name, label, value, hint) => `
  <div class="ad-field"><label class="ad-label" for="ad-${name}">${label} <em>optional</em></label>
    <textarea id="ad-${name}" name="${name}" rows="5">${esc(value)}</textarea>${hint ? `<small>${hint}</small>` : ""}</div>`;
const check = (name, label, on, hint = "") => `<label class="ad-check"><input type="checkbox" name="${name}"${on ? " checked" : ""}><span>${label}${hint ? `<small>${hint}</small>` : ""}</span></label>`;

export function openEditor({ kind, item, page, newId, pathFree, loadBody, onSave, onDelete }) {
  current?.close(true);
  const isNew = !item;
  const d = item ? structuredClone(item) : blank(kind, page);
  if (kind !== "writing" && !Array.isArray(d.photos)) d.photos = d.photo ? [d.photo] : [];
  if (d.views && !d.views.length) d.views = null;
  const uploads = new Map(); // a new picture's temporary path → its shrunk copies
  let dirty = false, body = "", originalBody = "", bodyReady = kind !== "writing" || isNew;
  const changed = () => { dirty = true; };

  const fields = kind === "writing" ? `
    <div class="ad-field"><span class="ad-label">Goes on</span>
      <span class="ad-seg" role="radiogroup" aria-label="Goes on">
        <label><input type="radio" name="page" value="research"${d.page !== "devlog" ? " checked" : ""}><span>Research</span></label>
        <label><input type="radio" name="page" value="devlog"${d.page === "devlog" ? " checked" : ""}><span>Devlog</span></label>
      </span></div>
    ${input("title", "Title", d.title, { required: true, placeholder: "What's it called?" })}
    <div class="ad-two">
      ${input("date", "Date", d.date, { type: "date", required: true })}
      ${input("label", "Label", d.label, { placeholder: "Essay", picks: ["Essay", "Notes", "Research"], cls: "only-research" })}
      ${input("tags", "Tags", d.tags, { placeholder: "html · css · js", cls: "only-devlog" })}
    </div>
    ${input("summary", "One-line summary", d.summary, { placeholder: "Shown under the title in the list" })}
    <div class="ad-field"><span class="ad-label">Cover picture <em>optional</em></span><div class="ad-photos" data-photos="cover"></div><small>Shown beside it in the Research list, and at the top of the piece.</small></div>
    <div class="ad-field ad-md" data-tab="write">
      <div class="ad-md-top"><label class="ad-label" for="ad-body">The text</label>
        <span class="ad-tabs"><button type="button" data-tab="write" aria-pressed="true">Write</button><button type="button" data-tab="preview" aria-pressed="false">Preview</button></span></div>
      <div class="ad-toolbar" role="toolbar" aria-label="Formatting">
        <button type="button" data-md="bold" title="Bold (Ctrl+B)"><b>B</b></button><button type="button" data-md="italic" title="Italic (Ctrl+I)"><i>I</i></button>
        <button type="button" data-md="heading">Heading</button><button type="button" data-md="quote">Quote</button><button type="button" data-md="list">List</button>
        <button type="button" data-md="link" title="Link (Ctrl+K)">Link</button><label class="ad-tool"><input class="ad-file" type="file" accept="image/*" multiple data-md="picture">Picture</label>
        <button type="button" data-md="break">Break</button>
      </div>
      <div class="ad-md-panes"><textarea id="ad-body" name="body" spellcheck="true" placeholder="Start writing. Leave a blank line between paragraphs."></textarea><div class="ad-preview prose" aria-label="Preview"></div></div>
      <small>Leave a blank line for a new paragraph. To caption a picture, write the caption between its [ ].</small>
    </div>
    ${check("hidden", "Draft: hide it from the site", d.hidden, "You'll still see it here, faded.")}`
  : `
    <div class="ad-field"><span class="ad-label">Photos</span><div class="ad-photos" data-photos="photos"></div><small>The first photo is the one on the card. You can also drop photos anywhere on this panel.</small></div>
    ${input("title", "Title", d.title, { required: true, placeholder: kind === "art" ? "e.g. River Night" : "e.g. Red Mekhela Set" })}
    ${kind === "art" ? `
      ${input("type", "Type", d.type, { placeholder: "Original", picks: ["Original", "Print"] })}
      <div class="ad-two">${input("medium", "Medium", d.medium, { placeholder: "Acrylic on canvas" })}${input("size", "Size", d.size, { placeholder: "40 × 50 cm" })}</div>`
    : `
      ${input("detail", "Fabric and size", d.detail, { placeholder: "Cotton silk · Size M" })}
      ${input("condition", "Condition", d.condition, { placeholder: "Like new", picks: ["Like new", "Worn once", "Gently used"] })}`}
    <div class="ad-two">
      ${input("price", "Price in ₹", d.price, { type: "number", required: true, placeholder: "2500" })}
      <div class="ad-checks">${check("sold", "Sold", d.sold)}${check("hidden", "Hide from the site", d.hidden)}</div>
    </div>
    ${area("story", kind === "art" ? "About this painting" : "About this piece", (Array.isArray(d.story) ? d.story : d.story ? [d.story] : []).join("\n\n"), "Shown under the photos in the full-screen view. Leave a blank line between paragraphs.")}
    <details class="ad-more"><summary>Close-ups in the full-screen view</summary><div class="ad-views"></div></details>`;

  const layer = document.createElement("div");
  layer.className = "ad-layer";
  layer.innerHTML = `<div class="ad-scrim" data-close></div>
    <aside class="ad-drawer${kind === "writing" ? " wide" : ""}" role="dialog" aria-modal="true" aria-labelledby="adTitle">
      <form class="ad-form" novalidate data-page="${esc(d.page || "")}">
        <header class="ad-head"><p class="ad-kicker">${isNew ? "Adding" : "Editing"}</p><h3 id="adTitle">${isNew ? `A new ${NOUN[kind]}` : esc(item.title)}</h3>
          <button type="button" class="x" data-close aria-label="Close">×</button></header>
        <div class="ad-body">${fields}</div>
        <footer class="ad-foot"><p class="ad-err" role="alert"></p>
          <button class="btn" type="submit">${isNew ? "Add to the site" : "Save changes"}</button><button type="button" class="btn ghost" data-close>Cancel</button>
          ${isNew ? "" : `<button type="button" class="ad-delete" data-del>Delete</button>`}</footer>
      </form>
    </aside>`;
  const form = layer.querySelector("form"), err = layer.querySelector(".ad-err"), lastFocus = document.activeElement;
  const outside = [...document.body.children];
  outside.forEach(el => (el.inert = true));
  document.body.append(layer);
  document.body.classList.add("ad-editing");
  requestAnimationFrame(() => layer.classList.add("in"));
  const fail = (msg, field) => { err.textContent = msg; field?.focus(); return false; };

  // A picture picked here: shrunk, shown at once from this device, and given a temporary name until saving.
  async function take(file, sizes) {
    const res = await prepare(file, sizes);
    const temp = `${FOLDER[kind]}/new-${Math.random().toString(36).slice(2, 10)}.${res.ext}`;
    uploads.set(temp, res);
    localImages.set(temp, URL.createObjectURL(res.blobs[0]));
    return temp;
  }

  // Photos: add (button or drop), reorder, remove. For a write-up, the single cover picture.
  function photoBox(box, { get, set, max, sizes, after = () => {} }) {
    let busy = 0;
    const draw = () => {
      const list = get();
      box.innerHTML = list.map((p, i) => `<figure class="ad-photo"><img src="${esc(show(p))}" alt="">${max > 1 && i === 0 ? `<figcaption>On the card</figcaption>` : ""}
        <span class="ad-photo-tools">${max > 1 ? `<button type="button" data-ph="-1" data-i="${i}" aria-label="Move earlier"${i ? "" : " disabled"}>←</button><button type="button" data-ph="1" data-i="${i}" aria-label="Move later"${i < list.length - 1 ? "" : " disabled"}>→</button>` : ""}<button type="button" data-ph="x" data-i="${i}" aria-label="Remove this photo">×</button></span></figure>`).join("")
        + (busy ? `<div class="ad-photo busy" role="status">Preparing${busy > 1 ? ` ${busy} photos` : ""}…</div>` : "")
        + (list.length + busy < max ? `<label class="ad-photo add"><input class="ad-file" type="file" accept="image/*"${max > 1 ? " multiple" : ""}><span>+ ${max > 1 ? (list.length ? "Add more" : "Add photos") : "Add a picture"}</span></label>` : "");
    };
    box.addEventListener("click", e => {
      const b = e.target.closest("[data-ph]");
      if (!b) return;
      const i = +b.dataset.i, list = get().slice();
      if (b.dataset.ph === "x") list.splice(i, 1);
      else { const j = i + +b.dataset.ph; [list[i], list[j]] = [list[j], list[i]]; }
      set(list); changed(); draw(); after();
    });
    box.addEventListener("change", e => { if (e.target.type === "file") { add([...e.target.files]); e.target.value = ""; } });
    async function add(files) {
      files = files.slice(0, Math.max(0, max - get().length - busy));
      busy += files.length; draw();
      for (const f of files) {
        try { const path = await take(f, sizes); set([...get(), path].slice(0, max)); changed(); err.textContent = ""; }
        catch (e) { fail(e.message); }
        finally { busy--; draw(); after(); }
      }
    }
    draw();
    return { add };
  }

  // Close-ups: automatic, or the steps you choose (which photo, how close, where, and a note).
  function viewsBox(box) {
    const draw = () => {
      const photos = d.photos;
      if (!photos.length) { box.innerHTML = `<p class="muted">Add a photo first.</p>`; return; }
      if (!d.views) {
        box.innerHTML = `<p class="muted">Automatic: the first photo whole, then two closer looks at it, then your other photos. Scrolling in the full-screen view moves through these.</p>
          <button type="button" class="btn ghost ad-small" data-v="custom">Choose my own close-ups</button>`;
        return;
      }
      box.innerHTML = `<p class="muted">Tap a picture to choose the spot to zoom into.</p>` + d.views.map((v, i) => {
        const ph = photos.includes(v.photo) ? v.photo : photos[0], zooms = [...new Set([...ZOOMS, v.zoom || 1])].sort((a, b) => a - b);
        return `<div class="ad-view">
          <button type="button" class="ad-view-pic" data-v="point" data-i="${i}" aria-label="Close-up ${i + 1}: choose the spot"><img src="${esc(show(ph))}" alt=""><i style="left:${v.x ?? 50}%;top:${v.y ?? 50}%"></i></button>
          <div class="ad-view-fields">
            ${photos.length > 1 ? `<select data-v="photo" data-i="${i}" aria-label="Which photo">${photos.map((p, k) => `<option value="${k}"${p === ph ? " selected" : ""}>Photo ${k + 1}</option>`).join("")}</select>` : ""}
            <select data-v="zoom" data-i="${i}" aria-label="How close">${zooms.map(z => `<option value="${z}"${z === (v.zoom || 1) ? " selected" : ""}>${z}×${z === 1 ? " (whole)" : ""}</option>`).join("")}</select>
            <input data-v="note" data-i="${i}" value="${esc(v.note || "")}" placeholder="Note, e.g. Brushwork" aria-label="Note">
          </div>
          <button type="button" class="ad-x" data-v="remove" data-i="${i}" aria-label="Remove close-up ${i + 1}">×</button></div>`;
      }).join("") + `<div class="row"><button type="button" class="btn ghost ad-small" data-v="add">+ Add a close-up</button><button type="button" class="btn ghost ad-small" data-v="auto">Back to automatic</button></div>`;
    };
    box.addEventListener("click", e => {
      const b = e.target.closest("button[data-v]");
      if (!b) return;
      const i = +b.dataset.i, first = d.photos[0];
      if (b.dataset.v === "custom") d.views = [{ zoom: 1, x: 50, y: 50, photo: first }, { zoom: 2, x: 62, y: 34, photo: first }, { zoom: 4, x: 40, y: 64, photo: first }, ...d.photos.slice(1).map(photo => ({ zoom: 1, x: 50, y: 50, photo }))];
      else if (b.dataset.v === "auto") d.views = null;
      else if (b.dataset.v === "add") d.views.push({ zoom: 2, x: 50, y: 50, photo: first });
      else if (b.dataset.v === "remove") { d.views.splice(i, 1); if (!d.views.length) d.views = null; }
      else if (b.dataset.v === "point") {
        if (!e.detail) return; // a key press, not a tap: no spot to take
        const r = b.getBoundingClientRect(), pc = (v, a, l) => Math.round(Math.min(100, Math.max(0, (v - a) / l * 100)));
        Object.assign(d.views[i], { x: pc(e.clientX, r.left, r.width), y: pc(e.clientY, r.top, r.height) });
      }
      changed(); draw();
    });
    box.addEventListener("change", e => {
      const t = e.target, i = +t.dataset.i;
      if (t.dataset.v === "photo") d.views[i].photo = d.photos[+t.value];
      else if (t.dataset.v === "zoom") d.views[i].zoom = +t.value;
      else return;
      changed(); draw();
    });
    box.addEventListener("input", e => { if (e.target.dataset.v === "note") { d.views[+e.target.dataset.i].note = e.target.value; changed(); } });
    draw();
    return { draw };
  }

  // The writing editor: Markdown in a plain text box, with buttons for the marks and a live preview.
  function mdEditor(root) {
    const ta = root.querySelector("textarea"), pv = root.querySelector(".ad-preview");
    let t = 0;
    const refresh = () => pv.replaceChildren(renderInk(ta.value, show));
    const typed = () => { changed(); clearTimeout(t); t = setTimeout(refresh, 120); };
    ta.addEventListener("input", typed);
    // Replaces the selection, keeping the browser's undo where it can.
    const put = text => {
      ta.focus();
      if (!document.execCommand("insertText", false, text)) { ta.setRangeText(text, ta.selectionStart, ta.selectionEnd, "end"); typed(); }
    };
    const wrap = (before, after, placeholder) => {
      const s = ta.selectionStart, sel = ta.value.slice(s, ta.selectionEnd) || placeholder;
      put(before + sel + after);
      ta.setSelectionRange(s + before.length, s + before.length + sel.length);
    };
    const prefix = mark => {
      const v = ta.value, s = v.lastIndexOf("\n", ta.selectionStart - 1) + 1, end = v.indexOf("\n", ta.selectionEnd), e = end < 0 ? v.length : end;
      const lines = v.slice(s, e).split("\n"), on = lines.every(l => l.startsWith(mark));
      const out = lines.map(l => (on ? l.slice(mark.length) : mark + l)).join("\n");
      ta.setSelectionRange(s, e); put(out); ta.setSelectionRange(s, s + out.length);
    };
    const onOwnLine = text => {
      const before = ta.value.slice(0, ta.selectionStart);
      put((before && !before.endsWith("\n\n") ? (before.endsWith("\n") ? "\n" : "\n\n") : "") + text + "\n\n");
    };
    const act = {
      bold: () => wrap("**", "**", "bold text"),
      italic: () => wrap("*", "*", "italic text"),
      heading: () => prefix("## "),
      quote: () => prefix("> "),
      list: () => prefix("- "),
      break: () => onOwnLine("---"),
      link: () => { const url = prompt("Link to which web address?", "https://"); if (url && url !== "https://") wrap("[", `](${url.trim()})`, "link text"); else ta.focus(); },
    };
    root.querySelector(".ad-toolbar").addEventListener("click", e => { const b = e.target.closest("button[data-md]"); if (b) act[b.dataset.md](); });
    ta.addEventListener("keydown", e => {
      if (!(e.ctrlKey || e.metaKey) || e.altKey) return;
      const k = { b: "bold", i: "italic", k: "link" }[e.key.toLowerCase()];
      if (k) { e.preventDefault(); act[k](); }
    });
    async function pictures(files) {
      for (const f of files) {
        err.textContent = "Preparing the picture…";
        try { onOwnLine(`![](${await take(f, SIZES.inText)})`); err.textContent = ""; }
        catch (e) { fail(e.message); }
      }
      refresh();
    }
    root.querySelector("[data-md=picture]").addEventListener("change", e => { pictures([...e.target.files]); e.target.value = ""; });
    ta.addEventListener("drop", e => {
      const files = [...(e.dataTransfer?.files || [])].filter(f => f.type.startsWith("image/"));
      if (!files.length) return;
      e.preventDefault(); e.stopPropagation();
      pictures(files);
    });
    root.querySelector(".ad-tabs").addEventListener("click", e => {
      const b = e.target.closest("button[data-tab]");
      if (!b) return;
      root.dataset.tab = b.dataset.tab;
      root.querySelectorAll(".ad-tabs button").forEach(x => x.setAttribute("aria-pressed", x === b));
      if (b.dataset.tab === "preview") refresh();
    });
    return { set: text => { ta.value = text; refresh(); }, ta, refresh };
  }

  // Wire up the form.
  let photos = null, views = null, md = null;
  if (kind === "writing") {
    photoBox(form.querySelector("[data-photos=cover]"), { get: () => (d.cover ? [d.cover] : []), set: l => { d.cover = l[0] || ""; }, max: 1, sizes: SIZES.cover });
    md = mdEditor(form.querySelector(".ad-md"));
    form.addEventListener("change", e => { if (e.target.name === "page") form.dataset.page = e.target.value; });
    if (!isNew) {
      md.ta.disabled = true;
      md.ta.value = "Loading the text…";
      loadBody(item.id).then(text => {
        originalBody = text; bodyReady = true;
        md.ta.disabled = false;
        md.set(text);
      }, e => fail(`Couldn't load the text (${e.message}). Close this and try again; saving now would lose it.`));
    }
  } else {
    views = viewsBox(form.querySelector(".ad-views"));
    photos = photoBox(form.querySelector("[data-photos=photos]"), { get: () => d.photos, set: l => { d.photos = l; }, max: 12, sizes: SIZES.photo, after: () => views.draw() });
    // Photos dropped anywhere on the panel are added.
    form.addEventListener("dragover", e => { if ([...(e.dataTransfer?.types || [])].includes("Files")) e.preventDefault(); });
    form.addEventListener("drop", e => {
      const files = [...(e.dataTransfer?.files || [])].filter(f => f.type.startsWith("image/"));
      if (files.length) { e.preventDefault(); photos.add(files); }
    });
  }
  form.addEventListener("input", e => { if (!e.target.dataset.v) changed(); });
  form.addEventListener("click", e => {
    const pick = e.target.closest("[data-pick]");
    if (pick) { const f = form.elements[pick.dataset.pick]; f.value = pick.dataset.value; f.focus(); changed(); }
    if (e.target.closest("[data-del]")) onDelete(() => close(true));
  });
  layer.addEventListener("click", e => { if (e.target.closest("[data-close]")) close(); });
  form.addEventListener("keydown", e => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "s") { e.preventDefault(); form.requestSubmit(); } });

  form.addEventListener("submit", e => {
    e.preventDefault();
    const f = form.elements, val = name => f[name]?.value.trim() ?? "";
    err.textContent = "";
    d.title = val("title");
    if (!d.title) return fail("Give it a title.", f.title);
    if (kind === "writing") {
      if (!bodyReady) return fail("The text hasn't loaded yet, so saving now would lose it.");
      Object.assign(d, { page: f.page.value, date: val("date") || today(), label: val("label"), tags: val("tags"), summary: val("summary") });
      body = md.ta.value.replace(/\s+$/, "");
      if (body) body += "\n";
    } else {
      const price = val("price") === "" ? NaN : Number(val("price"));
      if (!Number.isFinite(price) || price < 0) return fail("Add a price in rupees, in numbers only.", f.price);
      d.price = price;
      for (const k of kind === "art" ? ["type", "medium", "size"] : ["detail", "condition"]) d[k] = val(k);
      d.sold = f.sold.checked;
      d.story = f.story.value.split(/\n\s*\n/).map(s => s.trim()).filter(Boolean);
      delete d.photo;
      if (d.views) d.views = d.views.map(v => ({ ...v, photo: d.photos.includes(v.photo) ? v.photo : d.photos[0] })).filter(v => v.photo);
      if (!d.views?.length) delete d.views;
    }
    d.hidden = f.hidden.checked;
    if (isNew) d.id = newId(d.title);

    // New pictures still in use are named after the item: img/art/river-night-1.webp (and -sm for the small copy).
    const used = new Set([...(d.photos || []), ...(d.views || []).map(v => v.photo), d.cover, ...picturesIn(body)].filter(Boolean));
    const rename = new Map();
    let n = 1;
    for (const temp of uploads.keys()) {
      if (!used.has(temp)) continue;
      const ext = temp.slice(temp.lastIndexOf(".") + 1);
      let final;
      do final = `${FOLDER[kind]}/${d.id}-${n++}.${ext}`; while (!pathFree(final) || !pathFree(small(final)));
      rename.set(temp, final);
    }
    const fix = p => rename.get(p) || p;
    if (d.photos) d.photos = d.photos.map(fix);
    d.views?.forEach(v => (v.photo = fix(v.photo)));
    if (d.cover) d.cover = fix(d.cover);
    for (const [temp, final] of rename) body = body.split(temp).join(final);

    const files = new Map(), remove = [];
    for (const [temp, final] of rename) {
      const { blobs } = uploads.get(temp);
      files.set(final, blobs[0]);
      if (blobs[1]) files.set(small(final), blobs[1]);
      localImages.set(final, localImages.get(temp));
      localImages.delete(temp);
      uploads.delete(temp);
    }
    // Pictures this item no longer uses are deleted (only ones added in admin mode).
    if (item) {
      const now = new Set([...(d.photos || []), d.cover, ...picturesIn(body)].filter(Boolean));
      const before = [...(item.photos || (item.photo ? [item.photo] : [])), item.cover, ...picturesIn(originalBody)].filter(Boolean);
      for (const p of new Set(before)) if (!now.has(p) && ours(p)) remove.push(p, small(p));
    }
    if (kind === "writing") {
      d.words = words(body);
      if (body && (isNew || body !== originalBody)) files.set(textPath(d.id), body);
      if (!body && !isNew && originalBody) remove.push(textPath(d.id));
    }
    onSave({ item: d, files, remove, body: kind === "writing" ? body : undefined });
    close(true);
  });

  function close(force = false) {
    if (!force && dirty && !confirm(`Close without saving? Your changes to this ${NOUN[kind]} will be lost.`)) return;
    for (const temp of uploads.keys()) { URL.revokeObjectURL(localImages.get(temp)); localImages.delete(temp); }
    outside.forEach(el => (el.inert = false));
    document.body.classList.remove("ad-editing");
    layer.remove();
    current = null;
    if (lastFocus?.isConnected) lastFocus.focus({ preventScroll: true });
  }
  current = { close };
  setTimeout(() => form.elements.title.focus(), 60);
}

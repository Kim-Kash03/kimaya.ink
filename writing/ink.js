// Turns a write-up's Markdown (data/writing/<id>.md, written in admin mode) into page content that is safe to show.
// The HTML it makes goes through an allow-list: text formatting, headings, links, pictures, quotes, lists, code and
// tables survive; anything else (scripts, styles, embeds, event attributes, javascript: links…) is dropped.
// Used by writing.js (reading on the site) and the admin's preview while writing.

const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

/* ---- Markdown ----
   # Heading   **bold**   *italic*   ~~struck~~   `code`   [link](https://…)   > quote   - list   1. list   --- (a break)
   ![caption](img/writing/picture.webp) on a line of its own is a picture with that caption under it.
   A single line break stays a line break (for poems); a blank line starts a new paragraph. */
const em = s => s
  .replace(/\*\*(\S(?:[\s\S]*?\S)?)\*\*/g, "<strong>$1</strong>")
  .replace(/__(\S(?:[\s\S]*?\S)?)__/g, "<strong>$1</strong>")
  .replace(/\*(\S(?:[\s\S]*?\S)?)\*/g, "<em>$1</em>")
  .replace(/(^|[^\w])_(\S(?:[\s\S]*?\S)?)_(?!\w)/g, "$1<em>$2</em>")
  .replace(/~~(\S(?:[\s\S]*?\S)?)~~/g, "<s>$1</s>");
function inline(raw) {
  // Code, pictures and links are set aside first, so the * and _ inside them aren't read as emphasis.
  const kept = [], keep = html => `\u0000${kept.push(html) - 1}\u0000`;
  let s = esc(raw)
    .replace(/`([^`]+)`/g, (_, c) => keep(`<code>${c}</code>`))
    .replace(/!\[([^\]]*)\]\(([^)\s]+)\)/g, (_, alt, src) => keep(`<img src="${src}" alt="${alt}">`))
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, text, href) => keep(`<a href="${href}">${em(text)}</a>`))
    .replace(/https?:\/\/(?:(?!&quot;|&#39;|&gt;)[^\s<\u0000])+/g, m => {
      const tail = m.match(/[.,;:!?)\]]+$/)?.[0] || "", url = m.slice(0, m.length - tail.length);
      return keep(`<a href="${url}">${url}</a>`) + tail;
    });
  s = em(s);
  for (let n = 0; n < 4 && s.includes("\u0000"); n++) s = s.replace(/\u0000(\d+)\u0000/g, (_, i) => kept[i]);
  return s;
}
const isRule = l => /^\s{0,3}([-*_])(\s*\1){2,}\s*$/.test(l);
const startsBlock = l => /^(#{1,6}\s|>|```|\s*([-*+]|\d+[.)])\s)/.test(l) || isRule(l);
export function markdown(src) {
  const L = String(src || "").replace(/\r\n?/g, "\n").split("\n"), out = [];
  for (let i = 0; i < L.length;) {
    const l = L[i];
    let m;
    if (!l.trim()) { i++; continue; }
    if (/^```/.test(l)) {
      const code = [];
      for (i++; i < L.length && !/^```/.test(L[i]); i++) code.push(L[i]);
      i++;
      out.push(`<pre><code>${esc(code.join("\n"))}</code></pre>`);
    } else if ((m = l.match(/^(#{1,6})\s+(.*?)\s*#*\s*$/))) {
      out.push(`<h${m[1].length}>${inline(m[2])}</h${m[1].length}>`); i++;
    } else if (isRule(l)) {
      out.push("<hr>"); i++;
    } else if (/^>/.test(l)) {
      const quote = [];
      for (; i < L.length && /^>/.test(L[i]); i++) quote.push(L[i].replace(/^>\s?/, ""));
      out.push(`<blockquote>${markdown(quote.join("\n"))}</blockquote>`);
    } else if ((m = l.match(/^\s*([-*+]|\d+[.)])\s+/))) {
      const ordered = /\d/.test(m[1]), items = [];
      for (; i < L.length && L[i].trim(); i++) {
        const it = L[i].match(/^\s*([-*+]|\d+[.)])\s+(.*)$/);
        if (it && /\d/.test(it[1]) === ordered) items.push(it[2]);
        else if (it) break;
        else items[items.length - 1] += "\n" + L[i].trim();
      }
      const tag = ordered ? "ol" : "ul", first = parseInt(m[1], 10), start = ordered && first !== 1 ? ` start="${first}"` : "";
      out.push(`<${tag}${start}>${items.map(t => `<li>${t.split("\n").map(inline).join("<br>")}</li>`).join("")}</${tag}>`);
    } else if ((m = l.match(/^\s*!\[([^\]]*)\]\(([^)\s]+)\)\s*$/))) {
      out.push(`<figure><img src="${esc(m[2])}" alt="${esc(m[1])}">${m[1].trim() ? `<figcaption>${inline(m[1])}</figcaption>` : ""}</figure>`); i++;
    } else {
      const para = [];
      for (; i < L.length && L[i].trim() && !(para.length && startsBlock(L[i])); i++) para.push(L[i]);
      out.push(`<p>${para.map(inline).join("<br>")}</p>`);
    }
  }
  return out.join("\n");
}

/* ---- The allow-list ---- */
const KEEP = new Set("P H1 H2 H3 H4 H5 H6 STRONG B EM I U S DEL SUB SUP A BLOCKQUOTE UL OL LI FIGURE FIGCAPTION IMG BR HR PRE CODE TABLE THEAD TBODY TR TH TD".split(" "));
// Dropped with everything inside them. Anything else that isn't kept (div, span…) is unwrapped: its text stays.
const DROP = /^(SCRIPT|STYLE|TEMPLATE|IFRAME|FRAME|OBJECT|EMBED|SVG|MATH|BUTTON|FORM|INPUT|SELECT|TEXTAREA|NOSCRIPT|SOURCE|TRACK|VIDEO|AUDIO|CANVAS|LINK|META|BASE|TITLE|HEAD|DIALOG)$/;
// The piece's title is the page heading, so its own headings start one level down.
const LEVEL = { H1: "h3", H2: "h3", H3: "h4", H4: "h5", H5: "h5", H6: "h5" };
// Web addresses, email links and paths on this site; never javascript:, data: or anything else.
export function safeURL(u, picture = false) {
  u = String(u || "").trim();
  if (/^https?:\/\//i.test(u)) return u;
  if (!picture && /^mailto:\S+$/i.test(u)) return u;
  if (u && !u.includes(":") && !/^[\\/]{2}/.test(u)) return u;
  return "";
}
function clean(from, into) {
  for (const n of from.childNodes) {
    if (n.nodeType === 3) { into.append(n.data); continue; }
    if (n.nodeType !== 1) continue;
    const tag = n.tagName.toUpperCase();
    if (DROP.test(tag)) continue;
    if (!KEEP.has(tag)) { clean(n, into); continue; }
    const el = document.createElement(LEVEL[tag] || tag.toLowerCase());
    if (tag === "A") {
      const url = safeURL(n.getAttribute("href"));
      if (url) el.setAttribute("href", url);
      if (/^https?:/i.test(url)) { el.target = "_blank"; el.rel = "noopener"; }
    } else if (tag === "IMG") {
      const src = safeURL(n.getAttribute("src"), true);
      if (!src) continue;
      el.setAttribute("src", src);
      el.alt = n.getAttribute("alt") || "";
      el.loading = "lazy";
    } else if (tag === "OL" && /^\d{1,6}$/.test(n.getAttribute("start") || "")) el.setAttribute("start", n.getAttribute("start"));
    else if (tag === "TD" || tag === "TH") for (const k of ["colspan", "rowspan"]) if (/^\d{1,2}$/.test(n.getAttribute(k) || "")) el.setAttribute(k, n.getAttribute(k));
    if (tag !== "IMG" && tag !== "BR" && tag !== "HR") clean(n, el);
    into.append(el);
  }
  return into;
}

// Markdown in, a fragment to put on the page out. picture(src) may swap a picture's address (the admin's preview
// uses it for pictures that aren't uploaded yet).
export function render(md, picture = src => src) {
  const doc = new DOMParser().parseFromString(`<!DOCTYPE html><html><body>${markdown(md)}</body></html>`, "text/html");
  const frag = clean(doc.body, document.createDocumentFragment());
  frag.querySelectorAll("img").forEach(img => img.setAttribute("src", picture(img.getAttribute("src"))));
  return frag;
}

// Words in a piece of Markdown, not counting link and picture addresses or formatting marks.
export const words = md => String(md || "").replace(/!?\[([^\]]*)\]\([^)]*\)/g, " $1 ").replace(/https?:\/\/\S+/g, " ").replace(/[#>*_`~|-]+/g, " ").split(/\s+/).filter(Boolean).length;

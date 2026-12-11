// The site's starting point (index.html loads only this). It starts every section, loads the data they're drawn
// from, then shows the page in the address (#art, #read/<id>…).
//
// Where things are:
//   shared/    helpers, data and router (core.js), the pixel loom, styles for every page
//   home/      the keychain, the red thread and the "Everything, in one thread" list
//   shop/      what Art and Wardrobe share: cards, the full-screen view, the Buy sheet
//   art/  wardrobe/  writing/   each page's own code
//   admin/     admin mode: editing the site from the site (only loaded for you, never for visitors)
//   data/      what's on the site: art.json, wardrobe.json, writing.json, and writing/<id>.md
import { setData, startRouter, TOKEN_KEY } from "./core.js";
import "./loom.js";
import "../home/home.js";
import "../shop/peek.js";
import "../shop/buy.js";
import "../art/art.js";
import "../wardrobe/wardrobe.js";
import "../writing/writing.js";

async function load(name) {
  try {
    const res = await fetch(`data/${name}.json`, { cache: "no-cache" });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const list = await res.json();
    return Array.isArray(list) ? list : [];
  } catch (e) {
    console.warn(`data/${name}.json didn't load:`, e);
    return [];
  }
}
const [art, wardrobe, writing] = await Promise.all(["art", "wardrobe", "writing"].map(load));
setData({ art, wardrobe, writing });

// Admin mode: kimaya.ink/#admin (or kimaya.ink/admin/) asks for the token; once signed in on a device,
// every visit there opens in admin mode until you sign out.
const signedIn = () => { try { return !!(localStorage.getItem(TOKEN_KEY) || sessionStorage.getItem(TOKEN_KEY)); } catch { return false; } };
function admin() {
  const asked = location.hash === "#admin";
  if (asked) history.replaceState(null, "", location.pathname + location.search + "#home");
  if (asked || signedIn()) import("../admin/admin.js").then(m => m.start(asked)).catch(e => console.error("Admin mode didn't load:", e));
}
addEventListener("hashchange", () => { if (location.hash === "#admin") admin(); });
admin();
startRouter();

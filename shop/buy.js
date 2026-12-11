// The Buy sheet: a ready-written message to copy, or to send by email.
import { $, inr, store, onEscape } from "../shared/core.js";

const EMAIL = "kimkash.official@gmail.com";
const sheet = $("sheet");
let lastFocus = null;
function openSheet(kind, id) {
  const p = store[kind]?.find(x => x.id === id);
  if (!p) return;
  lastFocus = document.activeElement;
  $("sheetKind").textContent = kind === "art" ? "Art enquiry" : "Wardrobe enquiry";
  $("sheetTitle").textContent = p.title;
  $("sheetMeta").textContent = [...(kind === "art" ? [p.medium, p.size] : [p.detail, p.condition]), inr(p.price)].filter(Boolean).join(" · ");
  const msg = `Hi Kimaya, I'd like to buy "${p.title}" (${inr(p.price)}). Is it still available?`;
  $("sheetMsg").value = msg;
  $("mailBtn").href = `mailto:${EMAIL}?subject=${encodeURIComponent("Buying: " + p.title)}&body=${encodeURIComponent(msg)}`;
  $("copyStatus").textContent = "";
  sheet.hidden = false;
  $("sheetClose").focus();
}
const closeSheet = () => { sheet.hidden = true; lastFocus?.focus(); };
document.addEventListener("click", e => {
  const b = e.target.closest("[data-buy]");
  if (!b) return;
  const cut = b.dataset.buy.indexOf(":");
  openSheet(b.dataset.buy.slice(0, cut), b.dataset.buy.slice(cut + 1));
});
$("sheetClose").addEventListener("click", closeSheet);
sheet.addEventListener("click", e => { if (e.target === sheet) closeSheet(); });
onEscape(() => { if (sheet.hidden) return false; closeSheet(); return true; }, 3);
$("copyBtn").addEventListener("click", async () => {
  try { await navigator.clipboard.writeText($("sheetMsg").value); $("copyStatus").textContent = "Copied. Paste it in an email or DM."; }
  catch { $("sheetMsg").select(); $("copyStatus").textContent = "Select the text above and copy it."; }
});

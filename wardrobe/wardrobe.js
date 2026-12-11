// The Wardrobe page: pieces from my closet for resale (data/wardrobe.json), with "Hide sold pieces".
// Each piece: { id, title, detail (fabric · size), condition, price, sold, hidden, photos: [paths], views, story: [paragraphs] }.
import { $, esc, store, visible, onData, onFocus, addButton } from "../shared/core.js";
import { card, emptyClip } from "../shop/cards.js";

const hideSold = $("hideSold");
function render() {
  const list = visible(store.wardrobe).filter(c => !(hideSold.checked && c.sold));
  $("clothGrid").innerHTML = addButton("wardrobe", "Add a piece", "add-card")
    + (list.map(c => card(c, "wardrobe", `${c.detail ? `<span class="meta">${esc(c.detail)}</span>` : ""}${c.condition ? `<span class="meta">Condition: ${esc(c.condition)}</span>` : ""}`)).join("")
      || (store.admin ? "" : `${emptyClip}<p class="empty">Everything has found a new home. New pieces coming soon.</p>`));
}
hideSold.addEventListener("change", render);
onData(render);
// Going to a piece from the home list shows sold pieces too, so it can't be hidden.
onFocus(id => { if (id.startsWith("wardrobe-") && hideSold.checked) { hideSold.checked = false; render(); } });

// The Art page: paintings and prints (data/art.json), with a filter by type (Original, Print…).
// Each painting: { id, title, type, medium, size, price, sold, hidden, photos: [paths], views, story: [paragraphs] }.
import { $, esc, store, visible, onData, onFocus, addButton } from "../shared/core.js";
import { card } from "../shop/cards.js";

let filter = "All";
function render() {
  const items = visible(store.art);
  const types = ["All", ...new Set(items.map(a => a.type).filter(Boolean))];
  if (!types.includes(filter)) filter = "All";
  $("artFilters").innerHTML = types.length > 2 ? types.map(t => `<button class="chip" aria-pressed="${t === filter}" data-t="${esc(t)}">${esc(t)}</button>`).join("") : "";
  const shown = items.filter(a => filter === "All" || a.type === filter);
  $("artGrid").innerHTML = addButton("art", "Add a painting", "add-card")
    + (shown.map(a => card(a, "art", `<span class="meta">${esc([a.medium, a.size].filter(Boolean).join(" · "))}</span>`)).join("")
      || (store.admin ? "" : `<p class="empty">New paintings are on their way.</p>`));
}
$("artFilters").addEventListener("click", e => { const b = e.target.closest("button"); if (b) { filter = b.dataset.t; render(); } });
onData(render);
// Going to a painting from the home list shows every type, so it can't be filtered out.
onFocus(id => { if (id.startsWith("art-") && filter !== "All") { filter = "All"; render(); } });

# kimaya.ink

My site: art and clothes for sale, a devlog, and longer writing. Plain HTML, CSS and JavaScript, no build step;
GitHub Pages serves this folder as it is (`.nojekyll` stops it from turning the Markdown in `data/writing/` into pages).

## Editing the site

Go to **kimaya.ink/admin** (or add `#admin` to the address) and sign in with a GitHub token. Every page then has
Add, Edit and Delete buttons, and a bar at the bottom shows what's happening. Each change is published as a commit
on `main`; visitors see it about a minute later.

The token: a fine-grained personal access token with access to **only this repository** and **Contents: Read and
write**. The sign-in card links to GitHub's form with everything else filled in. It's kept in that browser only.

## Where things are

| Folder | What's in it |
| --- | --- |
| `index.html` | The page: every section's markup |
| `shared/` | `main.js` (the starting point), `core.js` (helpers, data, which page is showing), the pixel loom, styles every page uses |
| `home/` | The keychain, the red thread, the "Everything, in one thread" list |
| `shop/` | What Art and Wardrobe share: the pieces hanging from the red thread, the full-screen view, the Buy sheet |
| `art/`, `wardrobe/` | Each page's list |
| `writing/` | Devlog and Research lists, the reading page, and `ink.js` (Markdown, made safe to show) |
| `admin/` | Admin mode, loaded only once you sign in |
| `data/` | What's on the site: `art.json`, `wardrobe.json`, `writing.json`, and each write-up's text in `writing/<id>.md` |
| `img/` | `tags/`, `home/`, `shop/` (the clip) and `backdrop/` (the painting behind the inner pages) and `icon/` (the tab icon) for the design, `about/` (me, my room and the moon behind the page); `art/`, `wardrobe/`, `writing/` for photos added in admin mode |

To run it locally: `python3 -m http.server` in this folder, then open http://localhost:8000.

// Admin mode's link to GitHub: checks the token, reads the latest files, and publishes changes as one commit
// on main (GitHub Pages then rebuilds the site, which takes about a minute).
// The token is only ever sent to api.github.com.
export const REPO = "Kim-Kash03/kimaya.ink";
const API = "https://api.github.com", BRANCH = "main";

export class GitHubError extends Error {
  constructor(status, message) { super(message); this.status = status; }
}

// Git's own name for a file's contents (what a tree lists), so changes made elsewhere can be spotted.
export async function gitSha(text) {
  const bytes = new TextEncoder().encode(text), head = new TextEncoder().encode(`blob ${bytes.length}\0`);
  const all = new Uint8Array(head.length + bytes.length);
  all.set(head); all.set(bytes, head.length);
  return [...new Uint8Array(await crypto.subtle.digest("SHA-1", all))].map(b => b.toString(16).padStart(2, "0")).join("");
}
async function base64(blob) {
  const bytes = new Uint8Array(await blob.arrayBuffer());
  let s = "";
  for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  return btoa(s);
}
const fromBase64 = b64 => new TextDecoder().decode(Uint8Array.from(atob(b64.replace(/\s/g, "")), c => c.charCodeAt(0)));

export function connect(token) {
  async function call(method, path, body) {
    let res;
    try {
      res = await fetch(API + path, {
        method, cache: "no-store",
        headers: { Accept: "application/vnd.github+json", Authorization: `Bearer ${token}`, "X-GitHub-Api-Version": "2022-11-28", ...(body && { "Content-Type": "application/json" }) },
        body: body && JSON.stringify(body),
      });
    } catch { throw new GitHubError(0, "Couldn't reach GitHub. Check your internet connection."); }
    if (!res.ok) {
      let msg = "";
      try { msg = (await res.json()).message || ""; } catch {}
      throw new GitHubError(res.status, msg || res.statusText);
    }
    return res.status === 204 ? null : res.json();
  }
  const repo = path => `/repos/${REPO}${path}`;
  const uploaded = new WeakMap(); // picture → its blob on GitHub, so a retry doesn't upload it twice

  return {
    // Who the token belongs to. With `write`, also checks it may change the repository, by storing an empty
    // file that nothing points to (harmless; GitHub clears those away).
    async check(write = false) {
      let user;
      try { user = await call("GET", "/user"); }
      catch (e) { throw e.status === 401 ? new GitHubError(401, "GitHub didn't accept this token. Check you copied all of it, and that it hasn't expired.") : e; }
      if (write) {
        try { await call("POST", repo("/git/blobs"), { content: "", encoding: "utf-8" }); }
        catch (e) {
          if (e.status === 403 || e.status === 404) throw new GitHubError(e.status, `This token can't change ${REPO}. Make a new one with access to that repository and "Contents: Read and write".`);
          throw e;
        }
      }
      return user.login;
    },
    // The latest commit on main and every file in it: Map(path → sha).
    async snapshot() {
      const ref = await call("GET", repo(`/git/ref/heads/${BRANCH}`));
      const commit = await call("GET", repo(`/git/commits/${ref.object.sha}`));
      const tree = await call("GET", repo(`/git/trees/${commit.tree.sha}?recursive=1`));
      return { head: ref.object.sha, treeSha: commit.tree.sha, files: new Map(tree.tree.filter(t => t.type === "blob").map(t => [t.path, t.sha])) };
    },
    async readText(sha) {
      const blob = await call("GET", repo(`/git/blobs/${sha}`));
      return fromBase64(blob.content);
    },
    // files: Map(path → text or picture Blob); remove: paths to delete; expect: Map(path → the sha it should still
    // have, or null if it shouldn't exist yet), checked first so changes made somewhere else aren't overwritten.
    async publish({ files, remove = [], expect = new Map(), message }) {
      for (let attempt = 0; ; attempt++) {
        const snap = await this.snapshot();
        for (const [path, sha] of expect) {
          if ((snap.files.get(path) ?? null) !== sha) throw new GitHubError(409, `${path} was changed somewhere else (another device, or on GitHub) since this page loaded.`);
        }
        const tree = [];
        for (const [path, content] of files) {
          if (typeof content === "string") { tree.push({ path, mode: "100644", type: "blob", content }); continue; }
          if (!uploaded.has(content)) uploaded.set(content, (await call("POST", repo("/git/blobs"), { content: await base64(content), encoding: "base64" })).sha);
          tree.push({ path, mode: "100644", type: "blob", sha: uploaded.get(content) });
        }
        for (const path of remove) if (snap.files.has(path) && !files.has(path)) tree.push({ path, mode: "100644", type: "blob", sha: null });
        if (!tree.length) return snap.head;
        const newTree = await call("POST", repo("/git/trees"), { base_tree: snap.treeSha, tree });
        const commit = await call("POST", repo("/git/commits"), { message, tree: newTree.sha, parents: [snap.head] });
        try {
          await call("PATCH", repo(`/git/refs/heads/${BRANCH}`), { sha: commit.sha, force: false });
          return commit.sha;
        } catch (e) {
          // Someone else (another device) committed in between: build on top of theirs and try again.
          if (e.status === 422 && attempt < 2) continue;
          throw e;
        }
      }
    },
  };
}

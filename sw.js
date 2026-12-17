// Bump VERSION on every release (keep it in sync with APP_VERSION in index.html).
const VERSION = "atw-courtside-v83";
const CORE = ["./","index.html","drills.js","drills_adv.js","breakdowns.js","plays.js","playbook.js","playspec.js","horns.js","jrnba.js","jrnba_steps.js","diagrams.js","videos.js","moves.js","manifest.webmanifest","icons/atw-icon-192.png","icons/atw-icon-512.png","icons/atw-apple-touch-icon.png","assets/wordmark-white.webp"];
// Always fetch fresh copies from the server (skip the browser's HTTP cache) when installing.
self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(CORE.map(u => new Request(u, {cache: "reload"})))).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
// App files: saved copy first, so the app opens instantly with bad or no signal.
// New releases still arrive: the browser checks sw.js itself, a new VERSION re-downloads every file on install,
// and the page reloads once it takes over. Files are only swapped as a whole release, never one at a time.
// Fonts: cache first.
self.addEventListener("fetch", e => {
  const r = e.request; if (r.method !== "GET") return;
  const url = new URL(r.url);
  if (url.host.includes("fonts.g")) {
    e.respondWith(caches.match(r).then(hit => hit || fetch(r).then(res => { const c = res.clone(); caches.open(VERSION).then(x => x.put(r, c)); return res; })));
    return;
  }
  if (url.origin !== location.origin) return;
  const refresh = () => fetch(r, {cache: "no-store"}).then(res => { if (res.ok) { const c = res.clone(); caches.open(VERSION).then(x => x.put(r, c)); } return res; });
  e.respondWith(caches.match(r, {ignoreSearch: true}).then(hit => {
    if (hit) return hit;
    // not saved yet: try the network, and for a page fall back to the saved app
    return refresh().catch(() => caches.match("index.html"));
  }));
});

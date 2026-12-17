/* Offline cache. Bump VERSION whenever you change any file. */
const VERSION = "pzh-v2";
const CHAPTERS = Array.from({ length: 14 }, (_, i) => `chapters/ch${String(i + 1).padStart(2, "0")}.js`);
const SHELL = [
  "./", "index.html", "app.js", "hinglish.js", "pwa.js", "styles.css", "manifest.webmanifest",
  "icons/icon-192.png", "icons/icon-512.png", "vendor/mermaid.min.js",
  "pyodide/pyodide.js", "pyodide/pyodide.asm.js", "pyodide/pyodide.asm.wasm",
  "pyodide/python_stdlib.zip", "pyodide/pyodide-lock.json",
  ...CHAPTERS,
];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;
  const heavy = req.url.includes("/pyodide/") || req.url.includes("/vendor/");
  e.respondWith((async () => {
    const cache = await caches.open(VERSION);
    const hit = await cache.match(req);
    if (heavy && hit) return hit;                     // big files never change: cache first
    try {                                             // app files: network first, so updates arrive
      const res = await fetch(req.url, heavy ? {} : { cache: "no-cache" }); // skip stale HTTP cache
      if (res.ok) cache.put(req, res.clone());
      return res;
    } catch (err) {
      const old = hit || await cache.match(req, { ignoreSearch: true });
      if (old) return old;
      throw err;
    }
  })());
});

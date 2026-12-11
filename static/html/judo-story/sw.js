// Offline support for the judo reader. Same-origin files: network first, cached copy when offline,
// so updates pushed to the blog show up on the next online launch. Google Fonts: cached after first use.
// Bump VERSION when the file list changes, and the ?v= tag on the data files (here and in index.html) when they change.
const VERSION = "judo-v22";
const AUDIO_CACHE = "audio-judo-v2";   // recorded clips, kept across app versions; bump only when clips are re-recorded under the same names
const FILES = [
  "./", "index.html", "judo.css", "judo.js",
  "data/n5.js", "data/judo_text.js?v=21", "data/judo_lex.js?v=21", "data/kanji_extra.js", "data/waza_text.js?v=21", "data/audio_index.js?v=21", "data/explain.js?v=21", "data/explain_audio.js?v=21", "data/firstnotes.js?v=21",
  "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png"
];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => (k.startsWith("judo-") && k !== VERSION) || (k.startsWith("audio-judo-") && k !== AUDIO_CACHE)).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);

  if (url.hostname === "fonts.googleapis.com" || url.hostname === "fonts.gstatic.com") {
    e.respondWith(caches.open(VERSION + "-fonts").then(async c => {
      const hit = await c.match(req);
      const net = fetch(req).then(r => { if (r.ok || r.type === "opaque") c.put(req, r.clone()); return r; }).catch(() => hit);
      return hit || net;
    }));
    return;
  }

  if (url.origin !== location.origin) return;

  // Recorded clips: cache first. Safari asks for audio in byte ranges, so answer Range requests from the
  // whole cached file with a 206 (a plain 200 from a service worker makes iPhone audio fail).
  if (url.pathname.includes("/judo-story/audio/")) {
    e.respondWith((async () => {
      const c = await caches.open(AUDIO_CACHE);
      const key = url.origin + url.pathname;
      let r = await c.match(key);
      if (!r) {
        r = await fetch(key, { cache: "no-cache" });
        if (!r.ok) return r;
        await c.put(key, r.clone());
      }
      const range = req.headers.get("range");
      if (!range) return r;
      const buf = await r.arrayBuffer();
      const m = /bytes=(\d*)-(\d*)/.exec(range) || [];
      const start = m[1] ? +m[1] : 0, end = m[2] ? Math.min(+m[2], buf.byteLength - 1) : buf.byteLength - 1;
      return new Response(buf.slice(start, end + 1), { status: 206, headers: {
        "Content-Type": r.headers.get("Content-Type") || "audio/mpeg",
        "Content-Range": `bytes ${start}-${end}/${buf.byteLength}`, "Content-Length": String(end - start + 1), "Accept-Ranges": "bytes" } });
    })());
    return;
  }
  e.respondWith(
    fetch(req).then(r => {
      if (r.ok) { const copy = r.clone(); caches.open(VERSION).then(c => c.put(req, copy)); }
      return r;
    }).catch(() => caches.match(req, { ignoreSearch: true }).then(hit => hit || caches.match("index.html")))
  );
});

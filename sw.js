// ECLIPSE EC — Lightweight Service Worker (instant repeat loads + offline fallback)
const CACHE_NAME = "eclipse-ec-v50";
const SHELL_ASSETS = [
  "./",
  "./index.html",
  "./quran.html",
  "./downloads.html",
  "./media.html",
  "./live.html",
  "./setups.html",
  "./tools.html",
  "./404.html",
  "./styles.css",
  "./manifest.json",
  "./site-config.js",
  "./guild-data.js",
  "./ui-extras.js",
  "./pro-features.js",
  "./pro-gaming.js",
  "./pro-community.js",
  "./live-discord.js",
  "./pro-toolbox.js",
  "./quran-data.js",
  "./quran-engine.js",
  "./quran-magazine.js",
  "./i18n-extra.js",
  "./extras.js",
  "./app.js",
  "./downloads-data.js",
  "./downloads.js",
  "./media.js",
  "./setups.js",
  "./tools-data.js",
  "./tools.js",
  "./assets/hero-bg.webp",
  "./assets/hero-poster.jpg",
  "./assets/neon-moon.webp",
  "./assets/neon-moon-poster.jpg",
  "./assets/eclipse-qr.png",
  "./assets/owner-emblem.webp",
  "./assets/eclipse-crest.webp",
  "./assets/banner-anime.webp",
  "./assets/banner-downloads.webp",
  "./assets/banner-setups.webp",
  "./assets/banner-tools.webp",
  "./assets/banner-live.webp",
  "./assets/banner-quran.webp",
  "./assets/tools/sec-windows.webp",
  "./assets/tools/sec-hardware.webp",
  "./assets/tools/sec-storage.webp",
  "./assets/tools/sec-transfer.webp",
  "./assets/tools/sec-software.webp",
  "./assets/tools/sec-gaming.webp",
  "./assets/tools/sec-stream.webp",
  "./assets/tools/sec-media_edit.webp",
  "./assets/tools/sec-gamedev.webp",
  "./assets/tools/sec-security.webp",
  "./assets/tools/sec-homelab.webp",
  "./assets/tools/sec-ai.webp",
  "./assets/tools/sec-devdb.webp",
  "./assets/tools/sec-online_utils.webp",
  "./assets/tools/sec-learn.webp",
  "./assets/tools/sec-vm.webp",
  "./assets/tools/sec-notes_pm.webp",
  "./assets/tools/sec-files.webp",
  "./assets/audio/thumb_makkah.webp",
  "./assets/audio/thumb_dome.webp",
  "./assets/audio/thumb_madinah.webp",
  "./assets/audio/thumb_yusuf.webp",
  "./assets/audio/thumb_badr.webp",
  "./assets/audio/thumb_bandar.webp",
  "./assets/audio/thumb_nasser.webp",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(SHELL_ASSETS).catch(() => {}))
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;

  // Never cache real-time bot voice/presence feeds or audio byte ranges
  if (url.pathname.endsWith("live-state.json") || url.pathname.endsWith("guild-data.js") || url.pathname.endsWith(".mp3")) return;

  // HTML pages, site config & game catalog: Network-first so updates appear immediately
  if (
    req.headers.get("accept")?.includes("text/html")
    || url.pathname.endsWith(".html")
    || url.pathname.endsWith("site-config.js")
    || url.pathname.endsWith("downloads-data.js")
    || url.pathname === "/"
  ) {
    event.respondWith(
      fetch(req)
        .then((res) => {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((c) => c.put(req, clone));
          return res;
        })
        .catch(() => caches.match(req).then((r) => r || caches.match("./404.html")))
    );
    return;
  }

  // Static assets (CSS/JS/WebP/JPG): Stale-While-Revalidate (instant + always fresh)
  event.respondWith(
    caches.match(req).then((cached) => {
      const net = fetch(req).then((res) => {
        if (res && res.status === 200) {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((c) => c.put(req, clone));
        }
        return res;
      }).catch(() => cached);
      return cached || net;
    })
  );
});

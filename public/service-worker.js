const CACHE_NAME = "radio-wave-shell-v4";
const APP_SHELL = ["./", "./index.html", "./favicon.svg", "./site.webmanifest"];

self.addEventListener("install", event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await cache.addAll(APP_SHELL.map(path => new Request(new URL(path, self.registration.scope), { cache: "reload" })));
    const indexUrl = new URL("./index.html", self.registration.scope);
    const response = await cache.match(indexUrl);
    if (!response) throw new Error("Application shell is unavailable");
    const html = await response.text();
    const assets = Array.from(html.matchAll(/(?:src|href)="([^"]+)"/g), match => new URL(match[1], indexUrl))
      .filter(url => url.origin === self.location.origin && url.pathname.includes("/assets/"))
      .map(url => url.href);
    await cache.addAll(assets.map(url => new Request(url, { cache: "reload" })));
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith("radio-wave-shell-") && key !== CACHE_NAME).map(key => caches.delete(key)))).then(() => self.clients.claim()));
});

self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname.includes("/json/") || url.pathname.includes("/api/")) return;
  if (request.mode === "navigate") {
    event.respondWith(fetch(request, { cache: "no-cache" }).then(response => {
      if (response.ok && (url.pathname === new URL(self.registration.scope).pathname || url.pathname === new URL("index.html", self.registration.scope).pathname)) { const copy = response.clone(); void caches.open(CACHE_NAME).then(cache => cache.put("./index.html", copy)); }
      return response;
    }).catch(() => caches.match(request).then(cached => cached || new Response("This page is unavailable offline.", { status: 503, headers: { "Content-Type": "text/plain" } }))));
    return;
  }
  event.respondWith(caches.match(request).then(cached => cached || fetch(request).then(response => {
    if (response.ok && response.type === "basic") { const copy = response.clone(); void caches.open(CACHE_NAME).then(cache => cache.put(request, copy)); }
    return response;
  })));
});

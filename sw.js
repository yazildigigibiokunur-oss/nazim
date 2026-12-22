// Külliyat Nazmı — internetsiz çalışma. Sürüm kur.py'den gelir; dosyalar değişince sürüm de değişir.
const SURUM = "20261222-e3c277ee";
const KASA = "nazim-" + SURUM, YAZI = "nazim-yazi";
const CEKIRDEK = ["./", "index.html", "manifest.webmanifest", "favicon.png", "simge/apple-180.png", "simge/nazim-192.png", "simge/nazim-512.png", "simge/nazim-maskeli-512.png", "d-cekirdek.json", "d-izmeal.json", "d-lah.json", "d-lem.json", "d-lex.json", "d-meal.json", "d-mek.json", "d-metin-bar.json", "d-metin-emi1.json", "d-metin-emi2.json", "d-metin-isa.json", "d-metin-kas.json", "d-metin-lem.json", "d-metin-mek.json", "d-metin-mes.json", "d-metin-muh.json", "d-metin-soz.json", "d-metin-sua.json", "d-metin-tar.json", "d-soz.json", "d-sua.json"];

self.addEventListener("install", (e) => {
  e.waitUntil((async () => {
    const k = await caches.open(KASA);
    await k.addAll(CEKIRDEK.map((u) => new Request(u, { cache: "reload" })));
    await yaziTipleri().catch(() => {});
    await self.skipWaiting();
  })());
});

// Sayfanın Google yazı tiplerini baştan sakla (internetsiz açılışta da aynı görünsün)
async function yaziTipleri() {
  const k = await caches.open(YAZI);
  const css = "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500;1,600&family=Spectral:ital,wght@0,400;0,500;0,600;1,400&family=IBM+Plex+Mono:wght@400;500&family=Amiri:wght@400;700&display=swap";
  if (await k.match(css)) return;
  const c = await fetch(css); if (!c.ok) return;
  await k.put(css, c.clone());
  const metin = await c.text();
  const adresler = [...new Set([...metin.matchAll(/url\((https:[^)]+)\)/g)].map((m) => m[1]))];
  await Promise.all(adresler.map((u) => fetch(u, { mode: "cors" }).then((r) => r.ok && k.put(u, r)).catch(() => {})));
}

self.addEventListener("activate", (e) => {
  e.waitUntil((async () => {
    const adlar = await caches.keys();
    const eskiVardi = adlar.some((a) => a.startsWith("nazim-") && a !== KASA && a !== YAZI);
    await Promise.all(adlar.filter((a) => a.startsWith("nazim-") && a !== KASA && a !== YAZI).map((a) => caches.delete(a)));
    await self.clients.claim();
    for (const c of await self.clients.matchAll({ type: "window" })) c.postMessage({ tip: "hazir", ilk: !eskiVardi, surum: SURUM });
  })());
});

self.addEventListener("fetch", (e) => {
  const r = e.request;
  if (r.method !== "GET") return;
  const u = new URL(r.url);
  // Videolar doğrudan ağdan (Safari'de parça parça istek gerekir)
  if (u.origin === location.origin && u.pathname.includes("/v/")) return;
  // Yazı tipleri: bir kere indir, sakla
  if (u.hostname === "fonts.googleapis.com" || u.hostname === "fonts.gstatic.com") {
    e.respondWith((async () => {
      const k = await caches.open(YAZI);
      const var_ = await k.match(r);
      if (var_) return var_;
      try { const c = await fetch(r); if (c.ok || c.type === "opaque") k.put(r, c.clone()); return c; }
      catch (_) { return new Response("", { status: 504 }); }
    })());
    return;
  }
  if (u.origin !== location.origin) return;
  e.respondWith((async () => {
    const k = await caches.open(KASA);
    const sayfa = r.mode === "navigate";
    const var_ = await k.match(sayfa ? "index.html" : r, { ignoreSearch: true });
    if (var_) return var_;
    try { return await fetch(r); }
    catch (_) { return new Response("İnternet yok ve bu parça henüz kaydedilmedi.", { status: 503, headers: { "Content-Type": "text/plain; charset=utf-8" } }); }
  })());
});

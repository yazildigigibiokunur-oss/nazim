// Külliyat Nazmı — internetsiz çalışma. Sürüm kur.py'den gelir; dosyalar değişince sürüm de değişir.
const SURUM = "20261229-6eb416bd";
const KASA = "nazim-" + SURUM, YAZI = "nazim-yazi";
const CEKIRDEK = ["./", "index.html", "manifest.webmanifest", "favicon.png", "simge/apple-180.png", "simge/nazim-192.png", "simge/nazim-512.png", "simge/nazim-maskeli-512.png", "d-cekirdek.json", "d-izmeal.json", "d-lah.json", "d-lem.json", "d-lex.json", "d-meal.json", "d-mek.json", "d-metin-bar.json", "d-metin-emi1.json", "d-metin-emi2.json", "d-metin-isa.json", "d-metin-kas.json", "d-metin-lem.json", "d-metin-mek.json", "d-metin-mes.json", "d-metin-muh.json", "d-metin-soz.json", "d-metin-sua.json", "d-metin-tar.json", "d-soz.json", "d-sua.json"];
// Çalışmalar ayrı kasada: yalnız değişen dosya yeniden iner (anahtar: yol?h=özet)
const CALKASA = "kulliyat-cal", CAL = new Map([["c/k/three-r128.min.js", "9274bbcec8"], ["c/k/OrbitControls-0.128.js", "02bb4ade71"], ["c/dokuzuncu-lema-tavusun-mektubu.html", "2a5c82d742"], ["c/miracin-hikmeti-ve-meyveleri.html", "10ba6bd45d"], ["c/miracin-luzumu-ve-hakikati.html", "f7470501fa"], ["c/an-omur-ve-zaman.html", "a4356f556c"], ["c/dunya-aski-ve-vahdet-ul-vucud.html", "e4a4e0a8c8"], ["c/bir-zat-her-yerde.html", "e3759bf97a"], ["c/sozlerde-sag-yol-ve-sol-yol.html", "9c36b92be3"], ["c/bismillah-ile-kainata-secde-ile-kendine.html", "1727d86cdd"], ["c/mesel-ve-misal.html", "9d0d6ae61e"], ["c/afak-ve-enfuste-intikal-noktalari.html", "f9f6475d7b"], ["c/bir-cicegin-arkasinda-ne-var.html", "6974e47157"], ["c/yirmi-gomlek-yedi-sahife.html", "a3eec9da09"], ["c/ayni-an-sekiz-nazar.html", "7fe2be2d7c"], ["c/an-nedir-zaman-ve-an.html", "2c935ae326"], ["c/dort-unsurun-nazmi.html", "8232ede63d"], ["c/suur-ve-muhatabiyet.html", "1532ce7268"], ["c/su-bahtiyar-cemaat.html", "2b88377561"], ["c/dokuzuncu-lema-aynadaki-gunes.html", "4fe1d5e7ad"], ["c/keramet-ve-ikram.html", "28985b9c2a"], ["c/hissiyatin-iki-mertebesi-islam-ve-iman.html", "52bb16d44a"], ["c/kader-risalesi-zeyl.html", "1725f7179d"], ["c/kader-risalesi-hatime.html", "19e09f42d2"], ["c/kader-risalesi-dorduncu-mebhas.html", "d0b0c64940"], ["c/kader-risalesi-ucuncu-mebhas.html", "633a7a7c42"], ["c/kader-risalesi-ikinci-mebhas.html", "74278171f0"], ["c/kesret-i-izdivacin-hikmeti.html", "2cbab0d741"], ["c/hazret-i-zeynebin-izdivaci.html", "8017178054"], ["c/kader-risalesi-giris-ve-birinci-mebhas.html", "f31660872c"], ["c/nur-kapisi.html", "b906350b2f"], ["c/diyar-i-gurbette.html", "2154854ad2"], ["c/imam-i-mubin-ve-kitab-i-mubin.html", "1f7b1798c0"], ["c/gemi-mahser-ve-vahdet.html", "6d0c603ca3"], ["c/katran-agacinin-basinda.html", "2661424c7a"], ["c/topraktan-insana.html", "4af53c7087"], ["c/kirk-dakikalik-yol.html", "c709c0cba0"], ["c/cam-agacinin-tepesinde.html", "59d23e162e"], ["c/yirmibesinci-mektub.html", "1ab5271879"], ["c/ser-sualine-cevaplar.html", "51f3979cdf"], ["c/ayna-ile-fotograf.html", "bc0fe88793"], ["c/aynadaki-ben.html", "be712335c5"], ["c/topraktan-ve-kunden.html", "ca7754389e"], ["c/sirat-i-mustakim-uc-makamda.html", "c50b84861b"], ["c/ruhun-iki-hali.html", "fa2fc9e145"], ["c/hakikat-agaci-3b.html", "55e106f141"], ["c/hakikat-agaci.html", "8cebb7eb55"], ["c/dimagin-yedi-mertebesi.html", "a4ff7351da"], ["c/otuzuc-esma-dairesi.html", "d73474a01b"], ["c/iki-cenahli-esma.html", "62b1e17de6"], ["c/model-misali-alti-makamda.html", "2340c2e0b0"], ["c/allah-namina-almak.html", "4f616420c7"], ["c/tenezzulat-metin.html", "2f259ef57e"], ["c/kucuk-alem-buyuk-alem.html", "0ecd59ad89"], ["c/dimag-vicdan-kalb-notlu.html", "d464e70a52"], ["c/dimag-vicdan-kalb.html", "49185471e3"], ["c/temessul-ve-temsil.html", "9e228829fa"], ["c/alemler-ve-ayineler.html", "dc6bfb5bdc"], ["c/kulliyattaki-kanunlar.html", "a29a20337a"], ["c/gomlek.html", "bb976b010d"], ["c/isarat-ul-icaz-calismasi.html", "54db6ac015"], ["c/munasebet-nazmi.html", "9f555290a7"], ["c/dort-kitabin-kesintisiz-nazmi.html", "de1478369f"], ["c/iki-rabita-i-mevt.html", "5d0c34a184"], ["c/yetmis-bin-perde-ve-binbir-ukde.html", "23e0c74855"], ["c/kulliyatta-yediler.html", "88182eaeaa"], ["c/bes-nisan-sikke-hatem-turra.html", "225ed6664e"], ["c/tek-merdiven.html", "d17a8e5af3"], ["c/mahiyet-i-insan-defteri-sayfa2.jpg", "c7ee5e5514"], ["c/mahiyet-i-insan-defteri-sayfa2_kucuk.jpg", "c2557e8e43"], ["c/mahiyet-i-insan-defteri.html", "3c974371d7"], ["c/binom-acilimi.html", "eafd227010"], ["c/yedinci-sua-tablosu.html", "403e44af3e"], ["c/hayat-mertebeleri-sayfa1.jpg", "a271705653"], ["c/hayat-mertebeleri-sayfa2.jpg", "ff88e5e6e0"], ["c/hayat-mertebeleri-sayfa3.jpg", "82bb37e627"], ["c/hayat-mertebeleri.html", "33ee11fba8"], ["c/dokuzuncu-suanin-dokuz-makami.html", "afb62fab76"], ["c/lemaatin-nazmi.html", "1656527a21"], ["c/muhakematin-nazmi.html", "3d2d149760"], ["c/mesnevi-i-nuriyenin-nazmi.html", "430f8d9836"], ["c/fikrin-mecra-yi-tabiisi.html", "1805a66c96"], ["c/ham-ve-uc-kuvve.html", "c21df96d56"], ["c/yedi-kat-sema.html", "8db5e83496"], ["c/tenezzulat-i-ilahiye.html", "ea9d1e01f9"], ["c/cihat-i-sitte.html", "1a3a1aa840"], ["c/hayatin-bes-tabakasi.html", "ce1c568e05"], ["c/iki-meyve-bes-oda.html", "3eed83566f"], ["c/duanin-bes-nuktesi.html", "eb9c2337fb"], ["c/mirac-terakkinin-muntehasi.html", "8e24f32856"], ["c/bana-goz-kulak-ol.html", "060fa9b7bf"], ["c/namazin-cekirdekleri.html", "adb28b893a"], ["c/kabre-giden-uc-yol.html", "09477b0c84"], ["c/onuncu-soz-zabitin-cuzdani.html", "cb63c257ec"], ["c/tehlilin-bes-kelimesi.html", "43f86f7a5c"], ["c/kirk-vecihle-icaz.html", "c209987fc3"], ["c/sistem-icmali.html", "e31ff06cd3"], ["c/sistem-mertebeleri.html", "821de23350"], ["c/nazimlarin-seruveni.html", "e8b8ce6025"], ["c/lahikalarin-nazmi.html", "35e3c96fc6"]]);
const calYol = (u) => { const i = u.pathname.lastIndexOf("/c/"); return i < 0 ? "" : u.pathname.slice(i + 1); };
async function calGetir(yol) {
  const k = await caches.open(CALKASA), a = yol + "?h=" + CAL.get(yol);
  const var_ = await k.match(a); if (var_) return var_;
  const c = await fetch(a); if (c.ok) await k.put(a, c.clone());
  return c;
}
let calIs = null;
async function calIndir() {
  const k = await caches.open(CALKASA), gecerli = new Set([...CAL].map(([y, o]) => new URL(y + "?h=" + o, self.registration.scope).href));
  for (const r of await k.keys()) if (!gecerli.has(r.url)) await k.delete(r);
  for (const y of CAL.keys()) { try { await calGetir(y); } catch (_) { return; } }
}
self.addEventListener("message", (e) => { if (e.data && e.data.tip === "cal-indir") e.waitUntil(calIs || (calIs = calIndir().finally(() => { calIs = null; }))); });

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
  if (CAL.has(calYol(u))) {
    e.respondWith(calGetir(calYol(u)).catch(() => new Response("<meta charset=utf-8><p style='font:18px system-ui;padding:24px'>İnternet yok ve bu çalışma henüz indirilmedi.</p>", { status: 503, headers: { "Content-Type": "text/html; charset=utf-8" } })));
    return;
  }
  e.respondWith((async () => {
    const k = await caches.open(KASA);
    const sayfa = r.mode === "navigate";
    const var_ = await k.match(sayfa ? "index.html" : r, { ignoreSearch: true });
    if (var_) return var_;
    try { return await fetch(r); }
    catch (_) { return new Response("İnternet yok ve bu parça henüz kaydedilmedi.", { status: 503, headers: { "Content-Type": "text/plain; charset=utf-8" } }); }
  })());
});

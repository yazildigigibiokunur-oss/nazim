// Külliyat Nazmı — internetsiz çalışma. Sürüm kur.py'den gelir; dosyalar değişince sürüm de değişir.
const SURUM = "20270101-ab9d0790";
const KASA = "nazim-" + SURUM, YAZI = "nazim-yazi";
const CEKIRDEK = ["./", "index.html", "manifest.webmanifest", "favicon.png", "simge/apple-180.png", "simge/nazim-192.png", "simge/nazim-512.png", "simge/nazim-maskeli-512.png", "d-cekirdek.json", "d-izmeal.json", "d-lah.json", "d-lem.json", "d-lex.json", "d-meal.json", "d-mek.json", "d-metin-bar.json", "d-metin-emi1.json", "d-metin-emi2.json", "d-metin-isa.json", "d-metin-kas.json", "d-metin-lem.json", "d-metin-mek.json", "d-metin-mes.json", "d-metin-muh.json", "d-metin-soz.json", "d-metin-sua.json", "d-metin-tar.json", "d-soz.json", "d-sua.json"];
// Çalışmalar ayrı kasada: yalnız değişen dosya yeniden iner (anahtar: yol?h=özet)
const CALKASA = "kulliyat-cal", CAL = new Map([["c/k/three-r128.min.js", "9274bbcec8"], ["c/k/OrbitControls-0.128.js", "02bb4ade71"], ["c/cekirdekten-meyveye-hakikat-i-muhammediye-agaci.html", "4e883a26c6"], ["c/miracin-ilk-uc-esasi-uc-sual-bir-yol.html", "0e1864e2a8"], ["c/ettahiyyatu-o-gecenin-sozleri.html", "aaeb94ec7e"], ["c/ibrahimi-salavat-nicin-boyle-nicin-her-gun.html", "ddd5f9ede4"], ["c/mirac-nicin-nasil-ne-icin.html", "ea346d2fc3"], ["c/miracin-bes-meyvesi.html", "17b62b952e"], ["c/dokuzuncu-lema-tavusun-mektubu.html", "a605a79feb"], ["c/miracin-hikmeti-ve-meyveleri.html", "03c3b93cf4"], ["c/miracin-luzumu-ve-hakikati.html", "269bcda159"], ["c/an-omur-ve-zaman.html", "a4356f556c"], ["c/dunya-aski-ve-vahdet-ul-vucud.html", "56bd321cf3"], ["c/bir-zat-her-yerde.html", "e3759bf97a"], ["c/sozlerde-sag-yol-ve-sol-yol.html", "9c36b92be3"], ["c/bismillah-ile-kainata-secde-ile-kendine.html", "7fd9004b11"], ["c/mesel-ve-misal.html", "9d0d6ae61e"], ["c/afak-ve-enfuste-intikal-noktalari.html", "f9f6475d7b"], ["c/bir-cicegin-arkasinda-ne-var.html", "ffe2a30dfd"], ["c/yirmi-gomlek-yedi-sahife.html", "7cca955d66"], ["c/ayni-an-sekiz-nazar.html", "7fe2be2d7c"], ["c/an-nedir-zaman-ve-an.html", "2c935ae326"], ["c/dort-unsurun-nazmi.html", "8232ede63d"], ["c/suur-ve-muhatabiyet.html", "1c88b70382"], ["c/su-bahtiyar-cemaat.html", "001f338a05"], ["c/dokuzuncu-lema-aynadaki-gunes.html", "e526555b3b"], ["c/keramet-ve-ikram.html", "b853993833"], ["c/hissiyatin-iki-mertebesi-islam-ve-iman.html", "4fe82793e7"], ["c/kader-risalesi-zeyl.html", "6b5f49f735"], ["c/kader-risalesi-hatime.html", "c3f5fae3db"], ["c/kader-risalesi-dorduncu-mebhas.html", "26eea2a909"], ["c/kader-risalesi-ucuncu-mebhas.html", "855ab4968c"], ["c/kader-risalesi-ikinci-mebhas.html", "f211cc4d38"], ["c/kesret-i-izdivacin-hikmeti.html", "420a9ad994"], ["c/hazret-i-zeynebin-izdivaci.html", "ee48ad71cf"], ["c/kader-risalesi-giris-ve-birinci-mebhas.html", "3098050133"], ["c/nur-kapisi.html", "fc6b4c06cd"], ["c/diyar-i-gurbette.html", "a9c5ab7d04"], ["c/imam-i-mubin-ve-kitab-i-mubin.html", "0b8530d6e1"], ["c/gemi-mahser-ve-vahdet.html", "25030b3600"], ["c/katran-agacinin-basinda.html", "f040c70930"], ["c/topraktan-insana.html", "d5d49cbbcb"], ["c/kirk-dakikalik-yol.html", "30e69ca98e"], ["c/cam-agacinin-tepesinde.html", "730ba2b1ac"], ["c/yirmibesinci-mektub.html", "8c63454fac"], ["c/ser-sualine-cevaplar.html", "51f3979cdf"], ["c/ayna-ile-fotograf.html", "023e0cf017"], ["c/aynadaki-ben.html", "be712335c5"], ["c/topraktan-ve-kunden.html", "8e262e01c7"], ["c/sirat-i-mustakim-uc-makamda.html", "76561b67c6"], ["c/ruhun-iki-hali.html", "cf4cf92c54"], ["c/hakikat-agaci-3b.html", "eff513d3f8"], ["c/hakikat-agaci.html", "20c244146d"], ["c/dimagin-yedi-mertebesi.html", "dd768ffee1"], ["c/otuzuc-esma-dairesi.html", "8bf48d1fe6"], ["c/iki-cenahli-esma.html", "62b1e17de6"], ["c/model-misali-alti-makamda.html", "91306e8dd5"], ["c/allah-namina-almak.html", "3edfff44a5"], ["c/tenezzulat-metin.html", "0b39fa54a6"], ["c/kucuk-alem-buyuk-alem.html", "cec7c9e17e"], ["c/dimag-vicdan-kalb-notlu.html", "687f07d183"], ["c/dimag-vicdan-kalb.html", "9e8e58cfb5"], ["c/temessul-ve-temsil.html", "8c77100cdd"], ["c/alemler-ve-ayineler.html", "0fd29e8ac5"], ["c/kulliyattaki-kanunlar.html", "a29a20337a"], ["c/gomlek.html", "853330c77a"], ["c/isarat-ul-icaz-calismasi.html", "054e41e91b"], ["c/munasebet-nazmi.html", "05888f2995"], ["c/dort-kitabin-kesintisiz-nazmi.html", "ebd6ccc48d"], ["c/iki-rabita-i-mevt.html", "e672d7759b"], ["c/yetmis-bin-perde-ve-binbir-ukde.html", "313ee916bd"], ["c/kulliyatta-yediler.html", "88182eaeaa"], ["c/bes-nisan-sikke-hatem-turra.html", "73385d7cb4"], ["c/tek-merdiven.html", "752e93dd55"], ["c/mahiyet-i-insan-defteri-sayfa2.jpg", "c7ee5e5514"], ["c/mahiyet-i-insan-defteri-sayfa2_kucuk.jpg", "c2557e8e43"], ["c/mahiyet-i-insan-defteri.html", "dc15aa270a"], ["c/binom-acilimi.html", "85b60b90c3"], ["c/yedinci-sua-tablosu.html", "dc05b00ecc"], ["c/hayat-mertebeleri-sayfa1.jpg", "a271705653"], ["c/hayat-mertebeleri-sayfa2.jpg", "ff88e5e6e0"], ["c/hayat-mertebeleri-sayfa3.jpg", "82bb37e627"], ["c/hayat-mertebeleri.html", "4fd2fdfb7c"], ["c/dokuzuncu-suanin-dokuz-makami.html", "7e3322c3bc"], ["c/lemaatin-nazmi.html", "8d47b79141"], ["c/muhakematin-nazmi.html", "a1df74d8f5"], ["c/mesnevi-i-nuriyenin-nazmi.html", "c6563a6411"], ["c/fikrin-mecra-yi-tabiisi.html", "03e9081315"], ["c/ham-ve-uc-kuvve.html", "3a232c6e30"], ["c/yedi-kat-sema.html", "cbec232ab7"], ["c/tenezzulat-i-ilahiye.html", "cff0e65035"], ["c/cihat-i-sitte.html", "52e4781f32"], ["c/hayatin-bes-tabakasi.html", "2be00bbf28"], ["c/iki-meyve-bes-oda.html", "59e782dd84"], ["c/duanin-bes-nuktesi.html", "c3470d8520"], ["c/mirac-terakkinin-muntehasi.html", "b935f19509"], ["c/bana-goz-kulak-ol.html", "82af4adc34"], ["c/namazin-cekirdekleri.html", "1793917585"], ["c/kabre-giden-uc-yol.html", "c3fb8c9829"], ["c/onuncu-soz-zabitin-cuzdani.html", "4f474b1e1e"], ["c/tehlilin-bes-kelimesi.html", "7920267690"], ["c/kirk-vecihle-icaz.html", "7e218ffeb9"], ["c/sistem-icmali.html", "8ae2ad119a"], ["c/sistem-mertebeleri.html", "821de23350"], ["c/nazimlarin-seruveni.html", "14c62a599c"], ["c/lahikalarin-nazmi.html", "375e699689"]]);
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

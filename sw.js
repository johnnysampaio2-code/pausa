// Pausa do Johnny: guarda o app no celular para funcionar sem internet.
// Com internet, sempre busca a versão nova primeiro; sem internet, usa a guardada.
const CACHE = "pausa-v38";
const FILES = ["./", "index.html", "manifest.json", "icon-192.png", "icon-512.png", "trilha.js", "biblioteca-img.js", "bib/mamona.jpg", "bib/comigo-ninguem-pode.jpg", "bib/espirradeira.jpg", "bib/copo-de-leite.jpg", "bib/mandioca.jpg", "biblioteca.js", "ceu.js", "cozinha.js", "cozinha-figs.js", "cozinha-fotos.js"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, {cache: "reload"})))).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

function guarda(req, res) {
  if (res && res.ok && new URL(req.url).origin === self.location.origin) {
    const copy = res.clone();
    caches.open(CACHE).then(c => c.put(req, copy));
  }
  return res;
}

self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  const doApp = url.origin === self.location.origin;
  if (url.hostname === "api.open-meteo.com") return; // previsão: sempre da rede (o app guarda a própria cópia)
  if (doApp) {
    // rede primeiro (no máximo 4 s), depois a cópia guardada
    e.respondWith(new Promise(resolve => {
      let feito = false;
      const fallback = () => caches.match(req, {ignoreSearch: true}).then(hit => hit || (req.mode === "navigate" ? caches.match("./") : undefined));
      const t = setTimeout(() => fallback().then(hit => { if (hit && !feito) { feito = true; resolve(hit); } }), 4000);
      fetch(req.url, {cache: "no-cache", credentials: "same-origin"}).then(res => { clearTimeout(t); guarda(req, res); if (!feito) { feito = true; resolve(res); } })
        .catch(() => { clearTimeout(t); fallback().then(hit => { if (!feito) { feito = true; resolve(hit || Response.error()); } }); });
    }));
    return;
  }
  // fontes e outros: cópia guardada primeiro
  e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(res => {
    if (res && (res.ok || res.type === "opaque")) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
    return res;
  }).catch(() => hit)));
});

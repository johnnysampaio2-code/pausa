// Pausa do Johnny: guarda o app no celular para funcionar sem internet.
// Com internet, sempre busca a versão nova primeiro; sem internet, usa a guardada.
const CACHE = "pausa-v47";
const FOTOS = "pausa-biomas-fotos-2"; // fotos dos biomas: cache separado, não é apagado a cada versão
const FILES = ["./", "index.html", "manifest.json", "icon-192.png", "icon-512.png", "trilha.js", "biblioteca-img.js", "bib/mamona.jpg", "bib/comigo-ninguem-pode.jpg", "bib/espirradeira.jpg", "bib/copo-de-leite.jpg", "bib/mandioca.jpg", "biblioteca.js", "ceu.js", "artes.js", "artes/hortus.jpg", "biomas-dados.js", "biomas-fotos.js", "biomas.js", "cozinha.js", "cozinha-figs.js", "cozinha-fotos.js", "corpo.js", "completas-dados.js", "completas.js", "oracoes-salmos.js", "oracoes.js", "agora.js", "teia-mapa.js", "teia-dados.js", "teia.js", "disciplinas-dados.js", "disciplinas.js"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, {cache: "reload"}))))
    .then(() => guardaFotos()).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE && k !== FOTOS).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

// guarda as fotos dos biomas (Wikimedia Commons, lista em biomas-fotos.js) uma vez, num cache que não é apagado a cada versão.
// Se alguma falhar (sem internet), tenta de novo na próxima versão; ao abrir a foto online ela também é guardada.
function guardaFotos() {
  return fetch("biomas-fotos.js", {cache: "reload"}).then(r => r.text()).then(t => {
    const urls = (t.match(/biomas\/[a-z-]+\.jpg/g) || []).map(u => new URL(u, self.registration.scope).href);
    return caches.open(FOTOS).then(c => Promise.all(urls.map(u =>
      c.match(u).then(hit => hit || fetch(u).then(res => res.ok ? c.put(u, res) : null).catch(() => null)))));
  }).catch(() => null);
}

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
  if (doApp && /\/(biomas|cozinha|agora)\/[a-z-]+\.jpg$/.test(url.pathname)) { // fotos dos biomas e da cozinha: cópia guardada primeiro, no cache que fica
    e.respondWith(caches.match(req.url).then(hit => hit || fetch(req).then(res => {
      if (res && res.ok) { const copy = res.clone(); caches.open(FOTOS).then(c => c.put(req.url, copy)); }
      return res;
    })));
    return;
  }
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
  if (url.hostname === "upload.wikimedia.org") { // fotos dos biomas: cópia guardada primeiro, no cache que fica
    e.respondWith(caches.match(req.url).then(hit => hit || fetch(req.url, {mode: "cors", credentials: "omit", referrerPolicy: "no-referrer"}).then(res => {
      if (res && res.ok) { const copy = res.clone(); caches.open(FOTOS).then(c => c.put(req.url, copy)); }
      return res;
    }).catch(() => fetch(req))));
    return;
  }
  // fontes e outros: cópia guardada primeiro
  e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(res => {
    if (res && (res.ok || res.type === "opaque")) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
    return res;
  }).catch(() => hit)));
});

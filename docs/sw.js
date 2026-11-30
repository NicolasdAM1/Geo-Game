/* GEO – Service Worker. Cache versionado para uso offline.
 * Caminhos relativos ao escopo do SW (o site roda em /Geo-Game/ no GitHub Pages). */
const VERSAO = 'geo-v3';
const CACHE_APP = VERSAO;
const CACHE_FONTES = VERSAO + '-fontes';

const ARQUIVOS = [
  './',
  './Assets/Background.png',
  './Assets/CachorroPirata.png',
  './Assets/GataPirata.png',
  './Assets/X-MarksTheSpot.png',
  './Frontend/biomas-do-brasil.html',
  './Frontend/regioes-e-estados.html',
  './Frontend/relevo-e-paisagens.html',
  './Frontend/ciclo-da-agua.html',
  './Frontend/tempo-e-clima.html',
  './Frontend/campo-e-cidade.html',
  './Frontend/continentes-e-oceanos.html',
  './Frontend/mapas-e-legendas.html',
  './Frontend/meu-lugar.html',
  './Frontend/rosa-dos-ventos.html',
  './data/conteudos/biomas-do-brasil.js',
  './data/conteudos/regioes-e-estados.js',
  './data/conteudos/relevo-e-paisagens.js',
  './data/conteudos/ciclo-da-agua.js',
  './data/conteudos/tempo-e-clima.js',
  './data/conteudos/campo-e-cidade.js',
  './data/conteudos/continentes-e-oceanos.js',
  './data/conteudos/mapas-e-legendas.js',
  './data/conteudos/meu-lugar.js',
  './data/conteudos/rosa-dos-ventos.js',
  './data/dicionario.js',
  './data/jogos.js',
  './data/jogos.json',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './icons/icon.svg',
  './index.html',
  './manifest.json',
  './shared/README.md',
  './shared/config.js',
  './shared/engine.js',
  './shared/state.js',
  './shared/styles.css'
];

// Pré-cache: cada arquivo é adicionado separadamente; se algum ainda não existir, a instalação continua.
self.addEventListener('install', (ev) => {
  ev.waitUntil(
    caches.open(CACHE_APP).then((cache) =>
      Promise.all(ARQUIVOS.map((a) => cache.add(a).catch(() => {})))
    ).then(() => self.skipWaiting())
  );
});

// Ativação: remove caches de versões antigas.
self.addEventListener('activate', (ev) => {
  ev.waitUntil(
    caches.keys()
      .then((nomes) => Promise.all(nomes.filter((n) => n !== CACHE_APP && n !== CACHE_FONTES).map((n) => caches.delete(n))))
      .then(() => self.clients.claim())
  );
});

function guardar(cache, req, resp) {
  if (resp && resp.ok) cache.put(req, resp.clone());
  return resp;
}

// Páginas: rede primeiro, cache como reserva (conteúdo sempre atualizado quando online).
function redePrimeiro(req) {
  return fetch(req).then((resp) => {
    const copia = resp.clone();
    caches.open(CACHE_APP).then((c) => guardar(c, req, copia));
    return resp;
  }).catch(() =>
    caches.match(req, { ignoreSearch: true }).then((r) => r || caches.match('./index.html'))
  );
}

// Demais arquivos: cache primeiro, atualizando em segundo plano.
function cachePrimeiro(req) {
  return caches.match(req, { ignoreSearch: true }).then((cacheado) => {
    const rede = fetch(req).then((resp) => {
      caches.open(CACHE_APP).then((c) => guardar(c, req, resp.clone()));
      return resp;
    }).catch(() => cacheado);
    return cacheado || rede;
  });
}

// Google Fonts: serve do cache e atualiza em segundo plano.
function staleWhileRevalidate(req) {
  return caches.open(CACHE_FONTES).then((cache) =>
    cache.match(req).then((cacheado) => {
      const rede = fetch(req).then((resp) => { if (resp && (resp.ok || resp.type === 'opaque')) cache.put(req, resp.clone()); return resp; })
        .catch(() => cacheado);
      return cacheado || rede;
    })
  );
}

self.addEventListener('fetch', (ev) => {
  const req = ev.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    ev.respondWith(staleWhileRevalidate(req));
    return;
  }
  if (url.origin !== self.location.origin) return;

  const ehHtml = req.mode === 'navigate' || (req.headers.get('accept') || '').includes('text/html');
  ev.respondWith(ehHtml ? redePrimeiro(req) : cachePrimeiro(req));
});

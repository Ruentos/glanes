// Cache hors ligne de Glanes. Incrémenter VERSION à chaque changement de fichier.
const VERSION = "glanes-v709";
const FICHIERS = [
  "./", "index.html", "manifest.json", "css/app.css",
  "js/app.js", "js/donnees.js",
  "js/logique/dates.js", "js/logique/texte.js", "js/logique/stockage.js", "js/logique/srs.js",
  "js/logique/serie.js", "js/logique/bluff.js", "js/logique/rituel.js", "js/logique/herbier.js", "js/logique/verte.js",
  "js/ecrans/commun.js", "js/ecrans/accueil.js", "js/ecrans/rituel.js", "js/ecrans/libre.js",
  "js/ecrans/herbier.js", "js/ecrans/fiche.js", "js/ecrans/reglages.js", "js/ecrans/verte.js",
  "data/lexique.tsv", "data/riches.json", "data/sources-10k.txt", "data/sources-20k.txt",
  "icons/icon-180.png", "icons/icon-192.png", "icons/icon-512.png",
];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FICHIERS)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(caches.keys()
    .then(cles => Promise.all(cles.filter(k => k.startsWith("glanes-") && k !== VERSION).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

// Cache d'abord (hors ligne), puis rafraîchissement en arrière-plan.
// Les polices Google sont aussi mises en cache après leur premier chargement.
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  const url = new URL(e.request.url);
  const police = url.hostname === "fonts.googleapis.com" || url.hostname === "fonts.gstatic.com";
  if (url.origin !== location.origin && !police) return;
  e.respondWith(caches.open(VERSION).then(async cache => {
    const trouve = await cache.match(e.request, { ignoreSearch: url.origin === location.origin });
    const reseau = fetch(e.request).then(r => { if (r.ok || r.type === "opaque") cache.put(e.request, r.clone()); return r; })
      .catch(() => trouve);
    return trouve || reseau;
  }));
});

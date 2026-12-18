// GOAT NSI : fonctionne hors connexion.
// Quand tu modifies une page, augmente le numéro de version pour que les téléphones la rechargent.
const VERSION = "goat-nsi-v40";
const PAGES = [
  "/",
  "/variables/",
  "/boucle-for/","/conditions/","/boucle-while/","/listes/","/tuples/","/dictionnaires/","/fonctions/","/conversion/","/parcours/","/parcours/lecons.js","/intro/","/anim/","/bilan/","/prof/","/prof/seances.js","/cartes/","/algos/","/python/","/codes/","/codes/lien.js","/codes/codes.js","/fiches/","/tables/","/archi/","/web/","/histoire/","/engine/programme.js","/engine/notions.js","/cartes/cartes.js",
  "/engine/boites.css","/engine/boites.js","/engine/pourquoi.js","/engine/commun.js","/engine/badges.js","/engine/chevre.js", "/engine/ralenti.js", "/engine/idees.js", "/engine/jeu.js", "/parcours/idees-auto.js", "/reviser/","/engine/qrcode.js","/engine/recherche.js","/engine/themes.js", "/engine/suivi.js","/engine/config.js","/engine/nuage.js","/conditions/mission.js","/boucle-while/mission.js","/listes/mission.js","/tuples/mission.js","/dictionnaires/mission.js","/fonctions/mission.js","/engine/python.js","/engine/python-worker.js","/engine/brython.min.js",
  "/manifest.webmanifest",
  "/icons/goat.svg",
  "/icons/icon-192.png",
  "/icons/icon-512.png",
  "/icons/apple-touch-icon.png"
];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(PAGES)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Réseau d'abord (pour avoir la dernière version), sinon le cache (hors connexion).
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const u = new URL(req.url);
  if (u.origin !== location.origin && !u.hostname.startsWith("fonts.")) return;   // API Supabase, etc. : jamais de cache
  e.respondWith(
    fetch(req)
      .then(res => {
        if (res.ok && (new URL(req.url).origin === location.origin || req.url.startsWith("https://fonts."))) {
          const copy = res.clone();
          caches.open(VERSION).then(c => c.put(req, copy));
        }
        return res;
      })
      .catch(() => caches.match(req)
        .then(r => r || caches.match(req, { ignoreSearch: true }))   // /parcours/?lecon=… hors connexion
        .then(r => r || caches.match("/")))
  );
});

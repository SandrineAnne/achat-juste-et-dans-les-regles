/* Achat juste — copie installée (RG-42). Ce fichier est le seul à parler au réseau, et seulement avec le site de l'outil.
   Il garde la page sur l'ordinateur, puis prend la version suivante en entier avant de la proposer. */
'use strict';
const COPIE = 'achat-juste-__EMPREINTE__', LIBELLE = '__LIBELLE__', PAGE = './', FICHIERS = [PAGE, './manifest.webmanifest', './icone-192.png', './icone-512.png'];
self.addEventListener('install', ev => ev.waitUntil((async () => {
  const c = await caches.open(COPIE);
  // Une seule réponse manquante annule tout : l'ancienne version reste en place.
  try { for (const f of FICHIERS) { const r = await fetch(new Request(f, { cache: 'reload', credentials: 'omit' })); if (!r.ok || r.redirected) throw new Error('fichier absent : ' + f); await c.put(f, r); } } catch (e) { await caches.delete(COPIE); throw e; }
})()));
self.addEventListener('activate', ev => ev.waitUntil((async () => { for (const k of await caches.keys()) if (k.startsWith('achat-juste-') && k !== COPIE) await caches.delete(k); await self.clients.claim(); })()));
self.addEventListener('message', ev => { if (ev.data === 'version' && ev.ports[0]) ev.ports[0].postMessage(LIBELLE); if (ev.data === 'ouvrir') self.skipWaiting(); });
self.addEventListener('fetch', ev => {
  const u = new URL(ev.request.url), ici = new URL(self.registration.scope); if (ev.request.method !== 'GET' || u.origin !== ici.origin || !u.pathname.startsWith(ici.pathname)) return;
  const nom = u.pathname.slice(ici.pathname.length), cle = nom === '' || nom === 'index.html' ? PAGE : './' + nom;
  if (FICHIERS.includes(cle)) ev.respondWith(caches.open(COPIE).then(c => c.match(cle)).then(r => r || fetch(ev.request)));
});

/* Achat juste — version installée : proposer l'installation, annoncer la version suivante (RG-42). Présent seulement dans la page publiée sur le site. */
'use strict';
(() => {
  if (!('serviceWorker' in navigator) || !window.isSecureContext || !/^https?:$/.test(location.protocol)) return;
  const zone = $('alerte-base'), pied = $('installation'); let demande = null, rechargee = false;
  const dejaInstallee = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  const lire = w => new Promise(ok => { const c = new MessageChannel(); c.port1.onmessage = ev => ok(String(ev.data)); w.postMessage('version', [c.port2]); setTimeout(() => ok(''), 1500); });
  async function annoncerVersion(w) {
    const v = await lire(w); if ($('nouvelle-version')) $('nouvelle-version').remove();
    const texte = el('span', {}, 'Nouvelle version prête' + (v ? ' : ' + v : '') + '. Elle s’ouvrira au prochain démarrage.');
    const bouton = el('button', { type: 'button', class: 'second', onclick: () => {
      if (travailEnCours() && !etat.exemple && !bouton.dataset.pret) { bouton.dataset.pret = '1'; bouton.textContent = 'Confirmer : l’ouvrir sans enregistrer'; texte.textContent = 'Un travail est en cours. Il sera perdu s’il n’est pas enregistré.'; return; }
      etat.exemple = true; w.postMessage('ouvrir');
    } }, 'L’ouvrir maintenant');
    zone.append(el('div', { class: 'message nouvelle', id: 'nouvelle-version' }, texte, ' ', bouton));
  }
  const suivre = w => { if (w) w.addEventListener('statechange', () => { if (w.state === 'installed' && navigator.serviceWorker.controller) annoncerVersion(w); }); };
  const premier = !navigator.serviceWorker.controller;
  navigator.serviceWorker.addEventListener('controllerchange', () => { if (premier || rechargee) return; rechargee = true; location.reload(); });
  navigator.serviceWorker.register('./sw.js', { scope: './', updateViaCache: 'none' }).then(r => {
    if (r.waiting && navigator.serviceWorker.controller) annoncerVersion(r.waiting); suivre(r.installing); r.addEventListener('updatefound', () => suivre(r.installing));
    setInterval(() => r.update().catch(() => {}), 6 * 3600 * 1000);
    r.active && r.update().catch(() => {});
    navigator.serviceWorker.ready.then(() => { $('hors-ligne').textContent = 'Cette page fonctionne maintenant sans Internet et se met à jour seule.'; });
  }).catch(() => { $('hors-ligne').textContent = 'La copie hors ligne n’a pas pu être préparée (E-MAJ-01). L’outil fonctionne quand même.'; });
  window.addEventListener('beforeinstallprompt', ev => { ev.preventDefault(); demande = ev; if (!dejaInstallee()) $('installer').hidden = false; });
  window.addEventListener('appinstalled', () => { $('installer').hidden = true; annoncer('Achat juste est installé.'); });
  pied.append(el('button', { type: 'button', class: 'lien', id: 'installer', hidden: true, onclick: async () => { if (!demande) return; demande.prompt(); await demande.userChoice; demande = null; $('installer').hidden = true; } }, 'Installer sur cet ordinateur'), ' ', el('span', { id: 'hors-ligne', role: 'status' }));
})();

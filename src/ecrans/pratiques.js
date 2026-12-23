/* Achat juste — le bouton « Bonnes pratiques » : les conseils apparaissent sous la case, au fil de la saisie (RG-70 à RG-72). */
'use strict';
const source = c => el('span', { class: 'meta' }, lienPublic(c.guide.lien, c.guide.nom), ', ' + c.guide.date + ', page ' + c.page);
/* Ce que d'autres collectivités ont publié. Un avis montre un usage, pas un modèle. */
function vuAuBoamp(cle) {
  if (!['objet', 'lots'].includes(cle) || !texteUtile(etat.achat.objet)) return null;
  const r = avisDesAutres(cle === 'lots' ? 1000 : 3); if (!r) return null;
  if (cle === 'lots') { const l = r.liste.filter(k => k.lots > 1).length; return r.liste.length < 5 ? null : el('p', { class: 'boamp' }, el('strong', {}, 'Au BOAMP : '), l + ' collectivités sur ' + r.liste.length + ' ont publié un achat semblable découpé en lots.'); }
  return el('div', { class: 'boamp' }, el('p', {}, el('strong', {}, 'Au BOAMP, d’autres ont écrit : ')), el('ul', {}, r.liste.map(k => el('li', {}, '« ' + k.objet + ' » ', lienPublic('https://www.boamp.fr/pages/avis/?q=idweb:' + encodeURIComponent(k.id), 'Lire l’avis')))), el('p', { class: 'meta' }, 'Un avis publié montre un usage. Il n’a pas été vérifié.'));
}
const texteUtile = t => String(t || '').trim().length > 3;
const PASTILLES = { fait: '✓', voir: '?', info: 'i' }, DITS = { fait: 'Repéré', voir: 'À regarder', info: 'En ce moment' };
// Deux cases côte à côte : le conseil passe dessous, sur toute la largeur, et rappelle de quelle case il parle.
const cotes = h => h.parentElement.classList.contains('duo'), zoneDe = h => (cotes(h) ? (h.nextElementSibling && h.nextElementSibling.matches('.conseils') ? h.nextElementSibling : null) : h.querySelector(':scope > .conseils'));
function conseilsDuChamp(n) {
  const hote = n.closest('.champ') || n, cle = n.dataset.cle, l = AJ.pratiques.pour(etat.parcours, cle, etat.achat, etat.suivi, aujourdhui()); let zone = zoneDe(hote);
  if (!l.length) { if (zone) zone.remove(); return; }
  const objet = ['objet', 'lots'].includes(cle) ? etat.achat.objet : '', empreinte = JSON.stringify([l.map(x => [x.id, x.constat]), objet]); if (zone && zone.dataset.vu === empreinte) return;
  if (!zone) { zone = el('div', { class: 'conseils', 'aria-live': 'polite' }); cotes(hote) ? hote.after(zone) : hote.append(zone); }
  zone.dataset.vu = empreinte;
  mettre(vider(zone), el('p', { class: 'titre' }, (l.length > 1 ? 'Bonnes pratiques' : 'Bonne pratique') + (cotes(hote) ? ' : ' + hote.querySelector('label, legend, .etiquette').textContent : '')), el('ul', {}, l.map(x => el('li', {}, el('span', {}, x.t), x.constat ? el('span', { class: 'constat ' + x.constat.etat }, el('b', { 'aria-hidden': 'true' }, PASTILLES[x.constat.etat]), el('span', { class: 'cache' }, DITS[x.constat.etat] + ' : '), x.constat.dit) : null, x.lien ? el('button', { type: 'button', class: 'lien', onclick: () => { if (x.lien[0] === 'mieux') mieux().points = null; allerA(x.lien[0], x.lien[1]); } }, x.lien[2]) : null, source(x)))), vuAuBoamp(cle));
}
const ancres = () => { const cles = AJ.pratiques.cles(etat.parcours), vues = new Set(); return [...$('contenu').querySelectorAll('[data-cle]')].filter(n => { const h = n.closest('.champ') || n; if (!cles.includes(n.dataset.cle) || vues.has(h) || !AJ.pratiques.pour(etat.parcours, n.dataset.cle, etat.achat, etat.suivi, aujourdhui()).length) return false; vues.add(h); return true; }); };
const rempli = n => { const c = n.dataset.cle; return n.matches('input[type=radio]') ? Boolean(etat.achat[c] || etat.suivi[c]) : 'value' in n ? Boolean(String(n.value).trim()) : c === 'quantites' ? (etat.achat.quantites || []).some(q => q.designation) : true; };
/* Au fur et à mesure : la case en cours, celles déjà remplies, et la prochaine à remplir. */
function suivrePratiques() {
  if (!etat.pratiques) return; let prochaine = false; const actif = document.activeElement;
  for (const n of ancres()) { if (n.closest('[hidden]')) continue; const h = n.closest('.champ') || n, deja = zoneDe(h), plein = rempli(n); if (deja || plein || h.contains(actif) || !prochaine) conseilsDuChamp(n); if (!plein) prochaine = true; }
}
function boutonPratiques(m) {
  if (!ancres().length) return;
  const repere = m.querySelector('.chapo') || m.querySelector('h1'); if (!repere) return;
  repere.after(el('div', { class: 'appel-pratiques pas-imprimer' }, el('button', { type: 'button', class: 'second', id: 'pratiques', 'aria-pressed': String(Boolean(etat.pratiques)), 'data-tuto': 'pratiques', onclick: () => { etat.pratiques = !etat.pratiques; const y = window.scrollY; $('contenu').querySelectorAll('.conseils').forEach(x => x.remove()); const b = $('pratiques'); b.setAttribute('aria-pressed', String(etat.pratiques)); b.nextSibling.textContent = dire(); suivrePratiques(); window.scrollTo(0, y); } }, 'Bonnes pratiques'), el('span', { class: 'aide' }, dire())));
  function dire() { return etat.pratiques ? 'Affichées sous les cases, au fil de la saisie.' : 'Des conseils tirés de guides officiels, au fil de la saisie.'; }
}
$('contenu').addEventListener('focusin', ev => { if (etat.pratiques && ev.target.closest('[data-cle]')) suivrePratiques(); });
$('contenu').addEventListener('input', differer(suivrePratiques, 500));
$('contenu').addEventListener('change', differer(suivrePratiques, 60));

/* Achat juste — « Que faire si… ? » : trouver sa situation, agir, écrire (RG-45, RG-46). */
'use strict';
function ouvrirSituation(id) { etat.situation = id; etat.documentVu = ''; allerA('aider', 0); }
const carteSituation = s => el('button', { type: 'button', class: 'situation', onclick: () => ouvrirSituation(s.id) }, s.titre);
/* Recherche en langage courant ; sert aussi à l'accueil. */
function rechercheSituation(libelle) {
  return chercheur(libelle, { vider: true, exemple: 'Exemple : facture fausse, chantier en retard', tuto: 'situations', rien: 'Aucune situation trouvée. Essayer un autre mot, ou parcourir la liste.', chercher: t => AJ.situations.chercher(t).slice(0, 7).map(s => ({ nom: s.titre, detail: s.bref, id: s.id })), choisir: x => ouvrirSituation(x.id) });
}
function ecranSituations(m) {
  const s = etat.situation && AJ.situations.parId(etat.situation); if (s) { ecranSituation(m, s); return; }
  mettre(m, el('h1', {}, 'Que faire si… ?'), el('p', { class: 'chapo' }, AJ.situations.SITUATIONS.length + ' situations courantes. Pour chacune : quoi faire, quoi éviter, et la lettre à envoyer.'), rechercheSituation('Que se passe-t-il ?'),
    ...AJ.situations.MOMENTS.map(([k, t]) => el('section', { class: 'moment' }, el('h2', {}, t), el('div', { class: 'situations' }, AJ.situations.SITUATIONS.filter(x => x.quand === k).map(carteSituation)))),
    el('p', { class: 'info' }, 'La situation cherchée n’y est pas ? Mieux vaut un appel à un juriste ou à un service des marchés qu’une réponse approchante.'));
  textesDeLEtape(['L. 3', 'L. 6']);
}
/* Les passages officiels, à la demande : l'écran reste court, la preuve reste à un clic (RG-58). */
const passageDe = c => el('blockquote', { class: 'citation-officielle' }, '« ' + c.trim().replace(/[ ;,:]+$/, '') + '\u00a0»');
function etapesDe(l, classe) {
  return el(classe === 'faire' ? 'ol' : 'ul', { class: 'etapes-action ' + classe }, l.map(x => el('li', {}, el('span', {}, x.t), x.r.length ? [el('span', { class: 'refs' }, listeRefs(x.r, x.p)), etat.passages ? x.r.map(r => passageDe(x.p[r])) : null] : el('span', { class: 'conseil' }, 'Conseil pratique'))));
}
function ecranSituation(m, s) {
  const a = etat.achat, v = suivi(), revoir = () => afficherEtape(false); if (!a.type) actualiserDemarche(); if (!v.demarche && a.type) v.demarche = a.type === 'devis' ? 'devis' : 'consultation'; a.type = v.demarche || a.type;
  const cas = AJ.situations.pour(s, { nature: a.nature, cahier: v.cahier, demarche: v.demarche, lequel: AJ.suivi.lequel(a, v) });
  mettre(m, el('p', { class: 'retour' }, el('button', { type: 'button', class: 'lien', onclick: () => { etat.situation = ''; afficherEtape(true); } }, 'Toutes les situations')), el('h1', {}, s.titre), el('p', { class: 'enbref' }, s.bref));
  if (cas.depend.length) mettre(m, el('section', { class: 'preciser' }, el('h2', {}, 'Pour une réponse exacte'),
    cas.depend.includes('demarche') ? boutonsRadio(v, 'demarche', 'Comment l’achat a-t-il été lancé ?', [['devis', 'Demande de devis'], ['consultation', 'Consultation']], revoir) : null,
    cas.depend.includes('nature') ? boutonsRadio(a, 'nature', 'Quel achat ?', [['travaux', 'Travaux'], ['fournitures', 'Fournitures'], ['services', 'Services']], revoir) : null, cas.depend.includes('cahier') ? questionCahier() : null));
  mettre(m, caseACocher('Montrer sous chaque étape le passage officiel qui la fonde', etat.passages, x => { etat.passages = x; revoir(); }, { 'data-cle': 'passages' }));
  mettre(m, el('section', { 'data-tuto': 'afaire' }, el('h2', {}, 'À faire'), cas.attente.length ? el('p', { class: 'info' }, 'Répondre ci-dessus fait apparaître les étapes propres à ce cas.') : null, etapesDe(cas.faire, 'faire')));
  if (cas.eviter.length) mettre(m, el('h2', {}, 'À éviter'), etapesDe(cas.eviter, 'eviter'));
  if (s.aide) mettre(m, el('div', { class: 'message' }, el('strong', {}, 'Quand demander de l’aide'), el('p', {}, s.aide)));
  if (s.outil) mettre(m, el('div', { class: 'actions' }, el('button', { type: 'button', class: 'bouton', onclick: () => allerA(s.outil[0], s.outil[1]) }, s.outil[2])));
  if (s.doc && !['modification', 'reception'].includes(s.doc)) {
    etat.docs = () => [AJ.courriers.courrier(s.doc, a, v, aujourdhui())]; const nom = etat.docs()[0].nom;
    const champs = AJ.courriers.champsDe(s.doc).filter(c => c.cle !== 'entreprise');
    mettre(m, el('section', { 'data-tuto': 'lettre' }, el('h2', {}, s.doc === 'retrait' ? 'La déclaration' : 'La lettre : ' + nom.charAt(0).toLowerCase() + nom.slice(1)), s.doc === 'retrait' ? el('p', {}, 'Elle touche à la vie privée : l’imprimer et la remplir à la main. L’outil n’en garde rien.') : el('p', {}, 'Elle s’écrit à côté. Rester sur des faits, sans détail sur la vie de quiconque.'),
      blocIdentite({ entreprise: AJ.courriers.champsDe(s.doc).some(c => c.cle === 'entreprise') }), champs.map(c => champ(v, c.cle, c.nom, { type: c.type, lignes: c.lignes, choix: c.choix, aide: c.aide, comble: c.manque, exemple: AJ.exemples.lettre(s.doc, c.cle, a) })), s.doc === 'hors-delai' ? champ(a, 'dateLimite', 'Date limite annoncée', { type: 'date', comble: 'date limite de réponse' }) : null, boutonsDocument()));
  }
  if (s.voir.length) mettre(m, el('h2', {}, 'Voir aussi'), el('div', { class: 'situations' }, s.voir.map(id => carteSituation(AJ.situations.parId(id)))));
  textesDeLEtape([...cas.faire, ...cas.eviter].flatMap(x => x.r));
}

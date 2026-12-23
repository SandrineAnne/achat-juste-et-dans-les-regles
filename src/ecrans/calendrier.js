/* Achat juste — le calendrier à l'envers (RG-50, RG-51). Les dates se posent sur un fil ; les durées se règlent entre deux dates. */
'use strict';
const DUREES = { preparation: ['jours', 'pour décrire le besoin et écrire les documents'], reponse: ['jours', 'pour laisser les entreprises répondre'], analyse: ['jours', 'pour étudier les réponses'], signature: ['jours', 'pour décider, prévenir et signer'], travaux: ['semaines', ''], reception: ['jours', 'pour vérifier et recevoir les travaux'] };
function ecranCalendrier(m) {
  const a = etat.achat, c = etat.cal, s = suivi(), J = aujourdhui(); actualiserDemarche(); if (!c.durees) c.durees = {}; if (!c.type) c.type = a.type === 'consultation' ? 'consultation' : a.type === 'devis' ? 'devis' : '';
  if (!s.cahier && c.type === 'consultation') s.cahier = 'oui'; const x = acheteurChoisi(), francs = AJ.deliberation.francs(a, x && x.type === 'commune' ? x.population : null, x && x.type === 'groupement' ? x.nature : ''), q = AJ.deliberation.qui(a), travaux = a.nature === 'travaux', cahier = AJ.suivi.cahierDe(a, s) === 'travaux';
  if (travaux && cahier && c.durees.reception == null) c.durees.reception = AJ.calendrier.RECEPTION_CCAG;
  const lieu = a.lieuInsee || (x && x.insee), vac = lieu ? AJ.ref.vacances(lieu, J) : { liste: [] }, revoir = () => afficherEtape(false);
  const saisies = {}, fil = el('div'), bilan = el('div', { 'aria-live': 'polite' }), actions = el('div'); let dernier = null;
  const calcul = () => AJ.calendrier.remonter({ objectif: c.objectif, type: c.type, nature: a.nature, cahier, decideur: a.decideur, autorisation: c.autorisation, abords: a.abords === 'oui', public: a.public === 'oui', subvention: a.subvention === 'oui', reseaux: a.famille === 'voirie' && travaux, amiante: travaux && a.amiante === 'a-faire', seance: a.seance, francs, groupement: x && x.type === 'groupement' ? x.nature : '', durees: c.durees }, J);
  const saisie = cle => { if (saisies[cle]) return saisies[cle]; const i = el('input', { type: 'text', inputmode: 'numeric', 'aria-label': 'Durée en ' + DUREES[cle][0] + ' ' + (DUREES[cle][1] || 'pour l’exécution'), value: c.durees[cle] == null ? '' : c.durees[cle], 'data-duree': cle, oninput: () => { const t = i.value.replace(/\D/g, '').slice(0, 3); if (t !== i.value) i.value = t; c.durees[cle] = t === '' ? '' : Number(t); maj(); } }); saisies[cle] = i; return i; };
  const croisement = (r, debut, fin) => { const d = id => (r.dates.find(k => k.id === id) || {}).date, v = AJ.calendrier.croise(d(debut), d(fin), vac.liste)[0]; return v ? el('span', { class: 'croise' }, 'Pendant les ' + nomVacances(v.nom) + ', du ' + enLettres(v.debut) + ' au ' + enLettres(v.fin) + '.') : null; };
  const entre = r => k => {
    if (!k.duree) return null; const cle = k.duree, [unite, quoi] = DUREES[cle], avis = cle === 'reponse' ? avisDesAutres(1) : null, median = avis && avis.delai ? Math.round(avis.delai.haut) : 0;
    return el('li', { class: 'intervalle' + (c.durees[cle] === '' || c.durees[cle] == null ? ' a-remplir' : '') }, el('span', { class: 'corde', 'aria-hidden': 'true' }), el('div', {}, el('label', {}, saisie(cle), ' ' + unite + ' ' + (cle === 'signature' && a.decideur === 'apres' ? 'pour prévenir les entreprises et signer' : quoi || (travaux ? 'de travaux' : 'd’exécution ou de livraison'))),
      cle === 'reception' && cahier ? el('small', {}, 'Cinquante jours : les vingt jours de la visite, puis les trente jours de la décision, au plus. Une durée plus courte est possible.') : cle === 'reponse' && avis && avis.delai ? el('small', {}, 'Pour des achats semblables, la moitié des avis publiés laisse ' + Math.round(avis.delai.bas) + ' à ' + median + ' jours. ', c.durees[cle] !== median ? el('button', { type: 'button', class: 'lien', onclick: () => { c.durees[cle] = median; saisies[cle].value = median; maj(); } }, 'Prendre ' + median + ' jours') : null) : null,
      cle === 'reponse' ? croisement(r, 'lancement', 'limite') : cle === 'travaux' ? croisement(r, 'debut', travaux ? 'achevement' : 'objectif') : null));
  };
  const maj = () => {
    const vif = document.activeElement, r = calcul(); dernier = r; vider(fil); vider(bilan); vider(actions);
    if (!r.dates.length) { mettre(bilan, el('p', { class: 'info' }, 'Choisir d’abord le jour où tout doit être prêt.')); return; }
    mettre(fil, frise(r.dates, entre(r))); if (vif && vif.dataset && vif.dataset.duree && saisies[vif.dataset.duree] === vif) vif.focus({ preventScroll: true });
    const n = r.manque.length;
    mettre(bilan, r.etat === 'attente' ? el('div', { class: 'bilan attente' }, el('strong', {}, n > 1 ? 'Encore ' + n + ' durées à indiquer' : 'Encore une durée à indiquer'), el('p', {}, 'Aucun texte ne les fixe : c’est un choix. Elles se règlent sur le fil, en jaune.'))
      : r.etat === 'tard' ? el('div', { class: 'bilan tard' }, el('strong', {}, 'Il aurait fallu commencer il y a ' + r.retard + (r.retard > 1 ? ' jours' : ' jour')), el('p', {}, 'Repousser la date, ou raccourcir une durée choisie. Les délais fixés par un texte, eux, ne se raccourcissent pas.'))
      : el('div', { class: 'bilan possible' }, el('strong', {}, 'C’est faisable. Premier jour utile : ' + enLettres(r.commencer, true)), el('p', {}, (k => (k > 13 ? 'Dans ' + Math.floor(k / 7) + ' semaines.' : k > 0 ? 'Dans ' + k + (k > 1 ? ' jours.' : ' jour.') : 'Aujourd’hui.'))(AJ.dates.ecart(J, r.commencer)))));
    if (r.etat !== 'attente') mettre(actions, el('div', { class: 'actions' }, boutonAgenda(r.dates, a.objet), el('button', { type: 'button', class: 'second', onclick: () => { const d = documentCalendrier(r); telecharger(octetsWord(d), nomDe(d), TYPE_WORD); } }, 'Télécharger (Word)'), r.etat === 'possible' ? el('button', { type: 'button', class: 'bouton', onclick: () => reprendreCalendrier(r) }, 'Reprendre ces dates dans l’achat') : null));
  };
  const rentrees = vac.liste.filter(v => v.fin > J).slice(0, 5), naturePrete = a.nature && c.type;
  mettre(m, el('div', { class: 'deux' }, el('div', {}, el('h1', {}, 'Le calendrier à l’envers'), el('p', { class: 'chapo' }, 'Partir du jour où tout doit être prêt. Remonter jusqu’au jour où il faut commencer.'),
      champ(c, 'objectif', a.nature === 'fournitures' ? 'Il faut être livré le' : 'Tout doit être prêt le', { type: 'date', tuto: 'objectif', apres: maj }), rentrees.length ? el('div', { class: 'champ' }, el('span', { class: 'aide' }, 'Une rentrée des classes ?'), el('div', { class: 'puces' }, rentrees.map(v => el('button', { type: 'button', class: 'puce', onclick: () => { c.objectif = v.fin; revoir(); } }, enLettres(v.fin), ' ', el('small', {}, 'après les ' + nomVacances(v.nom)))))) : null,
      boutonsRadio(a, 'nature', 'Quel achat ?', [['travaux', 'Travaux'], ['fournitures', 'Fournitures'], ['services', 'Services']], revoir), boutonsRadio(c, 'type', 'Quelle démarche ?', [['devis', 'Demande de devis'], ['consultation', 'Consultation']], revoir), el('p', { class: 'aide' }, a.type === 'devis' || a.type === 'consultation' ? 'D’après le montant indiqué : ' + (a.type === 'devis' ? 'demande de devis.' : 'consultation.') : ['Inconnue ? ', el('button', { type: 'button', class: 'lien', onclick: () => allerA('preparer', 0) }, 'Quatre questions la donnent'), '.']),
      travaux ? questionCahier() : null, blocDecideur(revoir, true),
      a.decideur && a.decideur !== 'delegation' ? el('p', { class: 'aide' }, francs ? 'La convocation part ' + (francs === 5 ? 'cinq' : 'trois') + ' jours francs au moins avant la séance.' : 'Choisir la collectivité pour connaître le délai de convocation.') : null,
      travaux ? el('div', {}, caseACocher('Le bâtiment reçoit du public : école, mairie, salle, médiathèque…', a.public === 'oui', k => { a.public = k ? 'oui' : 'non'; revoir(); }, { 'data-cle': 'public' }), a.public === 'oui' ? el('p', { class: 'aide' }, 'Si les travaux aménagent ou modifient le bâtiment, une autorisation est à demander, même à l’intérieur. Une simple déclaration suffit dans certains petits établissements. ', refBouton('L. 122-3'), ' ', refBouton('R. 122-16')) : null, boutonsRadio(c, 'autorisation', 'Une autorisation d’urbanisme est-elle nécessaire ?', [['', 'Non'], ['dp', 'Déclaration préalable'], ['pc', 'Permis de construire']], revoir), el('p', { class: 'aide' }, 'Changer l’aspect extérieur d’un bâtiment demande souvent une déclaration. ', refBouton('R. 421-17'), ' Un doute, un monument classé ou inscrit : appeler le service d’urbanisme avant de fixer les dates.'), c.autorisation ? caseACocher('Un monument protégé est à proximité', a.abords === 'oui', k => { a.abords = k ? 'oui' : 'non'; revoir(); }) : null) : null,
    blocSubvention(revoir)),
    el('div', { class: 'cote-fil', 'data-tuto': 'fil' }, naturePrete ? [bilan, fil, actions, el('p', { class: 'meta' }, 'Les dates tombent un jour ouvré : ni samedi, ni dimanche, ni jour férié. ', refBouton('L. 3133-1'), ' Les jours propres à l’Alsace et à la Moselle ne sont pas comptés.')] : el('p', { class: 'info' }, 'Le fil des dates apparaît dès que l’achat et la démarche sont choisis.'))));
  if (c.autorisation == null) c.autorisation = ''; if (naturePrete) maj(); textesDeLEtape([]);
}
function documentCalendrier(r) {
  const { entete, tab, p } = AJ.trames, a = etat.achat;
  return { id: 'calendrier', nom: 'Calendrier', titre: 'Calendrier de l’achat', blocs: [entete(a), tab(['Date', 'Étape', 'À savoir'], r.dates.map(x => [x.date ? enLettres(x.date, true) : '', x.nom, [x.detail, (x.refs || []).length ? '(' + x.refs.map(k => (/^[LRD]\. |^\d/.test(k) ? 'article ' + k : k)).join(', ') + ')' : ''].filter(Boolean).join(' ')]), [28, 34, 38]), p('Les durées qu’aucun texte ne fixe ont été choisies par la collectivité.')] };
}
function reprendreCalendrier(r) {
  const a = etat.achat, d = id => (r.dates.find(x => x.id === id) || {}).date; a.date = d('lancement'); a.dateLimite = d('limite'); if (!a.delai) a.delai = etat.cal.durees.travaux + ' semaines';
  etat.enregistre = false; allerA('preparer', 0); annoncer('Date de lancement et date limite de réponse reprises.');
}

// ——— Qui décide ? (RG-52) ———
function blocDecideur(apres, court) {
  const a = etat.achat, q = AJ.deliberation.qui(a), Le = 'Le ' + q.chef, l = [['delegation', Le + ', par délégation'], ...(q.avant ? [['avant', 'Le ' + q.organe + ', avant de lancer']] : []), ['apres', 'Le ' + q.organe + ', après le choix']];
  return el('div', { 'data-cle': 'decideur', 'data-tuto': 'decideur', 'data-comble': 'qui décide de cet achat' }, boutonsRadio(a, 'decideur', 'Qui décide de cet achat ?', l, apres),
    el('p', { class: 'aide' }, 'La délégation est une délibération qui autorise le ' + q.chef + ' à signer. ', refBouton(q.delegation), q.avant ? [' ', refBouton('L. 2122-21-1')] : null),
    a.decideur === 'delegation' && !court ? champ(a, 'delegation', 'Délibération qui donne la délégation', { aide: 'Date et numéro.', comble: 'date et numéro de la délégation' }) : null,
    a.decideur && a.decideur !== 'delegation' ? champ(a, 'seance', 'Séance prévue le', { type: 'date', aide: 'Facultatif.', apres: court ? apres : null }) : null,
    a.decideur && !court ? champ(a, 'chapitre', 'Chapitre du budget', { aide: 'À demander au service des finances.', comble: 'chapitre budgétaire' }) : null);
}

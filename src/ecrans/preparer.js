/* Achat juste — parcours « Préparer » (RG-01 à RG-05, RG-14 à RG-17, RG-20, RG-21). */
'use strict';

function actualiserDemarche() {
  const a = etat.achat;
  const d = AJ.seuils.demarche(a);
  a.type = d.erreur ? '' : d.type; a.total = d.erreur ? 0 : d.total; a.fondement = d.fondement || '';
  return d;
}
const ICONES = { batiment: 'M4 17 16 7l12 10M8 15v11h16V15M14 26v-6h4v6', voirie: 'M11 5 6 27M21 5l5 22M16 6v4M16 14v4M16 22v4', espacesverts: 'M16 27V15M16 18c-6 0-9-3-9-9 6 0 9 3 9 9zM16 15c0-5 3-8 8-8 0 5-3 8-8 8z', menage: 'M19 5l-5 12M9 17h11l3 10H7zM12 22v5M17 22v5', cantine: 'M10 5v8M7 5v5a3 3 0 0 0 6 0V5M10 13v14M22 5c-3 2-4 6-4 10h4zM22 15v12', fournitures: 'M5 11l11-5 11 5v11l-11 5-11-5zM5 11l11 5 11-5M16 16v11', etude: 'M8 5h12l5 5v17H8zM20 5v5h5M12 15h9M12 19h9M12 23h5', autre: 'M16 6v20M6 16h20' };
function icone(trace) { const N = document.createElementNS.bind(document, document.documentElement.namespaceURI.replace('1999/xhtml', '2000/svg')), s = N('svg'), t = N('path'); s.setAttribute('viewBox', '0 0 32 32'); s.setAttribute('aria-hidden', 'true'); t.setAttribute('d', trace); s.append(t); return s; }
function tuilesFamille(quand) {
  const a = etat.achat, nom = 'r' + (++numeroChamp);
  return el('fieldset', { 'data-cle': 'famille', 'data-tuto': 'famille' }, el('legend', { class: 'etiquette' }, 'Cela ressemble à quoi ?'), el('div', { class: 'tuiles' }, Object.entries(AJ.familles.FAMILLES).map(([k, f]) => { const i = el('input', { type: 'radio', name: nom, value: k, onchange: () => quand(k) }); i.checked = a.famille === k; return el('label', { class: 'tuile' }, i, icone(ICONES[k]), f.nom); })));
}
/* Le piège des contrats longs : 28 000 € par an pendant trois ans, c'est un achat de 84 000 €. L'outil multiplie et montre le calcul. */
function blocAnnees(apres) {
  const a = etat.achat, zone = el('div', { 'data-cle': 'annees' }); if (!a.nature || a.nature === 'travaux') return zone;
  const note = el('p', { class: 'aide', 'aria-live': 'polite' }), calculer = () => {
    const t = AJ.seuils.surPlusieursAnnees(a.annuel, a.annees); vider(note); if (!t) return;
    a.montant = t; const c = $('contenu').querySelector('[data-cle=montant]'); if (c) c.value = AJ.trames.euros(t).replace(/\s?€$/, '');
    if (!a.duree || /^\d+ ans?$/.test(a.duree)) a.duree = a.annees + (Number(a.annees) > 1 ? ' ans' : ' an'); note.append(AJ.trames.euros(a.annuel) + ' × ' + a.annees + ' = ' + AJ.trames.euros(t) + ' HT. C’est ce total qui compte. ', refBouton('R. 2121-1')); apres();
  };
  const dessiner = () => { vider(zone); mettre(zone, boutonsRadio(a, 'pluriannuel', 'Le contrat dure-t-il plus d’un an, renouvellements compris ?', [['non', 'Non'], ['oui', 'Oui']], dessiner)); if (a.pluriannuel === 'oui') mettre(zone, el('div', { class: 'duo' }, champ(a, 'annuel', 'Montant par an, hors taxes', { type: 'montant', apres: calculer }), champ(a, 'annees', 'Nombre d’années en tout', { type: 'number', apres: calculer, aide: 'Avec les renouvellements possibles.' })), note); if (a.pluriannuel === 'oui') calculer(); };
  dessiner(); return zone;
}
/* La subvention se perd par une signature trop tôt : la question vient avant tout le reste. */
function blocSubvention(apres) {
  const a = etat.achat;
  return el('div', { 'data-cle': 'subvention' }, boutonsRadio(a, 'subvention', 'Une subvention est-elle demandée pour cet achat ?', [['non', 'Non'], ['oui', 'Oui']], apres),
    a.subvention === 'oui' ? el('p', { class: 'message' }, el('strong', {}, 'Ne rien signer pour l’instant. '), 'Pour la DETR, un devis accepté avant la réception de la demande fait perdre l’aide. Les autres financeurs ont leurs propres règles. ', refBouton('R. 2334-24'), ' ', el('button', { type: 'button', class: 'lien', onclick: () => ouvrirSituation('subvention') }, 'Que faire ?')) : null);
}
/* Quatre questions, qui apparaissent l'une après l'autre la première fois. */
function ecranAchat(m) {
  const a = etat.achat; if (!a.date) a.date = aujourdhui();
  const zone = el('div', { 'aria-live': 'polite' }), chaleur = el('div'), deja = el('div'), competence = el('div', { 'aria-live': 'polite' }), regle = regleGraduee(), codes = choixCPV(), comparables = blocComparables(() => { const j = $('contenu').querySelector('[data-cle=justification]'); if (j) j.value = a.justification; });
  const naturez = el('div'), annees = el('div'), aide = el('div'), dessinerAide = () => vider(aide).append(blocSubvention(dessinerAide)), dessinerNature = () => { vider(annees).append(blocAnnees(() => maj())); vider(naturez).append(boutonsRadio(a, 'nature', 'Nature de l’achat', [['travaux', 'Travaux'], ['fournitures', 'Fournitures'], ['services', 'Services']], () => { codes.actualiser(); vider(annees).append(blocAnnees(() => maj())); maj(); })); };
  const questions = ['Qui achète ?', 'Quel est l’achat ?', 'Combien cela coûte-t-il ?', 'La démarche à suivre'].map(t => el('section', { class: 'question' }, el('h2', {}, t)));
  const pret = etat.toutMontrer ? [true, () => true, () => true, () => true] : [true, () => a.commune || a.objet, () => a.objet && a.famille && a.nature, () => a.montant > 0 && a.objet && a.famille && a.nature];
  const devoiler = () => questions.forEach((q, i) => { const voir = i === 0 || Boolean(pret[i]()); if (voir && q.hidden) { q.hidden = false; q.classList.add('devoile'); if (i === 2) comparables.actualiser(); } });
  const poids = el('div', { 'aria-live': 'polite' }), technique = el('div', { 'aria-live': 'polite' }), total = el('div'), lies = blocAchatsLies(() => maj());
  const remplacer = (n, x) => { vider(n); if (x) n.append(x); };
  const maj = () => {
    vider(chaleur);
    if (a.nature === 'travaux' && AJ.seuils.SEUILS_DISPENSE.some(s => s.cas === 'chaleur' && a.date >= s.du && a.date <= s.au)) chaleur.append(caseACocher('Il s’agit d’installer une pompe à chaleur ou de raccorder un bâtiment au réseau de chaleur urbain', a.cas === 'chaleur', x => { a.cas = x ? 'chaleur' : ''; maj(); }));
    else a.cas = '';
    regle.maj({ nature: a.nature, date: a.date, cas: a.cas, montant: AJ.seuils.montantEntier(a.montant, a.autres) });
    vider(zone).append(resultatDemarche()); remplacer(deja, avisDejaAchete()); remplacer(competence, avisCompetence()); remplacer(poids, avisPoids()); lies.actualiser(); remplacer(total, aideTotal(a.nature)); remplacer(technique, avisControleTechnique(a.objet, a.date)); devoiler(); majFeuille();
  };
  const chercheComparables = differer(() => { if (!questions[2].hidden) comparables.actualiser(); }, 300), proposeCodes = differer(() => codes.actualiser(), 300);
  const choisirFamille = k => { const f = AJ.familles.FAMILLES[k]; a.famille = k; if (f.nature) a.nature = f.nature; a.conditionEnv = ''; a.criteres = null; dessinerNature(); codes.actualiser(); maj(); };
  questions[0].append(acheteurChoisi() ? carteAcheteur(() => afficherEtape(false)) : rechercheAcheteur(() => afficherEtape(false), { aide: 'L’outil remplit l’adresse, le SIRET, le tribunal et les interlocuteurs.' }));
  if (!acheteurChoisi()) questions[0].append(el('details', { class: 'plis', open: a.commune ? true : null }, el('summary', {}, 'Collectivité introuvable ?'), champ(a, 'commune', 'Nom de la collectivité', { apres: devoiler }), champ(a, 'adresse', 'Adresse'), champ(a, 'siret', 'SIRET', { aide: '14 chiffres.' })));
  else if (!a.adresse || !a.siret || !acheteurChoisi().adresse || !acheteurChoisi().siret) questions[0].append(champ(a, 'adresse', 'Adresse', { aide: 'La source officielle ne la donne pas en entier.' }), champ(a, 'siret', 'SIRET', { aide: '14 chiffres.' }));
  questions[1].append(champ(a, 'objet', 'L’achat en une phrase', { aide: 'Comme pour l’expliquer à un voisin.', apres: () => { devoiler(); proposeCodes(); chercheComparables(); remplacer(technique, avisControleTechnique(a.objet, a.date)); } }), technique, tuilesFamille(choisirFamille), naturez, competence, codes);
  questions[2].append(el('div', {}, annees, champ(a, 'montant', 'Estimation, hors taxes', { type: 'montant', grand: true, tuto: 'montant', apres: maj, aide: 'Montant inconnu ? Ce que d’autres ont payé s’affiche plus bas.' }), regle, champ(a, 'autres', 'Achats liés, hors taxes', { type: 'montant', apres: maj, aide: 'Les autres travaux de la même opération, ou les achats semblables de l’année. Laissez vide s’il n’y en a pas.' }), lies, total, el('p', { class: 'aide' }, 'Découper un achat pour rester sous un seuil est interdit. ', refBouton('R. 2121-4'))), deja, comparables,
    champ(a, 'justification', 'Pourquoi cette estimation ?', { lignes: 3, aide: 'Devis précédent, achat comparable… Cette note reste dans le fichier de travail.' }));
  questions[2].append(poids);
  questions[3].append(el('div', { class: 'duo' }, champ(a, 'date', 'Date de lancement prévue', { type: 'date', apres: maj })), chaleur, aide, zone);
  dessinerAide();
  m.append(el('h1', {}, 'Parlons de l’achat'), el('p', { class: 'chapo' }, 'Quatre questions suffisent pour connaître la démarche. Pendant ce temps, le document s’écrit tout seul.'), ...questions);
  questions[3].append(el('p', { class: 'info' }, 'Budget serré ? ', el('button', { type: 'button', class: 'lien', onclick: () => allerA('mieux', 0) }, 'Regarder d’abord les autres solutions'), ' : réparer, partager, prendre d’occasion, réduire.'));
  questions.forEach((q, i) => { q.hidden = i > 0 && !pret[i](); });
  dessinerNature(); if (!questions[2].hidden) comparables.actualiser();
  textesDeLEtape(['L. 3', 'R. 2111-1', 'R. 2121-1', 'R. 2121-2', 'R. 2121-3', 'R. 2121-4', 'R. 2121-5', 'R. 2121-6', 'R. 2121-7', 'R. 2122-8', 'Loi n° 2026-403, art. 13', 'R. 2131-12', 'L. 5211-17', 'L. 5212-16']);
  maj();
}
const ERREURS_SEUIL = { 'E-SEUIL-01': 'Les seuils ne sont pas vérifiés pour cette date. Choisissez une autre date ou prenez la dernière version de l’outil.', 'E-SEUIL-02': 'Choisissez la nature de l’achat pour connaître la démarche.', 'E-SEUIL-03': 'Indiquez un montant estimé pour connaître la démarche.' };
/* Ce que le montant ne dit pas : les cas où la règle change. Chacun avec son texte ; l'outil ne tranche pas à la place de l'agent. */
function casParticuliers(d, a) {
  const ligne = (t, p) => el('li', {}, insecable(t), ' ', listeRefs(Object.keys(p), p)), avis = 'Avis sur les seuils du 04/12/2026';
  return el('details', { class: 'plis', open: d.type === 'formalisee' ? true : null }, el('summary', {}, 'Cas particuliers à connaître'), el('ul', {},
    d.type === 'formalisee' ? ligne('Ce que cette procédure ajoute : une commission d’appel d’offres choisit l’entreprise, les raisons du rejet partent d’office, et onze jours au moins passent avant de signer.', { 'L. 1414-2': "le titulaire est choisi par une commission d'appel d'offres", 'R. 2181-3': "mentionne les motifs du rejet de la candidature ou de l'offre", 'R. 2182-1': "un délai minimal de onze jours est respecté entre la date d'envoi de la notification […] et la date de signature du marché par l'acheteur" }) : null,
    a.date >= '2026-07-01' ? ligne('Achat innovant : sous 140 000 € HT, aucune mise en concurrence n’est obligatoire. Innovant veut dire nouveau, ou nettement amélioré.', { 'Loi n° 2026-403, art. 16': "L'acheteur peut passer un marché public sans publicité ni mise en concurrence préalables portant sur des travaux, des fournitures ou des services innovants […] dont la valeur estimée est inférieure au seuil européen applicable aux marchés de fournitures et de services passés par les autorités publiques centrales", [avis]: 'a) Autorités publiques centrales sauf dans les cas du c | 140 000 € HT', 'L. 2172-3': 'Sont considérés comme innovants les travaux, fournitures ou services nouveaux ou sensiblement améliorés.' }) : null,
    a.nature === 'travaux' && a.date >= '2027-01-01' ? ligne('Travaux découpés en lots : un petit lot sous 140 000 € HT peut aussi être dispensé, si ces petits lots ne dépassent pas ensemble 20 % du total.', { 'Loi n° 2026-403, art. 13': "Le premier alinéa est également applicable aux lots qui portent sur des travaux dont le montant est inférieur au même seuil, à la condition que le montant cumulé de ces lots n'excède pas 20 % de la valeur totale estimée de tous les lots.", [avis]: 'a) Autorités publiques centrales sauf dans les cas du c | 140 000 € HT' }) : null,
    a.nature && a.nature !== 'travaux' ? ligne('Eau, énergie, transports : une collectivité peut agir comme « entité adjudicatrice ». La procédure formalisée commence alors à 432 000 € HT pour des fournitures ou des services. À vérifier avec un juriste.', { [avis]: 'ENTITÉS ADJUDICATRICES | Fournitures et services | 432 000 € HT' }) : null));
}
function resultatDemarche() {
  const d = actualiserDemarche(), e = AJ.trames.euros, a = etat.achat;
  if (d.erreur === 'E-SEUIL-01') return erreur(d.erreur, ERREURS_SEUIL[d.erreur]);
  if (d.erreur) return el('p', { class: 'info' }, ERREURS_SEUIL[d.erreur]);
  const titres = { devis: 'Demandez des devis', consultation: 'Lancez une consultation', formalisee: 'L’outil s’arrête ici' };
  const phrases = { devis: 'Aucune publicité ni mise en concurrence n’est obligatoire sous ' + e(d.seuil.montant) + ' HT.', consultation: 'À partir de ' + e(d.seuil.montant) + ' HT, l’acheteur met les entreprises en concurrence selon une procédure adaptée.', formalisee: 'À partir de ' + e(d.formalise) + ' HT, une procédure formalisée s’impose, sauf cas particulier. L’outil ne la prépare pas : se faire accompagner par un service des marchés.' };
  const special = d.type === 'formalisee' && a.famille === 'cantine';
  const repere = d.type === 'formalisee' ? d.formalise : d.seuil.montant;
  const b = el('section', { class: 'resultat', 'data-tuto': 'demarche' }, el('h2', {}, titres[d.type]), el('p', {}, phrases[d.type], ' ', refBouton(d.type === 'formalisee' ? d.sourceFormalise : d.seuil.source, d.type === 'formalisee' ? '' : d.seuil.preuve)),
    el('p', { class: 'meta' }, 'Achat entier : ' + e(d.total) + ' HT. Seuil : ' + e(repere) + ' HT.'));
  if (special) b.append(el('p', { class: 'message' }, el('strong', {}, 'Une exception est possible. '), 'Certains services listés par un avis officiel peuvent suivre une procédure adaptée, quel que soit le montant. ', refBouton('R. 2123-1', "3° Un marché ayant pour objet des services sociaux et autres services spécifiques, dont la liste figure dans un avis annexé au présent code, quelle que soit la valeur estimée du besoin"), ' Exemple : un tribunal l’a admis pour des repas scolaires, sous 750 000 €. À faire confirmer par un juriste avant de choisir. ', refBouton('Tribunal administratif de la Martinique, 18 décembre 2023, n° 2300700')));
  if (d.type === 'devis') b.append(el('p', {}, 'Demander plusieurs devis n’est pas une obligation, mais c’est la façon la plus simple de montrer que l’argent public est bien utilisé.'));
  if (d.proche) b.append(el('p', { class: 'message' }, 'Le montant est à moins de 10 % du seuil. Si les offres le dépassent, la démarche choisie pourra être contestée.'));
  const apres = d.type === 'consultation' && AJ.seuils.SEUILS_DISPENSE.find(s => s.nature === 'travaux' && a.nature === 'travaux' && s.du > a.date && d.total < s.montant);
  if (apres) b.append(el('p', { class: 'info' }, 'Le seuil change le ' + AJ.trames.dateFr(apres.du) + ' : à partir de ce jour, des devis suffiront pour ce montant. ', refBouton(apres.source)));
  if (d.obligations.length) b.append(el('h3', {}, 'Les obligations'), el('ul', {}, d.obligations.map(o => el('li', {}, insecable(o.texte), ' ', listeRefs(Object.keys(o.p), o.p)))));
  b.append(casParticuliers(d, a)); return b;
}

function tableauQuantites(a) {
  if (!Array.isArray(a.quantites) || !a.quantites.length) a.quantites = [{ designation: '', unite: '', quantite: '' }];
  const corps = el('tbody');
  const cellule = (q, cle, nom, i) => el('td', {}, el('input', { type: 'text', value: q[cle], 'aria-label': nom + ', ligne ' + (i + 1), placeholder: (x => (x ? (cle === 'designation' ? 'Ex. : ' : '') + x : null))((AJ.exemples.quantites(a, i) || [])[['designation', 'unite', 'quantite'].indexOf(cle)]), oninput: ev => { q[cle] = ev.target.value; } }));
  const dessiner = () => vider(corps).append(...a.quantites.map((q, i) => el('tr', {}, cellule(q, 'designation', 'Désignation', i), cellule(q, 'unite', 'Unité', i), cellule(q, 'quantite', 'Quantité', i), el('td', {}, el('button', { type: 'button', class: 'lien', onclick: () => { a.quantites.splice(i, 1); if (!a.quantites.length) a.quantites.push({ designation: '', unite: '', quantite: '' }); dessiner(); } }, 'Retirer', el('span', { class: 'cache' }, ' la ligne ' + (i + 1)))))));
  dessiner();
  return el('div', { class: 'champ', 'data-cle': 'quantites' }, el('span', { class: 'etiquette' }, 'Quantités'), el('span', { class: 'aide' }, 'Elles servent aussi au tableau de prix que les entreprises rempliront.'), el('div', { class: 'tableau quantites' }, el('table', {}, el('thead', {}, el('tr', {}, ['Désignation', 'Unité', 'Quantité', 'Action'].map(x => el('th', { scope: 'col' }, x)))), corps)),
    el('button', { type: 'button', class: 'second', onclick: () => { a.quantites.push({ designation: '', unite: '', quantite: '' }); dessiner(); corps.lastChild.querySelector('input').focus(); } }, 'Ajouter une ligne'));
}
function ecranBesoin(m) {
  const a = etat.achat, f = AJ.familles.FAMILLES[a.famille] || AJ.familles.FAMILLES.autre, avis = el('div', { 'aria-live': 'polite' });
  const patrimoine = blocPatrimoine(), vacances = blocVacances(() => { const c = $('contenu').querySelector('[data-cle=contraintes]'); if (c) c.value = a.contraintes || ''; majFeuille(); }), revoirVacances = differer(() => vacances.actualiser(), 400);
  const relire = () => { revoirVacances(); const t = [a.contexte, a.attendu, a.contraintes].filter(Boolean).join('\n'), x = listeAlertes([...AJ.controles.alertesMarque(t), ...AJ.controles.alertesLocal(t), ...AJ.controles.alertesCahierAbroge(t, a.date)]); vider(avis); if (x) avis.append(x); };
  mettre(m, el('h1', {}, 'Quel est le besoin ?'), el('p', { class: 'chapo' }, 'Des mots simples suffisent. Une case vide ne bloque rien : elle reste en jaune dans le document.'),
    el('section', { class: 'info' }, el('strong', {}, 'Pour ne rien oublier'), el('ul', {}, f.questions.map(q => el('li', {}, q)))),
    el('div', { class: 'duo' }, champ(a, 'lieu', 'Où exactement ?', { apres: revoirVacances }), chercheur('Dans quelle commune ?', { cle: 'lieuCommune', valeur: a.lieuCommune, aide: 'Elle décide du tribunal compétent.', chercher: t => AJ.ref.chercherAcheteur(t, { communesSeules: true }), choisir: x => { const c = AJ.ref.acheteur(x.id); a.lieuInsee = c.insee; a.lieuCommune = c.commune; preremplir({ tribunal: c.tribunal }); etat.enregistre = false; annoncer('Tribunal compétent : ' + c.tribunal + '.'); patrimoine.actualiser(); vacances.actualiser(); majFeuille(); } })), champ(a, 'contexte', 'La situation aujourd’hui', { lignes: 3, aide: 'Ce qui ne va plus, depuis quand, et qui utilise le lieu. Deux ou trois phrases suffisent.', apres: relire }),
    champ(a, 'attendu', 'Ce que l’entreprise doit faire ou fournir', { lignes: 6, aide: 'Une ligne par élément.', apres: relire, tuto: 'attendu' }), avis, blocConsigneBesoin(), tableauQuantites(a),
    champ(a, 'contraintes', 'Contraintes à connaître', { lignes: 3, aide: 'Une ligne par contrainte : accès, horaires, bâtiment occupé…', apres: relire }),
    champ(a, 'delai', 'Délai d’exécution'), vacances, a.nature === 'travaux' ? caseACocher('Le bâtiment reçoit du public : école, mairie, salle, médiathèque…', a.public === 'oui', k => { a.public = k ? 'oui' : 'non'; etat.enregistre = false; afficherEtape(false); }, { 'data-cle': 'public' }) : null, a.nature === 'travaux' && a.public === 'oui' ? el('p', { class: 'message' }, 'Si les travaux aménagent ou modifient le bâtiment, une autorisation est à demander avant de commencer, même à l’intérieur. Compter quatre mois d’instruction, cinq avec un permis de construire. Pour une remise en état à l’identique, poser la question par écrit au service qui instruit. Établissement de moins de 300 m² : demander aussi si une simple déclaration suffit désormais. ', refBouton('L. 122-3'), ' ', refBouton('R. 122-16'), ' ', refBouton('R. 423-28')) : null, patrimoine,
    a.nature === 'travaux' && a.famille !== 'espacesverts' ? blocAmiante() : null,
    el('details', { class: 'plis', open: a.intervention || a.visite ? true : null }, el('summary', {}, 'Facultatif : visite, délai d’intervention'), champ(a, 'intervention', 'Délai d’intervention'), champ(a, 'visite', 'Visite sur place', { aide: 'Dates possibles, ou « sur rendez-vous ».' }), caseACocher('La visite est obligatoire', a.visiteObligatoire === 'oui', k => { a.visiteObligatoire = k ? 'oui' : 'non'; majFeuille(); }), el('p', { class: 'aide' }, 'Obligatoire : proposer au moins deux dates, faire signer une attestation, envoyer à toutes les réponses données sur place.')));
  if (f.regles.length) m.append(el('h2', {}, 'Règles propres à cet achat'), el('p', {}, 'L’outil les ajoute aux documents.'), el('ul', {}, f.regles.map(r => el('li', {}, r.texte, ' ', refBouton(r.source, r.preuve)))));
  textesDeLEtape(['L. 2111-1', 'R. 2111-7'].concat(f.regles.map(r => r.source), a.nature === 'travaux' ? ['L. 621-30', 'L. 621-32', 'L. 632-1', 'L. 632-2'] : []));
  relire();
}

/* L'amiante se cherche avant de consulter : le rapport part avec le dossier. */
function blocAmiante() {
  const a = etat.achat;
  return el('div', { 'data-cle': 'amiante' }, boutonsRadio(a, 'amiante', a.famille === 'voirie' ? 'L’amiante a-t-il été recherché dans la chaussée ou les réseaux ?' : 'L’amiante a-t-il été recherché avant ces travaux ?', [['fait', 'Oui, le rapport est prêt'], ['a-faire', 'Non, ou ne sait pas'], ['sans', 'Construit après 1997']], () => afficherEtape(false)),
    a.amiante === 'a-faire' ? el('p', { class: 'message' }, el('strong', {}, 'À faire avant d’envoyer le dossier. '), 'Si l’ouvrage peut contenir de l’amiante, la collectivité fait réaliser une recherche. Le rapport est remis aux entreprises. ', refBouton('R. 4412-97'), ' ', refBouton('L. 4412-2')) : a.amiante === 'fait' ? el('p', { class: 'aide' }, 'Le rapport est ajouté à la liste des documents remis. ', refBouton('L. 4412-2')) : null);
}

// ——— Critères ———
function criteresParDefaut(a) {
  const f = AJ.familles.FAMILLES[a.famille] || AJ.familles.FAMILLES.autre, d = a.type === 'consultation';
  return [{ nom: 'Prix', points: d ? 50 : '', sous: '', prix: true }, { nom: 'Qualité de la réponse au besoin', points: d ? 40 : '', sous: 'Méthode proposée, moyens, délai' }, { nom: f.environnement.critere, points: d ? 10 : '', sous: f.environnement.sous, env: true }];
}
function tableauCriteres(a) {
  if (!Array.isArray(a.criteres) || !a.criteres.length) a.criteres = criteresParDefaut(a);
  const corps = el('tbody'), total = el('p', { role: 'status', class: 'meta' });
  const compter = () => { const s = a.criteres.reduce((t, c) => t + (Number(c.points) || 0), 0); total.textContent = 'Total : ' + s + ' points.' + (a.type === 'consultation' && s !== 100 ? ' Visez 100 pour rester lisible.' : ''); total.className = a.type === 'consultation' && s !== 100 ? 'message' : 'meta'; };
  const saisie = (c, cle, nom, i, t) => el('td', {}, el(t ? 'input' : 'textarea', { type: t || null, rows: t ? null : 2, value: c[cle], 'aria-label': nom + ', critère ' + (i + 1), placeholder: c.nom || cle === 'points' ? null : 'Ex. : ' + AJ.exemples.CRITERE[cle], oninput: ev => { c[cle] = ev.target.value; compter(); } }));
  const dessiner = () => { vider(corps).append(...a.criteres.map((c, i) => el('tr', {}, saisie(c, 'nom', 'Nom', i), saisie(c, 'sous', 'Ce qui sera regardé', i), saisie(c, 'points', 'Points', i, 'number'), el('td', {}, c.prix ? 'Prix' : el('button', { type: 'button', class: 'lien', onclick: () => { a.criteres.splice(i, 1); dessiner(); } }, 'Retirer', el('span', { class: 'cache' }, ' le critère ' + (i + 1))))))); compter(); };
  dessiner();
  return el('div', { 'data-tuto': 'criteres', 'data-cle': 'criteres' }, el('div', { class: 'tableau criteres' }, el('table', {}, el('thead', {}, el('tr', {}, ['Critère', 'Ce qui sera regardé', 'Points', ''].map(x => el('th', { scope: 'col' }, x || el('span', { class: 'cache' }, 'Action'))))), corps)), total,
    el('button', { type: 'button', class: 'second', onclick: () => { a.criteres.push({ nom: '', points: '', sous: '' }); dessiner(); } }, 'Ajouter un critère'));
}
function ecranRegles(m) {
  const a = etat.achat, d = actualiserDemarche(), f = AJ.familles.FAMILLES[a.famille] || AJ.familles.FAMILLES.autre;
  if (d.erreur || d.type === 'formalisee') { m.append(el('h1', {}, 'Les règles du jeu'), resultatDemarche(), el('button', { type: 'button', class: 'bouton', onclick: () => allerA('preparer', 0) }, 'Revenir à l’achat')); textesDeLEtape([]); return; }
  if (!a.conditionEnv) a.conditionEnv = f.environnement.condition;
  const consultation = d.type === 'consultation', avis = el('div', { 'aria-live': 'polite' });
  const relire = () => { const x = listeAlertes(AJ.controles.alertesLocal((a.capacites || '') + '\n' + (a.piecesExigees || '')).concat(consultation ? [] : AJ.controles.alertesProcedure(a.piecesExigees))); vider(avis); if (x) avis.append(x); };
  m.append(el('h1', {}, 'Les règles du jeu'), el('p', { class: 'chapo' }, 'Le choix s’annonce à l’avance. Seul ce qui est annoncé pourra être regardé.'),
    el('h2', {}, 'Comment se fera le choix'), el('p', {}, 'Ces critères sont une proposition. Ils s’adaptent à chaque achat. ', refBouton('R. 2152-11')), tableauCriteres(a), el('p', {}, el('button', { type: 'button', class: 'lien', onclick: () => { mieux().points = null; allerA('mieux', 1); } }, 'Voir ce que ces points valent en euros'), a.nature === 'travaux' && a.famille !== 'batiment' ? null : [' ou ', el('button', { type: 'button', class: 'lien', onclick: () => allerA('mieux', 2) }, 'juger sur le coût complet')]), blocAvis(),
    el('h2', {}, 'Environnement'), consultation ? el('p', {}, 'Le contrat contient au moins une condition sur l’environnement, et le choix au moins un critère. Le prix ne peut plus être le seul critère. ', refBouton('L. 2112-2'), ' ', refBouton('L. 2152-7'), ' ', refBouton('R. 2152-7')) : el('p', {}, 'Une condition sur l’environnement est à prévoir, même pour un devis. ', refBouton('L. 2112-2')),
    champ(a, 'conditionEnv', 'Condition demandée à l’entreprise', { lignes: 2, aide: 'Proposition à adapter.' }),
    ...blocDonnees(a), el('h2', {}, 'La réponse des entreprises'), el('div', { class: 'duo' }, champ(a, 'dateLimite', 'Réponse attendue avant le', { type: 'date', aide: delaiDesAutres() || null }), consultation ? champ(a, 'heureLimite', 'Heure limite') : champ(a, 'courriel', 'Adresse courriel de réponse')),
    champ(a, 'piecesExigees', 'Pièces exigées', { lignes: 2, aide: 'Une ligne par pièce. Une pièce exigée qui manque peut faire rejeter l’offre : n’exigez que le nécessaire.', apres: relire }), avis,
    champ(a, 'signataire', 'Signataire', { aide: 'Nom et fonction.' }),
    el('p', { class: 'info' }, 'Une date à tenir ? ', el('button', { type: 'button', class: 'lien', onclick: () => allerA('calendrier', 0) }, 'Le calendrier à l’envers'), ' calcule quand lancer l’achat.'));
  m.append(...(consultation ? reglesConsultation(a, relire) : [champ(a, 'contact', 'Service à contacter pour les questions'), champValidite(a), ...contratDuDevis(a, d)]), el('h2', {}, 'La décision'), blocDecideur(() => afficherEtape(false)));
  textesDeLEtape(consultation ? ['R. 2152-7', 'R. 2152-11', 'L. 2152-7', 'L. 2112-2', 'R. 2123-4', 'R. 2123-5', 'R. 2143-3', 'R. 2151-1', 'R. 2152-2', 'L. 2113-10', 'L. 2113-11', 'R. 2112-10', 'R. 2112-11', 'R. 2191-3', 'R. 2191-7', 'R. 2191-33', 'R. 312-11', AJ.familles.ccagPour(a.famille, a.nature).penalite] : ['R. 2122-8', 'D. 8222-5', 'R. 2192-10', 'L. 2152-7']);
  relire();
}
const champValidite = a => { if (a.validite == null || a.validite === '') a.validite = 90; /* conseil */ return champ(a, 'validite', 'Prix valable pendant, en jours', { type: 'number', aide: 'Conseil pratique : 90 jours, davantage si le conseil doit se réunir. Sans durée écrite, l’entreprise choisit la sienne.' }); };
/* Sous le seuil, un devis suffit. Mais dès 25 000 €, un vrai contrat protège : retard, réception, garanties. */
/* RGPD : une entreprise qui utilise des données sur des personnes pour la commune doit y être tenue par un contrat. */
function blocDonnees(a) {
  if (a.nature === 'travaux') return [];
  return [el('h2', {}, 'Des données sur des personnes ?'), boutonsRadio(a, 'donneesPerso', 'L’entreprise recevra-t-elle une liste d’élèves, d’habitants ou d’agents, des adresses, des dossiers ?', [['non', 'Non'], ['oui', 'Oui']], () => { if (a.donneesPerso === 'oui') a.contratDevis = 'oui'; afficherEtape(false); }),
    a.donneesPerso === 'oui' ? el('div', { class: 'info' }, el('p', {}, 'Un contrat doit alors le prévoir, même après un simple devis. L’outil ajoute l’article. Le faire relire par le délégué à la protection des données. ', refBouton('RGPD, art. 28', 'Le traitement par un sous-traitant est régi par un contrat ou un autre acte juridique'))) : null, a.donneesPerso === 'oui' ? champ(a, 'donneesObjet', 'Quelles données, sur qui, pour quoi faire, combien de temps ?', { lignes: 2 }) : null].filter(Boolean);
}
function contratDuDevis(a, d) {
  if (d.total < AJ.regles.n('ecrit') && a.donneesPerso !== 'oui') return [];
  if (!a.contratDevis) a.contratDevis = a.nature === 'travaux' ? 'oui' : 'non';
  return [el('h2', {}, 'Un contrat avec le devis ?'), el('p', {}, 'Un devis seul ne dit souvent rien du retard, de la réception ni de la garantie. Dès 25 000 € HT, le marché est écrit : un contrat complet est la solution la plus sûre. ', refBouton('R. 2112-1')),
    boutonsRadio(a, 'contratDevis', 'Joindre un contrat à la demande de devis ?', [['oui', 'Oui, conseillé'], ['non', 'Non, le devis suffit']], () => afficherEtape(false)), ...(a.contratDevis === 'oui' ? reglesContrat(a).concat(champ(a, 'tribunal', 'Tribunal administratif compétent')) : [])];
}
function reglesConsultation(a, relire) {
  const note = el('p', { class: 'message', hidden: a.lots ? null : true }, 'L’outil écrit un contrat, un tableau de prix et un choix à la fois. Avec des lots, préparer un travail par lot, et laisser le montant de tous les lots dans « Achats liés ».');
  const sansLots = el('div', { hidden: a.lots ? true : null }, champ(a, 'casLots', 'Sans découpage : quelle raison ?', { choix: [['', 'Choisir…'], ['unique', 'Une seule sorte de prestation'], ['coordination', 'La commune ne peut pas coordonner elle-même'], ['concurrence', 'Des lots réduiraient la concurrence'], ['execution', 'Des lots risquent de rendre l’exécution plus difficile ou plus chère']], aide: 'La loi n’admet pas d’autre raison pour une commune.' }), champ(a, 'raisonLots', 'Les faits, en une phrase'), el('p', { class: 'aide' }, refBouton('L. 2113-10'), ' ', refBouton('L. 2113-11')));
  if (!a.variantes) a.variantes = 'non';
  return [champ(a, 'profil', 'Adresse du profil d’acheteur', { aide: 'Le site où les entreprises prennent les documents et déposent leur réponse.' }), champ(a, 'dateQuestions', 'Dernier jour pour poser une question', { type: 'date' }), champValidite(a),
    champ(a, 'capacites', 'Renseignements demandés sur l’entreprise', { lignes: 2, aide: 'Une ligne par élément, seulement ce qui est utile à cet achat.', apres: relire }),
    champ(a, 'lots', 'Lots', { lignes: 2, aide: 'Le découpage en lots est la règle quand les prestations sont distinctes. À laisser vide sans découpage.', apres: () => { sansLots.hidden = Boolean(a.lots); note.hidden = !a.lots; } }), note, sansLots,
    boutonsRadio(a, 'variantes', 'Les entreprises peuvent-elles proposer une autre solution (une variante) ?', [['non', 'Non'], ['oui', 'Oui']]), el('p', { class: 'aide' }, 'Sans rien écrire, les variantes seraient autorisées. ', refBouton('L. 2151-2')),
    boutonsRadio(a, 'negociation', 'Négociation', [['oui', 'Possible'], ['non', 'Non']]), champ(a, 'tribunal', 'Tribunal administratif compétent', { aide: a.auto && a.tribunal && a.tribunal === a.auto.tribunal ? 'Rempli d’après la commune du lieu d’exécution.' : 'Celui du lieu d’exécution. Une erreur ici peut coûter cher.' }), el('p', { class: 'aide' }, refBouton('R. 312-11'), ' et ', refBouton('R. 221-3')), choixComptable(a),
    el('h2', {}, 'Le contrat'), ...reglesContrat(a)];
}
function reglesContrat(a) {
  const g = AJ.familles.ccagPour(a.famille, a.nature);
  const zonePrix = el('div'), zoneAvance = el('div'), zoneTaux = el('div', { 'aria-live': 'polite' }), majTaux = () => { vider(zoneTaux); for (const x of AJ.controles.taux(a)) zoneTaux.append(el('p', { class: 'message' }, x.texte + ' ', listeRefs(Object.keys(AJ.regles.preuve(x.regle)), AJ.regles.preuve(x.regle)))); };
  const majPrix = () => vider(zonePrix).append(a.revision === 'revisable' ? champ(a, 'formuleRevision', 'Date du prix initial, formule et périodicité', { lignes: 2, aide: 'À demander à un juriste ou à un service des marchés. L’outil n’en propose pas.' }) : champIndice(a));
  const majAvance = () => { vider(zoneAvance); if (a.total > AJ.regles.n('avance') && a.delaiCourt !== 'oui') zoneAvance.append(champ(a, 'avance', 'Taux de l’avance', { aide: a.grande === 'oui' ? 'Entre 5 et 30 %. Pour une petite ou moyenne entreprise : 10 % au moins.' : 'Entre 5 et 30 %.', apres: majTaux })); };
  // Denrées : le code cite lui-même le prix révisable, et le nombre de repas varie (R. 2112-13).
  if (!a.revision) a.revision = a.famille === 'cantine' ? 'revisable' : 'ferme';
  if (!a.formePrix) a.formePrix = a.famille === 'cantine' ? 'unitaire' : 'forfait';
  const zoneMatieres = el('div', { 'aria-live': 'polite' }), majMatieres = () => { vider(zoneMatieres); if (a.revision !== 'revisable' && (a.matieres === 'oui' || a.famille === 'cantine')) zoneMatieres.append(el('p', { class: 'message' }, el('strong', {}, 'Prix ferme : à revoir. '), a.famille === 'cantine' ? 'Pour des achats alimentaires, le code donne le prix révisable en exemple. ' : 'Au-delà de trois mois, avec une part importante de matières premières aux cours mondiaux, la clause de révision est obligatoire. ', refBouton(a.famille === 'cantine' ? 'R. 2112-13' : 'R. 2112-14'))); else if (a.revision !== 'revisable' && a.pluriannuel === 'oui') zoneMatieres.append(el('p', { class: 'message' }, 'Un prix ferme pendant plusieurs années pousse souvent l’entreprise à gonfler son prix de départ. Un prix révisable est à étudier. ', refBouton('R. 2112-13'))); };
  const retard = g.franchise && a.total ? Math.floor(AJ.regles.FRANCHISE_PENALITES * g.diviseur / a.total) + 1 : 0;
  majPrix(); majAvance(); majMatieres(); majTaux();
  return [el('p', {}, 'Il s’appuie sur le ' + g.nom + ', le cahier officiel qui règle déjà la plupart des cas.'),
    champ(a, 'duree', 'Durée du marché'),
    ...(a.nature === 'travaux' ? [champ(a, 'preparation', 'Préparation du chantier', { aide: 'Elle est comprise dans le délai d’exécution. Sans précision, elle dure deux mois.' }), el('p', { class: 'aide' }, refBouton('CCAG-Travaux, art. 28.1')), boutonsRadio(a, 'moe', 'Un maître d’œuvre suit-il le chantier (architecte, bureau d’études) ?', [['oui', 'Oui'], ['non', 'Non']]), el('p', { class: 'aide' }, 'Pour une construction neuve ou une grosse rénovation, demander à un juriste ou au service d’urbanisme s’il en faut un. L’outil ne prépare pas ce contrat-là.')] : []),
    el('div', { class: 'duo' }, champ(a, 'formePrix', 'Forme du prix', { choix: [['forfait', 'Forfait'], ['unitaire', 'Prix unitaires']] }), champ(a, 'revision', 'Évolution du prix', { choix: [['ferme', 'Ferme, actualisable'], ['revisable', 'Révisable']], apres: () => { majPrix(); majMatieres(); } })), a.famille === 'cantine' ? null : boutonsRadio(a, 'matieres', 'Plus de trois mois, et beaucoup de matières premières (bitume, acier, bois, carburant) ?', [['non', 'Non'], ['oui', 'Oui']], majMatieres), zoneMatieres, zonePrix,
    boutonsRadio(a, 'delaiCourt', 'Le délai d’exécution dépasse-t-il deux mois ?', [['non', 'Oui, plus de deux mois'], ['oui', 'Non, deux mois ou moins']], () => majAvance()), zoneAvance,
    a.total > AJ.regles.n('avance') || a.nature === 'travaux' ? boutonsRadio(a, 'grande', 'Les dépenses de fonctionnement de la collectivité dépassent-elles 60 millions d’euros par an ?', [['non', 'Non'], ['oui', 'Oui']], () => afficherEtape(false)) : null, a.total > AJ.regles.n('avance') || a.nature === 'travaux' ? el('p', { class: 'aide' }, 'Dépenses réelles de fonctionnement du budget principal, avant-dernière année close. Au-dessus, l’avance et la retenue changent pour les petites et moyennes entreprises. ', refBouton('R. 2191-7'), ' ', refBouton('R. 2191-33')) : null, zoneTaux,
    el('details', { class: 'plis', open: a.retenue || a.penalite || a.sansFranchise === 'oui' || a.nature === 'travaux' ? true : null }, el('summary', {}, 'Facultatif : retenue de garantie, pénalité'), champ(a, 'retenue', 'Retenue de garantie', { apres: majTaux, aide: (a.grande === 'oui' ? '5 % au plus, et 3 % pour une petite ou moyenne entreprise.' : '5 % au plus.') + ' Utile pour des travaux : elle couvre les défauts relevés à la réception. Vide, rien n’est retenu.' }), champ(a, 'penalite', 'Pénalité par jour de retard', { aide: 'Laissez vide pour appliquer celle du ' + g.nom + ' : ' + g.formule + '.' }), g.franchise && !a.penalite && retard > 1 ? el('p', { class: 'aide' }, 'Avec cette formule et ce montant, rien n’est dû avant le ' + retard + 'e jour de retard, car les pénalités de 1 000 € ou moins ne sont pas dues. ', refBouton(g.penalite)) : null, g.franchise ? caseACocher('Les pénalités sont dues dès le premier euro', a.sansFranchise === 'oui', k => { a.sansFranchise = k ? 'oui' : 'non'; majFeuille(); }) : null),
    ...(a.famille === 'cantine' || a.servicePublic ? [boutonsRadio(a, 'servicePublic', 'L’entreprise assure-t-elle elle-même le service auprès des usagers (servir les enfants, par exemple) ?', [['oui', 'Oui'], ['non', 'Non, elle livre seulement']], () => afficherEtape(false)), a.servicePublic === 'oui' ? champ(a, 'sanctionLaicite', 'Égalité, laïcité, neutralité : contrôle et sanction', { lignes: 2, aide: 'La loi demande que le contrat les précise. À faire relire par un juriste.' }) : null, el('p', { class: 'aide' }, refBouton('Loi n° 2021-1109, art. 1'))] : [])].filter(Boolean);
}
function choixComptable(a) {
  const x = acheteurChoisi(), l = x && x.comptables ? x.comptables : [];
  return l.length > 1 ? champ(a, 'comptable', 'Comptable chargé du paiement', { choix: [['', 'Choisir…']].concat(l.map(s => [s.nom, s.nom])), aide: 'Facultatif. Plusieurs services couvrent ce secteur.' }) : champ(a, 'comptable', 'Comptable chargé du paiement', { aide: 'Facultatif.' });
}
// RG-30 : la liste officielle des index ; le choix reste celui de l'agent ou de son conseil.
function champIndice(a) {
  if (a.nature !== 'travaux') return champ(a, 'indice', 'Indice d’actualisation', { aide: 'À demander à un juriste ou à un service des marchés. L’outil n’en propose pas pour cet achat.' });
  return chercheur('Index d’actualisation', { cle: 'indice', valeur: a.indice, minimum: 0, aide: 'Liste officielle de l’Insee pour les travaux. Choix à faire confirmer par un spécialiste ou le maître d’œuvre.', exemple: 'Exemple : couverture, voirie, peinture', chercher: t => AJ.ref.chercherIndex(t || a.objet || '', 10).map(x => ({ nom: x.code + ' ' + x.nom.replace(/'/g, '’'), detail: 'Insee, série ' + x.id, valeur: x.code + ', ' + x.nom.replace(/'/g, '’') + ' (Insee, série ' + x.id + ')' })), libre: t => { a.indice = t; majFeuille(); }, choisir: x => { a.indice = x.valeur; etat.enregistre = false; majFeuille(); } });
}

// Une liste de vérifications cochables. Le texte officiel est à côté quand il y en a un ; sinon c'est un conseil pratique.
const listeVerifs = (l, cible, cle) => el('div', {}, l.map(([t, r]) => el('div', { class: 'verif' }, caseACocher(t, (cible[cle] || []).includes(t), x => { cible[cle] = x ? (cible[cle] || []).concat(t) : cible[cle].filter(y => y !== t); etat.enregistre = false; }), r ? refBouton(r) : null)));
function ecranDocuments(m) {
  const a = etat.achat, d = actualiserDemarche();
  m.append(el('h1', {}, 'Les documents'));
  if (d.erreur || d.type === 'formalisee') { m.append(resultatDemarche(), el('button', { type: 'button', class: 'bouton', onclick: () => allerA('preparer', 0) }, 'Revenir à l’achat')); textesDeLEtape([]); return; }
  const docs = AJ.trames.documentsPour(a, d.type).concat(a.decideur === 'avant' ? [AJ.deliberation.deliberationAvant(a)] : [], [AJ.deliberation.pageDecider(a, null)]), vides = AJ.trames.manquants(docs);
  const conflits = AJ.controles.contradictions(docs.map(x => ({ nom: x.nom, texte: AJ.trames.texteDe(x) })));
  m.append(el('p', { class: 'chapo' }, vides.length ? 'Ce qui manque est en jaune (' + vides.length + '). Cliquez dessus pour le remplir.' : 'Tout est rempli. Relisez-les avant de les envoyer.'));
  if (d.type === 'devis') { const x = listeAlertes(docs.flatMap(k => AJ.controles.alertesProcedure(AJ.trames.texteDe(k)))); if (x) m.append(x); }
  if (conflits.length) m.append(el('div', { class: 'message' }, el('strong', {}, 'Des informations se contredisent.'), el('ul', {}, conflits.map(c => el('li', {}, c.sujet + ' : ' + c.trouves.map(t => t.texte + ' (' + t.piece + ')').join(', '))))));
  const avant = [a.subvention === 'oui' ? ['Subvention : la demande est reçue, ou le financeur a écrit que l’on peut commencer', 'R. 2334-24'] : null, a.nature === 'travaux' && a.amiante === 'a-faire' ? ['Le rapport de recherche d’amiante est prêt et joint au dossier', 'L. 4412-2'] : null, a.famille === 'voirie' ? ['La déclaration de projet de travaux est faite et les réponses sont jointes', 'R. 554-23'] : null,
    d.type === 'consultation' ? [d.total >= AJ.regles.n('annonce') ? 'L’avis est publié au BOAMP ou dans un journal d’annonces légales' : 'Une publicité adaptée à l’achat est faite', 'R. 2131-12'] : null, d.type === 'consultation' ? ['Les documents sont en ligne, gratuitement', 'R. 2132-2'] : null, d.type === 'consultation' ? ['La preuve de la parution est gardée : date, support, copie de l’avis', ''] : ['La même demande part à toutes les entreprises, le même jour', 'L. 3']].filter(Boolean);
  m.append(zoneDocuments(docs), el('h2', {}, d.type === 'consultation' ? 'Publier' : 'Envoyer'), el('p', {}, d.type === 'consultation' ? 'Une consultation existe quand les entreprises peuvent la voir. Le document « Texte pour publier l’avis » est prêt à recopier.' : 'À vérifier juste avant l’envoi.'), listeVerifs(avant, etat.achat, 'envoi'), el('h2', {}, 'Et ensuite'), el('p', {}, 'Le fichier de travail se rouvre plus tard, avec les critères annoncés, quand les offres arrivent.'),
    el('div', { class: 'actions' }, el('button', { type: 'button', class: 'second', 'data-tuto': 'enregistrer', onclick: enregistrerTravail }, 'Enregistrer le travail'), el('button', { type: 'button', class: 'second', onclick: () => allerA('comparer', 0) }, 'Comparer les offres reçues')));
  textesDeLEtape(d.obligations.map(o => o.source));
}

// ——— Fichier de travail ———
const CLES_ACHAT = ['decideur', 'delegation', 'chapitre', 'seance', 'acheteurId', 'abords', 'public', 'siret', 'comptable', 'cpv', 'cpvNom', 'lieuInsee', 'lieuCommune', 'motsComparables', 'commune', 'adresse', 'objet', 'famille', 'nature', 'cas', 'montant', 'autres', 'lieA', 'ajoute', 'date', 'justification', 'lieu', 'contexte', 'attendu', 'contraintes', 'delai', 'intervention', 'visite', 'conditionEnv', 'dateLimite', 'heureLimite', 'courriel', 'piecesExigees', 'signataire', 'contact', 'profil', 'dateQuestions', 'capacites', 'lots', 'raisonLots', 'negociation', 'tribunal', 'duree', 'formePrix', 'revision', 'indice', 'formuleRevision', 'delaiCourt', 'avance', 'retenue', 'penalite', 'pluriannuel', 'annuel', 'annees', 'subvention', 'amiante', 'visiteObligatoire', 'validite', 'contratDevis', 'casLots', 'variantes', 'preparation', 'moe', 'matieres', 'sansFranchise', 'servicePublic', 'donneesPerso', 'donneesObjet', 'sanctionLaicite', 'grande', 'direct', 'urgence', 'conclusionPistes', 'coutComplet', 'coutAnnees', 'coutKwh'];
// RG-57 : le suivi et le calendrier voyagent avec l'achat. Mêmes précautions à la lecture : clés connues, texte ou nombre.
const CLES_SUIVI = [...new Set(['entreprise', 'montant', 'cahier', 'lequel', 'demarche', 'notification', 'debut', 'fin', 'avis', 'pv', 'reception', 'reserves', 'listeReserves', 'finReserves', 'livraison', 'issue', 'baissePrix', 'admission', 'recue', 'executee', 'factureFausse', 'interrompue', 'completee', 'solde', 'decompte', 'decompteFinal', 'projetGeneral', 'litigesDecompte', 'serviceConsultation', 'editionCahier', 'retenue', ...Object.keys(AJ.courriers.DOCS).flatMap(k => AJ.courriers.champsDe(k).map(c => c.cle))])];
const choisirCles = (x, cles) => Object.fromEntries(cles.filter(k => x && x[k] != null && x[k] !== '').map(k => [k, x[k]]));
function travailEnObjet() {
  const a = etat.achat; return { format: 'achat-juste', version: 1, produit: mention(), achat: { ...Object.fromEntries(CLES_ACHAT.filter(k => a[k] != null).map(k => [k, a[k]])), quantites: a.quantites, criteres: a.criteres, budget: a.budget }, suivi: { ...choisirCles(etat.suivi, CLES_SUIVI), modifications: etat.suivi.modifications, faites: etat.suivi.faites }, calendrier: { ...choisirCles(etat.cal, ['objectif', 'type', 'autorisation']), durees: etat.cal.durees }, mieux: etat.mieux ? { pistes: etat.mieux.pistes, categorie: etat.mieux.categorie, options: etat.mieux.options, reglage: etat.mieux.reglage } : null };
}
function enregistrerTravail() {
  const a = etat.achat; telecharger(BIB.strToU8(JSON.stringify(travailEnObjet(), null, 1)), AJ.word.nomFichier('Achat juste - ' + (a.objet || 'achat')) + '.json', 'application/json');
  etat.enregistre = true;
}
// Seules les clés connues sont reprises, sous forme de texte ou de nombre.
function lireTravail(texte) {
  let x; try { x = JSON.parse(texte); } catch (e) { return null; }
  if (!x || x.format !== 'achat-juste' || typeof x.achat !== 'object' || !x.achat) return null;
  const simple = v => (typeof v === 'number' ? v : String(v == null ? '' : v).slice(0, 20000)), a = {};
  for (const k of CLES_ACHAT) if (k in x.achat) a[k] = simple(x.achat[k]);
  const rangs = (l, cles) => (Array.isArray(l) ? l.slice(0, 200).map(r => Object.fromEntries(cles.map(k => [k, typeof r[k] === 'boolean' ? r[k] : simple(r[k])]))) : null);
  a.quantites = rangs(x.achat.quantites, ['designation', 'unite', 'quantite']);
  const b = x.achat.budget; if (b && typeof b === 'object') { a.budget = {}; for (const k of AJ.soutenir.CLES) if (k in b) a.budget[k] = simple(b[k]); a.budget.aides = (rangs(b.aides, ['nom', 'montant', 'etat']) || []).slice(0, 8); }
  a.criteres = rangs(x.achat.criteres, ['nom', 'points', 'sous', 'prix', 'env']);
  // L'acheteur est relu dans la liste officielle : un fichier modifié à la main ne peut pas en inventer un.
  const qui = a.acheteurId ? AJ.ref.acheteur(a.acheteurId) : null; if (qui) a.genre = qui.genre; else a.acheteurId = '';
  if (a.cpv && !AJ.ref.libelleCPV(a.cpv)) a.cpv = a.cpvNom = '';
  if (a.criteres) a.criteres.forEach(c => { c.prix = c.prix === true; c.env = c.env === true; });
  a.suite = lireSuite(x, simple, rangs); return a;
}
function lireSuite(x, simple, rangs) {
  const net = (o, cles) => { const r = {}; if (o && typeof o === 'object') for (const k of cles) if (k in o) r[k] = simple(o[k]); return r; }, s = net(x.suivi, CLES_SUIVI), c = net(x.calendrier, ['objectif', 'type', 'autorisation']);
  s.modifications = rangs(x.suivi && x.suivi.modifications, ['nom', 'raison', 'montant', 'delai']) || []; s.faites = x.suivi && Array.isArray(x.suivi.faites) ? x.suivi.faites.slice(0, 20).map(simple) : [];
  c.durees = net(x.calendrier && x.calendrier.durees, ['preparation', 'reponse', 'analyse', 'signature', 'travaux', 'reception']); 
  const k = x.mieux && typeof x.mieux === 'object' ? x.mieux : {}, pistes = {}; for (const q of AJ.mieux.PISTES) pistes[q.cle] = net(k.pistes && k.pistes[q.cle], ['r', 'note']);
  return { suivi: s, cal: c, mieux: { pistes, categorie: simple(k.categorie), options: (rangs(k.options, ['nom', 'achat', 'energie', 'entretien', 'fin']) || []).slice(0, 4), reglage: net(k.reglage, ['annees', 'kwh', 'hausse']) } };
}
async function ouvrirTravail(fichier) {
  const texte = fichier && fichier.size < 2e8 ? await fichier.text() : ''; if (AJ.annee.lire(texte)) { ouvrirAnnee(texte); return; }
  const x = lireComparaison(texte); if (x) { reprendreComparaison(x); return; }
  const a = lireTravail(texte);
  if (!a) { annoncer('Ce fichier n’est pas un travail enregistré par Achat juste (E-TRAVAIL-01).'); return; }
  reprendreTravail(a); etat.exemple = false; etat.enregistre = true; annoncer('Travail rouvert.'); allerA(['comparer', 'suivre', 'calendrier'].includes(etat.parcours) ? etat.parcours : 'preparer', etat.parcours === 'comparer' ? etat.etape : 0);
}
function reprendreTravail(a) { etat.suivi = a.suite.suivi; etat.cal = a.suite.cal; etat.mieux = a.suite.mieux; delete a.suite; etat.achat = a; etat.identiteOuverte = false; etat.modifVue = null; }

/* Achat juste — parcours « Préparer » (RG-01 à RG-05, RG-14 à RG-17, RG-20, RG-21). */
'use strict';

function actualiserDemarche() {
  const a = etat.achat;
  const d = AJ.seuils.demarche(a);
  a.type = d.erreur ? '' : d.type; a.total = d.erreur ? 0 : d.total;
  return d;
}
const ICONES = { batiment: 'M4 17 16 7l12 10M8 15v11h16V15M14 26v-6h4v6', voirie: 'M11 5 6 27M21 5l5 22M16 6v4M16 14v4M16 22v4', espacesverts: 'M16 27V15M16 18c-6 0-9-3-9-9 6 0 9 3 9 9zM16 15c0-5 3-8 8-8 0 5-3 8-8 8z', menage: 'M19 5l-5 12M9 17h11l3 10H7zM12 22v5M17 22v5', cantine: 'M10 5v8M7 5v5a3 3 0 0 0 6 0V5M10 13v14M22 5c-3 2-4 6-4 10h4zM22 15v12', fournitures: 'M5 11l11-5 11 5v11l-11 5-11-5zM5 11l11 5 11-5M16 16v11', etude: 'M8 5h12l5 5v17H8zM20 5v5h5M12 15h9M12 19h9M12 23h5', autre: 'M16 6v20M6 16h20' };
function icone(trace) { const N = document.createElementNS.bind(document, document.documentElement.namespaceURI.replace('1999/xhtml', '2000/svg')), s = N('svg'), t = N('path'); s.setAttribute('viewBox', '0 0 32 32'); s.setAttribute('aria-hidden', 'true'); t.setAttribute('d', trace); s.append(t); return s; }
function tuilesFamille(quand) {
  const a = etat.achat, nom = 'r' + (++numeroChamp);
  return el('fieldset', { 'data-cle': 'famille', 'data-tuto': 'famille' }, el('legend', { class: 'etiquette' }, 'Cela ressemble à quoi ?'), el('div', { class: 'tuiles' }, Object.entries(AJ.familles.FAMILLES).map(([k, f]) => { const i = el('input', { type: 'radio', name: nom, value: k, onchange: () => quand(k) }); i.checked = a.famille === k; return el('label', { class: 'tuile' }, i, icone(ICONES[k]), f.nom); })));
}
/* Quatre questions, qui apparaissent l'une après l'autre la première fois. */
function ecranAchat(m) {
  const a = etat.achat; if (!a.date) a.date = aujourdhui();
  const zone = el('div', { 'aria-live': 'polite' }), chaleur = el('div'), deja = el('div'), competence = el('div', { 'aria-live': 'polite' }), regle = regleGraduee(), codes = choixCPV(), comparables = blocComparables(() => { const j = $('contenu').querySelector('[data-cle=justification]'); if (j) j.value = a.justification; });
  const naturez = el('div'), dessinerNature = () => vider(naturez).append(boutonsRadio(a, 'nature', 'Nature de l’achat', [['travaux', 'Travaux'], ['fournitures', 'Fournitures'], ['services', 'Services']], () => { codes.actualiser(); maj(); }));
  const questions = ['Qui achète ?', 'Quel est l’achat ?', 'Combien cela coûte-t-il ?', 'La démarche à suivre'].map(t => el('section', { class: 'question' }, el('h2', {}, t)));
  const pret = etat.toutMontrer ? [true, () => true, () => true, () => true] : [true, () => a.commune || a.objet, () => a.objet && a.famille && a.nature, () => a.montant > 0 && a.objet && a.famille && a.nature];
  const devoiler = () => questions.forEach((q, i) => { const voir = i === 0 || Boolean(pret[i]()); if (voir && q.hidden) { q.hidden = false; q.classList.add('devoile'); if (i === 2) comparables.actualiser(); } });
  const remplacer = (n, x) => { vider(n); if (x) n.append(x); };
  const maj = () => {
    vider(chaleur);
    if (a.nature === 'travaux' && AJ.seuils.SEUILS_DISPENSE.some(s => s.cas === 'chaleur' && a.date >= s.du && a.date <= s.au)) chaleur.append(caseACocher('Il s’agit d’installer une pompe à chaleur ou de raccorder un bâtiment au réseau de chaleur urbain', a.cas === 'chaleur', x => { a.cas = x ? 'chaleur' : ''; maj(); }));
    else a.cas = '';
    regle.maj({ nature: a.nature, date: a.date, cas: a.cas, montant: AJ.seuils.montantEntier(a.montant, a.autres) });
    vider(zone).append(resultatDemarche()); remplacer(deja, avisDejaAchete()); remplacer(competence, avisCompetence()); devoiler(); majFeuille();
  };
  const chercheComparables = differer(() => { if (!questions[2].hidden) comparables.actualiser(); }, 300), proposeCodes = differer(() => codes.actualiser(), 300);
  const choisirFamille = k => { const f = AJ.familles.FAMILLES[k]; a.famille = k; if (f.nature) a.nature = f.nature; a.conditionEnv = ''; a.criteres = null; dessinerNature(); codes.actualiser(); maj(); };
  questions[0].append(acheteurChoisi() ? carteAcheteur(() => afficherEtape(false)) : rechercheAcheteur(() => afficherEtape(false), { aide: 'L’outil remplit l’adresse, le SIRET, le tribunal et les interlocuteurs.' }));
  if (!acheteurChoisi()) questions[0].append(el('details', { class: 'plis', open: a.commune ? true : null }, el('summary', {}, 'Collectivité introuvable ?'), champ(a, 'commune', 'Nom de la collectivité', { apres: devoiler }), champ(a, 'adresse', 'Adresse'), champ(a, 'siret', 'SIRET', { aide: '14 chiffres.' })));
  else if (!a.adresse || !a.siret || !acheteurChoisi().adresse || !acheteurChoisi().siret) questions[0].append(champ(a, 'adresse', 'Adresse', { aide: 'La source officielle ne la donne pas en entier.' }), champ(a, 'siret', 'SIRET', { aide: '14 chiffres.' }));
  questions[1].append(champ(a, 'objet', 'L’achat en une phrase', { aide: 'Exemple : réfection du toit de l’école.', apres: () => { devoiler(); proposeCodes(); chercheComparables(); } }), tuilesFamille(choisirFamille), naturez, competence, codes);
  questions[2].append(el('div', {}, champ(a, 'montant', 'Estimation, hors taxes', { type: 'montant', grand: true, tuto: 'montant', apres: maj, aide: 'Montant inconnu ? Ce que d’autres ont payé s’affiche plus bas.' }), regle, champ(a, 'autres', 'Achats liés, hors taxes', { type: 'montant', apres: maj, aide: 'Les autres travaux de la même opération, ou les achats semblables de l’année. Laissez vide s’il n’y en a pas.' }), el('p', { class: 'aide' }, 'Découper un achat pour rester sous un seuil est interdit. ', refBouton('R. 2121-4'))), deja, comparables,
    champ(a, 'justification', 'Pourquoi cette estimation ?', { lignes: 3, aide: 'Devis précédent, achat comparable… Cette note reste dans le fichier de travail.' }));
  questions[3].append(el('div', { class: 'duo' }, champ(a, 'date', 'Date de lancement prévue', { type: 'date', apres: maj })), chaleur, zone);
  m.append(el('h1', {}, 'Parlons de l’achat'), el('p', { class: 'chapo' }, 'Quatre questions suffisent pour connaître la démarche. Pendant ce temps, le document s’écrit tout seul.'), ...questions);
  questions.forEach((q, i) => { q.hidden = i > 0 && !pret[i](); });
  dessinerNature(); if (!questions[2].hidden) comparables.actualiser();
  textesDeLEtape(['L. 3', 'R. 2111-1', 'R. 2121-1', 'R. 2121-3', 'R. 2121-4', 'R. 2121-5', 'R. 2121-6', 'R. 2121-7', 'R. 2122-8', 'Loi n° 2026-403, art. 13', 'R. 2131-12', 'L. 5211-17', 'L. 5212-16']);
  maj();
}
const ERREURS_SEUIL = { 'E-SEUIL-01': 'Les seuils ne sont pas vérifiés pour cette date. Choisissez une autre date ou prenez la dernière version de l’outil.', 'E-SEUIL-02': 'Choisissez la nature de l’achat pour connaître la démarche.', 'E-SEUIL-03': 'Indiquez un montant estimé pour connaître la démarche.' };
function resultatDemarche() {
  const d = actualiserDemarche(), e = AJ.trames.euros, a = etat.achat;
  if (d.erreur === 'E-SEUIL-01') return erreur(d.erreur, ERREURS_SEUIL[d.erreur]);
  if (d.erreur) return el('p', { class: 'info' }, ERREURS_SEUIL[d.erreur]);
  const titres = { devis: 'Demandez des devis', consultation: 'Lancez une consultation', formalisee: 'L’outil s’arrête ici' };
  const phrases = { devis: 'Aucune publicité ni mise en concurrence n’est obligatoire sous ' + e(d.seuil.montant) + ' HT.', consultation: 'À partir de ' + e(d.seuil.montant) + ' HT, l’acheteur met les entreprises en concurrence selon une procédure adaptée.', formalisee: 'À partir de ' + e(d.formalise) + ' HT, une procédure formalisée s’impose. Faites-vous accompagner par un service des marchés.' };
  const repere = d.type === 'formalisee' ? d.formalise : d.seuil.montant;
  const b = el('section', { class: 'resultat', 'data-tuto': 'demarche' }, el('h2', {}, titres[d.type]), el('p', {}, phrases[d.type], ' ', refBouton(d.type === 'formalisee' ? d.sourceFormalise : d.seuil.source)),
    el('p', { class: 'meta' }, 'Achat entier : ' + e(d.total) + ' HT. Seuil : ' + e(repere) + ' HT.'));
  if (d.type === 'devis') b.append(el('p', {}, 'Demander plusieurs devis n’est pas une obligation, mais c’est la façon la plus simple de montrer que l’argent public est bien utilisé.'));
  if (d.proche) b.append(el('p', { class: 'message' }, 'Le montant est à moins de 10 % du seuil. Si les offres le dépassent, la démarche choisie pourra être contestée.'));
  const apres = d.type === 'consultation' && AJ.seuils.SEUILS_DISPENSE.find(s => s.nature === 'travaux' && a.nature === 'travaux' && s.du > a.date && d.total < s.montant);
  if (apres) b.append(el('p', { class: 'info' }, 'Le seuil change le ' + AJ.trames.dateFr(apres.du) + ' : à partir de ce jour, des devis suffiront pour ce montant. ', refBouton(apres.source)));
  if (d.obligations.length) b.append(el('h3', {}, 'Les obligations'), el('ul', {}, d.obligations.map(o => el('li', {}, insecable(o.texte), ' ', refBouton(o.source)))));
  return b;
}

function tableauQuantites(a) {
  if (!Array.isArray(a.quantites) || !a.quantites.length) a.quantites = [{ designation: '', unite: '', quantite: '' }];
  const corps = el('tbody');
  const cellule = (q, cle, nom, i) => el('td', {}, el('input', { type: 'text', value: q[cle], 'aria-label': nom + ', ligne ' + (i + 1), oninput: ev => { q[cle] = ev.target.value; } }));
  const dessiner = () => vider(corps).append(...a.quantites.map((q, i) => el('tr', {}, cellule(q, 'designation', 'Désignation', i), cellule(q, 'unite', 'Unité', i), cellule(q, 'quantite', 'Quantité', i), el('td', {}, el('button', { type: 'button', class: 'lien', onclick: () => { a.quantites.splice(i, 1); if (!a.quantites.length) a.quantites.push({ designation: '', unite: '', quantite: '' }); dessiner(); } }, 'Retirer', el('span', { class: 'cache' }, ' la ligne ' + (i + 1)))))));
  dessiner();
  return el('div', { class: 'champ', 'data-cle': 'quantites' }, el('span', { class: 'etiquette' }, 'Quantités'), el('span', { class: 'aide' }, 'Elles servent aussi au tableau de prix que les entreprises rempliront.'), el('div', { class: 'tableau quantites' }, el('table', {}, el('thead', {}, el('tr', {}, ['Désignation', 'Unité', 'Quantité', 'Action'].map(x => el('th', { scope: 'col' }, x)))), corps)),
    el('button', { type: 'button', class: 'second', onclick: () => { a.quantites.push({ designation: '', unite: '', quantite: '' }); dessiner(); corps.lastChild.querySelector('input').focus(); } }, 'Ajouter une ligne'));
}
function ecranBesoin(m) {
  const a = etat.achat, f = AJ.familles.FAMILLES[a.famille] || AJ.familles.FAMILLES.autre, avis = el('div', { 'aria-live': 'polite' });
  const patrimoine = blocPatrimoine(), vacances = blocVacances(() => { const c = $('contenu').querySelector('[data-cle=contraintes]'); if (c) c.value = a.contraintes || ''; majFeuille(); }), revoirVacances = differer(() => vacances.actualiser(), 400);
  const relire = () => { revoirVacances(); const t = [a.contexte, a.attendu, a.contraintes].filter(Boolean).join('\n'), x = listeAlertes([...AJ.controles.alertesMarque(t), ...AJ.controles.alertesLocal(t)]); vider(avis); if (x) avis.append(x); };
  m.append(el('h1', {}, 'Quel est le besoin ?'), el('p', { class: 'chapo' }, 'Des mots simples suffisent. Mieux vaut décrire le résultat attendu que le produit.'),
    el('section', { class: 'info' }, el('strong', {}, 'Pour ne rien oublier'), el('ul', {}, f.questions.map(q => el('li', {}, q)))),
    el('div', { class: 'duo' }, champ(a, 'lieu', 'Où exactement ?', { aide: 'Exemple : école Jules-Ferry.', apres: revoirVacances }), chercheur('Dans quelle commune ?', { cle: 'lieuCommune', valeur: a.lieuCommune, aide: 'Elle décide du tribunal compétent.', chercher: t => AJ.ref.chercherAcheteur(t, { communesSeules: true }), choisir: x => { const c = AJ.ref.acheteur(x.id); a.lieuInsee = c.insee; a.lieuCommune = c.commune; preremplir({ tribunal: c.tribunal }); etat.enregistre = false; annoncer('Tribunal compétent : ' + c.tribunal + '.'); patrimoine.actualiser(); vacances.actualiser(); majFeuille(); } })), champ(a, 'contexte', 'La situation aujourd’hui', { lignes: 3, apres: relire }),
    champ(a, 'attendu', 'Ce que l’entreprise doit faire ou fournir', { lignes: 6, aide: 'Une ligne par élément.', apres: relire, tuto: 'attendu' }), avis, blocConsigneBesoin(), tableauQuantites(a),
    champ(a, 'contraintes', 'Contraintes à connaître', { lignes: 3, aide: 'Une ligne par contrainte : accès, horaires, bâtiment occupé…', apres: relire }),
    champ(a, 'delai', 'Délai d’exécution', { aide: 'Exemple : 8 semaines.' }), vacances, patrimoine,
    el('details', { class: 'plis', open: a.intervention || a.visite ? true : null }, el('summary', {}, 'Facultatif : visite, délai d’intervention'), champ(a, 'intervention', 'Délai d’intervention', { aide: 'Exemple : 4 heures.' }), champ(a, 'visite', 'Visite sur place', { aide: 'Dates possibles, ou « sur rendez-vous ».' })));
  if (f.regles.length) m.append(el('h2', {}, 'Règles propres à cet achat'), el('p', {}, 'L’outil les ajoute aux documents.'), el('ul', {}, f.regles.map(r => el('li', {}, r.texte, ' ', refBouton(r.source)))));
  textesDeLEtape(['L. 2111-1', 'R. 2111-7'].concat(f.regles.map(r => r.source), a.nature === 'travaux' ? ['L. 621-30', 'L. 621-32', 'L. 632-1', 'L. 632-2'] : []));
  relire();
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
  const saisie = (c, cle, nom, i, t) => el('td', {}, el(t ? 'input' : 'textarea', { type: t || null, rows: t ? null : 2, value: c[cle], 'aria-label': nom + ', critère ' + (i + 1), oninput: ev => { c[cle] = ev.target.value; compter(); } }));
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
    el('h2', {}, 'Comment se fera le choix'), el('p', {}, 'Ces critères sont une proposition. Ils s’adaptent à chaque achat. ', refBouton('R. 2152-11')), tableauCriteres(a), blocAvis(),
    el('h2', {}, 'Environnement'), consultation ? el('p', {}, 'Le contrat contient au moins une condition sur l’environnement, et le choix au moins un critère. ', refBouton('L. 2112-2'), ' ', refBouton('L. 2152-7')) : '',
    champ(a, 'conditionEnv', 'Condition demandée à l’entreprise', { lignes: 2, aide: 'Proposition à adapter.' }),
    el('h2', {}, 'La réponse des entreprises'), el('div', { class: 'duo' }, champ(a, 'dateLimite', 'Réponse attendue avant le', { type: 'date', aide: delaiDesAutres() || null }), consultation ? champ(a, 'heureLimite', 'Heure limite') : champ(a, 'courriel', 'Adresse courriel de réponse')),
    champ(a, 'piecesExigees', 'Pièces exigées', { lignes: 2, aide: 'Une ligne par pièce. Une pièce exigée qui manque peut faire rejeter l’offre : n’exigez que le nécessaire.', apres: relire }), avis,
    champ(a, 'signataire', 'Signataire', { aide: 'Nom et fonction.' }),
    el('p', { class: 'info' }, 'Une date à tenir ? ', el('button', { type: 'button', class: 'lien', onclick: () => allerA('calendrier', 0) }, 'Le calendrier à l’envers'), ' calcule quand lancer l’achat.'));
  m.append(...(consultation ? reglesConsultation(a, relire) : [champ(a, 'contact', 'Service à contacter pour les questions')]), el('h2', {}, 'La décision'), blocDecideur(() => afficherEtape(false)));
  textesDeLEtape(consultation ? ['R. 2152-7', 'R. 2152-11', 'L. 2152-7', 'L. 2112-2', 'R. 2123-4', 'R. 2123-5', 'R. 2143-3', 'R. 2151-1', 'R. 2152-2', 'L. 2113-10', 'L. 2113-11', 'R. 2112-10', 'R. 2112-11', 'R. 2191-3', 'R. 2191-7', 'R. 2191-33', 'R. 312-11', AJ.familles.ccagPour(a.famille, a.nature).penalite] : ['R. 2122-8', 'D. 8222-5', 'R. 2192-10', 'L. 2152-7']);
  relire();
}
function reglesConsultation(a, relire) {
  const g = AJ.familles.ccagPour(a.famille, a.nature);
  const zonePrix = el('div'), zoneAvance = el('div');
  const majPrix = () => vider(zonePrix).append(a.revision === 'revisable' ? champ(a, 'formuleRevision', 'Date du prix initial, formule et périodicité', { lignes: 2, aide: 'À demander à un juriste ou à un service des marchés. L’outil n’en propose pas.' }) : champIndice(a));
  const majAvance = () => { vider(zoneAvance); if (a.total > 50000 && a.delaiCourt !== 'oui') zoneAvance.append(champ(a, 'avance', 'Taux de l’avance', { aide: 'Entre 5 et 30 %. Un minimum plus élevé peut s’appliquer aux grandes collectivités.' })); };
  if (!a.revision) a.revision = 'ferme';
  majPrix(); majAvance();
  return [champ(a, 'profil', 'Adresse du profil d’acheteur', { aide: 'Le site où les entreprises prennent les documents et déposent leur réponse.' }), champ(a, 'dateQuestions', 'Dernier jour pour poser une question', { type: 'date' }),
    champ(a, 'capacites', 'Renseignements demandés sur l’entreprise', { lignes: 2, aide: 'Une ligne par élément, seulement ce qui est utile à cet achat.', apres: relire }),
    champ(a, 'lots', 'Lots', { lignes: 2, aide: 'Le découpage en lots est la règle quand les prestations sont distinctes. À laisser vide sans découpage.' }), champ(a, 'raisonLots', 'Sans découpage : pourquoi ?'),
    boutonsRadio(a, 'negociation', 'Négociation', [['oui', 'Possible'], ['non', 'Non']]), champ(a, 'tribunal', 'Tribunal administratif compétent', { aide: a.auto && a.tribunal && a.tribunal === a.auto.tribunal ? 'Rempli d’après la commune du lieu d’exécution.' : 'Celui du lieu d’exécution. Une erreur ici peut coûter cher.' }), el('p', { class: 'aide' }, refBouton('R. 312-11'), ' et ', refBouton('R. 221-3')), choixComptable(a),
    el('h2', {}, 'Le contrat'), el('p', {}, 'Il s’appuie sur le ' + g.nom + ', le cahier officiel qui règle déjà la plupart des cas.'),
    champ(a, 'duree', 'Durée du marché'),
    el('div', { class: 'duo' }, champ(a, 'formePrix', 'Forme du prix', { choix: [['forfait', 'Forfait'], ['unitaire', 'Prix unitaires']] }), champ(a, 'revision', 'Évolution du prix', { choix: [['ferme', 'Ferme, actualisable'], ['revisable', 'Révisable']], apres: () => majPrix() })), zonePrix,
    boutonsRadio(a, 'delaiCourt', 'Le délai d’exécution dépasse-t-il deux mois ?', [['non', 'Oui, plus de deux mois'], ['oui', 'Non, deux mois ou moins']], () => majAvance()), zoneAvance,
    el('details', { class: 'plis', open: a.retenue || a.penalite ? true : null }, el('summary', {}, 'Facultatif : retenue de garantie, pénalité'), champ(a, 'retenue', 'Retenue de garantie', { aide: '5 % au plus.' }), champ(a, 'penalite', 'Pénalité par jour de retard', { aide: 'Laissez vide pour appliquer celle du ' + g.nom + ' : ' + g.formule + '.' }))];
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

function ecranDocuments(m) {
  const a = etat.achat, d = actualiserDemarche();
  m.append(el('h1', {}, 'Les documents'));
  if (d.erreur || d.type === 'formalisee') { m.append(resultatDemarche(), el('button', { type: 'button', class: 'bouton', onclick: () => allerA('preparer', 0) }, 'Revenir à l’achat')); textesDeLEtape([]); return; }
  const docs = AJ.trames.documentsPour(a, d.type).concat(a.decideur === 'avant' ? [AJ.deliberation.deliberationAvant(a)] : [], [AJ.deliberation.pageDecider(a, null)]), vides = AJ.trames.manquants(docs);
  const conflits = AJ.controles.contradictions(docs.map(x => ({ nom: x.nom, texte: AJ.trames.texteDe(x) })));
  m.append(el('p', { class: 'chapo' }, vides.length ? 'Ce qui manque est en jaune (' + vides.length + '). Cliquez dessus pour le remplir.' : 'Tout est rempli. Relisez-les avant de les envoyer.'));
  if (d.type === 'devis') { const x = listeAlertes(docs.flatMap(k => AJ.controles.alertesProcedure(AJ.trames.texteDe(k)))); if (x) m.append(x); }
  if (conflits.length) m.append(el('div', { class: 'message' }, el('strong', {}, 'Des informations se contredisent.'), el('ul', {}, conflits.map(c => el('li', {}, c.sujet + ' : ' + c.trouves.map(t => t.texte + ' (' + t.piece + ')').join(', '))))));
  m.append(zoneDocuments(docs), el('h2', {}, 'Et ensuite'), el('p', {}, 'Le fichier de travail se rouvre plus tard, avec les critères annoncés, quand les offres arrivent.'),
    el('div', { class: 'actions' }, el('button', { type: 'button', class: 'second', 'data-tuto': 'enregistrer', onclick: enregistrerTravail }, 'Enregistrer le travail'), el('button', { type: 'button', class: 'second', onclick: () => allerA('comparer', 0) }, 'Comparer les offres reçues')));
  textesDeLEtape(d.obligations.map(o => o.source));
}

// ——— Fichier de travail ———
const CLES_ACHAT = ['decideur', 'delegation', 'chapitre', 'seance', 'acheteurId', 'abords', 'siret', 'comptable', 'cpv', 'cpvNom', 'lieuInsee', 'lieuCommune', 'motsComparables', 'commune', 'adresse', 'objet', 'famille', 'nature', 'cas', 'montant', 'autres', 'date', 'justification', 'lieu', 'contexte', 'attendu', 'contraintes', 'delai', 'intervention', 'visite', 'conditionEnv', 'dateLimite', 'heureLimite', 'courriel', 'piecesExigees', 'signataire', 'contact', 'profil', 'dateQuestions', 'capacites', 'lots', 'raisonLots', 'negociation', 'tribunal', 'duree', 'formePrix', 'revision', 'indice', 'formuleRevision', 'delaiCourt', 'avance', 'retenue', 'penalite'];
// RG-57 : le suivi et le calendrier voyagent avec l'achat. Mêmes précautions à la lecture : clés connues, texte ou nombre.
const CLES_SUIVI = [...new Set(['entreprise', 'montant', 'cahier', 'demarche', 'notification', 'debut', 'fin', 'avis', 'pv', 'reception', 'reserves', 'listeReserves', 'finReserves', 'livraison', 'issue', 'baissePrix', 'admission', 'recue', 'executee', 'factureFausse', 'interrompue', 'completee', 'retenue', ...Object.keys(AJ.courriers.DOCS).flatMap(k => AJ.courriers.champsDe(k).map(c => c.cle))])];
const choisirCles = (x, cles) => Object.fromEntries(cles.filter(k => x && x[k] != null && x[k] !== '').map(k => [k, x[k]]));
function enregistrerTravail() {
  const a = etat.achat, sortie = { format: 'achat-juste', version: 1, produit: mention(), achat: { ...Object.fromEntries(CLES_ACHAT.filter(k => a[k] != null).map(k => [k, a[k]])), quantites: a.quantites, criteres: a.criteres }, suivi: { ...choisirCles(etat.suivi, CLES_SUIVI), modifications: etat.suivi.modifications, faites: etat.suivi.faites }, calendrier: { ...choisirCles(etat.cal, ['objectif', 'type', 'autorisation']), durees: etat.cal.durees } };
  telecharger(BIB.strToU8(JSON.stringify(sortie, null, 1)), AJ.word.nomFichier('Achat juste - ' + (a.objet || 'achat')) + '.json', 'application/json');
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
  c.durees = net(x.calendrier && x.calendrier.durees, ['preparation', 'reponse', 'analyse', 'signature', 'travaux', 'reception']); return { suivi: s, cal: c };
}
async function ouvrirTravail(fichier) {
  const texte = fichier && fichier.size < 5e6 ? await fichier.text() : ''; if (AJ.annee.lire(texte)) { ouvrirAnnee(texte); return; }
  const a = lireTravail(texte);
  if (!a) { annoncer('Ce fichier n’est pas un travail enregistré par Achat juste (E-TRAVAIL-01).'); return; }
  reprendreTravail(a); etat.exemple = false; etat.enregistre = true; annoncer('Travail rouvert.'); allerA(['comparer', 'suivre', 'calendrier'].includes(etat.parcours) ? etat.parcours : 'preparer', etat.parcours === 'comparer' ? etat.etape : 0);
}
function reprendreTravail(a) { etat.suivi = a.suite.suivi; etat.cal = a.suite.cal; delete a.suite; etat.achat = a; etat.identiteOuverte = false; etat.modifVue = null; }

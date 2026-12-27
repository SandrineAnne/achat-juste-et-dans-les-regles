/* Achat juste — navigation, accueil, exemple inventé, effacement (RG-13). */
'use strict';
// Sans fil d'étapes : une seule page, ou une question à la fois.
const SANS_ETAPES = ['aider', 'calendrier', 'annee', 'premiere'], PLEIN = ['calendrier', 'annee'];
const PARCOURS = {
  preparer: [['L’achat', ecranAchat], ['Le besoin', ecranBesoin], ['Les règles du jeu', ecranRegles], ['Les documents', ecranDocuments]],
  suivre: [['Lancer', ecranLancer], ['Modifier (si besoin)', ecranModifier], ['Recevoir', ecranRecevoir], ['Payer', ecranPayer], ['Garantir', ecranGaranties]],
  aider: [['Que faire si… ?', ecranSituations]], calendrier: [['Le calendrier', ecranCalendrier]], annee: [['Les achats de l’année', ecranAnnee]], premiere: PAS.map(p => [p.t, ecranPremiere]),
  mieux: [['Une autre solution ?', ecranPistes], ['Ce que valent les points', ecranPoints], ['Le coût complet', ecranCout], ['Peut-on se le permettre ?', ecranSoutenir]],
  comparer: [['Importer', ecranImport], ['Les pièces', ecranPieces], ['Masquer (facultatif)', ecranMasquage], ['Comparer', ecranComparaison], ['Choisir', ecranChoix]],
};

/* Ce qui reste à remplir, étape par étape : la même liste que celle montrée avant un téléchargement. */
function resteParEtape() {
  const d = AJ.seuils.demarche(etat.achat); if (etat.parcours !== 'preparer' || d.erreur || d.type === 'formalisee') return null;
  const r = [0, 0, 0];
  for (const x of AJ.trames.manquants(AJ.trames.documentsPour({ ...etat.achat, type: d.type, total: d.total }, d.type))) { const l = lieuDuManque(x); if (l && l[0] === 'preparer') r[l[1]]++; }
  return r;
}
function majReste() {
  $('effacer').classList.toggle('inutile', !enMemoire() && !etat.achat.montant && !etat.cal.objectif);
  const r = resteParEtape();
  $('etapes').querySelectorAll('button').forEach((b, i) => { const n = b.querySelector('.reste'); n.textContent = r && i < 3 ? (r[i] ? r[i] + ' à remplir' : 'Complet') : ''; n.className = 'reste' + (r && i < 3 && r[i] ? ' vide' : ''); b.classList.toggle('fait', Boolean(r && i < 3 && !r[i])); });
  pencher(r ? r[0] + r[1] + r[2] : etat.docs ? AJ.trames.manquants(etat.docs()).length : etat.parcours === 'preparer' ? 12 : 0);
}
/* La balance penche tant qu'il reste des zones à remplir ; elle se pose à l'équilibre quand tout y est. */
function pencher(reste) { const angle = -Math.min(12, reste) * 1.35; $('fleau').style.transform = 'rotate(' + angle + 'deg)'; for (const p of $('fleau').querySelectorAll('.plateau')) p.style.transform = 'rotate(' + -angle + 'deg)'; }
const travailEnCours = () => Boolean(((etat.achat.objet || etat.suivi.entreprise) && !etat.enregistre) || ((etat.comp.entreprises || []).length && !etat.comp.enregistree) || (etat.annee && etat.annee.modifie));
const enMemoire = () => travailEnCours() || (etat.comp.entreprises || []).length > 0;
window.addEventListener('beforeunload', ev => { if (travailEnCours() && !etat.exemple) ev.preventDefault(); });
$('contenu').addEventListener('change', () => { etat.enregistre = false; if (etat.comp) etat.comp.enregistree = false; majReste(); });
// Un clic peut changer une comparaison ; le bouton « Enregistrer » repasse ensuite l'état à « enregistré ».
$('contenu').addEventListener('click', ev => { if (etat.comp && etat.parcours === 'comparer' && ev.target.closest('button')) etat.comp.enregistree = false; }, true);
$('contenu').addEventListener('input', differer(() => { majReste(); majFeuille(); }, 160));
matchMedia('(max-width:74rem)').addEventListener('change', () => { etat.anciens = null; majFeuille(); });

function allerA(parcours, etape) { if (parcours === 'premiere' && etat.parcours !== 'premiere') { etat.chemin = etat.cheminNeuf || null; etat.cheminNeuf = null; } if (etat.parcours !== parcours) etat.identiteOuverte = false; if (parcours === 'suivre' && !etat.achat.type) actualiserDemarche(); etat.parcours = parcours; etat.etape = etape; afficherEtape(true); }
function afficherEtape(focus) {
  const m = vider($('contenu')), plan = $('plan'), etapes = vider($('etapes')), liste = PARCOURS[etat.parcours];
  const onglet = { calendrier: 'preparer', premiere: 'preparer' }[etat.parcours] || etat.parcours; etat.docs = etat.avantFeuille = null;
  for (const b of $('parcours').querySelectorAll('button')) { if (b.dataset.parcours === onglet) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current'); }
  { const n = $('parcours'), b = n.querySelector('[aria-current]'); if (b && n.scrollWidth > n.clientWidth) n.scrollLeft = b.offsetLeft - n.offsetLeft - 40; } // téléphone : l'onglet ouvert reste visible
  plan.className = 'plan' + (liste ? (etat.parcours === 'comparer' && etat.etape >= 2 && etat.etape <= 3) || PLEIN.includes(etat.parcours) || (etat.parcours === 'aider' && !etat.situation) ? ' large' : '' : ' accueil');
  if (focus) etat.cote = 'feuille'; etat.anciens = null; if (!liste) { pencher(0); $('voir-feuille').hidden = true; ecranAccueil(m); $('effacer').classList.toggle('inutile', !enMemoire()); }
  else {
    const seul = SANS_ETAPES.includes(etat.parcours); if (!seul) etapes.append(el('ol', {}, liste.map(([nom], i) => el('li', {}, el('button', { type: 'button', 'aria-current': i === etat.etape ? 'step' : null, onclick: () => allerA(etat.parcours, i) }, el('span', { class: 'num', 'aria-hidden': 'true' }, String(i + 1)), el('span', {}, nom), el('span', { class: 'reste' }))))));
    { const o = etapes.querySelector('ol'), b = etapes.querySelector('[aria-current]'); if (o && b && o.scrollWidth > o.clientWidth) o.scrollLeft = b.offsetLeft - o.offsetLeft - 40; }
    liste[etat.etape][1](m); boutonPratiques(m); suivrePratiques(); majReste(); basculer(etat.cote || 'feuille');
    if (!seul) m.append(el('div', { class: 'actions suite pas-imprimer' }, etat.etape > 0 ? el('button', { type: 'button', class: 'second', onclick: () => allerA(etat.parcours, etat.etape - 1) }, 'Étape précédente') : null, etat.etape < liste.length - 1 ? el('button', { type: 'button', class: 'bouton', id: 'suivant', onclick: () => allerA(etat.parcours, etat.etape + 1) }, 'Continuer : ' + liste[etat.etape + 1][0].toLowerCase()) : null));
  }
  document.title = (m.querySelector('h1') ? m.querySelector('h1').textContent + ' | ' : '') + 'Achat juste';
  $('cote').hidden = false; if (focus) { $('annonce').textContent = ''; window.scrollTo(0, 0); $('contenu').focus({ preventScroll: true }); }
}
function ecranAccueil(m) {
  const travail = el('input', { type: 'file', id: 'f-ouvrir', accept: '.json', class: 'cache', onchange: ev => { ouvrirTravail(ev.target.files[0]); ev.target.value = ''; } });
  // Repères invisibles : la visite guidée ouvre elle-même l'écran où se trouve le vrai élément.
  for (const r of ['acheteur', 'montant', 'attendu', 'pratiques', 'depot', 'texte']) m.append(el('span', { 'data-tuto': r, class: 'cache', 'aria-hidden': 'true' }));
  const choisi = acheteurChoisi(), enCours = etat.achat.objet && !etat.exemple, ouverture = blocOuverture();
  m.append(el('section', { class: 'hero' }, el('div', {}, el('div', {}, el('h1', {}, 'Achetez au juste prix, dans les règles'),
      enCours ? el('p', { class: 'en-cours' }, 'En cours : ', el('strong', {}, etat.achat.objet), choisi ? ', ' + choisi.nom : null, ' ', el('button', { type: 'button', class: 'lien', onclick: () => allerA('preparer', 0) }, 'Reprendre')) : null, ouverture.gauche,
      el('div', { class: 'liens' }, el('button', { type: 'button', class: 'lien', onclick: () => PriseEnMain.lancerVisite() }, 'Première fois ? Visite de 3 minutes'), el('button', { type: 'button', class: 'lien', id: 'exemple', 'data-tuto': 'exemple', onclick: chargerExemple }, 'Essayer avec un exemple inventé'), el('label', { for: 'f-ouvrir', class: 'lien', tabindex: '0', onkeydown: ev => { if (ev.key === 'Enter') travail.click(); } }, 'Rouvrir un travail enregistré'), travail), preuveHorsLigne()), ouverture.droite)),
    blocMoments(), blocCoince(), blocBudget(),
    blocRegle(),
    el('section', { class: 'bloc' }, el('div', {}, el('h2', {}, 'Trois engagements'), el('ul', { class: 'engagements' }, [['Rien n’est inventé', 'Ce qui manque apparaît en jaune. Chaque règle s’affiche avec son texte officiel.'], ['Rien ne sort', 'Tout reste sur l’ordinateur. L’outil n’envoie rien et ne garde rien.'], ['L’humain décide', 'L’outil calcule la note de prix annoncée. Il ne donne ni note globale, ni classement, et n’écarte aucune entreprise.']].map(([t, d]) => el('li', {}, el('strong', {}, t), d))),
      el('h3', {}, 'Ce qu’il ne fait pas'), el('p', {}, 'Il ne traite ni les procédures formalisées ni la maîtrise d’œuvre. Il ne lit pas les documents scannés : il vous les signale. Il ne couvre pas les collectivités d’outre-mer qui ont leurs propres règles d’achat, comme la Nouvelle-Calédonie ou la Polynésie française.'),
      el('h3', {}, 'Ce qu’il connaît'), el('p', {}, nombre(ETAT_REF.communes) + ' communes, ' + nombre(ETAT_REF.groupements) + ' intercommunalités et syndicats, ' + nombre(ETAT_REF.cpv) + ' codes d’achat européens, les comptes ' + ETAT_REF.comptes + ' de ' + nombre(ETAT_REF.comptesCommunes + ETAT_REF.comptesGroupements + ETAT_REF.comptesCcas) + ' collectivités, ' + nombre(ETAT_REF.marches) + ' achats et ' + nombre(ETAT_REF.avis) + ' avis publiés, ' + nombre(ETAT_REF.monuments) + ' monuments protégés et le calendrier des vacances. '), el('button', { type: 'button', class: 'lien', onclick: ouvrirSources }, 'Voir les sources, les ' + AJ.textes.TEXTES.length + ' textes et les ' + AJ.textes.JURISPRUDENCE.length + ' décisions et avis'))));
}
/* L'accueil suit la vie d'un achat : la bonne porte se trouve en se demandant où on en est (RG-44). */
function blocMoments() {
  const lien = (t, f) => el('button', { type: 'button', class: 'lien', onclick: f }, t);
  const L = [['Un besoin apparaît', 'Quatre questions donnent la démarche. Les documents s’écrivent en direct.', 'Préparer l’achat', () => allerA('preparer', 0), [lien('Être guidé, une question à la fois', () => allerA('premiere', 0)), lien('Partir de la date voulue', () => allerA('calendrier', 0)), lien('Dépenser moins : une autre solution ?', () => allerA('mieux', 0))]],
    ['Les réponses arrivent', 'Toutes les offres d’un coup. L’outil retrouve ce que dit chacune et rédige la décision.', 'Comparer les offres', () => allerA('comparer', 0), [lien('Une seule entreprise répond', () => ouvrirSituation('une-offre')), lien('Un prix paraît trop bas', () => ouvrirSituation('prix-bas'))]],
    ['Le contrat est signé', 'Les lettres, les délais et les garanties, avec les dates pour l’agenda.', 'Suivre le contrat', () => allerA('suivre', 0), [lien('Payer une facture à temps', () => allerA('suivre', 3)), lien('Recevoir des travaux', () => allerA('suivre', 2))]]];
  return el('section', { class: 'bloc', 'data-tuto': 'moments' }, el('div', {}, el('h2', {}, 'Où en est l’achat ?'), el('ol', { class: 'entrees' }, L.map(([t, d, b, f, liens]) => el('li', { class: 'entree' }, el('strong', {}, t), el('span', {}, d), el('button', { type: 'button', class: 'bouton', onclick: f }, b), liens.length ? el('div', { class: 'autres' }, liens) : null)))));
}
function blocCoince() {
  const vues = ['aucune-offre', 'trop-cher', 'retard', 'en-plus', 'facture-fausse', 'conteste'];
  return el('section', { class: 'bloc coince' }, el('div', {}, el('div', {}, el('h2', {}, 'Quelque chose coince ?'), el('p', {}, 'La marche à suivre, le texte officiel et la lettre.'), el('div', { class: 'situations', 'data-tuto': 'situations' }, vues.map(id => carteSituation(AJ.situations.parId(id)))), el('p', {}, el('button', { type: 'button', class: 'lien', onclick: () => { etat.situation = ''; allerA('aider', 0); } }, 'Voir les ' + AJ.situations.SITUATIONS.length + ' situations'))),
    el('div', { class: 'annee-porte' }, el('h3', {}, 'Et sur l’année ?'), el('p', {}, 'Achats semblables à additionner, seuils bientôt atteints, contrats qui se terminent.'), el('button', { type: 'button', class: 'second', onclick: () => allerA('annee', 0) }, 'Voir les achats de l’année'))));
}
/* Le budget se joue avant la consultation : trois leviers, chacun avec son écran (RG-64 à RG-66). */
function blocBudget() {
  const L = [['Peser l’achat', 'Ce qu’il représente dans le budget, qui paie, et ce qu’il coûtera chaque année. Avec les comptes de la collectivité.', 'Peut-on se le permettre ?', 3], ['Acheter autrement', 'Réparer, partager, prendre d’occasion, réduire. Huit questions, une page pour garder la trace.', 'Regarder les autres solutions'], ['Régler les points', 'Voir combien une meilleure offre peut coûter de plus. Avant de publier, pas après.', 'Essayer les points'], ['Compter jusqu’au bout', 'Énergie, entretien, fin de vie : le moins cher à l’achat ne l’est pas toujours.', 'Calculer le coût complet']];
  return el('section', { class: 'bloc budget', 'data-tuto': 'budget' }, el('div', {}, el('h2', {}, 'Le budget est serré ?'), el('ul', { class: 'leviers' }, L.map(([t, d, b, n], i) => el('li', {}, el('strong', {}, t), el('span', {}, d), el('button', { type: 'button', class: 'second', onclick: () => allerA('mieux', n == null ? i - 1 : n) }, b))))));
}
/* La règle à manipuler : on déplace le montant, la réponse change tout de suite. */
function blocRegle() {
  const c = { nature: 'travaux', montant: 35000, date: aujourdhui() }, regle = regleGraduee({ glisser: true }), reponse = el('p', { class: 'reponse', role: 'status' }), e = AJ.trames.euros;
  const depuis = t => { const m = 10 ** (ECHELLE[0] + (ECHELLE[1] - ECHELLE[0]) * t / 1000), p = 10 ** (Math.floor(Math.log10(m)) - 1); return Math.round(m / p) * p; };
  const curseur = el('input', { type: 'range', min: '0', max: '1000', 'aria-label': 'Montant hors taxes de l’achat', oninput: () => { c.montant = depuis(Number(curseur.value)); maj(); } }); curseur.value = String(Math.round(placer(c.montant) * 10));
  const maj = () => {
    regle.maj(c); curseur.setAttribute('aria-valuetext', e(c.montant)); const d = AJ.seuils.demarche(c); vider(reponse); if (d.erreur) return;
    reponse.append('À ' + e(c.montant) + ' hors taxes, ', el('strong', {}, { devis: 'des devis suffisent', consultation: 'il faut consulter les entreprises', formalisee: 'faites-vous accompagner' }[d.type]), '. ', refBouton(d.type === 'formalisee' ? d.sourceFormalise : d.seuil.source));
    const suivant = AJ.seuils.SEUILS_DISPENSE.find(s => !s.cas && s.du > c.date && s.nature === (c.nature === 'travaux' ? 'travaux' : 'fournitures')); vider(bientot); if (suivant) bientot.append('À partir du ' + AJ.trames.dateFr(suivant.du) + ', des devis suffiront sous ' + e(suivant.montant) + '. ', refBouton(suivant.source));
  }, bientot = el('p', { class: 'meta' });
  regle.append(curseur); const n = el('section', { class: 'bloc papier' }, el('div', {}, el('h2', {}, 'Faut-il des devis ou une consultation ?'), el('p', {}, 'Faites glisser le montant.'), boutonsRadio(c, 'nature', 'Nature de l’achat', [['travaux', 'Travaux'], ['services', 'Fournitures ou services']], () => maj()), regle, reponse, bientot));
  maj(); return n;
}
// Les seuils du jour, tirés de la même table que la démarche.
function tableauSeuils() {
  const j = aujourdhui(), e = AJ.trames.euros, S = AJ.seuils.SEUILS_DISPENSE.filter(s => s.au >= j).sort((a, b) => b.nature.localeCompare(a.nature) || (a.cas ? 1 : 0) - (b.cas ? 1 : 0) || a.du.localeCompare(b.du));
  if (!S.length) return null;
  const nom = s => (s.cas ? 'Pompes à chaleur et réseau de chaleur' : s.nature === 'travaux' ? 'Travaux' : 'Fournitures et services');
  const quand = s => (s.du > j ? 'À partir du ' + AJ.trames.dateFr(s.du) : S.some(x => x.nature === s.nature && x.du > s.au) ? 'Jusqu’au ' + AJ.trames.dateFr(s.au) : 'En ce moment');
  return el('section', {}, el('h2', {}, 'Sous ces montants, des devis suffisent'), el('div', { class: 'tableau seuils', tabindex: '0', role: 'region', 'aria-label': 'Tableau des seuils' }, el('table', {}, el('thead', {}, el('tr', {}, ['Achat', 'Montant hors taxes', 'Quand', 'Texte officiel'].map(x => el('th', { scope: 'col' }, x)))), el('tbody', {}, S.map(s => el('tr', {}, el('th', { scope: 'row' }, nom(s)), el('td', {}, el('strong', {}, e(s.montant))), el('td', {}, quand(s)), el('td', {}, refBouton(s.source))))))));
}
// RG-61 : ce qui a été vérifié, par qui, et ce qui ne l'a pas été. Dit simplement.
function commentVerifie() {
  const R = RELECTURE;
  return el('section', { 'data-tuto': 'verifie' }, el('h2', {}, 'Comment ces règles sont vérifiées'), el('ul', { class: 'liste-simple' },
    el('li', {}, el('strong', {}, 'Chaque règle montre sa preuve. '), 'Le passage officiel est recopié mot à mot. Un contrôle automatique bloque la publication si le passage a changé, ou si un chiffre n’y figure pas.'),
    el('li', {}, el('strong', {}, 'Sans texte, c’est un conseil. '), 'L’outil écrit alors « Conseil pratique ».'),
    el('li', {}, el('strong', {}, nombre(R.ia) + ' phrases relues face aux textes par une IA, '), 'la dernière fois le ' + AJ.trames.dateFr(R.le) + '.'),
    el('li', {}, el('strong', {}, R.juriste ? nombre(R.juriste) + ' phrases sur ' + nombre(R.total) + ' relues par un juriste. ' : 'Aucune relecture par un juriste pour l’instant. '), 'Au moindre enjeu, faire vérifier avant de décider. ', lienPublic(PUBLICATION.site + 'Carnet-de-relecture.html', 'Carnet pour un juriste volontaire'), ' (ouvre Internet).')));
}
// RG-71 : les guides publics cités par le bouton « Bonnes pratiques ».
const listeGuides = () => el('section', { 'data-tuto': 'guides' }, el('h2', {}, 'Guides des bonnes pratiques'), el('p', {}, 'Le bouton « Bonnes pratiques » reprend ' + AJ.pratiques.LISTE.length + ' conseils de ces guides, avec les mots de l’outil et la page. Ce ne sont pas des obligations. Pages lues le ' + AJ.trames.dateFr(AJ.pratiques.LU_LE) + '.'), el('ul', { class: 'liste-simple' }, Object.values(AJ.pratiques.GUIDES).map(g => el('li', {}, lienPublic(g.lien, g.nom), el('br'), el('span', { class: 'meta' }, g.qui + ', ' + g.date)))));
// Chaque jeu de données, son auteur, sa date et sa licence.
function sourcesDonnees() {
  const L = [['Communes et anciennes communes', 'Insee, code officiel géographique ' + ETAT_REF.millesime, 'https://www.insee.fr/fr/information/8740218'], ['Adresses, téléphones, comptables, tribunaux, préfectures', 'Premier ministre (DILA), annuaire du service public', 'https://www.data.gouv.fr/datasets/53699fe4a3a729239d206227'], ['Intercommunalités, syndicats et compétences', 'Ministère de l’Intérieur (DGCL), base nationale sur l’intercommunalité', 'https://www.banatic.interieur.gouv.fr/'], ['Numéros SIRET', 'Insee, base Sirene', 'https://www.data.gouv.fr/datasets/base-sirene-des-entreprises-et-de-leurs-etablissements-siren-siret'], ['Codes européens des achats', 'Office des publications de l’Union européenne, règlement (CE) n° 213/2008', 'https://eur-lex.europa.eu/eli/reg/2008/213/oj'], ['Index de prix des travaux', 'Insee, index bâtiment et travaux publics', 'https://www.insee.fr/fr/statistiques/series/102866374'], ['Achats publiés, du ' + AJ.trames.dateFr(ETAT_REF.marchesDu) + ' au ' + AJ.trames.dateFr(ETAT_REF.marchesAu), 'Ministère de l’Économie, données essentielles de la commande publique', 'https://www.data.gouv.fr/datasets/donnees-essentielles-de-la-commande-publique-fichiers-consolides'], ['Avis publiés, du ' + AJ.trames.dateFr(ETAT_REF.avisDu) + ' au ' + AJ.trames.dateFr(ETAT_REF.avisAu), 'Direction de l’information légale et administrative, Bulletin officiel des annonces des marchés publics', 'https://www.boamp.fr/'], ['Monuments historiques', 'Ministère de la Culture, liste des immeubles protégés', 'https://www.data.gouv.fr/datasets/immeubles-proteges-au-titre-des-monuments-historiques-2'], ['Sites patrimoniaux remarquables', 'Ministère de la Culture', 'https://www.data.gouv.fr/datasets/628da9ff836d8bf454c7fd48'], ['Prénoms, pour reconnaître un nom à masquer', 'Insee, fichier des prénoms, naissances jusqu’en ' + AJ.lexique.EDITION, 'https://www.insee.fr/fr/statistiques/8595130'], ['Comptes ' + ETAT_REF.comptes + ' des collectivités (budget principal), pris le ' + AJ.trames.dateFr(ETAT_REF.comptesLe), 'Observatoire des finances et de la gestion publique locales', 'https://data.ofgl.fr'], ['Vacances des élèves', 'Ministère de l’Éducation nationale, calendrier scolaire', 'https://data.education.gouv.fr/explore/dataset/fr-en-calendrier-scolaire/']];
  return el('section', {}, el('h2', {}, 'Données embarquées'), el('p', {}, 'Fichiers publics pris le ' + dateRef() + ' et enfermés dans l’outil. Ils ne changent qu’avec une nouvelle version.'), el('ul', { class: 'liste-simple' }, L.map(([t, d, u]) => el('li', {}, el('strong', {}, t), el('br'), el('a', { href: u, target: '_blank', rel: 'noopener noreferrer' }, d)))));
}
function ouvrirSources() {
  $('plan').className = 'plan'; $('cote').hidden = true;
  const T = AJ.textes, m = vider($('contenu')), codes = [...new Set(T.TEXTES.map(t => t.code))];
  m.append(el('h1', { tabindex: '-1' }, 'Les textes derrière l’outil'), el('p', { class: 'chapo' }, 'Lus le ' + AJ.trames.dateFr(T.VERIFIE_LE) + ' dans les données officielles de Légifrance, par Libre justice. Une version plus récente peut exister : le lien ouvre toujours la source.'),
    commentVerifie(), tableauSeuils(), listeGuides(), sourcesDonnees(), el('h2', {}, 'Décisions de justice et avis'), el('p', {}, 'Les résumés sont propres à l’outil. Cliquer sur une décision montre le passage recopié.'), el('div', { class: 'tableau' }, el('table', {}, el('thead', {}, el('tr', {}, ['Sujet', 'Décision', 'Ce qu’elle dit'].map(x => el('th', { scope: 'col' }, x)))), el('tbody', {}, T.JURISPRUDENCE.map(j => el('tr', {}, el('th', { scope: 'row' }, j.sujet), el('td', {}, refBouton(j.decision)), el('td', {}, j.dit)))))),
    ...codes.flatMap(c => [el('h2', {}, c), el('ul', { class: 'liste-simple' }, T.TEXTES.filter(t => t.code === c).map(t => el('li', {}, el('details', {}, el('summary', {}, t.ref), el('p', { class: 'page' }, t.texte), t.nota ? el('p', { class: 'meta' }, t.nota) : null, el('a', { href: t.lien, target: '_blank', rel: 'noopener noreferrer' }, t.lien.includes('eur-lex') ? 'Ouvrir sur EUR-Lex' : 'Ouvrir sur Légifrance')))))]), el('button', { type: 'button', class: 'second', onclick: () => { $('cote').hidden = false; afficherEtape(true); } }, 'Revenir'));
  window.scrollTo(0, 0); m.querySelector('h1').focus();
}

// ——— Exemple entièrement inventé : il passe par la vraie chaîne d'import ———
async function chargerExemple() {
  const x = JSON.parse($('donnees-exemple').textContent), octets = b64 => Uint8Array.from(atob(b64), c => c.charCodeAt(0));
  const a = lireTravail(JSON.stringify(x.travail));
  a.date = aujourdhui(); const limite = new Date(); limite.setDate(limite.getDate() + 30); a.dateLimite = limite.toISOString().slice(0, 10);
  reprendreTravail(a); etat.exemple = true; etat.comp = nouvelleComparaison(); etat.comp.liens = 'Aucun lien déclaré par la personne qui analyse les offres.';
  actualiserDemarche(); annoncer('Chargement de l’exemple…');
  const r = await importerFichiers(x.offres.map(o => new File([octets(o.zip)], o.nom)), annoncer);
  ajouterEntreprises(r.recus); allerA('preparer', 0);
  annoncer('Exemple chargé : un achat et trois offres, entièrement inventés.');
}
/* Un effacement se rattrape pendant une minute. Ensuite, plus rien n'existe. */
let sauvetage = null, minutage = null;
function retablir() { if (!sauvetage) return; Object.assign(etat, sauvetage); sauvetage = null; clearTimeout(minutage); afficherEtape(true); annoncer('Tout est revenu.'); }
function toutEffacer() {
  if (enMemoire() || etat.achat.montant || etat.cal.objectif || etat.mieux) { sauvetage = Object.fromEntries(['exemple', 'achat', 'comp', 'suivi', 'cal', 'mieux', 'annee', 'situation', 'parcours', 'etape', 'refs', 'enregistre', 'chemin'].map(k => [k, etat[k]])); clearTimeout(minutage); minutage = setTimeout(() => { sauvetage = null; const b = $('annonce').querySelector('button'); if (b) $('annonce').textContent = 'Rien n’a été gardé.'; }, 60000); }
  etat.phrase = ''; etat.chemin = null; etat.exemple = false; etat.achat = {}; etat.comp = {}; etat.suivi = {}; etat.cal = {}; etat.mieux = null; etat.annee = null; etat.situation = ''; etat.identiteOuverte = false; etat.modifVue = null; etat.parcours = ''; etat.etape = 0; etat.refs = []; vider($('texte')); afficherEtape(true);
  if (sauvetage) { annoncer('Tout est effacé. '); clearTimeout(minuterie); $('annonce').append(el('button', { type: 'button', class: 'lien', onclick: retablir }, 'Annuler l’effacement')); } else annoncer('Tout est effacé. Rien n’a été gardé.');
}

function verifierLaBase() {
  const b = AJ.seuils.etatDeLaBase(aujourdhui()), age = Math.floor((Date.parse(aujourdhui()) - Date.parse(AJ.textes.VERIFIE_LE)) / 2628e6);
  if (age >= 6) $('alerte-base').append(el('p', { class: 'message' }, 'Les textes officiels de ce fichier ont été lus il y a ' + age + ' mois. Avant de décider, ouvrir la version du jour sur Légifrance : chaque texte affiché y mène.'));
  if (b.etat === 'a-jour') return;
  $('alerte-base').append(el('p', { class: 'message' }, b.etat === 'perimee' ? 'Les seuils n’ont plus été vérifiés depuis le ' + AJ.trames.dateFr(b.limite) + '. L’outil ne propose plus de démarche : prenez la dernière version.' : 'Les seuils sont vérifiés jusqu’au ' + AJ.trames.dateFr(b.limite) + '. Pensez à prendre la prochaine version de l’outil.'));
}
$('version').textContent = 'v' + VERSION_OUTIL + ', listes du ' + dateRef();
$('signaler').append(lienPublic(PUBLICATION.depot + '/issues/new/choose', 'Signaler un problème ou raconter un essai'), ' (page publique, sans nom ni extrait d’offre)');
/* RG-42 : le fichier téléchargé ne se met pas à jour seul. Il dit son âge et mène à la page des versions, au clic. */
if (!$('installation').dataset.site) {
  $('installation').append(lienPublic(PUBLICATION.site + 'versions.html', 'Vérifier s’il existe une version plus récente'), ' (ouvre Internet)');
  const mois = Math.floor((Date.parse(aujourdhui()) - Date.parse(ETAT_REF.date)) / 2628e6);
  if (mois >= 4) $('alerte-base').append(el('p', { class: 'info' }, 'Les listes de ce fichier ont ' + mois + ' mois. ', lienPublic(PUBLICATION.site + 'versions.html', 'Voir s’il existe une version plus récente'), ' (ouvre Internet).'));
} else $('installation').append(lienPublic(PUBLICATION.site + 'versions.html', 'Nouveautés et fichier à télécharger'), '. ');
$('accueil-lien').addEventListener('click', () => { etat.parcours = ''; afficherEtape(true); });
for (const b of $('parcours').querySelectorAll('button')) b.addEventListener('click', () => { etat.situation = ''; allerA(b.dataset.parcours, 0); });
/* Effacer demande une confirmation dans la page, sans fenêtre du navigateur. */
$('effacer').addEventListener('click', () => {
  const b = $('effacer'); if (b.dataset.pret) { delete b.dataset.pret; b.textContent = 'Tout effacer'; toutEffacer(); return; }
  b.dataset.pret = '1'; b.textContent = 'Confirmer : tout effacer'; setTimeout(() => { if (b.dataset.pret) { delete b.dataset.pret; b.textContent = 'Tout effacer'; } }, 6000);
});
verifierLaBase();
afficherEtape(false);
// Les listes se préparent quand le navigateur est libre : la première recherche est alors immédiate.
(window.requestIdleCallback || (f => setTimeout(f, 400)))(() => { AJ.ref.chercherAcheteur('preparation'); setTimeout(() => AJ.ref.preparerMarches(), 300); });

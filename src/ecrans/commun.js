/* Achat juste — éléments d'écran communs. Tout texte passe par textContent : rien d'importé n'est interprété comme du HTML. */
'use strict';
const APP_VERSION = '0.4.1', VERSION_OUTIL = APP_VERSION;
const $ = id => document.getElementById(id);
const etat = { parcours: '', etape: 0, achat: {}, comp: {} };

function el(balise, attributs, ...enfants) {
  const n = document.createElement(balise);
  for (const [k, x] of Object.entries(attributs || {})) {
    if (x == null || x === false) continue;
    if (k.startsWith('on')) n.addEventListener(k.slice(2), x);
    else if (k === 'class') n.className = x;
    else if (k === 'value') n.value = x;
    else n.setAttribute(k, x === true ? '' : x);
  }
  for (const e of enfants.flat(3)) if (e != null && e !== false) n.append(e);
  return n;
}
const vider = n => { while (n.firstChild) n.removeChild(n.firstChild); return n; };
const aujourdhui = () => { const d = new Date(); return [d.getFullYear(), String(d.getMonth() + 1).padStart(2, '0'), String(d.getDate()).padStart(2, '0')].join('-'); };

// « 100 000 € » ne se coupe jamais en bout de ligne.
const insecable = t => String(t).replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u202f').replace(/(\d) (?=€)/g, '$1\u00a0');
let minuterie;
function annoncer(texte) { $('annonce').textContent = texte; clearTimeout(minuterie); minuterie = setTimeout(() => { $('annonce').textContent = ''; }, 5000); }
const erreur = (code, texte) => el('div', { class: 'message', role: 'alert' }, el('strong', {}, texte), ' (', code, ')');

let numeroChamp = 0;
/* Un champ relié à une clé de l'objet « cible ». options : type, aide, lignes, choix, apres */
function champ(cible, cle, libelle, options = {}) {
  const id = 'c' + (++numeroChamp), idAide = options.aide ? id + 'a' : null, commun = { id, 'aria-describedby': idAide, 'data-cle': cle };
  let saisie;
  if (options.choix) {
    saisie = el('select', commun, options.choix.map(([x, t]) => el('option', { value: x }, t)));
    saisie.value = cible[cle] == null ? options.choix[0][0] : cible[cle];
  } else if (options.lignes) saisie = el('textarea', { ...commun, rows: options.lignes });
  else saisie = el('input', { ...commun, type: options.type === 'montant' ? 'text' : options.type || 'text', inputmode: options.type === 'montant' ? 'decimal' : null, min: options.type === 'number' ? '0' : null, step: options.type === 'number' ? 'any' : null });
  if (!options.choix) saisie.value = cible[cle] == null ? '' : cible[cle];
  if (options.type === 'montant') return champMontant(cible, cle, libelle, options, saisie, id, idAide);
  const suivre = () => { cible[cle] = options.type === 'number' ? (saisie.value === '' ? '' : Number(saisie.value)) : saisie.value; if (options.apres) options.apres(); };
  if (options.choix && cible[cle] == null) cible[cle] = saisie.value;
  saisie.addEventListener(options.choix || options.type === 'date' ? 'change' : 'input', suivre);
  return el('div', { class: 'champ', 'data-tuto': options.tuto }, el('label', { for: id }, libelle), options.aide ? el('span', { class: 'aide', id: idAide }, options.aide) : null, saisie);
}
/* Montant : accepte « 120 000 », « 120000 » ou « 120 000,50 € ». Un montant illisible est signalé, jamais deviné. */
function champMontant(cible, cle, libelle, options, saisie, id, idAide) {
  const avis = el('span', { class: 'aide ko', role: 'status' }), ecrire = n => (n === '' || n == null ? '' : Number(n).toLocaleString('fr-FR', { minimumFractionDigits: Number(n) % 1 ? 2 : 0, maximumFractionDigits: 2 }));
  saisie.value = ecrire(cible[cle]);
  saisie.addEventListener('input', () => { const c = AJ.prix.lireMontant(saisie.value); cible[cle] = c == null ? '' : c / 100; avis.textContent = ''; if (options.apres) options.apres(); });
  saisie.addEventListener('change', () => { if (saisie.value.trim() && cible[cle] === '') { avis.textContent = 'Montant illisible. Écrivez par exemple 120 000.'; saisie.setAttribute('aria-invalid', 'true'); } else { saisie.removeAttribute('aria-invalid'); saisie.value = ecrire(cible[cle]); } });
  return el('div', { class: 'champ', 'data-tuto': options.tuto }, el('label', { for: id }, libelle), options.aide ? el('span', { class: 'aide', id: idAide }, options.aide) : null, el('span', { class: 'euro' + (options.grand ? ' grand' : '') }, saisie), avis);
}
function boutonsRadio(cible, cle, legende, choix, apres) {
  const nom = 'r' + (++numeroChamp);
  return el('fieldset', { class: 'champ' }, el('legend', {}, legende), el('div', { class: 'choix' }, choix.map(([x, t]) => {
    const i = el('input', { type: 'radio', name: nom, value: x, 'data-cle': cle, onchange: () => { cible[cle] = x; if (apres) apres(); } });
    i.checked = cible[cle] === x;
    return el('label', {}, i, el('span', {}, t));
  })));
}
function caseACocher(libelle, coche, quand, attributs) {
  const i = el('input', { type: 'checkbox', ...(attributs || {}), onchange: () => quand(i.checked) });
  i.checked = Boolean(coche);
  return el('label', { class: 'case' }, i, el('span', {}, libelle));
}

// ——— Texte officiel, à côté de la règle ———
// Repères de lecture propres à l'outil : ils nomment le sujet, le texte officiel fait foi.
const SUJETS = { 'L. 3': 'Égalité, liberté d’accès, transparence', 'R. 2121-1': 'Estimer le montant total', 'R. 2121-3': 'Date de l’estimation', 'R. 2121-4': 'Interdiction de découper', 'R. 2121-5': 'Travaux : toute l’opération', 'R. 2121-6': 'Fournitures et services semblables', 'R. 2121-7': 'Besoins réguliers', 'R. 2122-8': 'Achats sans mise en concurrence', 'Loi n° 2026-403, art. 13': 'Travaux : nouveau seuil en 2027', 'R. 2131-12': 'Publicité', 'R. 2132-2': 'Documents en ligne', 'R. 2132-7': 'Échanges électroniques', 'R. 2196-1': 'Données à publier', 'L. 2111-1': 'Définir le besoin', 'R. 2111-7': 'Marques', 'L. 2112-2': 'Conditions sur l’environnement', 'L. 2152-7': 'Choix de l’offre', 'R. 2152-7': 'Critères possibles', 'R. 2152-11': 'Annoncer les critères', 'R. 2123-4': 'Procédure adaptée', 'R. 2123-5': 'Négociation', 'R. 2143-3': 'Candidature', 'R. 2151-1': 'Délai pour répondre', 'R. 2152-1': 'Offres irrégulières', 'R. 2152-2': 'Régulariser une offre', 'L. 2152-1': 'Offres à écarter', 'L. 2152-2': 'Offre irrégulière', 'R. 2144-2': 'Compléter une candidature', 'L. 2113-10': 'Lots', 'L. 2113-11': 'Ne pas faire de lots', 'R. 2112-1': 'Marché écrit', 'R. 2112-10': 'Prix ferme', 'R. 2112-11': 'Actualiser le prix', 'R. 2191-3': 'Avance', 'R. 2191-7': 'Montant de l’avance', 'R. 2191-33': 'Retenue de garantie', 'R. 2192-10': 'Paiement à trente jours', 'R. 312-11': 'Tribunal compétent', 'D. 8222-5': 'Attestations sociales', 'D. 2131-5-1': 'Envoi à la préfecture', 'L. 2132-1': 'Secret des offres', 'L. 2141-10': 'Conflit d’intérêts', '432-12': 'Prise illégale d’intérêts', '432-14': 'Favoritisme', 'L. 311-6': 'Ce qui ne se communique pas', 'R. 2181-1': 'Prévenir les entreprises', 'R. 2181-2': 'Donner les raisons', 'R. 2182-4': 'Début du marché', 'L. 2122-22': 'Délégation au maire', 'L. 2122-21-1': 'Délibération avant l’achat', 'L. 551-1': 'Recours avant signature', 'L. 551-4': 'Ne pas signer pendant un recours', 'L. 541-2': 'Déchets', 'R. 554-21': 'Réseaux : projet de travaux', 'R. 554-25': 'Réseaux : début des travaux', 'R. 4412-97': 'Amiante', 'R. 4512-7': 'Plan de prévention', 'L. 4532-2': 'Coordination de la sécurité', 'L. 241-1': 'Assurance décennale', '1792-6': 'Réception des travaux', 'L. 253-7': 'Produits phytosanitaires', 'L. 230-5-1': 'Qualité des repas', 'L. 230-5-6': 'Menu végétarien', 'R. 2111-1': 'Se renseigner avant d’acheter', 'L. 621-30': 'Autour d’un monument', 'L. 621-32': 'Autour d’un monument : autorisation', 'L. 621-9': 'Bâtiment classé', 'L. 621-27': 'Bâtiment inscrit', 'L. 632-1': 'Site patrimonial remarquable', 'L. 632-2': 'Accord de l’architecte des Bâtiments de France', 'L. 5211-17': 'Compétences transférées', 'L. 5212-16': 'Syndicat « à la carte »', 'L. 5211-10': 'Délégation au président', 'R. 123-21': 'Délégation dans un CCAS', 'R. 221-3': 'Ressort des tribunaux', 'Arrêté du 22/12/2022, art. 1': 'Liste des données à publier' };
const refBouton = ref => el('button', { type: 'button', class: 'ref', title: 'Lire le texte officiel', onclick: () => montrerTexte(ref) }, /^[LRD]\. |^\d/.test(ref) ? 'art. ' + ref : ref);
/* À droite : la feuille qui s'écrit, ou les textes officiels. */
const coteVisible = () => getComputedStyle($('cote')).display !== 'none';
function basculer(mode) {
  const feuille = etat.parcours === 'preparer' && etat.etape < 3; etat.cote = feuille ? mode : 'textes'; etat.anciens = null;
  vider($('bascule')).append(...(feuille ? [['feuille', 'Le document'], ['textes', 'Textes officiels']] : [['textes', 'Textes officiels']]).map(([k, t]) => el('button', { type: 'button', 'aria-pressed': String(k === etat.cote), onclick: () => basculer(k) }, t)));
  $('bascule').hidden = !feuille; $('cote-feuille').hidden = etat.cote !== 'feuille'; $('texte').hidden = etat.cote !== 'textes'; $('voir-feuille').hidden = !feuille;
  if (etat.cote === 'feuille') majFeuille(); else vider($('cote-feuille'));
}
const TEXTE_TAMPON = 'Tout est rempli';
/* Les documents en cours, tels qu'ils seront téléchargés. Tant que la démarche n'est pas connue, seulement l'en-tête. */
function documentsEnCours() {
  const d = AJ.seuils.demarche(etat.achat), a = { ...etat.achat, type: d.erreur ? '' : d.type, total: d.erreur ? 0 : d.total };
  if (d.erreur || d.type === 'formalisee') return [{ id: 'achat', nom: 'L’achat', titre: 'L’achat', blocs: [AJ.trames.entete(a), AJ.trames.p(d.type === 'formalisee' ? 'Ce montant demande une procédure formalisée : l’outil ne rédige pas ces documents.' : 'La suite s’écrira ici dès que le montant sera connu.')] }];
  return AJ.trames.documentsPour(a, d.type);
}
function feuilleVivante(cible, anciens) {
  const docs = documentsEnCours(), i = Math.max(0, docs.findIndex(d => d.id === etat.documentVu)), page = apercu(docs[i]), complet = docs[0].id !== 'achat' && !AJ.trames.manquants(docs).length;
  let neuf = null; if (anciens && anciens.id === docs[i].id) for (const n of page.children) if (!anciens.textes.has(n.textContent)) { n.classList.add('neuf'); neuf = neuf || n; }
  if (complet) page.append(el('span', { class: 'tampon' + (etat.complet ? '' : ' pose') }, TEXTE_TAMPON)); etat.complet = complet;
  vider(cible).append(docs.length > 1 ? el('div', { class: 'onglets', role: 'group', 'aria-label': 'Documents' }, docs.map((d, k) => el('button', { type: 'button', 'aria-pressed': String(k === i), onclick: () => { etat.documentVu = d.id; etat.anciens = null; feuilleVivante(cible); } }, d.nom))) : '', el('div', { class: 'liasse' }, page));
  if (neuf) { const h = neuf.getBoundingClientRect().top - cible.getBoundingClientRect().top + cible.scrollTop; if (h < cible.scrollTop || h > cible.scrollTop + cible.clientHeight - 80) cible.scrollTop = h - cible.clientHeight / 3; }
  return { id: docs[i].id, textes: new Set([...page.children].map(n => n.textContent)) };
}
function majFeuille() { if (etat.parcours === 'preparer' && etat.cote === 'feuille' && coteVisible()) etat.anciens = feuilleVivante($('cote-feuille'), etat.anciens); }
$('voir-feuille').addEventListener('click', () => { const f = vider($('feuille')), z = el('div'); f.setAttribute('aria-label', 'Le document'); f.append(el('div', { class: 'actions' }, el('button', { type: 'button', class: 'second', onclick: () => f.close() }, 'Fermer')), z); feuilleVivante(z); f.showModal(); });

function contenuTexte(ref, fermer) {
  const t = AJ.textes.parRef(ref);
  if (!t) return [el('p', {}, 'Texte absent de la base.')];
  return [el('h2', { tabindex: '-1' }, /^[LRD]\. |^\d/.test(ref) ? 'Article ' + ref : ref), el('p', { class: 'meta' }, t.code + '. Texte lu le ' + AJ.trames.dateFr(AJ.textes.VERIFIE_LE) + '.'),
    el('p', { class: 'corps' }, t.texte), t.nota ? el('p', { class: 'meta' }, t.nota) : null,
    el('p', {}, el('a', { href: t.lien, target: '_blank', rel: 'noopener noreferrer' }, 'Ouvrir sur Légifrance')), fermer ? el('button', { type: 'button', class: 'second', onclick: () => $('feuille').close() }, 'Fermer') : null].filter(Boolean);
}
function montrerTexte(ref) {
  const cote = coteVisible(); if (cote) basculer('textes'); else $('feuille').setAttribute('aria-label', 'Texte officiel');
  const cible = cote ? $('texte') : $('feuille');
  vider(cible).append(...contenuTexte(ref, !cote));
  if (cote) { if (etat.refs && etat.refs.length > 1) cible.append(el('p', {}, el('button', { type: 'button', class: 'lien', onclick: listerTextes }, 'Revenir aux textes de cette étape'))); cible.querySelector('h2').focus(); } else $('feuille').showModal();
}
function listerTextes() {
  const cible = vider($('texte')), refs = etat.refs || [];
  cible.append(el('h2', {}, 'Textes officiels'));
  if (!refs.length) { cible.append(el('p', { class: 'meta' }, 'Cliquez sur une référence pour lire le texte ici, en entier.')); return; }
  cible.append(el('p', { class: 'meta' }, 'Ceux qui comptent à cette étape :'), el('ul', { class: 'liste' }, refs.map(r => el('li', {}, SUJETS[r] ? el('span', {}, SUJETS[r]) : null, refBouton(r)))));
}
const textesDeLEtape = refs => { etat.refs = [...new Set(refs)]; listerTextes(); };

function listeAlertes(alertes) {
  if (!alertes.length) return null;
  const phrases = { marque: ['Une marque ou un modèle semble cité. Décrivez plutôt ce que vous attendez, ou ajoutez « ou équivalent ».', 'R. 2111-7'], fiche: ['Ce passage ressemble à une fiche de fabricant. Gardez seulement les caractéristiques nécessaires.', 'R. 2111-7'], local: ['Une entreprise ne peut pas être choisie parce qu’elle est d’ici. Demandez plutôt un délai d’intervention.', 'L. 3'], procedure: ['Une demande de devis ne parle pas de procédure adaptée ni de règlement de consultation : la commune devrait alors les suivre.', 'R. 2122-8'] };
  return el('div', { class: 'message' }, [...new Set(alertes.map(a => a.code))].map(c => el('div', {}, phrases[c][0], ' ', refBouton(phrases[c][1]), el('ul', {}, [...new Set(alertes.filter(a => a.code === c).map(a => a.passage))].slice(0, 4).map(x => el('li', {}, el('q', {}, x)))))));
}

// ——— Documents : aperçu et téléchargement ———
// Où se remplit chaque information manquante : [parcours, étape, champ].
const OU_REMPLIR = { 'nom de la commune': [0, 'commune'], 'adresse de la mairie': [0, 'adresse'], 'objet de l’achat': [0, 'objet'], 'lieu d’exécution': [1, 'lieu'], 'situation actuelle et raison de l’achat': [1, 'contexte'], 'ce que l’entreprise doit faire ou fournir': [1, 'attendu'], 'délai d’exécution': [1, 'delai'], 'lignes de prix': [1, 'quantites'],
  'SIRET de l’acheteur': [0, 'commune'], 'code européen de l’achat': [0, 'cpv'], 'date limite de réponse': [2, 'dateLimite'], 'heure limite': [2, 'heureLimite'], 'adresse de réponse': [2, 'courriel'], 'service à contacter': [2, 'contact'], 'nom et fonction du signataire': [2, 'signataire'], 'critères de choix': [2, 'criteres'], 'critères et points': [2, 'criteres'], 'points du critère prix': [2, 'criteres'], 'adresse du profil d’acheteur': [2, 'profil'], 'date limite des questions': [2, 'dateQuestions'],
  'raison du choix de ne pas découper en lots': [2, 'raisonLots'], 'renseignements utiles sur l’entreprise, ou « aucun »': [2, 'capacites'], 'tribunal administratif du lieu d’exécution': [2, 'tribunal'], 'durée du marché': [2, 'duree'], 'indice d’actualisation': [2, 'indice'], 'formule de révision': [2, 'formuleRevision'], 'taux de l’avance, entre 5 et 30 %': [2, 'avance'], 'condition d’exécution sur l’environnement': [2, 'conditionEnv'] };
const CHOIX_REMPLIR = [[/^raisons du rejet/, 'motif'], [/^raisons du choix|^entreprise retenue|^prix retenu/, 'raisons'], [/^vérifications/, 'verifications'], [/^déclaration des liens/, 'liens']];
function lieuDuManque(libelle) {
  if (OU_REMPLIR[libelle]) return ['preparer', ...OU_REMPLIR[libelle]];
  if (/^(points|sous-critères) de/.test(libelle)) return ['preparer', 2, 'criteres'];
  const c = CHOIX_REMPLIR.find(([re]) => re.test(libelle));
  return c ? ['comparer', c[1] === 'liens' ? 0 : 4, c[1]] : null;
}
function allerRemplir(libelle) {
  const l = lieuDuManque(libelle); if (!l) return;
  if ($('feuille').open) $('feuille').close();
  if (etat.parcours !== l[0] || etat.etape !== l[1]) allerA(l[0], l[1]);
  const c = $('contenu').querySelector('[data-cle="' + l[2] + '"]'); if (!c) return;
  for (let n = c; n; n = n.parentElement) { if (n.hidden) n.hidden = false; if (n.tagName === 'DETAILS') n.open = true; }
  c.scrollIntoView({ block: 'center' }); (c.matches('input,select,textarea') ? c : c.querySelector('input,select,textarea,button') || c).focus({ preventScroll: true });
  c.classList.add('repere'); setTimeout(() => c.classList.remove('repere'), 2500);
}
function marquerManques(texte) {
  return String(texte).split(/(\[À COMPLÉTER : [^\]]+\])/).filter(Boolean).map(s => {
    if (!s.startsWith('[À COMPLÉTER')) return s;
    const libelle = s.slice(15, -1);
    return lieuDuManque(libelle) ? el('button', { type: 'button', class: 'manque', title: 'Aller remplir cette information', onclick: () => allerRemplir(libelle) }, libelle) : el('mark', {}, 'À compléter : ' + libelle);
  });
}
function apercu(doc) {
  const blocs = doc.blocs.map(b => {
    if (b.t === 'h') return el('h3', {}, marquerManques(b.x));
    if (b.t === 'l') return el('ul', {}, b.x.map(x => el('li', {}, marquerManques(x))));
    if (b.t === 'tab') return el('div', { class: 'tableau' }, el('table', {}, b.entetes.length ? el('thead', {}, el('tr', {}, b.entetes.map(x => el('th', { scope: 'col' }, x)))) : null, el('tbody', {}, b.rangs.map(r => el('tr', {}, r.map((x, i) => (!b.entetes.length && i === 0 ? el('th', { scope: 'row' }, x) : el('td', {}, marquerManques(x)))))))));
    return el('p', {}, marquerManques(b.x));
  });
  return el('article', { class: 'feuille' }, el('h2', { class: 'titre-doc' }, doc.titre), blocs);
}
function telecharger(octets, nom, type) {
  const url = URL.createObjectURL(new Blob([octets], { type }));
  el('a', { href: url, download: nom }).click();
  setTimeout(() => URL.revokeObjectURL(url), 20000);
  annoncer('« ' + nom + ' » est dans les téléchargements.');
}
const mention = () => Tracabilite.produitAvec('Achat juste', VERSION_OUTIL, [{ nom: 'textes officiels lus le ' + AJ.trames.dateFr(AJ.textes.VERIFIE_LE) }, { nom: 'annuaires et nomenclatures officiels lus le ' + dateRef() }]);
function octetsWord(doc) {
  const f = AJ.word.fichiers(doc, mention());
  return BIB.zipSync(Object.fromEntries(Object.entries(f).map(([k, x]) => [k, BIB.strToU8(x)])));
}
const TYPE_WORD = 'application/vnd.openxmlformats-officedocument.wordprocessingml.document';
const nomDe = doc => AJ.word.nomFichier(doc.nom + (etat.achat.objet ? ' - ' + etat.achat.objet : '')) + '.docx';

/* RG-04 : les zones vides sont montrées avant tout téléchargement ; il faut le confirmer. */
function zoneDocuments(docs) {
  let choisi = 0;
  const onglets = el('div', { class: 'onglets', role: 'group', 'aria-label': 'Documents' }), vue = el('div'), avis = el('div', { role: 'status' });
  const afficher = i => { choisi = i; vider(onglets).append(...docs.map((d, k) => el('button', { type: 'button', 'aria-pressed': String(k === i), onclick: () => afficher(k) }, d.nom))); vider(vue).append(el('div', { class: 'liasse' }, apercu(docs[i]))); vider(avis); };
  const sortir = (liste, action) => {
    const vides = AJ.trames.manquants(liste);
    if (!vides.length) { vider(avis); action(); return; }
    vider(avis).append(el('div', { class: 'message' }, el('strong', {}, vides.length > 1 ? vides.length + ' zones sont encore vides.' : 'Une zone est encore vide.'), el('ul', {}, vides.map(x => el('li', {}, lieuDuManque(x) ? el('button', { type: 'button', class: 'lien', onclick: () => allerRemplir(x) }, x) : x))),
      el('button', { type: 'button', class: 'second', id: 'quand-meme', onclick: () => { vider(avis); action(); } }, 'Télécharger quand même')));
    $('quand-meme').focus();
  };
  const un = () => sortir([docs[choisi]], () => telecharger(octetsWord(docs[choisi]), nomDe(docs[choisi]), TYPE_WORD));
  const tous = () => sortir(docs, () => telecharger(BIB.zipSync(Object.fromEntries(docs.map(d => [nomDe(d), octetsWord(d)]))), AJ.word.nomFichier('Documents ' + (etat.achat.objet || 'achat')) + '.zip', 'application/zip'));
  afficher(0);
  return el('div', { 'data-tuto': 'documents' }, onglets, el('div', { class: 'actions' }, el('button', { type: 'button', class: 'bouton', onclick: un }, 'Télécharger ce document (Word)'), docs.length > 1 ? el('button', { type: 'button', class: 'second', onclick: tous }, 'Tout télécharger') : null, el('button', { type: 'button', class: 'second', onclick: () => window.print() }, 'Imprimer')), avis, vue);
}

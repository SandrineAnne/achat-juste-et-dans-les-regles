/* Achat juste — éléments d'écran communs. Tout texte passe par textContent : rien d'importé n'est interprété comme du HTML. */
'use strict';
const APP_VERSION = '0.8.6', VERSION_OUTIL = APP_VERSION;
const $ = id => document.getElementById(id);
const etat = { parcours: '', etape: 0, achat: {}, comp: {}, suivi: {}, cal: {}, annee: null, docs: null, avantFeuille: null };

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
const mettre = (n, ...x) => n.append(...x.flat(3).filter(e => e != null && e !== false)); // comme el() : ce qui est absent ne s'écrit pas
const vider = n => { while (n.firstChild) n.removeChild(n.firstChild); return n; };
const aujourdhui = () => { const d = new Date(); return [d.getFullYear(), String(d.getMonth() + 1).padStart(2, '0'), String(d.getDate()).padStart(2, '0')].join('-'); };

// « 100 000 € » ne se coupe jamais en bout de ligne.
const insecable = t => String(t).replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u202f').replace(/(\d) (?=€)/g, '$1\u00a0');
let minuterie;
function annoncer(texte) { $('annonce').textContent = texte; clearTimeout(minuterie); minuterie = setTimeout(() => { $('annonce').textContent = ''; }, 5000); }
const erreur = (code, texte) => el('div', { class: 'message', role: 'alert' }, el('strong', {}, texte), ' (', code, ')');

let numeroChamp = 0;
/* Un champ relié à une clé de l'objet « cible ». options : type, aide, lignes, choix, apres, exemple */
// RG-69 : l'exemple s'écrit en gris dans la case vide. Il est relié à la case pour les lecteurs d'écran, et se revoit quand la case est remplie.
function exempleDe(cible, cle, options) {
  if (options.choix || options.type === 'date' || options.exemple === false) return '';
  return options.exemple || (cible === etat.achat ? AJ.exemples.achat(cle, etat.achat) : cible === etat.suivi ? AJ.exemples.suivi(cle, etat.achat) : '');
}
const texteExemple = (x, lignes) => (lignes ? 'Exemple :\n' : 'Ex. : ') + x;
function poserExemple(boite, saisie, x, lignes) {
  if (!x) return boite;
  saisie.placeholder = texteExemple(x, lignes); const note = el('p', { class: 'exemple-case', id: saisie.id + 'x', hidden: true }, texteExemple(x, lignes));
  saisie.setAttribute('aria-describedby', [saisie.getAttribute('aria-describedby'), note.id].filter(Boolean).join(' '));
  if (lignes) {
    const b = el('button', { type: 'button', class: 'lien revoir', 'aria-expanded': 'false', onclick: () => { note.hidden = !note.hidden; b.setAttribute('aria-expanded', String(!note.hidden)); b.textContent = note.hidden ? 'Revoir l’exemple' : 'Cacher l’exemple'; } }, 'Revoir l’exemple');
    const voir = () => { b.hidden = !saisie.value; if (!saisie.value) { note.hidden = true; b.textContent = 'Revoir l’exemple'; b.setAttribute('aria-expanded', 'false'); } }; voir(); saisie.addEventListener('input', voir); boite.append(b);
    // La case prend la hauteur de son exemple : il se lit en entier, sans faire défiler.
    setTimeout(() => { if (!saisie.isConnected || saisie.value) return; saisie.value = saisie.placeholder; const h = saisie.scrollHeight; saisie.value = ''; if (h) saisie.style.minHeight = Math.min(h + 4, 460) + 'px'; }, 0);
  }
  // Case trop étroite pour son exemple (téléphone) : l'exemple passe dessous, en entier.
  else setTimeout(() => { if (!saisie.isConnected || !saisie.offsetWidth) return; const s = getComputedStyle(saisie), c = document.createElement('canvas').getContext('2d'); c.font = 'italic ' + s.fontWeight + ' ' + s.fontSize + ' ' + s.fontFamily; if (c.measureText(saisie.placeholder).width > saisie.clientWidth - parseFloat(s.paddingLeft) - parseFloat(s.paddingRight)) { saisie.placeholder = ''; note.hidden = false; } }, 0);
  boite.append(note); return boite;
}
function champ(cible, cle, libelle, options = {}) {
  const id = 'c' + (++numeroChamp), idAide = options.aide ? id + 'a' : null, commun = { id, 'aria-describedby': idAide, 'data-cle': cle }, x = exempleDe(cible, cle, options);
  let saisie;
  if (options.choix) {
    saisie = el('select', commun, options.choix.map(([x, t]) => el('option', { value: x }, t)));
    saisie.value = cible[cle] == null ? options.choix[0][0] : cible[cle];
  } else if (options.lignes) saisie = el('textarea', { ...commun, rows: options.lignes });
  else saisie = el('input', { ...commun, type: options.type === 'montant' ? 'text' : options.type || 'text', inputmode: options.type === 'montant' ? 'decimal' : null, min: options.type === 'number' ? '0' : null, step: options.type === 'number' ? 'any' : null });
  if (!options.choix) saisie.value = cible[cle] == null ? '' : cible[cle];
  if (options.type === 'montant') return poserExemple(champMontant(cible, cle, libelle, options, saisie, id, idAide), saisie, x);
  const suivre = () => { cible[cle] = options.type === 'number' ? (saisie.value === '' ? '' : Number(saisie.value)) : saisie.value; if (options.apres) options.apres(); if (options.quand) options.quand(cible[cle]); };
  if (options.choix && cible[cle] == null) cible[cle] = saisie.value;
  saisie.addEventListener(options.choix || options.type === 'date' ? 'change' : 'input', suivre);
  return poserExemple(el('div', { class: 'champ', 'data-tuto': options.tuto, 'data-comble': options.comble }, el('label', { for: id }, libelle), options.aide ? el('span', { class: 'aide', id: idAide }, options.aide) : null, saisie), saisie, x, Boolean(options.lignes));
}
/* Montant : accepte « 120 000 », « 120000 » ou « 120 000,50 € ». Un montant illisible est signalé, jamais deviné. */
function champMontant(cible, cle, libelle, options, saisie, id, idAide) {
  const avis = el('span', { class: 'aide ko', role: 'status' }), ecrire = n => (n === '' || n == null ? '' : Number(n).toLocaleString('fr-FR', { minimumFractionDigits: Number(n) % 1 ? 2 : 0, maximumFractionDigits: 2 }));
  saisie.value = ecrire(cible[cle]);
  saisie.addEventListener('input', () => { const c = AJ.prix.lireMontant(saisie.value); cible[cle] = c == null ? '' : c / 100; avis.textContent = ''; if (options.apres) options.apres(); });
  saisie.addEventListener('change', () => { if (saisie.value.trim() && cible[cle] === '') { avis.textContent = 'Montant illisible. Écrivez par exemple 120 000.'; saisie.setAttribute('aria-invalid', 'true'); } else { saisie.removeAttribute('aria-invalid'); saisie.value = ecrire(cible[cle]); } });
  return el('div', { class: 'champ', 'data-tuto': options.tuto, 'data-comble': options.comble }, el('label', { for: id }, libelle), options.aide ? el('span', { class: 'aide', id: idAide }, options.aide) : null, el('span', { class: 'euro' + (options.grand ? ' grand' : '') }, saisie), avis);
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
const SUJETS = { 'R. 2121-2': 'Tous les services comptent', 'Décret n° 2026-1216, art. 1': 'Contrôle technique : ancien cahier abrogé', 'Décret n° 2026-1216, art. 2': 'Contrôle technique : consultations déjà lancées', 'R. 2184-12': 'Garder les offres et la procédure', 'R. 2184-13': 'Garder le contrat plus longtemps', 'R. 212-14': 'Archives : pas de destruction sans accord', 'R. 212-4': 'Archives : à qui demander l’accord', 'L. 1611-9': 'Étude d’impact d’un gros investissement', 'D. 1611-35': 'Étude d’impact : à partir de quel montant', 'L. 1111-10': 'La part que la collectivité garde à sa charge', 'L. 1615-1': 'Ce que le FCTVA rembourse', 'L. 1615-6': 'FCTVA : taux et année de versement', 'R. 2334-30': 'DETR : quand l’argent arrive', 'Loi n° 2020-105, art. 58': 'Réemploi et recyclé : l’obligation', 'Décret n° 2024-134, art. 2': 'Réemploi : comment compter', 'Décret n° 2024-134, annexe': 'Réemploi : les parts par produit', 'R. 2152-9': 'Coût du cycle de vie', 'R. 2152-10': 'Annoncer le calcul du coût', 'L. 1612-1': 'Acheter avant le vote du budget', 'R. 2162-4': 'Accord-cadre : un maximum', 'L. 2125-1': 'Accord-cadre : quatre ans', 'R. 2162-13': 'Bons de commande', 'R. 2193-12': 'Paiement du sous-traitant', 'L. 2122-26': 'Quand le maire est intéressé', 'L. 2141-2': 'Impôts et cotisations', 'R. 2143-7': 'Certificats fiscaux et sociaux', 'R. 2151-8': 'Variantes, selon la procédure', 'R. 2132-11': 'Copie de sauvegarde', 'R. 2192-36': 'Quand verser les intérêts', 'L. 2191-4': 'Acomptes', 'R. 2191-22': 'Rythme des acomptes', '2241': 'Ce qui arrête un délai', 'R. 554-22': 'Réseaux : trois mois', 'R. 554-23': 'Réseaux : joindre les réponses', 'R. 2112-14': 'Révision obligatoire', 'Loi n° 2021-1109, art. 1': 'Égalité, laïcité, neutralité', 'CCAG-Travaux, art. 3.1.1': 'Notifier : la date compte à l’arrivée', 'CCAG-Fournitures et services, art. 3.1.1': 'Notifier : la date compte à l’arrivée', 'CCAG-Travaux, art. 12.4.2': 'Décompte général', 'CCAG-Travaux, art. 12.4.3': 'Décompte définitif', 'CCAG-Travaux, art. 12.4.4': 'Décompte : dix jours pour répondre', 'CCAG-Travaux, art. 41.1.2': 'Si personne n’organise la visite', 'R. 2334-24': 'Subvention : ne pas commencer avant', 'L. 2112-5': 'Durée et remise en concurrence', 'R. 2112-4': 'Renouveler un contrat', 'R. 2112-9': 'Prix ferme : définition', 'R. 2112-13': 'Prix révisable', 'L. 2113-4': 'Centrale d’achat', 'L. 2113-6': 'Acheter à plusieurs', 'R. 2192-16': 'Solde des travaux', 'R. 2192-17': 'Délai après vérification', 'R. 2192-18': 'Maître d’œuvre et délai', 'L. 2192-14': 'Renoncer aux intérêts', 'R. 2194-4': 'Calculer une modification', 'L. 627-2': 'Sans administrateur', 'R. 622-24': 'Déclarer une somme due', 'L. 122-3': 'Travaux : bâtiment ouvert au public', 'R. 122-16': 'Délai de cette autorisation', 'R. 423-28': 'Permis : cinq mois', 'R. 343-1': 'Saisir la CADA', 'L. 342-1': 'La CADA avant le juge', 'R. 8222-1': 'Vérifications dès 5 000 €', 'L. 2131-1': 'Quand un acte prend effet', 'CCAG-Travaux, art. 44.2': 'Prolonger la garantie', 'L. 3': 'Égalité, liberté d’accès, transparence', 'R. 2121-1': 'Estimer le montant total', 'R. 2121-3': 'Date de l’estimation', 'R. 2121-4': 'Interdiction de découper', 'R. 2121-5': 'Travaux : toute l’opération', 'R. 2121-6': 'Fournitures et services semblables', 'R. 2121-7': 'Besoins réguliers', 'R. 2122-8': 'Achats sans mise en concurrence', 'Loi n° 2026-403, art. 13': 'Travaux : nouveau seuil en 2027', 'R. 2131-12': 'Publicité', 'R. 2132-2': 'Documents en ligne', 'R. 2132-7': 'Échanges électroniques', 'R. 2196-1': 'Données à publier', 'L. 2111-1': 'Définir le besoin', 'R. 2111-7': 'Marques', 'L. 2112-2': 'Conditions sur l’environnement', 'L. 2152-7': 'Choix de l’offre', 'R. 2152-7': 'Critères possibles', 'R. 2152-11': 'Annoncer les critères', 'R. 2123-4': 'Procédure adaptée', 'R. 2123-5': 'Négociation', 'R. 2143-3': 'Candidature', 'R. 2151-1': 'Délai pour répondre', 'R. 2152-1': 'Offres irrégulières', 'R. 2152-2': 'Régulariser une offre', 'L. 2152-1': 'Offres à écarter', 'L. 2152-2': 'Offre irrégulière', 'R. 2144-2': 'Compléter une candidature', 'L. 2113-10': 'Lots', 'L. 2113-11': 'Ne pas faire de lots', 'R. 2112-1': 'Marché écrit', 'R. 2112-10': 'Prix ferme', 'R. 2112-11': 'Actualiser le prix', 'R. 2191-3': 'Avance', 'R. 2191-7': 'Montant de l’avance', 'R. 2191-33': 'Retenue de garantie', 'R. 2192-10': 'Paiement à trente jours', 'R. 312-11': 'Tribunal compétent', 'D. 8222-5': 'Attestations sociales', 'D. 2131-5-1': 'Envoi à la préfecture', 'L. 2132-1': 'Secret des offres', 'L. 2141-10': 'Conflit d’intérêts', '432-12': 'Prise illégale d’intérêts', '432-14': 'Favoritisme', 'L. 311-6': 'Ce qui ne se communique pas', 'R. 2181-1': 'Prévenir les entreprises', 'R. 2181-2': 'Donner les raisons', 'R. 2182-4': 'Début du marché', 'L. 2122-22': 'Délégation au maire', 'L. 2122-21-1': 'Délibération avant l’achat', 'L. 551-1': 'Recours avant signature', 'L. 551-4': 'Ne pas signer pendant un recours', 'L. 541-2': 'Déchets', 'R. 554-21': 'Réseaux : projet de travaux', 'R. 554-25': 'Réseaux : début des travaux', 'R. 4412-97': 'Amiante', 'R. 4512-7': 'Plan de prévention', 'L. 4532-2': 'Coordination de la sécurité', 'L. 241-1': 'Assurance décennale', '1792-6': 'Réception des travaux', 'L. 253-7': 'Produits phytosanitaires', 'L. 230-5-1': 'Qualité des repas', 'L. 230-5-6': 'Menu végétarien', 'R. 2111-1': 'Se renseigner avant d’acheter', 'L. 621-30': 'Autour d’un monument', 'L. 621-32': 'Autour d’un monument : autorisation', 'L. 621-9': 'Bâtiment classé', 'L. 621-27': 'Bâtiment inscrit', 'L. 632-1': 'Site patrimonial remarquable', 'L. 632-2': 'Accord de l’architecte des Bâtiments de France', 'L. 5211-17': 'Compétences transférées', 'L. 5212-16': 'Syndicat « à la carte »', 'L. 5211-10': 'Délégation au président', 'R. 123-21': 'Délégation dans un CCAS', 'R. 221-3': 'Ressort des tribunaux', 'Arrêté du 22/12/2022, art. 1': 'Liste des données à publier' ,
  '1792': 'Garantie de dix ans', '1792-3': 'Garantie des équipements, deux ans', '1792-4-1': 'Fin des garanties', 'L. 6': 'Pouvoirs de l’acheteur, imprévu', 'L. 2131-11': 'Élu intéressé à l’affaire', 'L. 311-1': 'Droit d’accès aux documents', 'L. 311-2': 'Documents en préparation', 'R. 311-12': 'Silence sur une demande', 'R. 311-13': 'Délai pour répondre à une demande', 'L. 551-13': 'Recours après la signature', 'R. 551-7': 'Délai du recours après signature', 'L. 2121-11': 'Convocation : communes de moins de 3 500 habitants', 'L. 2121-12': 'Convocation : communes de 3 500 habitants et plus', 'L. 5211-1': 'Convocation : intercommunalités, toujours cinq jours', 'L. 5711-1': 'Syndicats mixtes fermés : mêmes règles', 'L. 2151-2': 'Variantes : autorisées sauf mention contraire', 'L. 4412-2': 'Amiante : le rapport part avec le dossier', 'L. 8222-1-1': 'Vérifier le sous-traitant accepté', 'L. 8222-2': 'Sans vérification : payer à sa place', 'Décret n° 2026-1213, art. 4': 'Sous-traitant : dès 5 000 €', 'Décret n° 2026-1213, art. 5': 'Sous-traitant : depuis quand', 'L. 631-14': 'Redressement : mêmes règles', 'L. 631-21': 'Redressement sans administrateur', 'R. 2194-10': 'Avis de modification', 'R. 2181-3': 'Procédure formalisée : dire pourquoi', 'R. 2182-1': 'Procédure formalisée : onze jours', 'L. 1414-2': 'Commission d’appel d’offres', 'L. 2172-3': 'Ce qui est innovant', 'Loi n° 2026-403, art. 16': 'Achats innovants', 'R. 811-2': 'Délai pour faire appel', 'CCAG-Travaux, art. 41.1.3': 'Sans visite : réception d’office', 'CCAG-Travaux, art. 52.2': 'Faire finir par un autre', 'CCAG-Fournitures et services, art. 30.4.1': 'Refuser', 'CCAG-Prestations intellectuelles, art. 9': 'Assurances', 'CCAG-Prestations intellectuelles, art. 13.3': 'Prolonger le délai', 'CCAG-Prestations intellectuelles, art. 28.2': 'Études : deux mois pour vérifier', 'CCAG-Prestations intellectuelles, art. 29': 'Études : sans réponse, accepté', 'CCAG-Prestations intellectuelles, art. 29.2': 'Études : faire corriger', 'CCAG-Prestations intellectuelles, art. 29.3': 'Études : baisser le prix', 'CCAG-Prestations intellectuelles, art. 29.4.1': 'Études : refuser', 'CCAG-Prestations intellectuelles, art. 30': 'Études : garantie d’un an', 'CCAG-Prestations intellectuelles, art. 39.2': 'Études : mise en demeure', 'CCAG-Prestations intellectuelles, art. 27': 'Études : faire exécuter par un autre', 'L. 2121-29': 'Rôle du conseil', 'L. 2122-23': 'Rendre compte', 'L. 2152-3': 'Offre au-dessus du budget', 'L. 2152-4': 'Offre sans rapport', 'L. 2152-5': 'Prix anormalement bas', 'L. 2152-6': 'Demander des explications', 'R. 2152-3': 'Justifier un prix', 'R. 2122-1': 'Urgence', 'R. 2122-2': 'Aucune offre', 'R. 2144-4': 'Preuves demandées au seul attributaire', 'R. 2144-7': 'Candidat éliminé, passer au suivant', 'R. 2151-4': 'Prolonger le délai de réponse', 'R. 2151-5': 'Offre hors délai', 'R. 2185-1': 'Arrêter une procédure', 'R. 2185-2': 'Dire pourquoi elle s’arrête', 'L. 2194-1': 'Modifier un contrat', 'R. 2194-1': 'Modification prévue au contrat', 'R. 2194-2': 'Supplément devenu nécessaire', 'R. 2194-3': 'Limite de 50 %', 'R. 2194-5': 'Circonstances imprévues', 'R. 2194-7': 'Changement substantiel', 'R. 2194-8': 'Modification de faible montant', 'R. 2194-9': 'Tout s’additionne', 'L. 2193-4': 'Déclarer un sous-traitant', 'R. 2193-1': 'Ce que dit la déclaration', 'R. 2193-3': 'Déclaration en cours de contrat', 'R. 2193-4': 'Vingt et un jours pour répondre', 'L. 2193-11': 'Paiement direct', 'R. 2193-10': 'Seuil du paiement direct', 'Loi n° 75-1334, art. 14-1': 'Sous-traitant non déclaré', 'L. 2195-3': 'Résilier', 'L. 2195-4': 'Entreprise en redressement', 'L. 622-13': 'Sauvegarde et redressement', 'L. 641-11-1': 'Liquidation', 'R. 2191-32': 'À quoi sert la retenue', 'R. 2191-35': 'Quand la rendre', 'R. 2191-36': 'Garantie à la place', 'R. 2192-12': 'Départ du délai de paiement', 'R. 2192-13': 'Facture arrivée trop tôt', 'R. 2192-27': 'Interrompre une seule fois', 'R. 2192-28': 'Comment prévenir l’entreprise', 'R. 2192-29': 'Nouveau délai', 'L. 2192-13': 'Intérêts de retard', 'D. 2192-35': 'Indemnité de 40 €', 'R. 2192-31': 'Taux des intérêts', 'R. 2192-32': 'Jours comptés', 'CCAG-Travaux, art. 8.1.3': 'Assurances', 'CCAG-Travaux, art. 12.3.2': 'Décompte final', 'CCAG-Travaux, art. 18.2': 'Prolonger le délai', 'CCAG-Travaux, art. 28.1': 'Préparation du chantier', 'CCAG-Travaux, art. 41.1': 'Visite de fin de chantier', 'CCAG-Travaux, art. 41.2': 'Procès-verbal', 'CCAG-Travaux, art. 41.3': 'Décision de réception', 'CCAG-Travaux, art. 41.6': 'Corriger les réserves', 'CCAG-Travaux, art. 41.8': 'Pas d’usage avant réception', 'CCAG-Travaux, art. 44.1': 'Garantie d’un an', 'CCAG-Travaux, art. 50.3.2': 'Avant une résiliation', 'CCAG-Travaux, art. 52.1': 'Mise en demeure', 'CCAG-Fournitures et services, art. 9': 'Assurances', 'CCAG-Fournitures et services, art. 13.3': 'Prolonger le délai', 'CCAG-Fournitures et services, art. 28.2': 'Fournitures et services : quinze jours pour vérifier', 'CCAG-Fournitures et services, art. 30.1': 'Accepter', 'CCAG-Fournitures et services, art. 30.2': 'Faire corriger', 'CCAG-Fournitures et services, art. 30.3': 'Baisser le prix', 'CCAG-Fournitures et services, art. 33': 'Garantie d’un an', 'CCAG-Fournitures et services, art. 41.2': 'Mise en demeure', 'CCAG-Fournitures et services, art. 45.1': 'Faire exécuter par une autre entreprise' };
// Un article ou une décision s'ouvre ici ; le passage qui fonde la phrase est surligné (RG-58).
const refBouton = (ref, passage) => AJ.textes.JURISPRUDENCE.some(j => j.decision === ref) ? refDecision(ref, passage) : el('button', { type: 'button', class: 'ref', title: passage ? 'Lire le texte officiel, passage surligné' : 'Lire le texte officiel', onclick: () => montrerTexte(ref, passage) }, /^[LRD]\. |^\d/.test(ref) ? ['art. ' + ref, el('small', {}, ', ' + AJ.preuves.codeDe(ref))] : ref);
const refDecision = (d, passage) => { const j = AJ.textes.JURISPRUDENCE.find(x => x.decision === d); return el('button', { type: 'button', class: 'ref long', title: j.dit, onclick: () => montrerTexte(d, passage) }, d); };
/* À droite : la feuille qui s'écrit, ou les textes officiels. */
const coteVisible = () => getComputedStyle($('cote')).display !== 'none';
const aFeuille = () => Boolean(etat.docs) || (etat.parcours === 'preparer' && etat.etape < 3);
const documentsVus = () => (etat.docs ? etat.docs() : documentsEnCours());
function basculer(mode) {
  const feuille = aFeuille(); etat.cote = feuille ? mode : 'textes'; etat.anciens = null;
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
  const docs = documentsVus(), i = Math.max(0, docs.findIndex(d => d.id === etat.documentVu)), page = apercu(docs[i]), complet = docs[0].id !== 'achat' && !AJ.trames.manquants(docs).length;
  let neuf = null; if (anciens && anciens.id === docs[i].id) for (const n of page.children) if (!anciens.textes.has(n.textContent)) { n.classList.add('neuf'); neuf = neuf || n; }
  if (complet) page.append(el('span', { class: 'tampon' + (etat.complet ? '' : ' pose') }, TEXTE_TAMPON)); etat.complet = complet;
  vider(cible).append(etat.avantFeuille ? etat.avantFeuille() : '', docs.length > 1 ? el('div', { class: 'onglets', role: 'group', 'aria-label': 'Documents' }, docs.map((d, k) => el('button', { type: 'button', 'aria-pressed': String(k === i), onclick: () => { etat.documentVu = d.id; etat.anciens = null; feuilleVivante(cible); } }, d.nom))) : '', el('div', { class: 'liasse' }, page));
  if (neuf) { const h = neuf.getBoundingClientRect().top - cible.getBoundingClientRect().top + cible.scrollTop; if (h < cible.scrollTop || h > cible.scrollTop + cible.clientHeight - 80) cible.scrollTop = h - cible.clientHeight / 3; }
  return { id: docs[i].id, textes: new Set([...page.children].map(n => n.textContent)) };
}
function majFeuille() { if (aFeuille() && etat.cote === 'feuille' && coteVisible()) etat.anciens = feuilleVivante($('cote-feuille'), etat.anciens); }
$('voir-feuille').addEventListener('click', () => { const f = vider($('feuille')), z = el('div'); f.setAttribute('aria-label', 'Le document'); f.append(el('div', { class: 'actions' }, el('button', { type: 'button', class: 'second', onclick: () => f.close() }, 'Fermer')), z); feuilleVivante(z); f.showModal(); });

// Le texte officiel, avec le passage cité mis en valeur. Rien n'est réécrit : seul un fond de couleur s'ajoute.
function surligner(texte, passage) {
  const l = passage ? AJ.preuves.morceaux(passage) : [], r = []; let i = 0;
  for (const m of l) { const x = new RegExp(m.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/ /g, '\\s+')).exec(texte.slice(i)); if (!x) return [texte]; r.push(texte.slice(i, i + x.index), el('mark', {}, x[0])); i += x.index + x[0].length; }
  return r.concat(texte.slice(i));
}
function contenuTexte(ref, fermer, passage) {
  const t = AJ.textes.parRef(ref), j = AJ.textes.JURISPRUDENCE.find(x => x.decision === ref), sortie = fermer ? el('button', { type: 'button', class: 'second', onclick: () => $('feuille').close() }, 'Fermer') : null;
  if (j) return [el('h2', { tabindex: '-1' }, ref), el('p', {}, j.dit + '.'), el('p', { class: 'meta' }, /^Commission/.test(ref) ? 'Recopié de l’avis :' : j.extraits.length > 1 ? 'Passages recopiés de la décision :' : 'Passage recopié de la décision :'), ...j.extraits.map(x => el('blockquote', { class: 'corps' }, surligner(x, passage && AJ.preuves.morceaux(passage).filter(k => AJ.preuves.net(x).includes(k)).join(' […] ')))), /^Conseil d’État/.test(ref) ? null : el('p', { class: 'info' }, /^Commission/.test(ref) ? 'C’est un avis, pas une décision de justice. Il éclaire, sans s’imposer.' : 'Cette décision porte sur une seule affaire. Elle éclaire, elle ne fixe pas une règle.'), el('p', { class: 'meta' }, 'Le résumé est propre à l’outil. ' + (/^Commission/.test(ref) ? 'L’avis entier fait foi.' : 'La décision entière fait foi.')), el('p', {}, el('a', { href: j.lien, target: '_blank', rel: 'noopener noreferrer' }, /^Commission/.test(ref) ? 'Ouvrir l’avis' : 'Ouvrir la décision')), sortie].filter(Boolean);
  if (!t) return [el('p', {}, 'Texte absent de la base.')];
  return [el('h2', { tabindex: '-1' }, /^[LRD]\. |^\d/.test(ref) ? 'Article ' + ref : ref), el('p', { class: 'meta' }, t.code + '. Texte lu le ' + AJ.trames.dateFr(AJ.textes.VERIFIE_LE) + '.'),
    el('p', { class: 'corps' }, surligner(t.texte, passage)), t.nota ? el('p', { class: 'meta' }, t.nota) : null,
    el('p', {}, el('a', { href: t.lien, target: '_blank', rel: 'noopener noreferrer' }, t.lien.includes('eur-lex') ? 'Ouvrir sur EUR-Lex' : 'Ouvrir sur Légifrance')), sortie].filter(Boolean);
}
function montrerTexte(ref, passage) {
  const cote = coteVisible(); if (cote) basculer('textes'); else $('feuille').setAttribute('aria-label', 'Texte officiel');
  const cible = cote ? $('texte') : $('feuille');
  vider(cible).append(...contenuTexte(ref, !cote, passage));
  const marque = cible.querySelector('mark');
  if (cote) { if (etat.refs && etat.refs.length > 1) cible.append(el('p', {}, el('button', { type: 'button', class: 'lien', onclick: listerTextes }, 'Revenir aux textes de cette étape'))); cible.querySelector('h2').focus({ preventScroll: Boolean(marque) }); } else $('feuille').showModal();
  if (marque) marque.scrollIntoView({ block: 'center' });
}
function listerTextes() {
  const cible = vider($('texte')), refs = etat.refs || [];
  cible.append(el('h2', {}, 'Textes officiels'));
  if (!refs.length) { cible.append(el('p', { class: 'meta' }, 'Cliquez sur une référence pour lire le texte ici, en entier.')); return; }
  cible.append(el('p', { class: 'meta' }, 'Ceux qui comptent à cette étape :'), el('ul', { class: 'liste' }, refs.map(r => el('li', {}, SUJETS[r] ? el('span', {}, SUJETS[r]) : null, refBouton(r)))));
}
const textesDeLEtape = refs => { etat.refs = [...new Set(refs)]; listerTextes(); };

// RG-99 : ce qu'on oublie le plus souvent dans le total. La phrase dépend de la nature de l'achat ; sans nature, rien.
function aideTotal(nature) {
  if (!nature) return null;
  return nature === 'travaux' ? el('p', { class: 'aide' }, 'Compter aussi les options prévues, et le matériel fourni à l’entreprise, comme des tuiles achetées à part. ', refBouton('R. 2121-1'), ' ', refBouton('R. 2121-5'))
    : el('p', { class: 'aide' }, 'Compter aussi les options prévues, et les achats semblables des autres services : école, médiathèque, ateliers. Exception : un service qui gère lui-même ses marchés peut compter à part. ', refBouton('R. 2121-1'), ' ', refBouton('R. 2121-2'));
}
// RG-98 : dit dès la première phrase, avant qu'un ancien modèle soit recopié.
function avisControleTechnique(texte, date) {
  if (!AJ.controles.controleConstruction(texte) || (date && date < AJ.controles.FIN_CCTG_1999)) return null;
  return el('p', { class: 'a-savoir' }, 'Contrôle technique d’une construction : le cahier technique (CCTG) de 1999 est abrogé depuis le 23 décembre 2026. Attention aux anciens modèles qui le citent. Un nouveau cahier est annoncé : vérifier s’il est paru. ', refBouton('Décret n° 2026-1216, art. 1'));
}
function listeAlertes(alertes) {
  if (!alertes.length) return null;
  const phrases = { marque: ['Une marque ou un modèle semble cité. Décrivez plutôt ce que vous attendez, ou ajoutez « ou équivalent ».', 'R. 2111-7'], fiche: ['Ce passage ressemble à une fiche de fabricant. Gardez seulement les caractéristiques nécessaires.', 'R. 2111-7'], local: ['Une entreprise ne peut pas être choisie parce qu’elle est d’ici. Demandez plutôt un délai d’intervention.', 'L. 3'], procedure: ['Une demande de devis ne parle pas de procédure adaptée ni de règlement de consultation : la commune devrait alors les suivre.', 'R. 2122-8'], cctg: ['Ce passage renvoie au cahier technique (CCTG) de 1999, abrogé depuis le 23 décembre 2026. Retirez ce renvoi et décrivez la mission attendue.', 'Décret n° 2026-1216, art. 1'] };
  return el('div', { class: 'message' }, [...new Set(alertes.map(a => a.code))].map(c => el('div', {}, phrases[c][0], ' ', refBouton(phrases[c][1]), el('ul', {}, [...new Set(alertes.filter(a => a.code === c).map(a => a.passage))].slice(0, 4).map(x => el('li', {}, el('q', {}, x)))))));
}

// ——— Documents : aperçu et téléchargement ———
// Où se remplit chaque information manquante : [parcours, étape, champ].
const OU_REMPLIR = { 'justification de l’estimation': [0, 'justification'], 'nom de la commune': [0, 'commune'], 'adresse de la mairie': [0, 'adresse'], 'objet de l’achat': [0, 'objet'], 'lieu d’exécution': [1, 'lieu'], 'situation actuelle et raison de l’achat': [1, 'contexte'], 'ce que l’entreprise doit faire ou fournir': [1, 'attendu'], 'délai d’exécution': [1, 'delai'], 'lignes de prix': [1, 'quantites'],
  'SIRET de l’acheteur': [0, 'commune'], 'code européen de l’achat': [0, 'cpv'], 'date limite de réponse': [2, 'dateLimite'], 'heure limite': [2, 'heureLimite'], 'adresse de réponse': [2, 'courriel'], 'service à contacter': [2, 'contact'], 'nom et fonction du signataire': [2, 'signataire'], 'critères de choix': [2, 'criteres'], 'critères et points': [2, 'criteres'], 'points du critère prix': [2, 'criteres'], 'adresse du profil d’acheteur': [2, 'profil'], 'date limite des questions': [2, 'dateQuestions'],
  'quelles données, sur qui, pour quoi faire, pendant combien de temps': [2, 'donneesObjet'], 'raison prévue par la loi': [2, 'casLots'], 'faits qui expliquent l’absence de lots': [2, 'raisonLots'], 'durée de validité des offres, en jours': [2, 'validite'], 'durée de la préparation du chantier': [2, 'preparation'], 'comment la commune contrôle ces obligations, et ce qui se passe si l’entreprise ne les respecte pas': [2, 'sanctionLaicite'], 'renseignements utiles sur l’entreprise, ou « aucun »': [2, 'capacites'], 'tribunal administratif du lieu d’exécution': [2, 'tribunal'], 'durée du marché': [2, 'duree'], 'indice d’actualisation': [2, 'indice'], 'formule de révision': [2, 'formuleRevision'], 'taux de l’avance, entre 5 et 30 %': [2, 'avance'], 'condition d’exécution sur l’environnement': [2, 'conditionEnv'], 'chapitre budgétaire': [2, 'chapitre'], 'montant estimé': [0, 'montant'] };
const CHOIX_REMPLIR = [[/^raisons du rejet/, 'motif'], [/^raisons du choix|^entreprise retenue|^prix retenu/, 'raisons'], [/^vérifications/, 'verifications'], [/^déclaration des liens/, 'liens'], [/^conseil suivi ou non .démarche/, 'demarche'], [/^conseil suivi ou non .montant/, 'proche'], [/^raison .démarche/, 'demarchePourquoi'], [/^raison .montant/, 'prochePourquoi'], [/^raison .constats/, 'constatsPourquoi'], [/^raison .vérifications/, 'verificationsPourquoi'], [/^suite donnée/, 'conseils'], [/^nom de l’IA/, 'iaNom']];
// Le champ est peut-être déjà sur l'écran : il passe avant tout le reste.
const surPlace = libelle => [...$('contenu').querySelectorAll('[data-comble]')].find(n => n.dataset.comble === libelle);
function lieuDuManque(libelle) {
  if (surPlace(libelle)) return [etat.parcours, etat.etape, ''];
  if (libelle === 'plan de financement au prix retenu') return ['mieux', 3, 'cout'];
  if (OU_REMPLIR[libelle]) return ['preparer', ...OU_REMPLIR[libelle]];
  if (/^(points|sous-critères) de/.test(libelle)) return ['preparer', 2, 'criteres'];
  const c = CHOIX_REMPLIR.find(([re]) => re.test(libelle));
  return c ? ['comparer', c[1] === 'liens' ? 0 : 4, c[1]] : null;
}
function allerRemplir(libelle) {
  const l = lieuDuManque(libelle), ici = surPlace(libelle); if (!l) return;
  if ($('feuille').open) $('feuille').close();
  if (!ici && (etat.parcours !== l[0] || etat.etape !== l[1])) allerA(l[0], l[1]);
  const c = ici || $('contenu').querySelector('[data-cle="' + l[2] + '"]'); if (!c) return;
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
  let choisi = Math.max(0, docs.findIndex(d => d.id === etat.documentVu));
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
  afficher(choisi);
  return el('div', { 'data-tuto': 'documents' }, onglets, el('div', { class: 'actions' }, el('button', { type: 'button', class: 'bouton', onclick: un }, 'Télécharger ce document (Word)'), docs.length > 1 ? el('button', { type: 'button', class: 'second', onclick: tous }, 'Tout télécharger') : null, el('button', { type: 'button', class: 'second', onclick: () => window.print() }, 'Imprimer')), avis, vue);
}

/* Quand le document s'écrit déjà à côté : seulement les boutons, et la liste de ce qui manque. */
function boutonsDocument() {
  const avis = el('div', { role: 'status' });
  const courant = () => { const d = documentsVus(); return d.find(x => x.id === etat.documentVu) || d[0]; };
  const sortir = action => {
    const doc = courant(), vides = AJ.trames.manquants([doc]); vider(avis); if (!vides.length) { action(doc); return; }
    const oui = el('button', { type: 'button', class: 'second', onclick: () => { vider(avis); action(doc); } }, 'Continuer quand même');
    avis.append(el('div', { class: 'message' }, el('strong', {}, vides.length > 1 ? vides.length + ' zones sont encore vides.' : 'Une zone est encore vide.'), el('ul', {}, vides.map(x => el('li', {}, lieuDuManque(x) ? el('button', { type: 'button', class: 'lien', onclick: () => allerRemplir(x) }, x) : x))), oui)); oui.focus();
  };
  return el('div', {}, el('div', { class: 'actions' }, el('button', { type: 'button', class: 'bouton', onclick: () => sortir(d => telecharger(octetsWord(d), nomDe(d), TYPE_WORD)) }, 'Télécharger ce document (Word)'), el('button', { type: 'button', class: 'second', onclick: () => sortir(d => copier(d.titre + '\n\n' + AJ.trames.texteDe(d), 'Texte copié.')) }, 'Copier le texte')), avis);
}

// ——— Les dates, comme les feuillets d'un calendrier (RG-47, RG-50) ———
const MOIS_COURTS = ['janv.', 'févr.', 'mars', 'avril', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'];
function feuillet(d) {
  if (!d) return el('span', { class: 'feuillet inconnu' }, el('i', {}, 'à venir'), el('b', { 'aria-hidden': 'true' }, '?'));
  const [a, m, j] = d.split('-').map(Number);
  return el('span', { class: 'feuillet' }, el('i', {}, MOIS_COURTS[m - 1] + ' ' + a), el('b', {}, String(j)), el('small', {}, JOURS[new Date(a, m - 1, j).getDay()]));
}
/* x : { date, nom, detail, refs, texte, grave, fin, probleme }. « entre » renvoie ce qui sépare une date de la suivante. */
function frise(dates, entre) {
  const j = aujourdhui();
  return el('ol', { class: 'frise' }, dates.map(x => [el('li', { class: ['date', !x.date ? 'attente' : x.date < j && !x.fin ? 'passee' : '', x.grave ? 'grave' : '', x.fin ? 'arrivee' : ''].filter(Boolean).join(' ') }, feuillet(x.date),
    el('div', {}, el('strong', {}, x.nom), x.date && x.date < j && !x.fin ? el('span', { class: 'etiquette-date' }, 'date passée') : null, x.probleme ? el('p', { class: 'etat ko' }, x.probleme) : null, x.detail ? el('p', {}, x.detail) : null, (x.refs || []).length ? el('p', { class: 'refs' }, listeRefs(x.refs, x.p)) : null)), entre ? entre(x) : null]));
}
function boutonAgenda(dates, nom) {
  const l = dates.filter(x => x.date); if (!l.length) return null;
  return el('button', { type: 'button', class: 'second', onclick: () => telecharger(BIB.strToU8(AJ.dates.agenda(l.map(x => ({ date: x.date, nom: x.nom + (nom ? ' (' + nom + ')' : ''), detail: [x.detail, (x.refs || []).join(', ')].filter(Boolean).join('\n') })), nom || 'Achat juste', aujourdhui())), AJ.word.nomFichier('Dates - ' + (nom || 'achat')) + '.ics', 'text/calendar') }, l.length > 1 ? 'Ajouter ces ' + l.length + ' dates à l’agenda' : 'Ajouter cette date à l’agenda');
}
// p : { référence: passage } ; sans passage, le texte s'ouvre en entier.
const listeRefs = (l, p) => (l || []).map((r, i) => [i ? ' ' : '', refBouton(r, p && p[r])]);

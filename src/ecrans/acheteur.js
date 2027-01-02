/* Achat juste — ce que l'outil sait déjà : l'acheteur, les codes, les achats des autres (RG-27 à RG-34). */
'use strict';
// Le fichier des référentiels n'est ouvert qu'au premier besoin, puis gardé en mémoire le temps de la page.
AJ.ref.brancher((() => {
  let octets = null;
  return nom => {
    if (!octets) { const b = atob($('donnees-ref').textContent.trim()); octets = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) octets[i] = b.charCodeAt(i); }
    return BIB.strFromU8(BIB.unzipSync(octets, { filter: f => f.name === nom })[nom]);
  };
})());
const ETAT_REF = JSON.parse($('etat-ref').textContent), nombre = n => Number(n).toLocaleString('fr-FR'), dateRef = () => AJ.trames.dateFr(ETAT_REF.date);
const differer = (f, delai) => { let t; return (...x) => { clearTimeout(t); t = setTimeout(() => f(...x), delai); }; };

/* Champ avec propositions : flèches, Entrée et Échap au clavier. options : aide, valeur, chercher(texte) → [{ nom, detail }], choisir(x), libre(texte) */
function chercheur(libelle, options) {
  const id = 'c' + (++numeroChamp), liste = el('ul', { role: 'listbox', id: id + 'l', hidden: true, 'aria-label': 'Propositions' });
  const saisie = el('input', { type: 'text', id, role: 'combobox', autocomplete: 'off', spellcheck: 'false', 'aria-expanded': 'false', 'aria-controls': id + 'l', 'aria-autocomplete': 'list', 'aria-describedby': options.aide ? id + 'a' : null, placeholder: options.exemple || null, 'data-cle': options.cle || null, value: options.valeur || '' });
  let trouves = [], actif = -1;
  const fermer = () => { liste.hidden = true; saisie.setAttribute('aria-expanded', 'false'); saisie.removeAttribute('aria-activedescendant'); };
  const activer = i => { actif = i; [...liste.children].forEach((x, k) => x.setAttribute('aria-selected', String(k === i))); if (i >= 0) { saisie.setAttribute('aria-activedescendant', id + 'l' + i); liste.children[i].scrollIntoView({ block: 'nearest' }); } };
  const prendre = i => { const x = trouves[i]; if (!x) return; fermer(); saisie.value = options.vider ? '' : x.nom; options.choisir(x); };
  const montrer = () => {
    const texte = saisie.value.trim(); if (texte.length < (options.minimum == null ? 2 : options.minimum)) { fermer(); return; }
    trouves = options.chercher(texte); vider(liste);
    if (!trouves.length) liste.append(el('li', { class: 'rien', role: 'option', 'aria-selected': 'false', 'aria-disabled': 'true' }, options.rien || 'Rien trouvé. Essayez un autre mot.'));
    else trouves.forEach((x, i) => liste.append(el('li', { role: 'option', id: id + 'l' + i, 'aria-selected': 'false', onpointerdown: ev => { ev.preventDefault(); prendre(i); } }, el('strong', {}, x.nom), x.detail ? el('span', {}, x.detail) : null)));
    liste.hidden = false; saisie.setAttribute('aria-expanded', 'true'); activer(trouves.length ? 0 : -1);
  };
  saisie.addEventListener('input', () => { if (options.libre) options.libre(saisie.value); montrer(); });
  if (options.minimum === 0) saisie.addEventListener('focus', montrer);
  saisie.addEventListener('blur', fermer);
  saisie.addEventListener('keydown', ev => {
    if (ev.key === 'Escape') { fermer(); return; }
    if (liste.hidden) { if (ev.key === 'ArrowDown') { ev.preventDefault(); montrer(); } return; }
    if (ev.key === 'ArrowDown' || ev.key === 'ArrowUp') { ev.preventDefault(); if (trouves.length) activer((actif + (ev.key === 'ArrowDown' ? 1 : trouves.length - 1)) % trouves.length); } else if (ev.key === 'Enter' && actif >= 0) { ev.preventDefault(); prendre(actif); }
  });
  return el('div', { class: 'champ', 'data-tuto': options.tuto || null }, el('label', { for: id }, libelle), options.aide ? el('span', { class: 'aide', id: id + 'a' }, options.aide) : null, el('div', { class: 'chercheur' }, saisie, liste));
}

// ——— RG-27 : choisir l'acheteur remplit le reste ———
const acheteurChoisi = () => (etat.achat.acheteurId ? AJ.ref.acheteur(etat.achat.acheteurId) : null);
/* Une valeur saisie par l'agent n'est jamais remplacée : seules les zones vides, ou remplies ici auparavant, changent. */
function preremplir(valeurs) {
  const a = etat.achat; a.auto = a.auto || {};
  for (const [k, x] of Object.entries(valeurs)) if (!a[k] || a[k] === a.auto[k]) { a[k] = x || ''; a.auto[k] = x || ''; }
}
function choisirAcheteur(id) {
  const x = AJ.ref.acheteur(id), a = etat.achat; if (!x) return null;
  Object.assign(a, { acheteurId: id, commune: x.nom, adresse: x.adresse, siret: x.siret, genre: x.genre, comptable: '' });
  preremplir({ courriel: x.mail, contact: x.tel ? (x.type === 'commune' ? 'Mairie, ' : '') + x.tel : '', tribunal: x.tribunal || '', comptable: x.comptables && x.comptables.length === 1 ? x.comptables[0].nom : '', lieuInsee: x.insee, lieuCommune: x.insee ? x.commune : '' });
  etat.enregistre = false; return x;
}
function oublierAcheteur() {
  const a = etat.achat; for (const k of ['acheteurId', 'commune', 'adresse', 'siret', 'genre', 'comptable']) a[k] = '';
  for (const [k, x] of Object.entries(a.auto || {})) if (a[k] === x) a[k] = '';
}
function rechercheAcheteur(apres, options = {}) {
  return chercheur(options.libelle || 'Quelle collectivité achète ?', { cle: 'commune', tuto: 'acheteur', vider: true, exemple: 'Nom ou code postal', aide: options.aide, rien: 'Rien trouvé. Vérifiez le nom, ou cherchez par code postal.', chercher: t => AJ.ref.chercherAcheteur(t), choisir: x => { choisirAcheteur(x.id); annoncer(x.nom + ' : adresse, SIRET et tribunal sont remplis.'); apres(); } });
}
const contactsDe = s => (s ? [s.nom.replace(/'/g, '’'), el('br'), [s.voie, [s.cp, s.ville].filter(Boolean).join(' ')].filter(Boolean).join(', '), s.tel ? [el('br'), s.tel] : null, s.mail ? [el('br'), s.mail] : null] : ['Non indiqué par la source']);
function carteAcheteur(apres) {
  const x = acheteurChoisi(); if (!x) return null;
  const lignes = [['Adresse', x.adresse || el('mark', {}, 'à compléter')], ['SIRET', x.siret ? AJ.ref.ecrireSiret(x.siret) : el('mark', {}, 'à compléter')], ['Téléphone', x.tel], ['Courriel', x.mail]].filter(l => l[1]);
  const autres = [x.type === 'commune' && x.ccas ? el('button', { type: 'button', class: 'lien', onclick: () => { choisirAcheteur(x.ccas); apres(); } }, 'Achat pour le CCAS') : null, x.type === 'ccas' ? el('button', { type: 'button', class: 'lien', onclick: () => { choisirAcheteur('c' + x.insee); apres(); } }, 'Achat pour la commune') : null];
  return el('section', { class: 'acheteur', 'data-tuto': 'acheteur', 'data-cle': 'commune' }, el('strong', {}, x.nom), el('button', { type: 'button', class: 'lien', onclick: () => { oublierAcheteur(); apres(); const c = $('contenu').querySelector('[data-cle=commune]'); if (c) c.focus(); } }, 'Changer'),
    el('p', { class: 'meta' }, [x.type === 'commune' ? nombre(x.population) + ' habitants' : x.natureNom + (x.membres ? ', ' + x.membres + ' communes membres' : ''), x.departement].filter(Boolean).join(', ')),
    el('dl', {}, lignes.map(([k, t]) => [el('dt', {}, k), el('dd', {}, t)])), autres.some(Boolean) ? el('p', {}, autres) : null,
    el('details', {}, el('summary', {}, 'Les interlocuteurs'), el('dl', {}, el('dt', {}, 'Contrôle des actes'), el('dd', {}, contactsDe(x.prefecture)), el('dt', {}, 'Tribunal'), el('dd', {}, contactsDe(x.serviceTribunal)), el('dt', {}, x.comptables && x.comptables.length > 1 ? 'Comptables du secteur' : 'Comptable'), el('dd', {}, x.comptables && x.comptables.length ? x.comptables.map((s, i) => [i ? [el('br'), el('br')] : null, contactsDe(s)]) : 'Non indiqué par la source'), el('dt', {}, 'Patrimoine protégé'), el('dd', {}, contactsDe(x.patrimoine))),
      el('p', { class: 'meta' }, 'Sources : Insee, annuaire du service public et base nationale sur l’intercommunalité, lus le ' + dateRef() + '.')));
}

// ——— RG-28 : la compétence est-elle confiée à un autre ? ———
function avisCompetence() {
  const a = etat.achat, x = acheteurChoisi(); if (!x || x.type !== 'commune' || !a.famille) return null;
  const r = AJ.ref.competencesConfiees(x.insee, a.famille); if (!r.length) return null;
  const parGroupe = new Map(); for (const { groupement: g, competence: c } of r) parGroupe.set(g.id, { g, c: (parGroupe.get(g.id) || { c: [] }).c.concat(c) });
  const partiel = r.every(x => x.competence.interet || x.groupement.carte || x.groupement.par);
  return el('div', { class: partiel ? 'info' : 'message', 'data-tuto': 'competence' }, el('p', {}, el('strong', {}, 'Est-ce bien à la commune d’acheter ?'), ' Quand une compétence est transférée, le groupement agit à la place de la commune. ', refBouton('L. 5211-17')),
    el('ul', {}, [...parGroupe.values()].map(({ g, c }) => el('li', {}, el('strong', {}, g.nom), g.par ? ' (par ' + g.par + ')' : '', ' : ', c.map(k => k.nom.replace(/'/g, '’').replace(/\s*\(.*$/, '') + (k.interet ? ', seulement pour ce qui est « d’intérêt communautaire »' : '')).join(' ; '), g.carte ? ['. Syndicat « à la carte » : la commune n’a peut-être pas tout transféré. ', refBouton('L. 5212-16')] : '.'))),
    el('p', {}, 'Vérifiez dans les statuts ou par un appel. Source : base nationale sur l’intercommunalité, ' + dateRef() + '.'));
}

// ——— RG-30 : code européen ———
function choixCPV() {
  const a = etat.achat, zone = el('div', { 'data-cle': 'cpv', 'data-tuto': 'cpv' });
  const poser = x => { a.cpv = x.code; a.cpvNom = x.nom; etat.enregistre = false; dessiner(); majFeuille(); };
  const dessiner = () => {
    const l = AJ.ref.chercherCPV(a.objet || '', { nature: a.nature, max: 4 }), choisi = a.cpv && !l.some(x => x.code === a.cpv) ? [{ code: a.cpv, nom: a.cpvNom || AJ.ref.libelleCPV(a.cpv) }] : [];
    vider(zone).append(el('span', { class: 'etiquette' }, 'Code européen de l’achat'), el('span', { class: 'aide' }, 'Il classe l’achat. Il sert pour l’avis publié et les données à publier. ', choisi.length || l.length ? 'Choisissez le plus proche :' : 'Cherchez-le avec un mot simple.'),
      el('div', { class: 'puces' }, choisi.concat(l).map(x => el('button', { type: 'button', class: 'puce', 'aria-pressed': String(x.code === a.cpv), onclick: () => (x.code === a.cpv ? poser({ code: '', nom: '' }) : poser(x)) }, x.nom, ' ', el('small', {}, x.code)))),
      chercheur('Chercher un autre code', { vider: true, exemple: 'Mot ou numéro', chercher: t => AJ.ref.chercherCPV(t, { frappe: true }).map(x => ({ ...x, detail: x.code })), choisir: poser }));
  };
  dessiner(); zone.actualiser = dessiner; return zone;
}

// ——— RG-31, RG-32 : ce que les autres ont payé ———
function motsUtiles(objet) {
  const x = acheteurChoisi(), ici = new Set(AJ.ref.plier(x ? x.commune || x.court : '').split(' '));
  const garder = new Set(AJ.ref.motsDe(objet).filter(m => !AJ.ref.TROP_LARGES.has(m) && !ici.has(m)));
  // Les mots gardent leurs accents : l'agent doit reconnaître ce qu'il a écrit.
  return [...new Set(objet.toLowerCase().split(/[^\p{L}\d]+/u).filter(m => garder.has(AJ.ref.plier(m))))].slice(0, 3);
}
/* Deux façons de lire la même liste : par ressemblance du besoin, dans toute la France, ou par distance. */
function choixTri(cle, x, apres) {
  if (!x || x.lat == null) return el('p', { class: 'meta' }, 'Les plus ressemblants d’abord, dans toute la France.');
  const a = etat.achat, actuel = a[cle] || 'besoin';
  return el('div', { class: 'tri', role: 'group', 'aria-label': 'Ordre de la liste', 'data-tri': cle }, [['besoin', 'Les plus ressemblants'], ['distance', 'Les plus proches']].map(([k, t]) => el('button', { type: 'button', class: 'puce', 'aria-pressed': String(k === actuel), onclick: () => { a[cle] = k; apres(); const b = $('contenu').querySelector('[data-tri=' + cle + '] [aria-pressed=true]'); if (b) b.focus(); } }, t)), el('p', { class: 'meta' }, actuel === 'besoin' ? 'Dans toute la France, selon les mots de l’objet, le code d’achat et la taille de la collectivité.' : 'Les plus près de la collectivité, même si l’achat ressemble moins.'));
}
function blocComparables(apres) {
  const a = etat.achat, sortie = el('div', { 'aria-live': 'polite' }), id = 'mots-comparables', saisie = el('input', { type: 'text', id, value: a.motsComparables || motsUtiles(a.objet || '').join(' '), 'aria-describedby': id + 'a' });
  const chercher = () => {
    const x = acheteurChoisi(), mots = saisie.value.trim(); const tri = a.triAchats || 'besoin'; let r = AJ.ref.comparables({ mots, objet: a.objet, cpv: a.cpv, acheteur: x, tri, max: a.plusDAchats ? 30 : 5 }), elargi = '';
    vider(sortie); if (!mots) return;
    if (!r.total) for (const m of mots.split(/\s+/)) { const y = AJ.ref.comparables({ mots: m, objet: a.objet, cpv: a.cpv, acheteur: x, tri, max: 5 }); if (y.total && (!r.total || y.total < r.total)) { r = y; elargi = m; } }
    if (!r.total) { sortie.append(el('p', { class: 'info' }, 'Aucun achat publié avec ces mots. Essayez un mot plus courant.')); return; }
    const e = n => AJ.trames.euros(Math.round(n / 100) * 100);
    sortie.append(el('p', {}, elargi ? 'Rien avec tous ces mots. Avec « ' + elargi + ' » : ' : '', el('strong', {}, nombre(r.total) + (r.total > 1 ? ' achats publiés' : ' achat publié')), ' en France depuis janvier ' + ETAT_REF.marchesDu.slice(0, 4) + '.'));
    if (r.stats) sortie.append(el('dl', { class: 'reperes' }, el('div', {}, el('dt', {}, 'Un quart a coûté moins de'), el('dd', {}, e(r.stats.bas))), el('div', { class: 'milieu' }, el('dt', {}, 'La moitié, moins de'), el('dd', {}, e(r.stats.milieu))), el('div', {}, el('dt', {}, 'Un quart a coûté plus de'), el('dd', {}, e(r.stats.haut)))), r.stats.offres ? el('p', { class: 'meta' }, 'En général, ' + nombre(Math.round(r.stats.offres)) + (r.stats.offres >= 2 ? ' offres reçues.' : ' offre reçue.')) : null);
    if (r.liste.length > 1) sortie.append(choixTri('triAchats', x, chercher));
    sortie.append(el('ul', { class: 'achats' }, r.liste.map(k => el('li', {}, el('b', {}, AJ.trames.euros(k.montant), k.autres ? el('small', {}, k.autres > 1 ? 'et ' + k.autres + ' autres lots' : 'et un autre lot') : null), el('span', { class: 'objet' }, k.objet), el('span', { class: 'meta' }, [(k.acheteur ? k.acheteur.court.replace(/'/g, '’') : 'Acheteur inconnu') + (k.km ? ' à ' + nombre(k.km) + ' km' : ''), AJ.trames.dateFr(k.date), k.offres ? k.offres + (k.offres > 1 ? ' offres' : ' offre') : '', ...k.raisons].filter(Boolean).join(', ') + (k.acheteur && k.acheteur.tel ? '. Tél. ' + k.acheteur.tel : '')),
      el('button', { type: 'button', class: 'lien', onclick: ev => { const t = 'Achat comparable publié : ' + (k.acheteur ? k.acheteur.nom : '') + ', ' + AJ.trames.dateFr(k.date) + ', ' + AJ.trames.euros(k.montant) + ' HT, « ' + k.objet + ' ».'; if (!(a.justification || '').includes(t)) a.justification = [a.justification, t].filter(Boolean).join('\n'); etat.enregistre = false; ev.target.textContent = 'Gardé dans l’estimation'; ev.target.disabled = true; apres(); } }, 'Garder comme repère')))));
    sortie.append(el('p', {}, r.total > 5 && !a.plusDAchats && !elargi ? el('button', { type: 'button', class: 'lien', onclick: () => { a.plusDAchats = true; chercher(); } }, 'En voir plus') : null), el('p', { class: 'meta' }, 'Montants hors taxes déclarés par les acheteurs, sans contrôle par l’outil. Les quantités ne sont pas publiées : lisez l’objet avant de comparer. Accords-cadres exclus. Source : data.gouv.fr, lu le ' + dateRef() + '.'));
  };
  const plusTard = differer(chercher, 250);
  saisie.addEventListener('input', () => { a.motsComparables = saisie.value; a.plusDAchats = false; plusTard(); });
  const bloc = el('section', { 'data-tuto': 'comparables' }, el('h3', {}, 'Combien les autres ont-ils payé ?'), el('p', {}, 'Voici de vrais achats publiés par des communes et des groupements. Rien n’interdit de les appeler pour en parler. ', refBouton('R. 2111-1')), el('div', { class: 'champ' }, el('label', { for: id }, 'Mots cherchés'), saisie), sortie);
  bloc.actualiser = () => { if (!a.motsComparables) saisie.value = motsUtiles(a.objet || '').join(' '); chercher(); };
  return bloc;
}
function avisDejaAchete() {
  const a = etat.achat, x = acheteurChoisi(); if (!x || !a.cpv || !a.date) return null;
  const depuis = String(Number(a.date.slice(0, 4)) - 1) + a.date.slice(4), vus = achatsLies().flatMap(g => g.achats), r = AJ.ref.dejaAchetes(x, a.cpv, depuis).filter(k => !vus.some(v => v.date === k.date && v.montant === k.montant)); if (!r.length) return null;
  return el('div', { class: 'info' }, el('p', {}, el('strong', {}, r.length > 1 ? r.length + ' achats de la même famille déjà publiés depuis un an.' : 'Un achat de la même famille déjà publié depuis un an.'), ' S’ils répondent au même besoin ou à la même opération, ajoutez-les dans « Achats liés ». ', refBouton('R. 2121-4')), el('ul', {}, r.slice(0, 5).map(k => el('li', {}, AJ.trames.euros(k.montant) + ', ' + AJ.trames.dateFr(k.date) + ' : ' + k.objet))));
}

// ——— La règle graduée : où tombe le montant ———
const ECHELLE = [Math.log10(5000), Math.log10(20000000)], placer = m => Math.min(100, Math.max(0, (Math.log10(Math.max(1, m)) - ECHELLE[0]) / (ECHELLE[1] - ECHELLE[0]) * 100));
function regleGraduee({ glisser } = {}) {
  const piste = el('div', { class: 'piste', 'aria-hidden': 'true' }), etiquette = el('b'), aiguille = el('i'), curseur = el('div', { class: 'curseur', 'aria-hidden': 'true' }, etiquette, aiguille), e = AJ.trames.euros;
  const n = el('div', { class: 'regle' + (glisser ? ' vive' : ''), 'data-tuto': 'regle' }, curseur, piste); let cle = '';
  piste.style.marginTop = '0'; curseur.style.marginTop = '3.4rem';
  n.maj = ({ nature, date, cas, montant }) => {
    const s = AJ.seuils.seuilDispense(nature, date, cas), f = AJ.seuils.demarche({ nature, montant: 1e9, date, cas }).formalise; n.hidden = !s || !f; if (n.hidden) return;
    if (cle !== s.montant + '/' + f) {
      cle = s.montant + '/' + f; const p1 = placer(s.montant), p2 = placer(f), zone = (g, l, c, t, d) => { const z = el('div', { class: 'zone ' + c }, t, el('small', {}, d)); z.style.left = g + '%'; z.style.width = l + '%'; return z; };
      vider(piste).append(zone(0, p1, 'devis', 'Des devis suffisent', 'sous ' + e(s.montant)), zone(p1, p2 - p1, 'consultation', 'Consultation', 'dès ' + e(s.montant)), zone(p2, 100 - p2, 'formalisee', 'Formalisée', 'dès ' + e(f)));
      for (let d = 3; d < 8; d++) for (let k = 1; k < 10; k++) { const m = k * 10 ** d; if (m > 5000 && m < 2e7) { const t = el('span', { class: 'trait' + (k === 1 ? ' long' : '') }); t.style.left = placer(m) + '%'; piste.append(t); } }
    }
    curseur.hidden = !(montant > 0); n.style.setProperty('--p', placer(montant || 0) + '%'); etiquette.textContent = e(montant || 0);
  };
  return n;
}

/* Achat juste — parcours « Comparer » : importer, contrôler les pièces, relire et masquer (RG-06 à RG-09, RG-12, RG-13, RG-20, RG-23). */
'use strict';

function nouvelleComparaison() { return { liens: '', liensNote: '', entreprises: [], constats: {}, choix: '', raisons: '', motifs: {}, verifications: [], critere: 0, document: null, date: aujourdhui() }; }
const comp = () => { if (!etat.comp.entreprises) etat.comp = nouvelleComparaison(); return etat.comp; };
const nomEntreprise = e => e.nom || 'Entreprise ' + e.code;
const criteresAnnonces = () => { const a = etat.achat; if (!Array.isArray(a.criteres) || !a.criteres.length) a.criteres = criteresParDefaut(a); return AJ.trames.criteres(a); };

// ——— Étape 1 : importer ———
function ecranImport(m) {
  const c = comp(), a = etat.achat, liste = el('div'), avis = el('div', { role: 'status' });
  const choixTravail = el('input', { type: 'file', id: 'f-travail', accept: '.json', class: 'cache', onchange: ev => { ouvrirTravail(ev.target.files[0]); ev.target.value = ''; } });
  m.append(el('h1', {}, 'Importer les offres'), el('p', { class: 'chapo' }, 'Déposez-les toutes en une fois. Rien ne quitte l’ordinateur.'),
    a.objet ? el('p', { class: 'info' }, 'Achat : ' + a.objet + '. Critères annoncés : ' + criteresAnnonces().map(x => x.nom).join(', ') + '.')
      : el('div', { class: 'info' }, el('p', {}, 'Achat préparé avec l’outil ? Rouvrir le fichier de travail fait revenir les critères annoncés.'), el('label', { for: 'f-travail', class: 'lien', tabindex: '0', onkeydown: ev => { if (ev.key === 'Enter') choixTravail.click(); } }, 'Ouvrir le fichier de travail'), choixTravail, champ(a, 'objet', 'Ou indiquez l’objet de l’achat')),
    el('h2', {}, 'Avant d’ouvrir les offres'), boutonsRadio(c, 'liens', 'Existe-t-il un lien avec une entreprise qui a répondu ?', [['Aucun lien déclaré par la personne qui analyse les offres.', 'Non'], ['lien', 'Oui, ou doute']], () => afficherEtape(false)));
  if (c.liens === 'lien') m.append(el('div', { class: 'message' }, el('p', {}, 'Parlez-en avant d’aller plus loin : une autre personne doit sans doute analyser les offres. ', refBouton('L. 2141-10'), ' ', refBouton('432-12')), petiteCommune(), champ(c, 'liensNote', 'Ce qui a été décidé, et par qui', { exemple: AJ.exemples.CHOIX.liensNote, apres: () => { zone.hidden = !c.liensNote.trim(); } })));
  const zone = zoneDepot(avis, () => afficherEtape(false));
  zone.hidden = !c.liens || (c.liens === 'lien' && !c.liensNote.trim());
  m.append(zone, avis, liste);
  if (c.entreprises.length) liste.append(el('h2', {}, c.entreprises.length > 1 ? c.entreprises.length + ' entreprises' : 'Une entreprise'), el('p', {}, 'Vérifiez le nom de chacune : c’est lui que l’outil cherchera pour le masquer.'), el('div', { class: 'colonnes' }, c.entreprises.map(carteEntreprise)));
  textesDeLEtape(['L. 2132-1', 'L. 2141-10', '432-12', '432-14', 'L. 311-6']);
}
// Population municipale publiée par l'Insee ; le texte officiel dit dans quels cas l'exception joue.
function petiteCommune() { const x = acheteurChoisi(); return x && x.type === 'commune' && x.population <= AJ.regles.n('habitants') ? el('p', {}, 'La commune compte ' + nombre(x.population) + ' habitants. L’article 432-12 prévoit des exceptions limitées pour les communes de 3 500 habitants au plus : faites-les vérifier avant de vous en servir.') : null; }
function zoneDepot(avis, fini) {
  const entree = el('input', { type: 'file', id: 'f-offres', multiple: true, accept: '.zip,.pdf,.docx,.txt,.md,.csv,.jpg,.jpeg,.png,.tif,.tiff' });
  const recevoir = async fichiers => {
    if (!fichiers.length) return;
    entree.disabled = true;
    const r = await importerFichiers([...fichiers], t => { vider(avis).append(el('p', { class: 'info' }, t)); });
    ajouterEntreprises(r.recus); fini();
    if (r.refus.length) { const x = erreur('E-ZIP-01', 'Ces fichiers n’ont pas pu être ouverts : ' + r.refus.join(', ') + '. Demandez un nouvel envoi ou ouvrez-les vous-même.'); $('contenu').querySelector('.depot').after(x); }
  };
  entree.addEventListener('change', () => recevoir(entree.files));
  const z = el('div', { class: 'depot', 'data-tuto': 'depot' }, el('label', { for: 'f-offres', class: 'etiquette' }, 'Offres reçues'), el('span', { class: 'aide' }, 'Un fichier ZIP par entreprise, ou un seul document par entreprise. Glissez-les ici ou choisissez-les.'), entree);
  z.addEventListener('dragover', ev => { ev.preventDefault(); z.classList.add('survol'); });
  z.addEventListener('dragleave', () => z.classList.remove('survol'));
  z.addEventListener('drop', ev => { ev.preventDefault(); z.classList.remove('survol'); recevoir(ev.dataTransfer.files); });
  return z;
}
function ajouterEntreprises(recus) {
  const c = comp();
  for (const r of recus) {
    const code = AJ.masquage.code(c.entreprises.length);
    c.entreprises.push({ code, nom: r.nom, siret: siretDans(r.documents), source: r.source, prix: null, prixTexte: '', pieces: {}, explications: '', ajouts: [], decisions: {}, documents: r.documents.map((d, i) => ({ ...d, alias: code + '-' + (i + 1), passages: [], restes: [], masque: [], relu: false })) });
  }
  analyserTout();
}
// RG-34 : un SIRET n'est repris que si sa clé de contrôle est juste et s'il n'est pas celui de l'acheteur.
function siretDans(documents) {
  const ici = String(etat.achat.siret || '').replace(/\D/g, '');
  for (const d of documents) for (const t of d.pages) for (const x of t.match(/(?<!\d)\d{3}[ .\u00a0]?\d{3}[ .\u00a0]?\d{3}[ .\u00a0]?\d{5}(?!\d)/g) || []) { const n = x.replace(/\D/g, ''); if (n !== ici && AJ.ref.siretValide(n)) return n; }
  return '';
}
function zoneSiret(e) {
  const avis = el('div'), maj = () => { const n = String(e.siret || '').replace(/\D/g, ''); vider(avis); if (!n) return; avis.append(AJ.ref.siretValide(n) ? el('p', { class: 'meta' }, el('a', { href: 'https://annuaire-entreprises.data.gouv.fr/entreprise/' + n.slice(0, 9), target: '_blank', rel: 'noopener noreferrer' }, 'Vérifier cette entreprise sur l’annuaire officiel'), ' (ouvre Internet)') : el('p', { class: 'aide ko' }, 'Ce numéro n’est pas un SIRET valide : vérifiez les 14 chiffres.')); };
  maj(); return el('div', {}, champ(e, 'siret', 'SIRET', { exemple: AJ.exemples.OFFRE.siret, aide: 'Repris de l’offre s’il y figure.', apres: maj }), avis);
}
function carteEntreprise(e) {
  const c = comp();
  return el('section', { class: 'carte' }, el('h3', {}, 'Entreprise ' + e.code), champ(e, 'nom', 'Nom de l’entreprise', { exemple: AJ.exemples.OFFRE.nom, apres: () => { analyserTout(); } }), zoneSiret(e), el('ul', { class: 'liste-simple' }, e.documents.map(d => el('li', {}, el('strong', {}, d.nom), el('br'), el('span', { class: 'etat ' + (d.etat === 'lu' ? 'ok' : 'ko') }, MESSAGES_DOC[d.etat]), d.etat === 'lu' && !d.sansPages ? ', ' + d.nbPages + (d.nbPages > 1 ? ' pages' : ' page') : '', d.etat === 'lu' && d.pagesVides.length ? el('span', { class: 'etat ko' }, '. Sans texte : page ' + d.pagesVides.join(', ')) : ''))),
    el('button', { type: 'button', class: 'lien', onclick: () => { c.entreprises.splice(c.entreprises.indexOf(e), 1); afficherEtape(false); } }, 'Retirer cette entreprise'));
}

// ——— Repérage des noms et des prix ———
// La commune acheteuse reste lisible : c'est le lieu du chantier, connu de toutes les entreprises.
function lieuxDe(e) {
  const M = AJ.masquage, ici = M.plier((etat.achat.commune || '') + ' ' + (etat.achat.lieuCommune || '')), textes = e.documents.flatMap(d => d.pages);
  // Les villes repérées à leur forme, puis celles de la liste officielle dont le code postal est écrit dans l'offre.
  const parCode = textes.flatMap(t => { const p = ' ' + AJ.ref.plier(t) + ' '; return [...new Set(t.match(/(?<!\d)\d{5}(?!\d)/g) || [])].flatMap(AJ.ref.communesDuCP).filter(n => n.length > 3 && p.includes(' ' + AJ.ref.plier(n) + ' ')); });
  return [...new Set(textes.flatMap(M.villesDe).concat(parCode))].filter(v => !ici.includes(M.plier(v)));
}
const contexteMasquage = e => ({ noms: [e.nom], tousLesNoms: comp().entreprises.map(x => x.nom).filter(Boolean), ajouts: e.ajouts, lieux: e.lieux || (e.lieux = lieuxDe(e)) });
function analyserDocument(e, d) {
  const M = AJ.masquage, ctx = contexteMasquage(e);
  d.passages = d.pages.map(t => M.reperer(t, ctx).map(p => ({ ...p, etat: e.decisions[M.plier(p.valeur)] || p.etat })));
  e.table = e.table || M.nouvelleTable();
  d.masque = d.pages.map((t, i) => M.masquer(t, d.passages[i], e.table, e.code));
  d.restes = d.masque.flatMap((t, i) => M.resteAMasquer(t, ctx, d.passages[i].filter(p => p.etat !== 'masque')).map(p => ({ ...p, page: i + 1 })));
  d.aDecider = d.passages.flat().filter(p => p.etat === 'a-decider').length;
}
function analyserTout() { for (const e of comp().entreprises) { e.table = AJ.masquage.nouvelleTable(); for (const d of e.documents) { analyserDocument(e, d); d.relu = false; } } }

// ——— Étape 2 : pièces attendues ———
function piecesAttendues() {
  const a = etat.achat, exigees = AJ.trames.lignes(a.piecesExigees).map(nom => ({ nom, exigee: true }));
  const base = a.type === 'consultation' ? [{ nom: 'Tableau de prix rempli', exigee: true }, { nom: 'Cadre de réponse technique', exigee: true }, { nom: 'Déclaration sur l’honneur', exigee: true }] : [{ nom: 'Devis chiffré', exigee: true }];
  return base.concat(exigees, a.type === 'consultation' ? [] : [{ nom: 'Description des produits ou de la méthode', exigee: false }]);
}
const sansOffre = m => { if (comp().entreprises.length) return false; m.append(el('p', { class: 'info' }, 'Importez d’abord les offres.'), el('button', { type: 'button', class: 'bouton', onclick: () => allerA('comparer', 0) }, 'Importer les offres')); return true; };
function ecranPieces(m) {
  const c = comp(), a = etat.achat;
  m.append(el('h1', {}, 'Les pièces attendues'));
  textesDeLEtape(['L. 2152-1', 'L. 2152-2', 'R. 2152-1', 'R. 2152-2', 'R. 2144-2']);
  if (sansOffre(m)) return;
  const pieces = piecesAttendues(), avis = el('div', { 'aria-live': 'polite' });
  const maj = () => {
    const absentes = c.entreprises.flatMap(e => pieces.filter(p => p.exigee && e.pieces[p.nom] === 'absente').map(p => nomEntreprise(e) + ' : ' + p.nom));
    vider(avis); if (!absentes.length) return;
    avis.append(el('div', { class: 'message' }, el('strong', {}, 'Pièces exigées absentes'), el('ul', {}, absentes.map(x => el('li', {}, x))), a.type === 'consultation' ? el('p', {}, 'Vous pouvez demander à toutes les entreprises concernées de compléter, dans le même délai, sans modifier leur offre sur le fond. ', refBouton('R. 2152-2'), ' ', refBouton('R. 2144-2')) : el('p', {}, 'Demandez-les simplement à l’entreprise.'), el('p', {}, 'L’outil n’écarte personne : la décision vous appartient.')));
  };
  m.append(el('p', { class: 'chapo' }, 'Ouvrez chaque dossier et cochez ce que vous y trouvez.'), el('div', { class: 'tableau', 'data-tuto': 'pieces' }, el('table', {}, el('thead', {}, el('tr', {}, el('th', { scope: 'col' }, 'Pièce'), c.entreprises.map(e => el('th', { scope: 'col' }, nomEntreprise(e))))),
    el('tbody', {}, pieces.map(p => el('tr', {}, el('th', { scope: 'row' }, p.nom, el('br'), el('span', { class: 'meta' }, p.exigee ? 'Exigée' : 'Utile')), c.entreprises.map(e => { const s = el('select', { 'aria-label': p.nom + ', ' + nomEntreprise(e), onchange: () => { e.pieces[p.nom] = s.value; maj(); } }, [['', 'À vérifier'], ['presente', 'Présente'], ['absente', 'Absente']].map(([x, t]) => el('option', { value: x }, t))); s.value = e.pieces[p.nom] || ''; return el('td', {}, s); })))))), avis);
  maj();
}

// ——— Étape 3 : relire et masquer ———
const documentsLus = () => comp().entreprises.flatMap(e => e.documents.filter(d => d.pages.length).map(d => ({ e, d })));
function ecranMasquage(m) {
  const c = comp();
  m.append(el('h1', {}, 'Masquer les noms et les prix'));
  textesDeLEtape(['L. 2132-1', 'L. 311-6']);
  if (sansOffre(m)) return;
  const tous = documentsLus();
  m.append(el('p', { class: 'chapo' }, 'Utile seulement si vous voulez l’aide d’une IA.'), el('p', {}, el('button', { type: 'button', class: 'lien', onclick: () => allerA('comparer', 3) }, 'Passer cette étape et comparer sans IA')));
  if (!tous.length) { m.append(el('p', { class: 'message' }, 'Aucun document n’a de texte lisible. Lisez les offres vous-même.')); return; }
  if (!tous.some(x => x.d === c.document)) c.document = tous[0].d;
  const nav = el('nav', { class: 'documents', 'aria-label': 'Documents à relire' }), vue = el('div'), faits = el('p', { role: 'status', class: 'meta' });
  const dessiner = () => {
    faits.textContent = tous.filter(x => x.d.relu).length + ' sur ' + tous.length + ' relus';
    vider(nav).append(...tous.map(({ e, d }) => el('button', { type: 'button', 'aria-current': d === c.document ? 'true' : null, onclick: () => { c.document = d; dessiner(); } }, 'Entreprise ' + e.code + ' : ' + d.nom, el('br'), el('span', { class: 'etat ' + (d.relu ? 'ok' : '') }, d.relu ? 'Relu' : 'À relire'))));
    vider(vue).append(...vueMasquage(tous.find(x => x.d === c.document), dessiner));
  };
  m.append(el('div', { class: 'relecture' }, el('div', {}, faits, nav), vue));
  dessiner();
}
function vueMasquage({ e, d }, dessiner) {
  const M = AJ.masquage, changer = () => { analyserDocument(e, d); for (const x of e.documents) if (x !== d) { const avant = x.masque.join('\u0000'); analyserDocument(e, x); if (x.masque.join('\u0000') !== avant) x.relu = false; } d.relu = false; dessiner(); };
  const decider = (valeur, etatVoulu) => { e.decisions[M.plier(valeur)] = etatVoulu; changer(); };
  const pages = el('div', { 'data-tuto': 'masquage' }, d.pages.map((t, i) => pageMasquee(t, d.passages[i], d.sansPages ? '' : 'Page ' + (i + 1), decider)));
  const masquerSelection = () => { const s = String(window.getSelection()).trim(); if (s.replace(/[^\p{L}\d]/gu, '').length < 2) { annoncer('Sélectionnez d’abord un mot ou une phrase dans la page.'); return; } e.ajouts.push(s); delete e.decisions[M.plier(s)]; changer(); };
  const refs = [...new Set(d.passages.flat().filter(p => p.etat === 'a-decider').map(p => p.valeur))], bloque = d.aDecider > 0 || d.restes.length > 0;
  return [el('p', {}, 'En foncé : ce qui sera masqué. Cliquez sur un passage pour le garder ou le masquer. Le choix vaut pour toute l’offre.'),
    refs.length ? el('div', { class: 'message' }, el('p', {}, 'À décider : ces mots peuvent permettre de reconnaître l’entreprise. ' + refs.join(', ') + '.'), el('div', { class: 'actions' }, el('button', { type: 'button', class: 'second', onclick: () => { refs.forEach(r => { e.decisions[M.plier(r)] = 'masque'; }); changer(); } }, 'Les masquer'), el('button', { type: 'button', class: 'second', onclick: () => { refs.forEach(r => { e.decisions[M.plier(r)] = 'garde'; }); changer(); } }, 'Les garder'))) : null,
    d.restes.length ? el('div', { class: 'message', role: 'alert' }, 'Il reste peut-être un nom ou un prix : ' + d.restes.map(r => r.valeur).join(', ') + '. Sélectionnez-le et masquez-le.') : null,
    el('div', { class: 'barre-relecture' }, el('button', { type: 'button', class: 'second', onclick: masquerSelection }, 'Masquer la sélection'), caseACocher('Document relu en entier', d.relu, x => { d.relu = x; dessiner(); }, { disabled: bloque, id: 'relu', 'data-tuto': 'relu' })), pages].filter(Boolean);
}
function pageMasquee(texte, passages, titre, decider) {
  const morceaux = []; let i = 0;
  for (const p of passages) {
    morceaux.push(texte.slice(i, p.d));
    morceaux.push(el('button', { type: 'button', class: 'passage ' + p.etat, title: AJ.masquage.GENRES[p.genre] + (p.etat === 'masque' ? ' : masqué. Cliquer pour garder.' : ' : visible. Cliquer pour masquer.'), 'aria-pressed': String(p.etat === 'masque'), onclick: () => decider(p.valeur, p.etat === 'masque' ? 'garde' : 'masque') }, p.valeur));
    i = p.f;
  }
  morceaux.push(texte.slice(i));
  return el('section', { class: 'page' }, titre ? el('h3', {}, titre) : null, morceaux);
}

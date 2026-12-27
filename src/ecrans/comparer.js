/* Achat juste — parcours « Comparer » : importer, contrôler les pièces, relire et masquer (RG-06 à RG-09, RG-12, RG-13, RG-20, RG-23, RG-79 à RG-86). */
'use strict';

function nouvelleComparaison() { return { liens: '', liensNote: '', entreprises: [], suivante: 0, reference: Array.from(crypto.getRandomValues(new Uint8Array(6)), x => 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[x % 32]).join(''), constats: {}, choix: '', raisons: '', motifs: {}, verifications: [], suites: {}, suitesIA: [], critere: 0, document: null, date: aujourdhui() }; }
const comp = () => { if (!etat.comp.entreprises) etat.comp = nouvelleComparaison(); return etat.comp; };
const nomEntreprise = e => e.nom || 'Entreprise ' + e.code;
const criteresAnnonces = () => { const a = etat.achat; if (!Array.isArray(a.criteres) || !a.criteres.length) a.criteres = criteresParDefaut(a); return AJ.trames.criteres(a); };

// ——— Étape 1 : importer ———
function ecranImport(m) {
  const c = comp(), a = etat.achat, liste = el('div'), avis = el('div', { role: 'status' });
  const choixTravail = el('input', { type: 'file', id: 'f-travail', accept: '.json', class: 'cache', onchange: ev => { ouvrirTravail(ev.target.files[0]); ev.target.value = ''; } });
  mettre(m, el('h1', {}, 'Importer les offres'), el('p', { class: 'chapo' }, 'Toutes en une fois. Rien ne quitte l’ordinateur.'),
    a.objet ? el('p', { class: 'info' }, 'Achat : ' + a.objet + '. Critères annoncés : ' + criteresAnnonces().map(x => x.nom).join(', ') + '.')
      : el('div', { class: 'info' }, el('p', {}, 'Achat préparé avec l’outil ? Rouvrir le fichier de travail fait revenir les critères annoncés.'), el('label', { for: 'f-travail', class: 'lien', tabindex: '0', onkeydown: ev => { if (ev.key === 'Enter') choixTravail.click(); } }, 'Ouvrir le fichier de travail'), choixTravail, champ(a, 'objet', 'Ou indiquez l’objet de l’achat')),
    c.entreprises.length ? null : el('p', { class: 'meta' }, 'Une comparaison déjà commencée ? ', el('label', { for: 'f-travail', class: 'lien', tabindex: '0', onkeydown: ev => { if (ev.key === 'Enter') choixTravail.click(); } }, 'Rouvrir le fichier « Comparaison »'), a.objet ? choixTravail : null),
    el('h2', {}, 'Avant d’ouvrir les offres'), boutonsRadio(c, 'liens', 'Existe-t-il un lien avec une entreprise qui a répondu ?', [['Aucun lien déclaré par la personne qui analyse les offres.', 'Non'], ['lien', 'Oui, ou doute']], () => afficherEtape(false)));
  if (c.liens === 'lien') m.append(el('div', { class: 'message' }, el('p', {}, 'Parlez-en avant d’aller plus loin : une autre personne doit sans doute analyser les offres. ', refBouton('L. 2141-10'), ' ', refBouton('432-12')), petiteCommune(), champ(c, 'liensNote', 'Ce qui a été décidé, et par qui', { exemple: AJ.exemples.CHOIX.liensNote, apres: () => { zone.hidden = !c.liensNote.trim(); } })));
  const zone = zoneDepot(avis, () => afficherEtape(false));
  zone.hidden = !c.liens || (c.liens === 'lien' && !c.liensNote.trim());
  m.append(zone, avis, liste);
  if (c.entreprises.length) mettre(liste, el('h2', {}, c.entreprises.length > 1 ? c.entreprises.length + ' entreprises' : 'Une entreprise'), el('p', {}, 'Vérifiez le nom de chacune : c’est lui que l’outil cherchera pour le masquer.'), avisDoublons(), el('div', { class: 'colonnes' }, c.entreprises.map(carteEntreprise)), barreEnregistrer());
  textesDeLEtape(['L. 2132-1', 'L. 2141-10', '432-12', '432-14', 'L. 311-6']);
}
// Population municipale publiée par l'Insee ; le texte officiel dit dans quels cas l'exception joue.
function petiteCommune() { const x = acheteurChoisi(); return x && x.type === 'commune' && x.population <= AJ.regles.n('habitants') ? el('p', {}, 'La commune compte ' + nombre(x.population) + ' habitants. L’article 432-12 prévoit des exceptions limitées pour les communes de 3 500 habitants au plus : faites-les vérifier avant de vous en servir.') : null; }
function zoneDepot(avis, fini) {
  const entree = el('input', { type: 'file', id: 'f-offres', multiple: true, accept: '.zip,.pdf,.docx,.xlsx,.xlsm,.odt,.ods,.txt,.md,.csv,.jpg,.jpeg,.png,.tif,.tiff' });
  const recevoir = async fichiers => {
    if (!fichiers.length) return;
    entree.disabled = true; let r = { recus: [], refus: [] };
    try { r = await importerFichiers([...fichiers], t => { vider(avis).append(el('p', { class: 'info' }, t)); }); } catch (e) { console.warn('Import interrompu', e.message); r.refus.push('fichiers déposés'); }
    entree.disabled = false; entree.value = ''; ajouterEntreprises(r.recus); fini();
    if (r.refus.length) { const x = erreur('E-ZIP-01', 'Ces fichiers n’ont pas pu être ouverts : ' + r.refus.join(', ') + '. Demandez un nouvel envoi ou ouvrez-les vous-même.'); $('contenu').querySelector('.depot').after(x); }
  };
  entree.addEventListener('change', () => recevoir(entree.files));
  const z = el('div', { class: 'depot', 'data-tuto': 'depot' }, el('label', { for: 'f-offres', class: 'etiquette' }, 'Offres reçues'), el('span', { class: 'aide' }, 'Un ZIP ou un dossier par entreprise, un seul document par entreprise, ou un seul ZIP avec tous les plis. À glisser ici, ou à choisir. PDF, Word, Excel, LibreOffice et texte sont lus.'), entree);
  z.addEventListener('dragover', ev => { ev.preventDefault(); z.classList.add('survol'); });
  z.addEventListener('dragleave', () => z.classList.remove('survol'));
  z.addEventListener('drop', ev => { ev.preventDefault(); z.classList.remove('survol'); fichiersGlisses(ev.dataTransfer).then(recevoir, () => { vider(avis).append(erreur('E-ZIP-01', 'Ce dossier n’a pas pu être lu. Le compresser en ZIP, puis le déposer.')); }); });
  return z;
}
// RG-06 : une lettre donnée ne sert plus jamais à une autre entreprise, même après un retrait.
function ajouterEntreprise(nom, source, documents, groupes) {
  const c = comp(), M = AJ.masquage; c.suivante = Math.max(c.suivante || 0, ...c.entreprises.map(e => (e.code.length > 1 ? 26 : 0) + e.code.charCodeAt(e.code.length - 1) - 64)); const code = M.code(c.suivante++);
  const textes = documents.flatMap(d => d.pages), plie = M.plier(textes.join('\n')), dans = n => M.variantes(n).some(v => M.situer(plie, v)), trouve = M.nomsProbables(textes);
  // Le nom du fichier est gardé s'il figure dans l'offre ; sinon, celui que l'offre donne d'elle-même, à vérifier.
  const e = { code, nom: dans(nom) || !trouve.length ? nom : trouve[0], siret: siretDans(documents), source, prix: null, prixTexte: '', pieces: {}, explications: '', ajouts: [], laisses: [], decisions: {}, table: M.nouvelleTable(), groupes: groupes || [], documents: documents.map((d, i) => ({ ...d, alias: code + '-' + (i + 1), passages: [], restes: [], masque: [], relu: false })) };
  c.entreprises.push(e); return e;
}
function ajouterEntreprises(recus) { for (const r of recus) ajouterEntreprise(r.nom, r.source, r.documents, r.groupes); analyserTout(); }
function separer(e) {
  const c = comp(), n = c.entreprises.indexOf(e); c.entreprises.splice(n, 1); if (!c.entreprises.length && !Object.keys(c.constats).length) c.suivante = 0; // rien n'est encore sorti : on repart de la lettre A
  for (const g of e.groupes) ajouterEntreprise(nomDeFichier(g), e.source, nomsUniques(e.documents.filter(d => d.groupe === g).map(d => ({ ...d, groupe: '' }))));
  const seuls = e.documents.filter(d => !e.groupes.includes(d.groupe)); if (seuls.length) ajouterEntreprise('Fichiers hors dossier', e.source, nomsUniques(seuls));
  analyserTout(); afficherEtape(false); annoncer(e.groupes.length + ' entreprises séparées.');
}
function reunir(e, code) {
  const c = comp(), cible = c.entreprises.find(x => x.code === code); if (!cible) return;
  c.entreprises.splice(c.entreprises.indexOf(e), 1); const n = cible.documents.length;
  cible.documents = nomsUniques([...cible.documents, ...e.documents.map((d, i) => ({ ...d, chemin: d.chemin || d.nom, alias: cible.code + '-' + (n + i + 1), passages: [], masque: [], restes: [], relu: false }))]);
  if (!cible.siret) cible.siret = e.siret; analyserTout(); afficherEtape(false); annoncer('Documents rangés avec ' + nomEntreprise(cible) + '.');
}
// Deux offres au même nom ou au même SIRET : la même entreprise a peut-être répondu deux fois.
function avisDoublons() {
  const l = comp().entreprises, meme = l.flatMap((e, i) => l.slice(i + 1).filter(f => (e.siret && e.siret === f.siret) || AJ.masquage.plier(e.nom).trim() === AJ.masquage.plier(f.nom).trim()).map(f => 'Entreprises ' + e.code + ' et ' + f.code));
  return meme.length ? el('div', { class: 'message', role: 'status' }, el('strong', {}, 'Même entreprise ? '), meme.join(', ') + ' ont le même nom ou le même SIRET. Si c’est la même offre en plusieurs fichiers, les réunir ; si ce sont deux envois, vérifier lequel compte ; sinon, distinguer leurs noms.') : null;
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
/* Le nom saisi est-il vraiment dans l'offre ? S'il n'y est pas, il ne sera masqué nulle part : mieux vaut le dire tout de suite. */
function etatDuNom(e) {
  const M = AJ.masquage, textes = e.documents.flatMap(d => d.pages); if (!textes.length) return null;
  const plie = M.plier(textes.join('\n')), n = e.nom.trim() ? M.reperer(textes.join('\n'), { noms: [e.nom] }).filter(p => p.genre === 'entreprise').length : 0, autres = M.nomsProbables(textes).filter(x => M.plier(x) !== M.plier(e.nom) && !(n && M.variantes(e.nom).some(v => M.situer(M.plier(x), v))));
  if (n) return el('p', { class: 'etat ok' }, 'Nom trouvé dans l’offre');
  return el('div', { class: 'message' }, el('p', {}, 'Ce nom n’est pas dans l’offre : il ne pourra pas être masqué.' + (autres.length ? ' L’offre parle de :' : ' L’écrire comme sur le devis.')), autres.length ? el('div', { class: 'actions' }, autres.map(x => el('button', { type: 'button', class: 'second', onclick: () => { e.nom = x; analyserTout(); afficherEtape(false); } }, x))) : null);
}
function carteEntreprise(e) {
  const c = comp(), etatNom = el('div', { 'aria-live': 'polite' }), maj = () => { mettre(vider(etatNom), etatDuNom(e)); }, plusTard = differer(() => { analyserTout(); maj(); }, 500), autres = c.entreprises.filter(x => x !== e); maj();
  const pieces = e.documents.map(d => el('li', {}, el('strong', {}, d.nom), el('br'), el('span', { class: 'etat ' + (d.etat === 'lu' ? 'ok' : 'ko') }, MESSAGES_DOC[d.etat]), d.etat === 'lu' && !d.sansPages ? ', ' + d.nbPages + (d.nbPages > 1 ? ' pages' : ' page') : '', d.etat === 'lu' && !d.sansPages && d.pagesVides.length ? el('span', { class: 'etat ko' }, '. Sans texte : page ' + d.pagesVides.join(', ')) : ''));
  return el('section', { class: 'carte' }, el('h3', {}, 'Entreprise ' + e.code), e.groupes && e.groupes.length ? el('div', { class: 'message' }, el('p', {}, 'Ce fichier contient ' + e.groupes.length + ' dossiers : ' + e.groupes.join(', ') + '. Un dossier par entreprise ?'), el('div', { class: 'actions' }, el('button', { type: 'button', class: 'bouton', onclick: () => separer(e) }, 'Oui, séparer en ' + e.groupes.length), el('button', { type: 'button', class: 'second', onclick: () => { e.groupes = []; afficherEtape(false); } }, 'Non, une seule entreprise'))) : null,
    champ(e, 'nom', 'Nom de l’entreprise', { exemple: AJ.exemples.OFFRE.nom, apres: () => { c.aRevoir = true; plusTard(); } }), etatNom, zoneSiret(e), pieces.length > 6 ? el('details', {}, el('summary', {}, pieces.length + ' documents'), el('ul', { class: 'liste-simple' }, pieces)) : el('ul', { class: 'liste-simple' }, pieces),
    autres.length ? el('details', {}, el('summary', {}, 'Même entreprise qu’une autre ?'), champ({ avec: '' }, 'avec', 'Ranger ces documents avec', { choix: [['', 'cette entreprise']].concat(autres.map(x => [x.code, 'l’entreprise ' + x.code + ' : ' + nomEntreprise(x)])), quand: v => { if (v) reunir(e, v); } })) : null,
    el('button', { type: 'button', class: 'lien', onclick: () => { c.entreprises.splice(c.entreprises.indexOf(e), 1); if (c.choix === nomEntreprise(e)) c.choix = ''; analyserTout(); afficherEtape(false); } }, 'Retirer cette entreprise'));
}

// ——— Repérage des noms et des prix ———
// La commune acheteuse reste lisible : c'est le lieu du chantier, connu de toutes les entreprises.
function lieuxDe(e) {
  const M = AJ.masquage, ici = M.plier((etat.achat.commune || '') + ' ' + (etat.achat.lieuCommune || '')), textes = e.documents.flatMap(d => d.pages);
  // Les villes repérées à leur forme, puis celles de la liste officielle dont le code postal est écrit dans l'offre.
  const parCode = textes.flatMap(t => { const p = ' ' + AJ.ref.plier(t) + ' '; return [...new Set(t.match(/(?<!\d)\d{5}(?!\d)/g) || [])].flatMap(AJ.ref.communesDuCP).filter(n => n.length > 3 && p.includes(' ' + AJ.ref.plier(n) + ' ')); });
  return [...new Set(textes.flatMap(M.villesDe).concat(parCode))].filter(v => !ici.includes(M.plier(v)));
}
// Ce que la collectivité a publié elle-même reste lisible : le lieu du chantier, l'objet, la commune.
const textesPublics = () => { const a = etat.achat; return [a.commune, a.lieuCommune, a.lieu, a.objet, a.adresse].filter(Boolean).join(' ; '); };
const contexteMasquage = e => ({ noms: [e.nom], tousLesNoms: comp().entreprises.map(x => x.nom).filter(Boolean), ajouts: e.ajouts, lieux: e.lieux, communs: [textesPublics()], publics: textesPublics(), ...e.connus });
function analyserDocument(e, d) {
  const M = AJ.masquage, ctx = contexteMasquage(e), avant = d.masque.join('\u0000');
  d.passages = d.pages.map(t => M.reperer(t, ctx).map(p => ({ ...p, etat: e.decisions[M.plier(p.valeur)] || p.etat })));
  d.masque = d.pages.map((t, i) => M.masquer(t, d.passages[i], e.table, e.code));
  d.restes = d.masque.flatMap((t, i) => M.resteAMasquer(t, ctx, d.passages[i].filter(p => p.etat !== 'masque')).map(p => ({ ...p, page: i + 1 })));
  d.aDecider = d.passages.flat().filter(p => p.etat === 'a-decider').length;
  d.visibles = M.visibles(d.masque, (e.laisses || []).concat(textesPublics().split(/[^\p{L}'’-]+/u), d.passages.flat().filter(p => p.etat === 'garde').flatMap(p => p.valeur.split(/\s+/))));
  // Une relecture reste valable tant que le texte masqué n'a pas changé.
  if (d.masque.join('\u0000') !== avant || d.aDecider || d.restes.length) d.relu = false;
}
// Ce qu'une page apprend (un nom complet, un sous-traitant, une ville) sert à toute l'offre.
function analyserEntreprise(e) { e.table = e.table || AJ.masquage.nouvelleTable(); e.lieux = lieuxDe(e); e.connus = AJ.masquage.connus(e.documents.flatMap(d => d.pages)); for (const d of e.documents) analyserDocument(e, d); }
function analyserTout() { const c = comp(); c.aRevoir = false; c.entreprises.forEach(analyserEntreprise); }
const aJour = () => { if (comp().aRevoir) analyserTout(); };

/* RG-86 : la comparaison s'enregistre, avec les codes : la réponse d'une IA peut arriver le lendemain. Le fichier contient les offres : il se garde comme elles. */
const CLES_COMPARAISON = ['liens', 'liensNote', 'suivante', 'reference', 'choix', 'raisons', 'motifs', 'verifications', 'preuvesAvant', 'date', 'constats', 'questions', 'contradictions', 'suites', 'suitesIA', 'iaNom'], CLES_OFFRE = ['code', 'nom', 'siret', 'source', 'prix', 'prixTexte', 'pieces', 'explications', 'ajouts', 'laisses', 'decisions', 'energie', 'entretien', 'fin'], CLES_DOCUMENT = ['nom', 'alias', 'pages', 'etat', 'sansPages', 'nbPages', 'pagesVides', 'relu'];
const empreinte = t => { let h = 5381; for (let i = 0; i < t.length; i++) h = ((h * 33) ^ t.charCodeAt(i)) >>> 0; return h.toString(36) + '.' + t.length; };
function enregistrerComparaison() {
  aJour(); const c = comp(), garder = (o, cles) => Object.fromEntries(cles.filter(k => o[k] !== undefined).map(k => [k, o[k]]));
  const x = { format: 'achat-juste-comparaison', version: 1, avertissement: 'Contient les offres avec les vrais noms et les prix. À garder comme les offres. Ne pas donner à une IA.', travail: travailEnObjet(), comparaison: { ...garder(c, CLES_COMPARAISON), entreprises: c.entreprises.map(e => ({ ...garder(e, CLES_OFFRE), table: AJ.masquage.versFichier(e.table), documents: e.documents.map(d => ({ ...garder(d, CLES_DOCUMENT), empreinte: empreinte(d.masque.join('\u0000')) })) })) } };
  telecharger(BIB.strToU8(JSON.stringify(x)), AJ.word.nomFichier('Comparaison - ' + (etat.achat.objet || 'achat')) + '.json', 'application/json'); etat.enregistre = true; c.enregistree = true;
}
function lireComparaison(texte) {
  let x; try { x = JSON.parse(texte); } catch (e) { return null; }
  if (!x || x.format !== 'achat-juste-comparaison' || !x.comparaison || !Array.isArray(x.comparaison.entreprises)) return null;
  // Rien n'est repris tel quel : clés connues, textes, nombres, oui ou non. Un fichier modifié à la main n'ajoute rien d'autre.
  const net = (v, n = 0) => (typeof v === 'string' ? v : typeof v === 'number' && Number.isFinite(v) ? v : typeof v === 'boolean' ? v : v == null || n > 4 ? '' : Array.isArray(v) ? v.slice(0, 2000).map(y => net(y, n + 1)) : Object.fromEntries(Object.entries(v).filter(([k]) => !/^(?:__proto__|constructor|prototype)$/.test(k)).slice(0, 2000).map(([k, y]) => [k, net(y, n + 1)]))), prendre = (o, cles) => Object.fromEntries(cles.filter(k => o && o[k] !== undefined).map(k => [k, net(o[k])]));
  const c = { ...nouvelleComparaison(), ...prendre(x.comparaison, CLES_COMPARAISON) }, vus = new Set(), objet = v => (v && typeof v === 'object' && !Array.isArray(v) ? v : {}), liste = v => (Array.isArray(v) ? v : []), texteDe = v => String(v == null ? '' : v);
  for (const k of ['motifs', 'constats', 'suites']) c[k] = objet(c[k]); for (const k of ['verifications', 'questions', 'contradictions', 'suitesIA']) c[k] = liste(c[k]).filter(y => y); c.suivante = Number(c.suivante) || 0;
  for (const e of x.comparaison.entreprises.slice(0, 200)) {
    const o = prendre(e, CLES_OFFRE); if (!/^[A-Z]{1,2}$/.test(o.code || '') || vus.has(o.code)) return null; vus.add(o.code);
    c.entreprises.push({ groupes: [], ...o, nom: texteDe(o.nom), siret: texteDe(o.siret), prix: typeof o.prix === 'number' ? o.prix : null, prixTexte: texteDe(o.prixTexte), explications: texteDe(o.explications), pieces: objet(o.pieces), decisions: objet(o.decisions), ajouts: liste(o.ajouts).map(texteDe), laisses: liste(o.laisses).map(texteDe), table: AJ.masquage.depuisFichier(e.table),
      documents: liste(e.documents).slice(0, 400).map((d, i) => { const p = prendre(d, CLES_DOCUMENT), pages = liste(p.pages).map(texteDe); return { ...p, nom: texteDe(p.nom), alias: o.code + '-' + (i + 1), pages, etat: MESSAGES_DOC[p.etat] ? p.etat : 'illisible', nbPages: pages.length, pagesVides: liste(p.pagesVides), passages: [], restes: [], masque: [], relu: false, avant: p.relu === true ? texteDe(d.empreinte) : '' }; }) });
  }
  return { travail: x.travail, comparaison: c };
}
function reprendreComparaison(x) {
  const a = lireTravail(JSON.stringify(x.travail || {})); if (a) reprendreTravail(a); etat.exemple = false; etat.comp = x.comparaison; analyserTout();
  for (const e of comp().entreprises) for (const d of e.documents) { d.relu = Boolean(d.avant) && d.avant === empreinte(d.masque.join('\u0000')) && !d.aDecider && !d.restes.length; delete d.avant; }
  actualiserDemarche(); etat.enregistre = true; comp().enregistree = true; allerA('comparer', comp().entreprises.length ? 3 : 0); annoncer('Comparaison rouverte : ' + comp().entreprises.length + ' entreprises.');
}
const barreEnregistrer = () => (comp().entreprises.length ? el('p', { class: 'enregistrer-comparaison pas-imprimer' }, el('button', { type: 'button', class: 'second', 'data-tuto': 'enregistrer-comparaison', onclick: enregistrerComparaison }, 'Enregistrer la comparaison'), el('span', { class: 'aide' }, 'Pour s’arrêter et reprendre plus tard. Le fichier contient les offres : à garder comme elles.')) : null);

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
  m.append(barreEnregistrer()); maj();
}

// ——— Étape 3 : relire et masquer ———
const documentsLus = () => comp().entreprises.flatMap(e => e.documents.filter(d => d.pages.length).map(d => ({ e, d })));
function ecranMasquage(m) {
  const c = comp(); aJour();
  m.append(el('h1', {}, 'Masquer les noms et les prix'));
  textesDeLEtape(['L. 2132-1', 'L. 311-6']);
  if (sansOffre(m)) return;
  const tous = documentsLus();
  m.append(el('p', { class: 'chapo' }, 'Utile seulement si vous voulez l’aide d’une IA.'), el('p', {}, el('button', { type: 'button', class: 'lien', onclick: () => allerA('comparer', 3) }, 'Passer cette étape et comparer sans IA')));
  if (!tous.length) { m.append(el('p', { class: 'message' }, 'Aucun document n’a de texte lisible. Lisez les offres vous-même.')); return; }
  if (!tous.some(x => x.d === c.document)) c.document = (tous.find(x => !x.d.relu) || tous[0]).d;
  const nav = el('nav', { class: 'documents', 'aria-label': 'Documents à relire' }), vue = el('div'), faits = el('p', { role: 'status', class: 'meta' }), fin = el('div', { 'aria-live': 'polite' });
  const ouvrir = d => { c.document = d; dessiner(); m.querySelector('.relecture').scrollIntoView({ block: 'start' }); };
  const dessiner = () => {
    const reste = tous.filter(x => !x.d.relu); faits.textContent = tous.length - reste.length + ' sur ' + tous.length + (tous.length - reste.length > 1 ? ' relus' : ' relu');
    vider(nav).append(...tous.map(({ e, d }) => el('button', { type: 'button', 'aria-current': d === c.document ? 'true' : null, onclick: () => ouvrir(d) }, 'Entreprise ' + e.code + ' : ' + d.nom, el('br'), el('span', { class: 'etat ' + (d.relu ? 'ok' : '') }, d.relu ? 'Relu' : 'À relire'))));
    const suivant = reste.find(x => tous.indexOf(x) > tous.findIndex(y => y.d === c.document)) || reste.find(x => x.d !== c.document);
    vider(vue).append(...vueMasquage(tous.find(x => x.d === c.document), dessiner, suivant ? () => ouvrir(suivant.d) : null, suivant));
    vider(fin); if (!reste.length) fin.append(el('div', { class: 'info pret' }, el('p', {}, el('strong', {}, 'Tout est relu. '), 'Le dossier sans noms ni prix est prêt.'), el('button', { type: 'button', class: 'bouton', onclick: () => { c.aideIA = true; allerA('comparer', 3); const z = $('contenu').querySelector('[data-tuto=ia]'); if (z) z.scrollIntoView({ block: 'start' }); } }, 'Préparer le dossier pour l’IA')));
  };
  m.append(el('div', { class: 'relecture' }, el('div', {}, faits, nav), el('div', {}, fin, vue)), barreEnregistrer());
  dessiner();
}
function vueMasquage({ e, d }, dessiner, suite, suivant) {
  const M = AJ.masquage, c = comp(), changer = () => { const relu = d.relu; analyserEntreprise(e); if (relu) d.relu = false; dessiner(); };
  const decider = (valeur, etatVoulu) => { e.decisions[M.plier(valeur)] = etatVoulu; changer(); };
  const pages = el('div', { 'data-tuto': 'masquage' }, c.vueIA ? d.masque.map((t, i) => pageRecue(t, d.sansPages ? '' : 'Page ' + (i + 1))) : d.pages.map((t, i) => pageMasquee(t, d.passages[i], d.sansPages ? '' : 'Page ' + (i + 1), decider)));
  const compter = s => e.documents.reduce((n, x) => n + x.pages.reduce((k, t) => k + M.compterChoix(t, s), 0), 0);
  const masquerMot = s => {
    const mot = String(s || '').replace(/\s+/g, ' ').trim(); if (mot.replace(/[^\p{L}\d]/gu, '').length < 2) { annoncer('Sélectionner d’abord un mot dans la page, ou l’écrire dans la case.'); saisie.focus(); return; }
    const n = compter(mot); if (!n) { annoncer('« ' + mot.slice(0, 60) + ' » n’est pas dans cette offre.'); return; }
    if (!e.ajouts.includes(mot)) e.ajouts.push(mot); delete e.decisions[M.plier(mot)]; changer(); annoncer('« ' + mot.slice(0, 60) + ' » est masqué à ' + n + (n > 1 ? ' endroits' : ' endroit') + ' de cette offre.');
  };
  // La sélection faite dans la page s'écrit dans la case : on voit ce qui sera masqué, et on peut aussi l'écrire au clavier.
  const saisie = el('input', { type: 'text', id: 'mot-a-masquer', autocomplete: 'off', onkeydown: ev => { if (ev.key === 'Enter') masquerMot(saisie.value); } });
  for (const quand of ['mouseup', 'touchend', 'keyup']) pages.addEventListener(quand, () => setTimeout(() => { const s = String(window.getSelection()).replace(/\s+/g, ' ').trim(); if (s) saisie.value = s; }, 0));
  const refs = [...new Set(d.passages.flat().filter(p => p.etat === 'a-decider').map(p => p.valeur))], bloque = d.aDecider > 0 || d.restes.length > 0;
  const vus = (d.visibles || []).slice(0, 30);
  return [el('p', {}, 'En foncé : ce qui sera masqué. Cliquez sur un passage pour le garder ou le masquer. Le choix vaut pour toute l’offre.'),
    refs.length ? el('div', { class: 'message' }, el('p', {}, 'À décider : ces mots peuvent permettre de reconnaître l’entreprise. Un clic garde ou masque chacun.'), el('div', { class: 'mots-visibles' }, refs.map(x => el('span', { class: 'a-trancher' }, el('strong', {}, x), el('button', { type: 'button', class: 'lien', onclick: () => decider(x, 'masque') }, 'Masquer', el('span', { class: 'cache' }, ' ' + x)), el('button', { type: 'button', class: 'lien', onclick: () => decider(x, 'garde') }, 'Garder', el('span', { class: 'cache' }, ' ' + x))))), refs.length > 1 ? el('div', { class: 'actions' }, el('button', { type: 'button', class: 'second', onclick: () => { refs.forEach(r => { e.decisions[M.plier(r)] = 'masque'; }); changer(); } }, 'Les masquer'), el('button', { type: 'button', class: 'second', onclick: () => { refs.forEach(r => { e.decisions[M.plier(r)] = 'garde'; }); changer(); } }, 'Les garder')) : null) : null,
    d.restes.length ? el('div', { class: 'message', role: 'alert' }, 'Il reste peut-être un nom ou un prix : ' + d.restes.map(r => r.valeur).join(', ') + '. Sélectionnez-le et masquez-le.') : null,
    vus.length ? el('div', { class: 'info', 'data-tuto': 'visibles' }, el('p', {}, el('strong', {}, 'Encore visibles. '), 'Ces mots ne sont pas des mots ordinaires. Un nom de personne ou d’entreprise ? Un clic le masque partout.'), el('div', { class: 'mots-visibles' }, vus.map(x => el('button', { type: 'button', class: 'mot-visible', onclick: () => masquerMot(x.mot) }, x.mot, x.fois > 1 ? el('span', { class: 'meta' }, ' ' + x.fois + ' fois') : null))), el('button', { type: 'button', class: 'lien', onclick: () => { e.laisses = [...new Set((e.laisses || []).concat((d.visibles || []).map(x => x.mot)))]; for (const x of e.documents) analyserVisibles(e, x); dessiner(); } }, 'Aucun nom ici : ne plus les montrer')) : null,
    el('div', { class: 'barre-relecture' }, el('label', { for: 'mot-a-masquer' }, 'Autre mot à masquer'), saisie, el('button', { type: 'button', class: 'second', onclick: () => masquerMot(saisie.value) }, 'Masquer'), caseACocher('Document relu en entier', d.relu, x => { d.relu = x; dessiner(); }, { disabled: bloque, id: 'relu', 'data-tuto': 'relu' }), d.relu && suite ? el('button', { type: 'button', class: 'bouton', onclick: suite }, 'Suivant : entreprise ' + suivant.e.code) : null, caseACocher('Voir ce que l’IA recevra', c.vueIA, x => { c.vueIA = x; dessiner(); }, { id: 'vue-ia' })), pages].filter(Boolean);
}
const analyserVisibles = (e, d) => { const l = new Set((e.laisses || []).map(AJ.masquage.plier)); d.visibles = (d.visibles || []).filter(x => !l.has(AJ.masquage.plier(x.mot))); };
// Le texte masqué tel qu'il partira, codes en évidence.
const pageRecue = (t, titre) => el('section', { class: 'page recue' }, titre ? el('h3', {}, titre) : null, t.split(/(\[[^\]\n]{3,60}\])/).map((x, i) => (i % 2 ? el('mark', {}, x) : x)));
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

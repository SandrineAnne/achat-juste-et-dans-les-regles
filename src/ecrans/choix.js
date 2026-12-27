/* Achat juste — comparer et choisir (RG-09 à RG-11, RG-17 à RG-19, RG-22, RG-24 à RG-26). L'outil calcule la note de prix annoncée ; il ne donne ni note globale, ni classement, et n'écarte personne. */
'use strict';
const constatDe = (e, nomCritere) => { const c = comp().constats; c[e.code] = c[e.code] || {}; return (c[e.code][nomCritere] = c[e.code][nomCritere] || { constat: '', citation: '', document: '', page: '', valide: false, source: '' }); };

/* RG-24 : un constat ne se valide que s'il s'appuie sur un passage réellement présent, ou sur un document à lire soi-même. */
function verifierConstat(e, k) {
  if (!k.constat.trim()) return { ok: false, raison: 'Écrivez d’abord ce que dit l’offre.' };
  if (k.absent) return { ok: true };
  const d = e.documents.find(x => x.nom === k.document);
  if (!d) return { ok: false, raison: 'Indiquez le document d’où vient cette information.' };
  if (!d.pages.length) return Number(k.page) > 0 ? { ok: true, note: 'document scanné, lu par l’agent' } : { ok: false, raison: 'Indiquez la page lue dans ce document scanné.' };
  if (AJ.ia.nu(k.citation || '').split(' ').length < 2) return { ok: false, raison: 'Recopiez le passage de l’offre.' };
  const situe = t => AJ.masquage.situer(t || '', k.citation), n = Number(k.page) - 1, i = situe(d.pages[n]) ? n : d.pages.findIndex(situe);
  return i < 0 ? { ok: false, raison: 'Ce passage n’existe pas dans le document choisi. Un mot changé suffit : le recopier depuis l’offre.' } : { ok: true, page: i + 1 };
}

function ecranComparaison(m) {
  const c = comp(), criteres = criteresAnnonces();
  m.append(el('h1', {}, 'Comparer les offres'));
  textesDeLEtape([]);
  if (sansOffre(m)) return;
  aJour(); if (c.critere >= criteres.length) c.critere = 0;
  const vue = el('div'), onglets = el('div', { class: 'onglets', role: 'group', 'aria-label': 'Critères annoncés', 'data-tuto': 'onglets' });
  const retours = blocRetours();
  const dessiner = () => {
    vider(onglets).append(...criteres.map((x, i) => { const n = x.prix ? c.entreprises.filter(e => e.prix != null).length : c.entreprises.filter(e => constatDe(e, x.nom).valide).length; return el('button', { type: 'button', 'aria-pressed': String(i === c.critere), onclick: () => { c.critere = i; dessiner(); } }, x.nom + ' (' + n + '/' + c.entreprises.length + ')'); }));
    vider(vue).append(...(criteres[c.critere].prix ? vuePrix(criteres[c.critere], dessiner) : vueCritere(criteres[c.critere], dessiner)));
  };
  m.append(el('p', { class: 'chapo' }, 'Un critère à la fois, avec le passage de l’offre sous les yeux. Seuls les critères annoncés apparaissent.'), onglets, vue, retours, blocIA(criteres, dessiner, retours), barreEnregistrer());
  dessiner();
}

// ——— Prix : calculés ici, jamais envoyés ———
const RAPPEL_PRIX = 'Relevez vous-même le total hors taxes de chaque offre.';
function montantsReperes(e) {
  return e.documents.flatMap(d => d.pages.flatMap((t, i) => AJ.prix.totauxEcrits(t).map(x => ({ ...x, ou: d.nom + (d.sansPages ? '' : ', page ' + (i + 1)) }))))
    .filter((x, i, l) => l.findIndex(y => y.montant === x.montant && y.ttc === x.ttc) === i).sort((x, y) => x.ttc - y.ttc || y.ht - x.ht).slice(0, 6);
}
// Les prix à l'échelle, dans l'ordre de dépôt des offres : une image, pas un classement.
function barresPrix(c) {
  const l = c.entreprises.filter(e => e.prix != null).map(e => [nomEntreprise(e), e.prix / 100]); if (l.length < 2) return null;
  const estime = Number(etat.achat.montant) || 0, max = Math.max(estime, ...l.map(x => x[1])), barre = ([nom, x], c) => { const i = el('i'); i.style.width = 'calc((100% - 8rem) * ' + (x / max).toFixed(4) + ')'; return el('div', { class: c || null }, el('span', {}, nom), el('span', {}, i, AJ.prix.afficher(Math.round(x * 100)))); };
  return el('section', { class: 'barres', 'aria-label': 'Prix à l’échelle, dans l’ordre de dépôt' }, l.map(x => barre(x)), estime ? barre(['Estimation', estime], 'estime') : null);
}
function vuePrix(critere, dessiner) {
  const c = comp(), P = AJ.prix, complet = etat.achat.coutComplet === 'oui', cout = e => (e.prix == null ? null : Math.round(AJ.mieux.coutComplet({ achat: e.prix / 100, energie: e.energie, entretien: e.entretien, fin: e.fin }, { annees: etat.achat.coutAnnees, kwh: etat.achat.coutKwh }).total * 100)), prix = c.entreprises.map(e => e.prix), bas = P.prixAExpliquer(prix), notes = Number(critere.points) > 0 ? P.notesPrix(complet ? c.entreprises.map(cout) : prix, Number(critere.points)) : null;
  const carte = (e, i) => {
    const poser = texte => { e.prixTexte = texte; e.prix = P.lireMontant(texte); }, reperes = montantsReperes(e);
    const libelle = champ(e, 'prixTexte', 'Total HT', { exemple: AJ.exemples.OFFRE.prixTexte, apres: () => { e.prix = P.lireMontant(e.prixTexte); } });
    libelle.querySelector('input').addEventListener('change', dessiner);
    return el('section', { class: 'carte' }, el('h3', {}, nomEntreprise(e)), libelle, e.prixTexte && e.prix == null ? el('p', { class: 'message' }, 'Montant illisible. Exemple attendu : 98 450,00') : null,
      reperes.length ? el('div', {}, el('span', { class: 'aide' }, reperes.some(x => !x.ttc) ? 'Totaux trouvés dans l’offre. Prenez le total hors taxes :' : 'Seul un total avec TVA a été trouvé. Chercher le total hors taxes dans l’offre, ou le demander :'), el('ul', { class: 'liste-simple' }, reperes.map(x => el('li', {}, x.ttc ? el('span', { class: 'ttc' }, x.ligne + ' (avec TVA, à ne pas reprendre)') : el('button', { type: 'button', class: 'lien', onclick: () => { poser(P.afficher(x.montant)); dessiner(); } }, x.ligne), el('span', { class: 'meta' }, ' ' + x.ou + (x.ttc || x.ht ? '' : '. HT ou TTC ? À vérifier.')))))) : null,
      complet ? el('div', {}, el('span', { class: 'aide' }, 'Coût complet, annoncé dans le dossier :'), champ(e, 'energie', 'Énergie par an, en kWh', { exemple: AJ.exemples.OFFRE.energie, type: 'number', apres: differer(dessiner, 900) }), champ(e, 'entretien', 'Entretien et consommables par an', { exemple: AJ.exemples.OFFRE.entretien, type: 'number', apres: differer(dessiner, 900) }), champ(e, 'fin', 'Reprise ou élimination à la fin', { exemple: AJ.exemples.OFFRE.fin, type: 'number', apres: differer(dessiner, 900) }), e.prix != null ? el('p', {}, 'Coût sur ' + (etat.achat.coutAnnees || '…') + ' ans : ', el('strong', {}, P.afficher(cout(e)))) : null) : null,
      notes && notes[i] != null ? el('p', {}, el('strong', {}, notes[i].toLocaleString('fr-FR') + ' points sur ' + critere.points)) : null,
      bas[i] ? el('div', { class: 'message' }, el('p', {}, 'Prix inférieur de ' + bas[i].ecart + '\u00a0% au prix médian des autres offres. Un écart ne suffit pas à écarter une offre : demandez des explications. ', refBouton('L. 2152-6')), champ(e, 'explications', 'Réponse de l’entreprise', { exemple: AJ.exemples.OFFRE.explications, lignes: 2 })) : null);
  };
  return [el('p', {}, RAPPEL_PRIX + (notes ? (complet ? ' La note suit la formule annoncée : (coût complet le plus bas ÷ coût complet de l’offre) × ' : ' La note suit la formule annoncée : (prix le plus bas ÷ prix de l’offre) × ') + critere.points + '.' : '')), barresPrix(c), el('div', { class: 'colonnes', 'data-tuto': 'comparaison' }, c.entreprises.map(carte)),
    el('p', { class: 'meta' }, 'Le repère de 30 % utilisé pour signaler un prix bas est un choix de l’outil, pas un seuil légal.')].filter(Boolean);
}

// ——— Autres critères ———
function chercherDansLesOffres(mots) {
  const nu = AJ.masquage.plier(mots).trim(), r = [];
  if (nu.length < 3) return r;
  for (const e of comp().entreprises) for (const d of e.documents) d.pages.forEach((t, p) => {
    const plie = AJ.masquage.plier(t); let i = -1, n = 0;
    while ((i = plie.indexOf(nu, i + 1)) >= 0 && n++ < 3) {
      const debut = Math.max(t.lastIndexOf('\n', i - 1) + 1, i - 160), saut = t.indexOf('\n', i + nu.length), fin = Math.min(saut < 0 ? t.length : saut, i + nu.length + 200);
      r.push({ e, d, page: p + 1, passage: t.slice(debut, fin).trim() });
      i = fin;
    }
  });
  return r.slice(0, 40);
}
function vueCritere(critere, dessiner) {
  const c = comp(), resultats = el('div', { 'aria-live': 'polite' }), id = 'recherche';
  const saisie = el('input', { type: 'text', id, value: c.recherche || '' });
  const chercher = () => {
    c.recherche = saisie.value; const r = chercherDansLesOffres(saisie.value); vider(resultats);
    if (!saisie.value.trim()) return;
    if (!r.length) { resultats.append(el('p', { class: 'info' }, 'Rien trouvé dans les documents lisibles. Regardez aussi les documents scannés.')); return; }
    resultats.append(el('ul', { class: 'liste-simple' }, r.map(x => el('li', { class: 'carte' }, el('p', { class: 'meta' }, nomEntreprise(x.e) + ', ' + x.d.nom + (x.d.sansPages ? '' : ', page ' + x.page)), el('p', {}, x.passage), el('button', { type: 'button', class: 'second', onclick: () => { const k = constatDe(x.e, critere.nom); Object.assign(k, { citation: x.passage, document: x.d.nom, page: x.page, valide: false, absent: false }); dessiner(); annoncer('Passage repris pour ' + nomEntreprise(x.e) + '.'); } }, 'Reprendre ce passage')))));
  };
  saisie.addEventListener('keydown', ev => { if (ev.key === 'Enter') chercher(); });
  return [critere.sous ? el('p', {}, el('strong', {}, 'Ce qui a été annoncé : '), critere.sous + '.') : null, el('div', { class: 'champ', 'data-tuto': 'recherche' }, el('label', { for: id }, 'Chercher un mot dans toutes les offres'), el('div', { class: 'recherche' }, saisie, el('button', { type: 'button', class: 'second', onclick: chercher }, 'Chercher'))), resultats, el('div', { class: 'colonnes', 'data-tuto': 'comparaison' }, c.entreprises.map(e => carteConstat(e, critere, dessiner)))].filter(Boolean);
}
/* Le passage dans sa page d'origine : on juge une phrase avec ce qui l'entoure. */
function voirDansLOffre(k, e) {
  const d = e.documents.find(x => x.nom === k.document), t = d && d.pages[Number(k.page) - 1], f = vider($('feuille'));
  f.setAttribute('aria-label', 'Passage dans l’offre');
  const corps = el('p', { class: 'extrait' }); let m = null;
  if (t) {
    const mots = AJ.ia.nu(k.citation).split(' ').filter(Boolean).map(x => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')), r = new RegExp(mots.join('[^\\p{L}\\d]+'), 'u').exec(AJ.masquage.plier(t));
    if (r) { m = el('mark', { tabindex: '-1' }, t.slice(r.index, r.index + r[0].length)); corps.append(t.slice(0, r.index), m, t.slice(r.index + r[0].length)); } else corps.append(t);
  }
  f.append(el('h2', {}, nomEntreprise(e)), el('p', { class: 'meta' }, k.document + (d && !d.sansPages ? ', page ' + k.page : '')), corps, el('button', { type: 'button', class: 'second', onclick: () => f.close() }, 'Fermer'));
  f.showModal(); if (m) m.scrollIntoView({ block: 'center' });
}
function ficheValidee(e, k, dessiner) {
  const d = e.documents.find(x => x.nom === k.document);
  return el('section', { class: 'carte validee' }, el('h3', {}, nomEntreprise(e)), el('p', { class: 'constat' }, k.constat), k.absent ? null : el('blockquote', {}, d && d.pages.length ? k.citation : 'Document lu à l’écran par l’agent.'), k.absent ? null : el('p', { class: 'meta' }, k.document + (d && d.sansPages && d.pages.length ? '' : ', page ' + k.page)),
    el('div', { class: 'actions' }, d && d.pages.length && !k.absent ? el('button', { type: 'button', class: 'second', onclick: () => voirDansLOffre(k, e) }, 'Voir dans l’offre') : null, el('button', { type: 'button', class: 'lien', onclick: () => { k.valide = false; dessiner(); } }, 'Modifier')), el('p', { class: 'etat ok' }, 'Validé'));
}
function carteConstat(e, critere, dessiner) {
  if (constatDe(e, critere.nom).valide) return ficheValidee(e, constatDe(e, critere.nom), dessiner);
  const k = constatDe(e, critere.nom), avis = el('div', { role: 'status' }), modifie = () => { k.valide = false; if (k.source === 'ia' && !k.rien) k.chiffres = AJ.ia.chiffresAbsents(k.constat, k.citation); };
  const docs = [['', 'Choisir…']].concat(e.documents.map(d => [d.nom, d.nom + (d.pages.length ? '' : ' (à lire à l’écran)')]));
  const valider = () => { const r = verifierConstat(e, k); if (!r.ok) { vider(avis).append(erreur('E-CONSTAT-01', r.raison)); return; } if (r.page) k.page = r.page; k.valide = true; k.chiffres = []; dessiner(); annoncer('Constat validé pour ' + nomEntreprise(e) + '.'); };
  return el('section', { class: 'carte' }, el('h3', {}, nomEntreprise(e)), k.source === 'ia' && !k.valide ? el('p', { class: 'message' }, k.rien ? 'L’IA n’a rien trouvé. Chercher un mot dans l’offre avant de conclure.' : k.retrouvee ? 'Proposé par l’IA. Passage retrouvé dans l’offre : relisez-le.' : 'Proposé par l’IA, sans passage retrouvé : à vérifier.', k.chiffres && k.chiffres.length ? el('p', {}, el('strong', {}, (k.chiffres.length > 1 ? 'Ces nombres ne sont pas' : 'Ce nombre n’est pas') + ' dans le passage : ' + k.chiffres.map(x => x.replace('.', ',')).join(', ') + '.'), ' À corriger ou à justifier.') : null) : null,
    champ(k, 'constat', 'Ce que dit l’offre', { exemple: AJ.exemples.CONSTAT.constat, lignes: 3, apres: modifie }), caseACocher('L’offre n’en parle pas', k.absent, x => { k.absent = x; k.valide = k.rien = false; if (x && !k.constat.trim()) k.constat = 'L’offre n’en parle pas.'; else if (!x && k.constat === 'L’offre n’en parle pas.') k.constat = ''; dessiner(); }),
    k.absent ? null : el('div', {}, champ(k, 'citation', 'Passage de l’offre', { exemple: AJ.exemples.CONSTAT.citation, lignes: 4, apres: modifie }), el('div', { class: 'duo' }, champ(k, 'document', 'Document', { choix: docs, apres: modifie }), champ(k, 'page', 'Page', { exemple: AJ.exemples.CONSTAT.page, type: 'number', apres: modifie }))),
    avis, el('button', { type: 'button', class: 'bouton', onclick: valider }, 'Valider'));
}

// ——— Aide d'une IA, facultative ———
const nomsReels = () => AJ.masquage.tableCommune(comp().entreprises, nomEntreprise);
const remettreNoms = t => AJ.masquage.remettre(t, nomsReels());
// Le même texte, avec les vrais noms surlignés et les codes inconnus en rouge.
function texteReel(r) {
  const f = r.morceaux.flatMap(x => (x.code ? [el('mark', { title: x.code }, x.x)] : x.x.split(/(\[[^\]\n]{3,60}\])/).map((y, i) => (i % 2 && r.inconnus.some(c => AJ.masquage.plier(c) === AJ.masquage.plier(y)) ? el('mark', { class: 'inconnu' }, y) : y))));
  const doc = () => ({ id: 'texte-vrais-noms', nom: 'Texte avec les vrais noms', titre: 'Texte avec les vrais noms', blocs: r.texte.split(/\n+/).filter(x => x.trim()).map(x => AJ.trames.p(x.trim())) });
  return el('div', {}, el('p', { class: 'info' }, r.remis ? compte(r.remis, 'code remplacé', 'codes remplacés') + ' par le vrai nom ou le vrai prix. À garder ici, sans le redonner à une IA.' : 'Aucun code dans ce texte : rien à remplacer.', r.inconnus.length ? el('strong', {}, ' Codes inconnus, laissés tels quels : ' + r.inconnus.join(', ') + '. L’IA les a peut-être inventés : à vérifier.') : null), el('div', { class: 'page', tabindex: '0', role: 'region', 'aria-label': 'Texte avec les vrais noms' }, f),
    el('div', { class: 'actions' }, el('button', { type: 'button', class: 'second', onclick: () => copier(r.texte, 'Texte copié, avec les vrais noms.') }, 'Copier'), el('button', { type: 'button', class: 'second', onclick: () => telecharger(octetsWord(doc()), nomDe(doc()), TYPE_WORD) }, 'Télécharger (Word)')));
}
function blocIA(criteres, dessiner, retours) {
  const c = comp(), avis = el('div', { role: 'status' }), avisDossier = el('div', { role: 'status' }), sansPrix = criteres.filter(x => !x.prix), reponse = el('textarea', { id: 'reponse-ia', rows: 5 }), libre = el('textarea', { id: 'texte-code', rows: 5 }), rendu = el('div', { role: 'status' }), taille = el('p', { class: 'aide' });
  const choisies = () => (c.lotIA ? c.entreprises.filter(e => e.code === c.lotIA) : c.entreprises), lisibles = l => l.some(e => e.documents.some(d => d.pages.length));
  if (!c.entreprises.some(e => e.code === c.lotIA)) c.lotIA = '';
  const produire = action => {
    const l = choisies(), r = AJ.ia.dossierMasque(l, sansPrix, c.reference); vider(avisDossier);
    if (!lisibles(l)) { avisDossier.append(el('p', { class: 'message' }, 'Aucun document lisible ici : rien à donner à une IA.')); return; }
    if (r.bloquants.length) { avisDossier.append(el('div', { class: 'message', role: 'alert' }, el('strong', {}, 'Le dossier masqué ne peut pas sortir.'), el('ul', {}, r.bloquants.map(b => el('li', {}, 'Document ' + b.document + ' : ' + (b.code === 'E-MASQUE-01' ? 'pas encore relu' : 'un nom ou un prix reste peut-être visible') + ' (' + b.code + ')'))), el('button', { type: 'button', class: 'second', onclick: () => allerA('comparer', 2) }, 'Aller les relire'))); return; }
    action(r.texte); avisDossier.append(el('p', { class: 'info' }, 'La réponse arrive plus tard ? ', el('button', { type: 'button', class: 'lien', onclick: enregistrerComparaison }, 'Enregistrer la comparaison'), ' avant de fermer : elle garde les codes, sans lesquels les vrais noms ne reviendraient pas.'));
  };
  const mesurer = () => { const n = choisies().reduce((t, e) => t + e.documents.reduce((u, d) => u + d.masque.join(' ').split(/\s+/).length, 0), 0); taille.textContent = 'Environ ' + nombre(Math.max(100, Math.round(n / 100) * 100)) + ' mots.' + (n > 4e4 && !c.lotIA && c.entreprises.length > 1 ? ' C’est long : beaucoup d’IA lisent mieux une entreprise à la fois.' : ''); };
  const lire = () => {
    const r = AJ.ia.lireReponse(reponse.value, c.entreprises, sansPrix); vider(avis);
    // Une réponse d'un autre achat porte les mêmes lettres : elle remettrait de mauvais noms.
    if (r.dossier && r.dossier !== c.reference) { avis.append(erreur('E-IA-02', 'Cette réponse vient d’un autre dossier (' + r.dossier.slice(0, 12) + ', et non ' + c.reference + '). Rien n’est repris : les noms seraient faux. Rouvrir la bonne comparaison, ou coller la bonne réponse.')); return; }
    if (r.erreur) {
      const x = remettreNoms(reponse.value); if (x.remis) { avis.append(el('p', { class: 'message' }, 'Ce n’est pas le relevé demandé, les constats ne peuvent donc pas être repris. Voici le même texte, avec les vrais noms.'), texteReel(x)); return; }
      avis.append(erreur(r.erreur, 'La réponse n’est pas au format attendu. La copier en entier, ou demander à l’IA : « Réponds uniquement par l’objet JSON demandé ».')); return;
    }
    const inconnus = remettreNoms(reponse.value).inconnus; let repris = 0, gardes = 0;
    for (const x of r.resultats) if (reprendreConstat(x)) repris++; else gardes++;
    reprendreRetours(r); retours.dessiner(); const premier = criteres.findIndex(y => r.resultats.some(x => x.critere === y.nom)); if (premier >= 0) c.critere = premier;
    avis.append(el('div', { class: 'info' }, el('p', {}, compte(repris, 'constat repris', 'constats repris') + ', dont ' + r.resultats.filter(x => x.etat === 'retrouvee').length + ' avec un passage retrouvé dans l’offre. Les vrais noms sont revenus. Rien n’est validé d’office : chaque constat se relit.'),
      gardes ? el('p', {}, compte(gardes, 'constat déjà validé n’a pas été touché', 'constats déjà validés n’ont pas été touchés') + '.') : null, r.contradictions.length + r.questions.length ? el('p', {}, 'Plus haut : ' + compte(r.contradictions.length, 'contradiction', 'contradictions') + ' et ' + compte(r.questions.length, 'question', 'questions') + '.') : null, r.ecartes.length ? el('p', {}, compte(r.ecartes.length, 'ligne hors critères ou hors entreprises a été ignorée', 'lignes hors critères ou hors entreprises ont été ignorées') + ' : ' + [...new Set(r.ecartes)].slice(0, 5).join(' ; ') + '.') : null,
      r.coupee ? el('p', {}, el('strong', {}, 'La réponse semble coupée. '), 'Ce qui était complet est repris. Demander la suite à l’IA, puis la coller ici : les reprises s’ajoutent.') : null, inconnus.length ? el('p', {}, el('strong', {}, 'Codes inconnus : ' + inconnus.join(', ') + '. '), 'L’IA les a peut-être inventés : à vérifier.') : null,
      el('button', { type: 'button', class: 'second', onclick: () => $('contenu').querySelector('[data-tuto=onglets]').scrollIntoView({ block: 'start' }) }, 'Relire les constats'))); dessiner();
  };
  const codes = () => el('div', { class: 'tableau', tabindex: '0', role: 'region', 'aria-label': 'Table des codes' }, el('table', {}, el('thead', {}, el('tr', {}, el('th', { scope: 'col' }, 'Code'), el('th', { scope: 'col' }, 'Vraie valeur'))), el('tbody', {}, [...nomsReels().parCode].sort((x, y) => x[0].localeCompare(y[0], 'fr', { numeric: true })).map(([k, v]) => el('tr', {}, el('th', { scope: 'row' }, k), el('td', {}, v)))))), zoneCodes = el('details', { ontoggle: () => { if (zoneCodes.open && !zoneCodes.querySelector('table')) zoneCodes.append(codes()); } }, el('summary', {}, 'Voir la table des codes'));
  mesurer();
  return el('details', { class: 'resultat aide-ia', 'data-tuto': 'ia', open: c.aideIA ? '' : null, ontoggle: ev => { if (ev.target.classList.contains('aide-ia')) c.aideIA = ev.target.open; } }, el('summary', {}, 'Se faire aider par une IA (facultatif)'), el('div', { class: 'message' }, el('p', {}, 'Une offre reste couverte par le secret des affaires, même masquée. L’accord du délégué à la protection des données et de la collectivité est nécessaire avant d’envoyer quoi que ce soit. ', refBouton('L. 2132-1'))),
    el('p', {}, 'L’outil n’appelle aucune IA. Il prépare un dossier sans noms ni prix ; les vrais noms reviennent ensuite tout seuls, ici, sur cet ordinateur.'),
    el('ol', { class: 'aller-retour' },
      el('li', {}, el('h3', {}, 'Donner le dossier à l’IA autorisée'), c.entreprises.length > 1 ? champ(c, 'lotIA', 'Contenu du dossier', { choix: [['', 'Toutes les offres']].concat(c.entreprises.map(e => [e.code, 'Entreprise ' + e.code + ' seulement'])), apres: mesurer }) : null, taille, el('div', { class: 'actions' }, el('button', { type: 'button', class: 'bouton', onclick: () => produire(t => copier(t, 'Dossier masqué copié.')) }, 'Copier le dossier masqué'), el('button', { type: 'button', class: 'second', onclick: () => produire(t => telecharger(BIB.strToU8(t), 'Dossier masque' + (c.lotIA ? ' ' + c.lotIA : '') + '.md', 'text/markdown')) }, 'Télécharger')), avisDossier),
      el('li', {}, el('h3', {}, 'Coller sa réponse'), el('div', { class: 'champ' }, el('label', { for: 'reponse-ia' }, 'Réponse de l’IA'), reponse), etat.exemple ? el('p', {}, el('button', { type: 'button', class: 'lien', onclick: () => { reponse.value = reponseInventee(sansPrix); annoncer('Réponse inventée collée. Cliquer sur « Reprendre la réponse ».'); } }, 'Essayer avec une réponse inventée')) : null, el('button', { type: 'button', class: 'bouton', onclick: lire }, 'Reprendre la réponse'), avis),
      el('li', {}, el('h3', {}, 'Relire avec les vrais noms'), el('p', {}, 'Constats, contradictions et questions apparaissent plus haut, avec les vrais noms et le passage exact de l’offre.'))),
    el('details', { 'data-tuto': 'vrais-noms' }, el('summary', {}, 'Remettre les vrais noms dans un autre texte'), el('p', {}, 'Un tableau, une note ou une réponse écrite par l’IA avec des codes comme [Entreprise A] ou [Personne B2] : les coller ici.'), el('div', { class: 'champ' }, el('label', { for: 'texte-code' }, 'Texte avec des codes'), libre), el('button', { type: 'button', class: 'second', onclick: () => { vider(rendu); if (!libre.value.trim()) { annoncer('Coller d’abord un texte.'); return; } rendu.append(texteReel(remettreNoms(libre.value))); } }, 'Remettre les vrais noms'), rendu), zoneCodes);
}
// Pour l'exemple seulement : une réponse fabriquée par l'outil à partir des offres inventées. Aucune IA n'est appelée.
function reponseInventee(criteres) {
  const c = comp(), MOTS = /semaine|d[ée]lai|garantie|d[ée]chet|recycl|s[ée]curit|cour|m[ée]thode|trie/i, constats = [], questions = [];
  for (const e of c.entreprises) { const lignes = e.documents.flatMap(d => d.masque.flatMap((t, i) => t.split('\n').filter(l => MOTS.test(l) && l.trim().split(/\s+/).length > 5).map(l => ({ l: l.trim().split(/\s+/).slice(0, 38).join(' '), d: d.alias, p: i + 1 })))); criteres.forEach((k, n) => { const x = lignes[n]; constats.push(x ? { entreprise: e.code, critere: k.nom, constat: '[Entreprise ' + e.code + '] l’écrit : ' + x.l, citation: x.l, document: x.d, page: x.p } : { entreprise: e.code, critere: k.nom, constat: 'Rien trouvé', citation: '', document: '', page: 0 }); });
    if (e.table.parCode.has('[Personne ' + e.code + '1]')) questions.push({ entreprise: e.code, critere: criteres[0] ? criteres[0].nom : '', question: '[Personne ' + e.code + '1] sera-t-il présent chaque semaine sur le chantier ?', raison: 'L’offre ne le dit pas.' }); }
  return JSON.stringify({ dossier: c.reference, constats, contradictions: [], questions: questions.slice(0, 2) }, null, 1);
}
const compte = (n, un, plusieurs) => n + ' ' + (n > 1 ? plusieurs : un);
/* Le passage exact de l'offre, lettre pour lettre : retrouvé par sa place dans la page masquée. À défaut, les codes sont remplacés. */
function passageReel(e, x) {
  const d = e.documents.find(y => y.alias === x.document), i = Number(x.page) - 1;
  return (d && x.place && d.pages[i] != null && AJ.masquage.original(d.pages[i], d.passages[i], e.table, e.code, x.place)) || remettreNoms(x.citation).texte;
}
// Le masquage a pu changer depuis l'envoi du dossier : on cherche alors le passage, vrais noms remis, dans l'offre elle-même.
function chercherReel(e, citation) { const t = remettreNoms(citation).texte; if (AJ.ia.nu(t).split(' ').length < 3) return null; for (const d of e.documents) { const i = d.pages.findIndex(p => AJ.masquage.situer(p, t)); if (i >= 0) { const o = AJ.masquage.situer(d.pages[i], t); return { citation: d.pages[i].slice(o.d, o.f), document: d.nom, page: i + 1 }; } } return null; }
function situerReel(e, x) { const d = e.documents.find(y => y.alias === x.document); return x.place && d ? { citation: passageReel(e, x), document: d.nom, page: x.page } : chercherReel(e, x.citation) || { citation: remettreNoms(x.citation).texte, document: '', page: '' }; }
function reprendreConstat(x) {
  const e = comp().entreprises.find(y => y.code === x.entreprise), k = constatDe(e, x.critere);
  if (k.valide) return false; // ce que l'agent a validé n'est jamais remplacé
  const rien = /^\W*rien trouv/i.test(x.constat), ou = situerReel(e, x);
  const constat = rien ? '' : remettreNoms(x.constat).texte;
  Object.assign(k, { constat, ...ou, valide: false, absent: false, source: 'ia', rien, retrouvee: Boolean(ou.document), chiffres: x.chiffres || [], propose: { constat, citation: ou.citation || '' } }); return true; // RG-94 : la proposition reste, même corrigée
}

// ——— Contradictions relevées et questions aux entreprises (RG-40) ———
function reprendreRetours(r) {
  const c = comp(), clair = (e, t) => remettreNoms(t).texte, de = code => c.entreprises.find(y => y.code === code);
  // Les réponses s'ajoutent : une entreprise après l'autre, ou la suite d'une réponse coupée.
  const nouvelles = r.contradictions.map(x => { const e = de(x.entreprise), p = x.passages.map(y => situerReel(e, y)); return { ...x, constat: clair(e, x.constat), passages: p, etat: p.every(y => y.document) && AJ.ia.nu(p[0].citation) !== AJ.ia.nu(p[1].citation) ? 'retrouvee' : 'a-verifier' }; }), cle = k => k.entreprise + AJ.ia.nu(k.passages.map(p => p.citation).join('|'));
  const deja = c.contradictions || []; c.contradictions = deja.concat(nouvelles.filter(x => !deja.some(y => cle(y) === cle(x))));
  for (const x of r.questions) { const t = clair(de(x.entreprise), x.question); if (!questionsDe(c).some(q => q.code === x.entreprise && q.texte === t)) c.questions.push({ code: x.entreprise, texte: t, raison: clair(de(x.entreprise), x.raison), garder: false, ia: true, propose: t }); }
}
const questionsDe = c => (c.questions = c.questions || []);
// RG-94 : une proposition de l'IA écartée ou posée laisse une ligne dans la trace.
const suiteIA = (quoi, entreprise, texte, suite) => { const c = comp(); (c.suitesIA = c.suitesIA || []).push({ quoi, entreprise, texte, suite }); };
function blocRetours() {
  const c = comp(), zone = el('section', { 'data-tuto': 'questions' }), docs = el('div');
  const passage = (e, p) => el('div', {}, el('blockquote', {}, p.citation || 'Passage absent'), el('p', { class: 'meta' }, p.document ? [p.document + ((e.documents.find(d => d.nom === p.document) || {}).sansPages ? '. ' : ', page ' + p.page + '. '), el('button', { type: 'button', class: 'lien', onclick: () => voirDansLOffre(p, e) }, 'Voir dans l’offre')] : 'Passage non retrouvé dans l’offre.'));
  zone.dessiner = () => {
    const Q = questionsDe(c), de = code => c.entreprises.find(e => e.code === code), K = (c.contradictions || []).filter(k => de(k.entreprise)); vider(docs);
    vider(zone).append(el('h2', {}, 'À faire préciser'), el('p', {}, 'Une question aide à comprendre une offre, jamais à la changer. Les entreprises restent traitées de la même façon. ', refBouton('L. 3')));
    if (K.length) zone.append(el('h3', {}, 'Contradictions proposées par l’IA'), el('div', { class: 'colonnes' }, K.map(k => el('section', { class: 'carte' }, el('h4', {}, nomEntreprise(de(k.entreprise))), el('p', {}, k.constat), el('p', { class: 'etat ' + (k.etat === 'retrouvee' ? 'ok' : 'ko') }, k.etat === 'retrouvee' ? 'Les deux passages existent dans l’offre.' : 'Un passage manque : à vérifier dans l’offre.'), k.passages.map(p => passage(de(k.entreprise), p)),
      el('div', { class: 'actions' }, k.etat === 'retrouvee' ? el('button', { type: 'button', class: 'second', onclick: () => { suiteIA('contradiction', k.entreprise, k.constat, 'Transformée en question'); Q.push({ code: k.entreprise, texte: 'Votre offre indique « ' + k.passages[0].citation + ' », puis « ' + k.passages[1].citation + ' ». Quelle information est exacte ?', raison: '', garder: true }); c.contradictions = c.contradictions.filter(y => y !== k); zone.dessiner(); } }, 'En faire une question') : null, el('button', { type: 'button', class: 'lien', onclick: () => { suiteIA('contradiction', k.entreprise, k.constat, 'Écartée par l’agent'); c.contradictions = c.contradictions.filter(y => y !== k); zone.dessiner(); } }, 'Écarter'))))));
    if (Q.length) zone.append(el('ul', { class: 'liste-simple questions' }, Q.filter(q => de(q.code)).map((q, i) => { const id = 'question' + i, t = el('textarea', { id, rows: 2, oninput: () => { q.texte = t.value; } }); t.value = q.texte; return el('li', { class: 'carte' }, el('label', { for: id }, 'Question à ' + nomEntreprise(de(q.code))), t, q.raison ? el('p', { class: 'meta' }, 'Pourquoi : ' + q.raison) : null, caseACocher('La poser', q.garder, x => { q.garder = x; bouton(); }), el('button', { type: 'button', class: 'lien', onclick: () => { if (q.ia) suiteIA('question', q.code, q.propose || q.texte, 'Retirée par l’agent'); Q.splice(Q.indexOf(q), 1); zone.dessiner(); } }, 'Retirer', el('span', { class: 'cache' }, ' cette question'))); })));
    zone.append(el('div', { class: 'actions' }, c.entreprises.map(e => el('button', { type: 'button', class: 'second', onclick: () => { Q.push({ code: e.code, texte: '', raison: '', garder: true }); zone.dessiner(); const l = zone.querySelectorAll('textarea'); l[l.length - 1].focus(); } }, 'Une question à ' + nomEntreprise(e)))), actions, docs); bouton();
  };
  const lettres = () => c.entreprises.map(e => [e, questionsDe(c).filter(q => q.code === e.code && q.garder && q.texte.trim()).map(q => q.texte.trim())]).filter(x => x[1].length);
  const actions = el('div', { class: 'actions' }), bouton = () => { vider(actions); if (questionsDe(c).some(q => q.garder)) actions.append(el('button', { type: 'button', class: 'bouton', onclick: () => { const l = lettres(); vider(docs); if (l.length) docs.append(zoneDocuments(l.map(([e, q]) => AJ.trace.demandePrecisions(etat.achat, { ...e, nom: nomEntreprise(e) }, q)))); else annoncer('Aucune question écrite.'); } }, 'Préparer les courriers')); };
  zone.dessiner(); return zone;
}

// ——— Étape 5 : choisir et garder la trace ———
function delegation() {
  const x = acheteurChoisi();
  if (x && x.type === 'ccas') return ['La personne qui signe en a le droit (délégation ou délibération du conseil d’administration)', 'R. 123-21'];
  if (x && x.type === 'groupement') return ['SMO', 'POLEM', 'EPT'].includes(x.nature) ? ['La personne qui signe en a le droit (délégation ou délibération ; voir aussi les statuts)', 'L. 5211-10'] : ['La personne qui signe en a le droit (délégation ou délibération de l’organe délibérant)', 'L. 5211-10'];
  return ['La personne qui signe en a le droit (délégation ou délibération du conseil municipal)', 'L. 2122-22'];
}
/* Tout ce qui se vérifie AVANT l'accord. Une preuve demandée après la signature ne protège plus. */
const verificationsDuChoix = () => { const a = etat.achat, travaux = a.nature === 'travaux', consultation = a.type === 'consultation'; return [
  ...(a.subvention === 'oui' ? [['Subvention : la demande est reçue, ou le financeur a écrit que l’on peut commencer', 'R. 2334-24']] : []),
  ['Les attestations sociales et l’immatriculation de l’entreprise retenue sont arrivées et vérifiées', 'D. 8222-5'], ...(consultation ? [['Le certificat montrant que ses impôts sont à jour est arrivé', 'R. 2143-7']] : []), ...(travaux ? [['Son assurance décennale couvre bien ces travaux, si elle est exigée', 'L. 241-1']] : []),
  ...(!consultation ? [['Le devis est relu en entier, verso compris : ni acompte à la commande, ni conditions contraires à la demande', '']] : [['Les autres entreprises sont prévenues d’abord, puis quelques jours passent avant de signer', 'R. 2181-1']]),
  ...(travaux && a.amiante === 'a-faire' ? [['La recherche d’amiante est faite, si l’ouvrage peut en contenir', 'L. 4412-2']] : []), ...(travaux ? [['Plusieurs entreprises sur le chantier : la personne qui coordonne la sécurité est désignée', 'L. 4532-2'], ['L’aspect extérieur change : la déclaration préalable a été acceptée', 'R. 421-17']] : []), ...(a.famille === 'voirie' ? [['La déclaration de projet de travaux a moins de trois mois', 'R. 554-22']] : []),
  ...(etat.achat.nature === 'travaux' && etat.achat.public === 'oui' ? [['L’autorisation de travaux dans un bâtiment ouvert au public est obtenue, ou le début des travaux l’attend', 'L. 122-3']] : []), ...(etat.achat.nature === 'travaux' && etat.achat.abords === 'oui' ? [['L’autorisation liée au patrimoine protégé est obtenue, ou le début des travaux l’attend', 'L. 621-32']] : []), delegation(), ['La délibération ou la décision est transmise à la préfecture et publiée avant la signature', 'L. 2131-1'], ['Les crédits sont inscrits au budget', delegation()[1]], ['Le marché est écrit s’il atteint 25 000 € HT', 'R. 2112-1'], ['Aucun recours en cours n’empêche de signer', 'L. 551-4']]; };
function ecranChoix(m) {
  const c = comp(), a = etat.achat;
  m.append(el('h1', {}, 'Choisir et garder la trace')); if (c.entreprises.length) aJour();
  textesDeLEtape(['L. 2152-7', 'R. 2181-1', 'R. 2181-2', 'R. 2182-4', ...(etat.achat.genre && etat.achat.genre !== 'commune' ? [delegation()[1]] : ['L. 2122-22', 'L. 2122-21-1']), 'Arrêté du 22/12/2022, art. 1', 'L. 551-1', 'L. 551-4', 'R. 312-11', 'L. 311-1', 'L. 311-6', 'R. 2184-12', 'R. 2184-13', 'R. 212-14']);
  if (sansOffre(m)) return;
  actualiserDemarche();
  const restants = constatsRestants(), docs = el('div');
  const maj = () => { vider(docs).append(el('h2', {}, 'Les documents'), zoneDocuments(documentsDuChoix())); };
  if (restants.length) m.append(el('div', { class: 'message' }, el('strong', {}, 'Constats non validés'), el('ul', {}, restants.map(x => el('li', {}, x))), 'La note de choix les indiquera comme non validés.'));
  if (c.choix && etat.suivi.entreprise && etat.suivi.entreprise !== c.choix && !etat.suivi.notification) etat.suivi.entreprise = etat.suivi.montant = '';
  if (a.direct == null) a.direct = '';
  mettre(m, el('p', { class: 'chapo' }, 'La décision revient à la collectivité. L’outil garde seulement ce qui permettra de l’expliquer.'),
    champ(c, 'choix', 'Entreprise retenue', { choix: [['', 'Choisir…']].concat(c.entreprises.map(e => [nomEntreprise(e), nomEntreprise(e)])), apres: () => afficherEtape(false) }),
    champ(c, 'raisons', 'Pourquoi elle, au regard des critères annoncés', { exemple: AJ.exemples.CHOIX.raisons, lignes: 4, apres: revoirConseils }), ...c.entreprises.filter(e => c.choix && nomEntreprise(e) !== c.choix).map(e => el('div', { 'data-cle': c.motifs[e.code] ? null : 'motif' }, champ(c.motifs, e.code, 'Pourquoi pas ' + nomEntreprise(e), { exemple: AJ.exemples.CHOIX.motif, lignes: 2 }))), ...[
    a.signataire ? null : champ(a, 'signataire', 'Signataire'), a.type === 'consultation' && !a.tribunal ? champ(a, 'tribunal', 'Tribunal administratif du lieu d’exécution') : null].filter(Boolean),
    a.type === 'consultation' ? boutonsRadio(a, 'direct', 'Comment ce marché est-il conclu ?', [['', 'Après la mise en concurrence'], ['sans-offre', 'Directement : aucune offre n’était arrivée'], ['urgence', 'Directement : urgence imprévisible']], () => afficherEtape(false)) : null, a.type === 'consultation' && a.direct === 'urgence' ? champ(a, 'urgence', 'Quel événement extérieur et imprévisible ?', { lignes: 2 }) : null, a.type === 'consultation' && a.direct ? el('p', { class: 'aide' }, 'La délibération et la décision citeront ce texte. ', refBouton(a.direct === 'urgence' ? 'R. 2122-1' : 'R. 2122-2')) : null,
    el('h2', {}, 'Avant de donner l’accord'), el('p', {}, 'Un devis accepté, même par courriel, engage la collectivité. À vérifier d’abord, car après la signature il est trop tard pour changer d’entreprise :'), champ(c, 'preuvesAvant', 'Preuves de l’entreprise retenue attendues avant le', { type: 'date', aide: 'La lettre est prête dans les documents : « Demande de preuves avant signature ».' }),
    el('div', { 'data-tuto': 'verifications', 'data-cle': 'verifications' }, verificationsDuChoix().map(([t, r]) => el('div', { class: 'verif' }, caseACocher(t, c.verifications.includes(t), x => { c.verifications = x ? c.verifications.concat(t) : c.verifications.filter(y => y !== t); revoirConseils(); }), r ? refBouton(r) : null))),
    blocConseils(), el('h2', {}, 'La décision'), blocDecideur(() => afficherEtape(false)), a.decideur && !a.tribunal ? champ(a, 'tribunal', 'Tribunal administratif du lieu d’exécution') : '',
    el('div', { class: 'actions' }, el('button', { type: 'button', class: 'bouton', onclick: () => { maj(); docs.scrollIntoView(); } }, 'Préparer les documents'), c.choix ? el('button', { type: 'button', class: 'second', onclick: () => allerA('suivre', 0) }, 'Contrat signé : passer au suivi') : null), docs, barreEnregistrer());
}
// Ce que la trace et la note ont besoin de savoir, avec les vrais noms.
const constatsRestants = () => comp().entreprises.flatMap(e => criteresAnnonces().filter(x => !x.prix && !constatDe(e, x.nom).valide).map(x => nomEntreprise(e) + ', ' + x.nom));
const verifsRestantes = () => verificationsDuChoix().map(y => y[0]).filter(t => !comp().verifications.includes(t));
const pourTrace = () => { const c = comp(); return { ...c, entreprises: c.entreprises.map(e => ({ ...e, nom: nomEntreprise(e) })), liens: c.liens === 'lien' ? c.liensNote : c.liens, restants: constatsRestants(), nonCochees: verifsRestantes() }; };
const revoirConseils = () => { const z = $('contenu').querySelector('.trace-choix'); if (z) z.redessiner(); };
/* RG-93, RG-95 : à gauche ce que l'outil a conseillé, à droite ce que l'agent dit avoir fait. Rien n'est coché d'avance. */
function blocConseils() {
  const c = comp(), zone = el('section', { class: 'trace-choix', 'data-tuto': 'conseils', 'data-cle': 'conseils' }), ex = AJ.exemples.CHOIX; c.suites = c.suites || {};
  const versPrix = () => { c.critere = Math.max(0, criteresAnnonces().findIndex(k => k.prix)); allerA('comparer', 3); };
  const decision = x => x.choix ? [boutonsRadio(c.suites, x.cle, 'Conseil suivi ?', [['oui', 'Oui'], ['non', 'Non']], dessiner), c.suites[x.cle] === 'non' || (x.cle === 'proche' && c.suites.proche) ? champ(c.suites, x.cle + 'Pourquoi', x.cle === 'demarche' ? 'Qu’a-t-on fait à la place, et pourquoi\u00a0?' : c.suites[x.cle] === 'oui' ? 'Qu’a-t-on trouvé\u00a0? (facultatif)' : 'Pourquoi\u00a0?', { exemple: x.type && x.type !== 'devis' ? '' : ex[x.cle + 'Pourquoi'], lignes: 2 }) : null,
    c.suites[x.cle] === 'non' && x.type && x.type !== 'devis' ? el('p', { class: 'message' }, 'La dispense de mise en concurrence s’arrête au seuil. Demander un avis juridique avant de signer. ', refBouton('R. 2122-8')) : null]
    : x.pourquoi ? [el('p', {}, compte(x.nombre, 'point reste ouvert', 'points restent ouverts') + '.'), champ(c.suites, x.pourquoi, 'Si l’on signe quand même : pourquoi ?', { exemple: ex[x.pourquoi], lignes: 2 })]
      : x.champ === 'justification' ? champ(etat.achat, 'justification', 'Comment le montant a-t-il été estimé ?', { lignes: 2 })
        : x.suite ? el('p', { class: 'etat ok' }, x.suite) : x.champ === 'explications' ? el('button', { type: 'button', class: 'lien', onclick: versPrix }, 'Écrire la réponse de l’entreprise') : el('p', {}, 'À écrire plus haut, dans «\u00a0Pourquoi elle\u00a0».');
  function dessiner() {
    const tenait = document.activeElement && zone.contains(document.activeElement) ? [document.activeElement.dataset.cle, document.activeElement.value] : null;
    mettre(vider(zone), el('h2', {}, 'L’outil a conseillé, la collectivité a décidé'), el('p', {}, 'Dire ici ce qui a été fait. Ces lignes entrent dans le document « La trace du choix », utile le jour où l’achat est contesté.'),
      el('ul', { class: 'liste-simple' }, AJ.trace.conseils(etat.achat, pourTrace()).map(x => el('li', { class: 'carte face' }, el('div', {}, el('h3', {}, x.sujet), el('p', {}, x.conseil + ' ', x.ref ? refBouton(x.ref) : null)), el('div', { class: 'suite-donnee' }, decision(x))))),
      AJ.trace.aideIA(c) ? champ(c, 'iaNom', 'Quelle IA a aidé ?', { exemple: ex.iaNom, aide: 'Son nom et la date. La note de choix dira aussi qu’elle a aidé.', comble: 'nom de l’IA utilisée' }) : null,
      el('p', { class: 'aide' }, 'Une fois le marché signé, un juge, le préfet ou toute personne qui le demande pourra lire ce document. Régler d’abord les points ouverts, puis écrire des faits, sans jugement sur une personne. ', refBouton('L. 311-1')), el('p', { class: 'aide' }, AJ.trace.aGarder(etat.achat) + '. ', refBouton('R. 2184-12'), ' ', refBouton('R. 2184-13')));
    if (tenait) { const n = [...zone.querySelectorAll('[data-cle="' + tenait[0] + '"]')].find(k => k.value === tenait[1]); if (n) n.focus(); }
  }
  dessiner(); zone.redessiner = dessiner; return zone;
}
function documentsDuChoix() {
  const c = comp(), a = etat.achat, entreprises = c.entreprises.map(e => ({ ...e, nom: nomEntreprise(e) })), R = AJ.trace;
  const x = pourTrace(), bas = AJ.prix.prixAExpliquer(entreprises.map(e => e.prix));
  const v = verificationsDuChoix().map(y => y[0]), Q = AJ.deliberation, decision = { apres: [Q.deliberationApres(a, x)], avant: [], delegation: [Q.decision(a, x)] }[a.decideur] || [];
  return [Q.pageDecider(a, x, { restantes: v.filter(t => !c.verifications.includes(t)) }), ...decision, R.traceDuChoix(a, x), R.noteDeChoix(a, x, 'interne'), R.noteDeChoix(a, x, 'communicable'), R.courrierPressenti(a, x), ...(a.type === 'consultation' ? [] : [R.courrierAccord(a, x)]), ...entreprises.filter(e => c.choix && e.nom !== c.choix).map(e => R.courrierRefus(a, x, e)), ...entreprises.filter((e, i) => bas[i]).map(e => R.demandeExplications(a, e)),
    // RG-33 : seuils de publication de l'article R. 2196-1
    ...(a.total >= AJ.regles.n('donnees') || (a.type === 'devis' && a.total >= AJ.regles.n('donneesSansConcurrence')) ? [AJ.donnees.donneesEssentielles(a, x)] : [])];
}

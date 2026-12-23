/* Achat juste — comparer et choisir (RG-09 à RG-11, RG-17 à RG-19, RG-22, RG-24 à RG-26). L'outil ne note pas, ne classe pas, n'écarte pas. */
'use strict';
const constatDe = (e, nomCritere) => { const c = comp().constats; c[e.code] = c[e.code] || {}; return (c[e.code][nomCritere] = c[e.code][nomCritere] || { constat: '', citation: '', document: '', page: '', valide: false, source: '' }); };

/* RG-24 : un constat ne se valide que s'il s'appuie sur un passage réellement présent, ou sur un document à lire soi-même. */
function verifierConstat(e, k) {
  if (!k.constat.trim()) return { ok: false, raison: 'Écrivez d’abord ce que dit l’offre.' };
  if (k.absent) return { ok: true };
  const d = e.documents.find(x => x.nom === k.document);
  if (!d) return { ok: false, raison: 'Indiquez le document d’où vient cette information.' };
  if (!d.pages.length) return Number(k.page) > 0 ? { ok: true, note: 'document scanné, lu par l’agent' } : { ok: false, raison: 'Indiquez la page lue dans ce document scanné.' };
  const cherche = AJ.ia.nu(k.citation || '');
  if (cherche.split(' ').length < 2) return { ok: false, raison: 'Recopiez le passage de l’offre.' };
  const pages = d.pages.map(AJ.ia.nu), i = pages[Number(k.page) - 1] && pages[Number(k.page) - 1].includes(cherche) ? Number(k.page) - 1 : pages.findIndex(t => t.includes(cherche));
  return i < 0 ? { ok: false, raison: 'Ce passage n’existe pas dans le document choisi.' } : { ok: true, page: i + 1 };
}

function ecranComparaison(m) {
  const c = comp(), criteres = criteresAnnonces();
  m.append(el('h1', {}, 'Comparer les offres'));
  textesDeLEtape([]);
  if (sansOffre(m)) return;
  if (c.critere >= criteres.length) c.critere = 0;
  const vue = el('div'), onglets = el('div', { class: 'onglets', role: 'group', 'aria-label': 'Critères annoncés', 'data-tuto': 'onglets' });
  const retours = blocRetours();
  const dessiner = () => {
    vider(onglets).append(...criteres.map((x, i) => { const n = x.prix ? c.entreprises.filter(e => e.prix != null).length : c.entreprises.filter(e => constatDe(e, x.nom).valide).length; return el('button', { type: 'button', 'aria-pressed': String(i === c.critere), onclick: () => { c.critere = i; dessiner(); } }, x.nom + ' (' + n + '/' + c.entreprises.length + ')'); }));
    vider(vue).append(...(criteres[c.critere].prix ? vuePrix(criteres[c.critere], dessiner) : vueCritere(criteres[c.critere], dessiner)));
  };
  m.append(el('p', { class: 'chapo' }, 'Un critère à la fois, avec le passage de l’offre sous les yeux. Seuls les critères annoncés apparaissent.'), onglets, vue, retours, blocIA(criteres, dessiner, retours));
  dessiner();
}

// ——— Prix : calculés ici, jamais envoyés ———
const RAPPEL_PRIX = 'Relevez vous-même le total hors taxes de chaque offre.';
function montantsReperes(e) {
  return e.documents.flatMap(d => d.pages.flatMap((t, i) => AJ.prix.totauxEcrits(t).map(x => ({ ...x, ou: d.nom + (d.sansPages ? '' : ', page ' + (i + 1)) })))).slice(0, 6);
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
      reperes.length ? el('div', {}, el('span', { class: 'aide' }, 'Totaux trouvés dans l’offre. Prenez le total hors taxes :'), el('ul', { class: 'liste-simple' }, reperes.map(x => el('li', {}, el('button', { type: 'button', class: 'lien', onclick: () => { poser(P.afficher(x.montant)); dessiner(); } }, x.ligne), el('span', { class: 'meta' }, ' ' + x.ou))))) : null,
      complet ? el('div', {}, el('span', { class: 'aide' }, 'Coût complet, annoncé dans le dossier :'), champ(e, 'energie', 'Énergie par an, en kWh', { exemple: AJ.exemples.OFFRE.energie, type: 'number', apres: differer(dessiner, 900) }), champ(e, 'entretien', 'Entretien et consommables par an', { exemple: AJ.exemples.OFFRE.entretien, type: 'number', apres: differer(dessiner, 900) }), champ(e, 'fin', 'Reprise ou élimination à la fin', { exemple: AJ.exemples.OFFRE.fin, type: 'number', apres: differer(dessiner, 900) }), e.prix != null ? el('p', {}, 'Coût sur ' + (etat.achat.coutAnnees || '…') + ' ans : ', el('strong', {}, P.afficher(cout(e)))) : null) : null,
      notes && notes[i] != null ? el('p', {}, el('strong', {}, notes[i].toLocaleString('fr-FR') + ' points sur ' + critere.points)) : null,
      bas[i] ? el('div', { class: 'message' }, el('p', {}, 'Prix inférieur de ' + bas[i].ecart + ' % à celui des autres. Un écart ne suffit pas à écarter une offre : demandez des explications. ', refBouton('L. 2152-6')), champ(e, 'explications', 'Réponse de l’entreprise', { exemple: AJ.exemples.OFFRE.explications, lignes: 2 })) : null);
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
  const k = constatDe(e, critere.nom), avis = el('div', { role: 'status' }), modifie = () => { k.valide = false; };
  const docs = [['', 'Choisir…']].concat(e.documents.map(d => [d.nom, d.nom + (d.pages.length ? '' : ' (à lire à l’écran)')]));
  const valider = () => { const r = verifierConstat(e, k); if (!r.ok) { vider(avis).append(erreur('E-CONSTAT-01', r.raison)); return; } if (r.page) k.page = r.page; k.valide = true; dessiner(); annoncer('Constat validé pour ' + nomEntreprise(e) + '.'); };
  return el('section', { class: 'carte' }, el('h3', {}, nomEntreprise(e)), k.source === 'ia' && !k.valide ? el('p', { class: 'message' }, k.retrouvee ? 'Proposé par l’IA. Passage retrouvé dans l’offre : relisez-le.' : 'Proposé par l’IA, sans passage retrouvé : à vérifier.') : null,
    champ(k, 'constat', 'Ce que dit l’offre', { exemple: AJ.exemples.CONSTAT.constat, lignes: 3, apres: modifie }), caseACocher('L’offre n’en parle pas', k.absent, x => { k.absent = x; k.valide = false; if (x && !k.constat.trim()) k.constat = 'L’offre n’en parle pas.'; dessiner(); }),
    k.absent ? null : el('div', {}, champ(k, 'citation', 'Passage de l’offre', { exemple: AJ.exemples.CONSTAT.citation, lignes: 4, apres: modifie }), el('div', { class: 'duo' }, champ(k, 'document', 'Document', { choix: docs, apres: modifie }), champ(k, 'page', 'Page', { exemple: AJ.exemples.CONSTAT.page, type: 'number', apres: modifie }))),
    avis, el('button', { type: 'button', class: 'bouton', onclick: valider }, 'Valider'));
}

// ——— Aide d'une IA, facultative ———
function blocIA(criteres, dessiner, retours) {
  const c = comp(), avis = el('div', { role: 'status' }), sansPrix = criteres.filter(x => !x.prix), reponse = el('textarea', { id: 'reponse-ia', rows: 5 });
  const produire = action => {
    const r = AJ.ia.dossierMasque(c.entreprises, sansPrix); vider(avis);
    if (r.bloquants.length || !documentsLus().length) { avis.append(el('div', { class: 'message', role: 'alert' }, el('strong', {}, 'Le dossier masqué ne peut pas sortir.'), el('ul', {}, r.bloquants.map(b => el('li', {}, 'Document ' + b.document + ' : ' + (b.code === 'E-MASQUE-01' ? 'pas encore relu' : 'un nom ou un prix reste peut-être visible') + ' (' + b.code + ')'))), el('button', { type: 'button', class: 'second', onclick: () => allerA('comparer', 2) }, 'Aller les relire'))); return; }
    action(r.texte);
  };
  const lire = () => {
    const r = AJ.ia.lireReponse(reponse.value, c.entreprises, sansPrix); vider(avis);
    if (r.erreur) { avis.append(erreur(r.erreur, 'La réponse n’est pas au format attendu. Copiez-la en entier, du premier crochet au dernier.')); return; }
    for (const x of r.resultats) reprendreConstat(x);
    reprendreRetours(r); retours.dessiner();
    avis.append(el('p', { class: 'info' }, compte(r.resultats.length, 'constat repris', 'constats repris') + ', dont ' + r.resultats.filter(x => x.etat === 'retrouvee').length + ' avec un passage retrouvé dans l’offre. Aucun n’est validé : une personne doit le faire.' + (r.contradictions.length + r.questions.length ? ' Plus haut : ' + compte(r.contradictions.length, 'contradiction', 'contradictions') + ' et ' + compte(r.questions.length, 'question', 'questions') + '.' : '') + (r.ecartes.length ? ' ' + r.ecartes.length + ' lignes hors critères ont été ignorées.' : ''))); dessiner();
  };
  return el('details', { class: 'resultat', 'data-tuto': 'ia' }, el('summary', {}, 'Se faire aider par une IA (facultatif)'), el('div', { class: 'message' }, el('p', {}, 'Une offre reste couverte par le secret des affaires, même masquée. L’accord du délégué à la protection des données et de la collectivité est nécessaire avant d’envoyer quoi que ce soit. ', refBouton('L. 2132-1'))),
    el('p', {}, 'L’outil n’appelle aucune IA. Il prépare un dossier sans noms ni prix, avec la consigne. Il se donne à l’IA autorisée par la collectivité ; sa réponse se colle ici. L’IA relève aussi les contradictions et les questions à poser.'),
    el('div', { class: 'actions' }, el('button', { type: 'button', class: 'second', onclick: () => produire(t => telecharger(BIB.strToU8(t), 'Dossier masque.md', 'text/markdown')) }, 'Télécharger le dossier masqué'), el('button', { type: 'button', class: 'second', onclick: () => produire(t => copier(t, 'Dossier masqué copié.')) }, 'Le copier')),
    el('div', { class: 'champ' }, el('label', { for: 'reponse-ia' }, 'Réponse de l’IA'), reponse), el('button', { type: 'button', class: 'second', onclick: lire }, 'Reprendre la réponse'), avis);
}
const compte = (n, un, plusieurs) => n + ' ' + (n > 1 ? plusieurs : un);
function reprendreConstat(x) {
  const e = comp().entreprises.find(y => y.code === x.entreprise), k = constatDe(e, x.critere);
  if (k.valide) return; // ce que l'agent a validé n'est jamais remplacé
  const d = e.documents.find(y => y.alias === x.document), rien = /^rien trouv/i.test(x.constat);
  Object.assign(k, { constat: AJ.masquage.retablir(x.constat, e.table), citation: AJ.masquage.retablir(x.citation, e.table), document: d ? d.nom : '', page: x.page || '', valide: false, absent: false, source: 'ia', retrouvee: x.etat === 'retrouvee' });
  if (rien) k.constat = 'L’IA n’a rien trouvé. À vérifier dans l’offre.';
}

// ——— Contradictions relevées et questions aux entreprises (RG-40) ———
function reprendreRetours(r) {
  const c = comp(), clair = (e, t) => AJ.masquage.retablir(t, e.table), de = code => c.entreprises.find(y => y.code === code);
  c.contradictions = r.contradictions.map(x => { const e = de(x.entreprise); return { ...x, constat: clair(e, x.constat), passages: x.passages.map(p => { const d = e.documents.find(y => y.alias === p.document); return { citation: clair(e, p.citation), document: d ? d.nom : '', page: p.page || '' }; }) }; });
  for (const x of r.questions) { const t = clair(de(x.entreprise), x.question); if (!questionsDe(c).some(q => q.code === x.entreprise && q.texte === t)) c.questions.push({ code: x.entreprise, texte: t, raison: clair(de(x.entreprise), x.raison), garder: false }); }
}
const questionsDe = c => (c.questions = c.questions || []);
function blocRetours() {
  const c = comp(), zone = el('section', { 'data-tuto': 'questions' }), docs = el('div');
  const passage = (e, p) => el('div', {}, el('blockquote', {}, p.citation || 'Passage absent'), el('p', { class: 'meta' }, p.document ? [p.document + ', page ' + p.page + '. ', el('button', { type: 'button', class: 'lien', onclick: () => voirDansLOffre(p, e) }, 'Voir dans l’offre')] : 'Passage non retrouvé dans l’offre.'));
  zone.dessiner = () => {
    const Q = questionsDe(c), de = code => c.entreprises.find(e => e.code === code), K = (c.contradictions || []).filter(k => de(k.entreprise)); vider(docs);
    vider(zone).append(el('h2', {}, 'À faire préciser'), el('p', {}, 'Une question aide à comprendre une offre, jamais à la changer. Les entreprises restent traitées de la même façon. ', refBouton('L. 3')));
    if (K.length) zone.append(el('h3', {}, 'Contradictions proposées par l’IA'), el('div', { class: 'colonnes' }, K.map(k => el('section', { class: 'carte' }, el('h4', {}, nomEntreprise(de(k.entreprise))), el('p', {}, k.constat), el('p', { class: 'etat ' + (k.etat === 'retrouvee' ? 'ok' : 'ko') }, k.etat === 'retrouvee' ? 'Les deux passages existent dans l’offre.' : 'Un passage manque : à vérifier dans l’offre.'), k.passages.map(p => passage(de(k.entreprise), p)),
      el('div', { class: 'actions' }, k.etat === 'retrouvee' ? el('button', { type: 'button', class: 'second', onclick: () => { Q.push({ code: k.entreprise, texte: 'Votre offre indique « ' + k.passages[0].citation + ' », puis « ' + k.passages[1].citation + ' ». Quelle information est exacte ?', raison: '', garder: true }); c.contradictions = c.contradictions.filter(y => y !== k); zone.dessiner(); } }, 'En faire une question') : null, el('button', { type: 'button', class: 'lien', onclick: () => { c.contradictions = c.contradictions.filter(y => y !== k); zone.dessiner(); } }, 'Écarter'))))));
    if (Q.length) zone.append(el('ul', { class: 'liste-simple questions' }, Q.filter(q => de(q.code)).map((q, i) => { const id = 'question' + i, t = el('textarea', { id, rows: 2, oninput: () => { q.texte = t.value; } }); t.value = q.texte; return el('li', { class: 'carte' }, el('label', { for: id }, 'Question à ' + nomEntreprise(de(q.code))), t, q.raison ? el('p', { class: 'meta' }, 'Pourquoi : ' + q.raison) : null, caseACocher('La poser', q.garder, x => { q.garder = x; bouton(); }), el('button', { type: 'button', class: 'lien', onclick: () => { Q.splice(Q.indexOf(q), 1); zone.dessiner(); } }, 'Retirer', el('span', { class: 'cache' }, ' cette question'))); })));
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
  m.append(el('h1', {}, 'Choisir et garder la trace'));
  textesDeLEtape(['L. 2152-7', 'R. 2181-1', 'R. 2181-2', 'R. 2182-4', ...(etat.achat.genre && etat.achat.genre !== 'commune' ? [delegation()[1]] : ['L. 2122-22', 'L. 2122-21-1']), 'Arrêté du 22/12/2022, art. 1', 'L. 551-1', 'L. 551-4', 'R. 312-11', 'L. 311-6']);
  if (sansOffre(m)) return;
  actualiserDemarche();
  const restants = c.entreprises.flatMap(e => criteresAnnonces().filter(x => !x.prix && !constatDe(e, x.nom).valide).map(x => nomEntreprise(e) + ' : ' + x.nom)), docs = el('div');
  const maj = () => { vider(docs).append(el('h2', {}, 'Les documents'), zoneDocuments(documentsDuChoix())); };
  if (restants.length) m.append(el('div', { class: 'message' }, el('strong', {}, 'Constats non validés'), el('ul', {}, restants.map(x => el('li', {}, x))), 'La note de choix les indiquera comme non validés.'));
  if (c.choix && etat.suivi.entreprise && etat.suivi.entreprise !== c.choix && !etat.suivi.notification) etat.suivi.entreprise = etat.suivi.montant = '';
  if (a.direct == null) a.direct = '';
  mettre(m, el('p', { class: 'chapo' }, 'La décision revient à la collectivité. L’outil garde seulement ce qui permettra de l’expliquer.'),
    champ(c, 'choix', 'Entreprise retenue', { choix: [['', 'Choisir…']].concat(c.entreprises.map(e => [nomEntreprise(e), nomEntreprise(e)])), apres: () => afficherEtape(false) }),
    champ(c, 'raisons', 'Pourquoi elle, au regard des critères annoncés', { exemple: AJ.exemples.CHOIX.raisons, lignes: 4 }), ...c.entreprises.filter(e => c.choix && nomEntreprise(e) !== c.choix).map(e => el('div', { 'data-cle': c.motifs[e.code] ? null : 'motif' }, champ(c.motifs, e.code, 'Pourquoi pas ' + nomEntreprise(e), { exemple: AJ.exemples.CHOIX.motif, lignes: 2 }))), ...[
    a.signataire ? null : champ(a, 'signataire', 'Signataire'), a.type === 'consultation' && !a.tribunal ? champ(a, 'tribunal', 'Tribunal administratif du lieu d’exécution') : null].filter(Boolean),
    a.type === 'consultation' ? boutonsRadio(a, 'direct', 'Comment ce marché est-il conclu ?', [['', 'Après la mise en concurrence'], ['sans-offre', 'Directement : aucune offre n’était arrivée'], ['urgence', 'Directement : urgence imprévisible']], () => afficherEtape(false)) : null, a.type === 'consultation' && a.direct === 'urgence' ? champ(a, 'urgence', 'Quel événement extérieur et imprévisible ?', { lignes: 2 }) : null, a.type === 'consultation' && a.direct ? el('p', { class: 'aide' }, 'La délibération et la décision citeront ce texte. ', refBouton(a.direct === 'urgence' ? 'R. 2122-1' : 'R. 2122-2')) : null,
    el('h2', {}, 'Avant de donner l’accord'), el('p', {}, 'Un devis accepté, même par courriel, engage la collectivité. À vérifier d’abord, car après la signature il est trop tard pour changer d’entreprise :'), champ(c, 'preuvesAvant', 'Preuves de l’entreprise retenue attendues avant le', { type: 'date', aide: 'La lettre est prête dans les documents : « Demande de preuves avant signature ».' }),
    el('div', { 'data-tuto': 'verifications', 'data-cle': 'verifications' }, verificationsDuChoix().map(([t, r]) => el('div', { class: 'verif' }, caseACocher(t, c.verifications.includes(t), x => { c.verifications = x ? c.verifications.concat(t) : c.verifications.filter(y => y !== t); }), r ? refBouton(r) : null))),
    el('h2', {}, 'La décision'), blocDecideur(() => afficherEtape(false)), a.decideur && !a.tribunal ? champ(a, 'tribunal', 'Tribunal administratif du lieu d’exécution') : '',
    el('div', { class: 'actions' }, el('button', { type: 'button', class: 'bouton', onclick: () => { maj(); docs.scrollIntoView(); } }, 'Préparer les documents'), c.choix ? el('button', { type: 'button', class: 'second', onclick: () => allerA('suivre', 0) }, 'Contrat signé : passer au suivi') : null), docs);
}
function documentsDuChoix() {
  const c = comp(), a = etat.achat, entreprises = c.entreprises.map(e => ({ ...e, nom: nomEntreprise(e) })), R = AJ.trace;
  const x = { ...c, entreprises, liens: c.liens === 'lien' ? c.liensNote : c.liens }, bas = AJ.prix.prixAExpliquer(entreprises.map(e => e.prix));
  const v = verificationsDuChoix().map(y => y[0]), Q = AJ.deliberation, decision = { apres: [Q.deliberationApres(a, x)], avant: [], delegation: [Q.decision(a, x)] }[a.decideur] || [];
  return [Q.pageDecider(a, x, { restantes: v.filter(t => !c.verifications.includes(t)) }), ...decision, R.noteDeChoix(a, x, 'interne'), R.noteDeChoix(a, x, 'communicable'), R.courrierPressenti(a, x), ...(a.type === 'consultation' ? [] : [R.courrierAccord(a, x)]), ...entreprises.filter(e => c.choix && e.nom !== c.choix).map(e => R.courrierRefus(a, x, e)), ...entreprises.filter((e, i) => bas[i]).map(e => R.demandeExplications(a, e)),
    // RG-33 : seuils de publication de l'article R. 2196-1
    ...(a.total >= AJ.regles.n('donnees') || (a.type === 'devis' && a.total >= AJ.regles.n('donneesSansConcurrence')) ? [AJ.donnees.donneesEssentielles(a, x)] : [])];
}

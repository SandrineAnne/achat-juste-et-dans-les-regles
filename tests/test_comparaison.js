// RG-06, RG-07, RG-08, RG-09, RG-10, RG-11, RG-18, RG-19, RG-24, RG-39 à RG-42, RG-79 à RG-86 — entreprises entièrement inventées
const assert = require('assert'), M = require('../src/coeur/masquage.js'), P = require('../src/coeur/prix.js'), I = require('../src/coeur/ia.js');
const PAGE = `SARL Toits Fictifs — 12 rue des Essais, 00000 Valmorin-sur-Test
Tél. 01 99 00 12 34 — contact@toits-fictifs.invalid — www.toits-fictifs.invalid
SIRET : 000 000 000 00000   RCS Valmorin
IBAN FR00 0000 0000 0000 0000 0000 000
Interlocuteur : Mme Jeanne EXEMPLE, conductrice de travaux
TOITS-FICTIFS déposera 420 m² de tuiles en 8 semaines. Montant : 98 450,00 € HT. Prix unitaire 212,50
Chantier de référence : Mairie de Clairbois. Mme EXEMPLE suivra le chantier. Pente de 35,50 m et 12,25 %.`;
const ctx = { noms: ['SARL Toits Fictifs'], tousLesNoms: ['SARL Toits Fictifs', 'Couvertures Inventées'] };
function masque(t, c) { const p = M.reperer(t, c || ctx), table = M.nouvelleTable(); return { p, table, t: M.masquer(t, p, table, 'A') }; }
function test_rg07_rien_d_identifiant_ne_reste() {
  const { t } = masque(PAGE);
  for (const x of ['Fictifs', 'FICTIFS', 'fictifs', 'Jeanne', 'EXEMPLE', 'rue des Essais', '00000', '01 99', 'FR00', 'IBAN FR', 'invalid']) assert(!t.includes(x), x + ' reste dans : ' + t);
}
function test_rg09_prix_masques_mesures_gardees() {
  const { t } = masque(PAGE); assert(!t.includes('98 450') && !t.includes('212,50'));
  for (const x of ['420 m²', '8 semaines', '35,50 m', '12,25 %']) assert(t.includes(x), x);
}
function test_rg07_reference_de_chantier_signalee() { const r = masque(PAGE).p.find(x => x.genre === 'reference'); assert(r && r.etat === 'a-decider' && r.valeur === 'Mairie de Clairbois'); }
function test_rg06_codes_dans_l_ordre_et_stables() {
  assert.deepEqual([0, 1, 25, 26].map(M.code), ['A', 'B', 'Z', 'AA']);
  const { t } = masque(PAGE); assert.equal((t.match(/\[Entreprise A\]/g) || []).length, 2);
}
function test_autres_candidats_masques() { assert(!masque('Nous avons travaillé avec COUVERTURES INVENTÉES en groupement.').t.includes('INVENT')); }
function test_rg07_ville_masquee_partout() {
  assert.deepEqual(M.villesDe('12 rue X, 00000 Clairbois-sur-Test\nRCS Montfictif'), ['Clairbois-sur-Test', 'Clairbois', 'Montfictif']);
  assert(!masque('Plateforme de Clairbois, à 14 km', { noms: ['Zed'], lieux: ['Clairbois'] }).t.includes('Clairbois'));
}
function test_noms_retablis() { const { t, table } = masque(PAGE); const r = M.retablir(t, table); assert(r.includes('98 450,00 € HT') && r.includes('01 99 00 12 34') && r.includes('Jeanne EXEMPLE')); }
function test_rg08_seconde_lecture() {
  const { t, p } = masque(PAGE); assert.deepEqual(M.resteAMasquer(t, ctx, p.filter(x => x.etat !== 'masque')), []);
  assert(M.resteAMasquer(t + ' rappeler le 06 39 98 00 00', ctx, []).length === 1);
}
function test_rg08_dossier_bloque_sans_relecture() {
  const e = [{ code: 'A', documents: [{ alias: 'A-1', pages: ['x'], masque: ['texte'], relu: false, restes: [] }] }];
  assert.equal(I.dossierMasque(e, []).bloquants[0].code, 'E-MASQUE-01'); assert.equal(I.dossierMasque(e, []).texte, '');
  e[0].documents[0].relu = true; assert(I.dossierMasque(e, [{ nom: 'Délai' }]).texte.includes('### Page 1'));
  e[0].documents[0].restes = [{}]; assert.equal(I.dossierMasque(e, []).bloquants[0].code, 'E-MASQUE-02');
}
function test_rg11_rg24_citation_verifiee() {
  const e = [{ code: 'A', documents: [{ alias: 'A-1', pages: ['', ''], masque: ['Page une.', '[Entreprise A] déposera 420 m² de tuiles en 8 semaines.'] }] }], c = [{ nom: 'Délai' }];
  const r = I.lireReponse('Voici : [{"entreprise":"A","critere":"délai","constat":"8 semaines","citation":"déposera 420 m² de tuiles en 8 semaines","page":1},{"entreprise":"[Entreprise A]","critere":"Délai","constat":"6 semaines","citation":"travaux finis en six semaines","page":2},{"entreprise":"Z","critere":"Délai"}]', e, c);
  assert.equal(r.resultats[0].etat, 'retrouvee'); assert.equal(r.resultats[0].page, 2); assert.equal(r.resultats[1].etat, 'a-verifier'); assert.equal(r.ecartes.length, 1);
  assert.equal(I.lireReponse('rien', e, c).erreur, 'E-IA-01');
}
function test_montants() {
  for (const [t, c] of [['98 450,00 € HT', 9845000], ['98.450,00', 9845000], ['98450.5', 9845050], ['1.200', 120000], ['12\u202f345', 1234500], ['abc', null], ['', null], ['-5', null]]) assert.equal(P.lireMontant(t), c, t);
}
function test_faux_montant_jamais_propose() {
  assert.deepEqual(P.totauxEcrits('Couverture m² 420 118,00 49 560,00\nTotal HT : 123 225,60 €\nTVA 20 % : 1,00 €').map(x => x.montant), [12322560]);
}
function test_rg18_note_de_prix() {
  assert.deepEqual(P.notesPrix([100, 125, 200, null], 40), [40, 32, 20, null]);
  assert(P.verifierFormule(P.proportionnelle, 40).valable);
  assert(!P.verifierFormule((p, m, n) => n * (1 - (p - m) / (10 * p)), 40).valable);
}
function test_rg19_prix_bas_signale_sans_ecarter() { assert.deepEqual(P.prixAExpliquer([60, 100, 110]), [{ ecart: 43 }, null, null]); assert.deepEqual(P.prixAExpliquer([60]), [null]); }
function test_rg10_ni_classement_ni_note_globale() { for (const m of [P, I]) assert(!Object.keys(m).some(k => /class|rang|total|meilleur/i.test(k))); assert(/Ne note pas, ne classe pas/.test(I.CONSIGNE)); }
function test_rg39_forme_et_taille_masquees() {
  const M = require('../src/coeur/masquage.js'), genres = t => M.reperer(t).filter(p => p.etat === 'masque').map(p => p.valeur);
  for (const [t, v] of [['Notre entreprise de trois personnes', 'entreprise de trois personnes'], ['EURL au capital de 8 000 €', 'EURL'], ['Société par actions simplifiée', 'Société par actions simplifiée'], ['Effectif : 12 personnes', 'Effectif : 12 personnes'], ['une vingtaine de salariés', 'une vingtaine de salariés'], ['créée en 1987', 'créée en 1987'], ['police n° 4567891A', '4567891A'], ['voir toitures-exemple.fr', 'toitures-exemple.fr']]) assert(genres(t).includes(v), t + ' → ' + genres(t));
  for (const t of ['Une équipe de 3 personnes sur le chantier pendant 6 semaines.', 'Le SAS d’entrée sera protégé.', 'Norme NF EN 1304', 'Isolation 200 mm', 'contrat du 12 mars', 'garantie depuis la réception', 'Le délai d’exécution est de 2 mois']) assert.deepEqual(genres(t), [], t + ' → ' + genres(t));
  const s = M.reperer('Cordialement,\nJean EXEMPLE\nTotal HT'); assert.equal(s.length, 1); assert.equal(s[0].etat, 'a-decider');
}
function test_rg40_contradictions_et_questions() {
  const e = [{ code: 'A', documents: [{ alias: 'A-1', masque: ['Le chantier dure six semaines au total.', 'Prévoir dix semaines de travaux sur place.'] }] }], c = [{ nom: 'Délai' }];
  const r = I.lireReponse('Voici :\n```json\n' + JSON.stringify({ constats: [null, { entreprise: 'A', critere: 'Délai', constat: 'x', citation: 'chantier dure six semaines', page: 1 }], contradictions: [{ entreprise: 'A', constat: 'deux délais', citation: 'Le chantier dure six semaines', citation2: 'Prévoir dix semaines de travaux', page: 1, page2: 1 }, { entreprise: 'A', constat: 'inventé', citation: 'Le chantier dure six semaines', citation2: 'livraison en trois jours ouvrés' }, { entreprise: 'Z', constat: 'x' }], questions: [{ entreprise: 'A', question: 'Quel délai ?' }, { entreprise: 'A', question: '' }] }) + '\n```', e, c);
  assert.equal(r.resultats[0].etat, 'retrouvee'); assert.deepEqual(r.contradictions.map(x => x.etat), ['retrouvee', 'a-verifier']); assert.equal(r.contradictions[0].passages[1].page, 2); assert.equal(r.questions.length, 1);
  assert.equal(I.lireReponse('[{"entreprise":"A","critere":"Délai","constat":"x","citation":"","page":0}]', e, c).resultats.length, 1, 'ancien format accepté'); assert.equal(I.lireReponse('{"autre":1}', e, c).erreur, 'E-IA-01');
  const t = I.dossierMasque([{ code: 'A', documents: [{ alias: 'A-1', pages: ['x'], masque: ['x'], relu: true, restes: [] }, { alias: 'A-2', pages: [] }] }], [{ nom: 'Délai' }]).texte; assert(t.includes('illisibles') && t.includes('document A-2'));
  const T = require('../src/coeur/trames.js'), l = T.texteDe(require('../src/coeur/trace.js').demandePrecisions({ objet: 'o', commune: 'c' }, { code: 'A', nom: 'X' }, ['Quel délai ?'])); assert(l.includes('Quel délai ?') && l.includes('ne change ni son contenu ni son prix'));
}
function test_rg41_consigne_du_besoin() {
  const t = I.consigneBesoin({ objet: 'Toit', montant: 98765, commune: 'Commune de Testville', lieuCommune: 'Testville', adresse: '1 rue du Test', acheteurId: 'c00000', quantites: [{ designation: 'Tuiles', quantite: 5, unite: 'm²' }] }, { nom: 'Bâtiment', questions: ['Quel accès ?'] });
  for (const x of ['98765', '98 765', 'Testville', 'rue du Test']) assert(!t.includes(x), x); assert(t.includes('[À COMPLÉTER : ') && t.includes('Tuiles 5 m²') && t.includes('Quel accès ?') && /Ne propose ni prix/.test(t));
}
function test_rg42_la_page_n_appelle_personne() {
  const fs = require('fs'), path = require('path'), R = path.join(__dirname, '..'), lire = f => fs.readFileSync(path.join(R, f), 'utf8');
  assert(lire('src/index.html').includes("connect-src 'none'")); const p = lire('build/publier.py'); assert(p.includes("connect-src 'none'; worker-src 'self'; manifest-src 'self'"));
  const code = lire('src/site/installation.js'); assert(!/fetch\(|XMLHttpRequest|sendBeacon|WebSocket|EventSource/.test(code)); assert(!/https?:\/\//.test(lire('src/site/sw.js')), 'le fichier de mise à jour ne connaît que son propre site');
  assert(code.includes('travailEnCours()'), 'un travail en cours est protégé'); for (const f of fs.readdirSync(path.join(R, 'src/ecrans'))) assert(!/serviceWorker/.test(lire('src/ecrans/' + f)), f);
}
// Une offre entière, comme à l'écran : ce qu'une page apprend sert aux autres.
function offre(pages, c = {}) { const k = M.connus(pages), T = M.nouvelleTable(), x = { noms: ['SARL Toits Fictifs'], lieux: [...new Set(pages.flatMap(M.villesDe))], ...k, ...c }, p = pages.map(t => M.reperer(t, x)); return { table: T, passages: p, masque: pages.map((t, i) => M.masquer(t, p[i], T, 'A')), decider: p.flat().filter(y => y.etat === 'a-decider').map(y => y.valeur) }; }
function test_rg79_personnes_dans_toutes_les_tournures() {
  for (const [t, x] of [['Paul Durand, gérant, suivra le chantier.', 'Durand'], ['Votre interlocuteur sera Paul Durand.', 'Durand'], ['Chef d’équipe : Karim Exemple (15 ans)', 'Karim'], ['Suivi : P. DURAND', 'DURAND'], ['Le 12 mars. DURAND Paul', 'DURAND'], ['monsieur durand passera', 'durand'], ['Madame Anne-Sophie de La Tour-Exemple', 'Tour'], ['Votre interlocutrice sera Mme Jeanne Essai.', 'Essai'], ['Nom : GIRARD\nPrénom : Sophie', 'GIRARD'], ['Zed Exemplaire, conducteur de travaux', 'Exemplaire'], ['M. et Mme Petit, cogérants', 'Petit'], ['Le dossier est suivi par Nguyen Van An.', 'Nguyen']]) assert(!offre([t]).masque[0].includes(x), t + ' → ' + offre([t]).masque[0]);
  assert(offre(['Compagnons : Lucas, Enzo']).decider.includes('Lucas'), 'un prénom seul : l’agent décide');
  for (const t of ['Une équipe de 4 personnes. Le chef de chantier passe chaque jour.', 'Responsable Sécurité Environnement désigné.', 'Monsieur le Maire, Madame la Directrice', 'Le petit outillage est compris. Petit matériel fourni.', 'A. Description des travaux\nB. Moyens humains', 'Tuiles de Bourgogne, ardoise d’Angers', 'École maternelle Jacques Prévert']) assert.equal(M.reperer(t).filter(p => ['personne', 'signature'].includes(p.genre)).length, 0, t + ' → ' + JSON.stringify(M.reperer(t)));
}
function test_rg79_ce_qu_une_page_apprend_sert_aux_autres() {
  const { masque } = offre(['Représentée par M. Paul DURAND. Sous-traitant : SAS Zinc Imaginaire.', 'DURAND assurera le suivi. Zinc Imaginaire pose le zinc. Fait à Clairbois.', 'Atelier de Clairbois, Paul présent.']);
  for (const x of ['DURAND', 'Paul', 'Zinc Imaginaire', 'Clairbois']) assert(!masque.join('\n').includes(x), x + ' : ' + masque.join('\n'));
  assert(masque[1].includes('pose le zinc'), 'le mot ordinaire reste');
}
function test_rg79_nom_ecrit_autrement() {
  for (const t of ['T O I T S  F I C T I F S', 'ToitsFictifs45', 'toits_fictifs', 'contact [at] toits-fictifs [dot] fr', '@toits.fictifs', 'La société Fictifs']) assert(!/f\s?i\s?c\s?t\s?i\s?f/i.test(offre([t]).masque[0]), t + ' → ' + offre([t]).masque[0]);
}
function test_rg09_prix_sous_toutes_les_formes() {
  for (const t of ['Total HT 98 450.00', '€ 98 450', '98 450 HT', 'Total général : 98450', '45€/m2', '1200 euros HT', 'quatre-vingt-dix-huit mille quatre cent cinquante euros', 'Montant : 2 150 000']) assert(!/98|45|1200|quatre|2 150/.test(offre([t]).masque[0]), t + ' → ' + offre([t]).masque[0]);
  for (const t of ['420 m²', 'voie de 8,00 mètres', 'le 12/03/2027', 'article 12.3', 'R = 7,50 m².K/W', 'classe A2-s1,d0', '2027.06', 'Total 1 200 m²', 'budget 2027']) assert.equal(M.reperer(t).filter(p => p.genre === 'prix').length, 0, t);
}
function test_rg80_seconde_lecture_independante() {
  assert.deepEqual(M.visibles(['Dépose des tuiles à Pithiviers, avec Trackunit. [Personne A1] suit. Notre siège d’Amboise.']).map(x => x.mot), ['Amboise', 'Pithiviers', 'Trackunit']);
  assert.deepEqual(M.visibles(['Norme NF EN 1304, PVC, Fourniture et pose.', 'Pithiviers'], ['Pithiviers']), []);
}
function test_rg81_selection_a_la_souris() {
  const t = 'Avec Zoran Exemple, gérant (Moulin des Essais). Chantier\nde Clairbois.';
  for (const s of ['Exemple, gérant', '(Moulin des Essais)', 'Chantier de Clairbois', 'lairbois']) assert(M.compterChoix(t, s) === 1, s); assert.equal(M.compterChoix(t, 'absent'), 0);
  const p = M.reperer(t, { ajouts: ['lairbois'] }).find(x => x.genre === 'manuel'); assert.equal(p.valeur, 'Clairbois', 'le mot entier');
}
function test_rg82_vrais_noms_remis_meme_si_l_ia_abime_les_codes() {
  const o = offre(['SARL Toits Fictifs, Mme Exemple puis Jeanne Exemple. Tél. 01 99 00 12 34.']), T = M.tableCommune([{ code: 'A', table: o.table }, { code: 'B' }], e => (e.code === 'A' ? 'SARL Toits Fictifs' : 'Couvertures Inventées')), v = x => M.remettre(x, T).texte;
  assert.equal(o.masque[0], '[Entreprise A], Mme [Personne A1] puis [Personne A1]. Tél. [Téléphone A1].');
  for (const x of ['[Personne A1]', '[personne a1]', '[Personne A 1]', '[Personne\u00a0A1]', '\\[Personne A1\\]', 'Personne A1']) assert.equal(v(x), 'Jeanne Exemple', x);
  assert.equal(v('**[Entreprise A]** et (Entreprise B)'), '**SARL Toits Fictifs** et (Couvertures Inventées)'); assert.equal(v('L’[Entreprise A] prévoit'), 'L’entreprise SARL Toits Fictifs prévoit');
  for (const x of ['L’entreprise a répondu', 'L’ENTREPRISE A RÉPONDU', 'l’entreprise à taille humaine', 'personne au bureau', '[À COMPLÉTER : date]']) assert.equal(v(x), x);
  const r = M.remettre('[Personne A9] et [Entreprise Z]', T); assert.deepEqual(r.inconnus, ['[Personne A9]', '[Entreprise Z]']); assert.equal(r.remis, 0); assert.equal(r.texte, '[Personne A9] et [Entreprise Z]');
}
function test_rg82_un_code_ne_change_jamais_de_sens() {
  const T = M.nouvelleTable(), m = t => M.masquer(t, M.reperer(t), T, 'A'); m('M. Paul Durand'); const avant = new Map(T.parCode); m('Mme Sophie Girard et M. Paul Durand'); m('01 99 00 12 34');
  for (const [c, v] of avant) assert.equal(T.parCode.get(c), v); assert.equal(m('Mme Sophie Girard'), 'Mme [Personne A2]');
  const U = M.depuisFichier(JSON.parse(JSON.stringify(M.versFichier(T)))); assert.deepEqual([...U.parCode], [...T.parCode]); assert.equal(M.masquer('M. Karim Zed', M.reperer('M. Karim Zed'), U, 'A'), 'M. [Personne A3]'); assert.deepEqual([...M.depuisFichier({ codes: 'x', valeurs: [[1]], compteurs: { a: 'b' } }).parCode], []);
}
function test_rg82_passage_exact_de_l_offre() {
  const t = 'Les TOITS-FICTIFS déposeront 420 m² avec Mme EXEMPLE, en 8 semaines.', p = M.reperer(t, { noms: ['SARL Toits Fictifs'] }), T = M.nouvelleTable(), m = M.masquer(t, p, T, 'A'), ou = M.situer(m, '[Entreprise A] déposeront 420 m² avec Mme [Personne A1]');
  assert.equal(M.original(t, p, T, 'A', ou), 'TOITS-FICTIFS déposeront 420 m² avec Mme EXEMPLE'); assert.equal(M.situer('un délai de 15 jours ouvrés', '5 jours ouvrés'), null, '« 5 jours » n’est pas dans « 15 jours »');
}
function test_rg83_reponse_abimee() {
  const e = [{ code: 'A', documents: [{ alias: 'A-1', masque: ['[Entreprise A] déposera 420 m² de tuiles, avec soin, en 8 semaines.'] }] }], c = [{ nom: 'Délai d’exécution' }, { nom: 'Qualité' }];
  const k = '{"entreprise":"A","critere":"Délai d\'exécution","constat":"8 semaines","citation":"déposera 420 m² de tuiles","page":1}', b = '{"constats":[' + k + ']}';
  for (const [n, t] of Object.entries({ avant: 'Pour [Entreprise A] :\n' + b, virgule: '{"constats":[' + k + ',]}', courbes: b.replace(/"([^"]*)"/g, '“$1”'), retour: b.replace('420 m² de', '420 m²\nde'), apres: b + '\nLes codes {…} sont gardés.', titre: b.replace("d'exécution", "d'exécution (30 points)"), bas: b.replace('"A"', '"entreprise a"') })) { const r = I.lireReponse(t, e, c); assert.equal(r.erreur, undefined, n); assert.equal(r.resultats[0].etat, 'retrouvee', n); assert.equal(r.coupee, false, n); }
  assert.equal(I.lireReponse(b + '\n' + b, e, c).resultats.length, 2); const coupee = I.lireReponse('{"constats":[' + k + ',{"entreprise":"A","crit', e, c); assert(coupee.coupee && coupee.resultats.length === 1);
  const u = x => I.lireReponse('{"constats":[' + JSON.stringify({ entreprise: 'A', critere: 'Qualité', page: 1, ...x }) + ']}', e, c).resultats[0]; assert.equal(u({ constat: 'x', citation: 'déposera 420 m² … en 8 semaines' }).etat, 'retrouvee'); assert.equal(u({ constat: 'x', citation: 'en 8 semaines … déposera 420 m²' }).etat, 'a-verifier', 'l’ordre compte');
  assert.deepEqual(u({ constat: '6 semaines pour 420 m²', citation: 'déposera 420 m² de tuiles, avec soin, en 8 semaines' }).chiffres, ['6']); assert.deepEqual(I.chiffresAbsents('Huit semaines', 'en 8 semaines'), []);
  assert.equal(I.lireReponse('{"dossier":"k7f3aa","constats":[' + k + ']}', e, c).dossier, 'K7F3AA', 'la référence du dossier revient'); assert(I.dossierMasque([{ code: 'A', documents: [{ alias: 'A-1', pages: ['x'], masque: ['x'], relu: true, restes: [] }] }], c, 'K7F3AA').texte.includes('{"dossier":"K7F3AA"'));
  const t = Date.now(); I.lireReponse('[Entreprise A] " '.repeat(20000), e, c); assert(Date.now() - t < 1500, 'un long texte ne bloque pas');
}
function test_rg19_totaux_avec_ou_sans_tva() {
  const l = P.totauxEcrits('Total HT 98 450.00\nTVA 20 % 19 690,00 €\nTotal TTC 118 140,00 €\nMontant total : € 49 900\nTotal HT | 81 270,00 €\nMontant de la garantie : 5 000 €\nTotal 420 m²');
  assert.deepEqual(l.map(x => [x.montant, x.ttc]), [[9845000, false], [11814000, true], [4990000, false], [8127000, false]]);
}
function test_rg79_lieu_du_chantier_lisible() { const p = M.reperer('Chantier à l’École Jean Exemple, 2 rue du Bourg.', { publics: 'École Jean Exemple ; 2 rue du Bourg' }); assert(p.every(x => x.etat === 'garde'), JSON.stringify(p)); }
module.exports = { test_rg79_personnes_dans_toutes_les_tournures, test_rg79_ce_qu_une_page_apprend_sert_aux_autres, test_rg79_nom_ecrit_autrement, test_rg79_lieu_du_chantier_lisible, test_rg09_prix_sous_toutes_les_formes, test_rg80_seconde_lecture_independante, test_rg81_selection_a_la_souris, test_rg82_vrais_noms_remis_meme_si_l_ia_abime_les_codes, test_rg82_un_code_ne_change_jamais_de_sens, test_rg82_passage_exact_de_l_offre, test_rg83_reponse_abimee, test_rg19_totaux_avec_ou_sans_tva, test_rg39_forme_et_taille_masquees, test_rg40_contradictions_et_questions, test_rg41_consigne_du_besoin, test_rg42_la_page_n_appelle_personne, test_faux_montant_jamais_propose, test_rg07_rien_d_identifiant_ne_reste, test_rg09_prix_masques_mesures_gardees, test_rg07_reference_de_chantier_signalee, test_rg06_codes_dans_l_ordre_et_stables, test_autres_candidats_masques, test_rg07_ville_masquee_partout, test_noms_retablis, test_rg08_seconde_lecture, test_rg08_dossier_bloque_sans_relecture, test_rg11_rg24_citation_verifiee, test_montants, test_rg18_note_de_prix, test_rg19_prix_bas_signale_sans_ecarter, test_rg10_ni_classement_ni_note_globale };
if (require.main === module) { let ko = 0; for (const [n, f] of Object.entries(module.exports)) { try { f(); console.log('ok   ' + n); } catch (e) { ko++; console.log('ÉCHEC ' + n + ' : ' + e.message.slice(0, 700)); } } process.exit(ko ? 1 : 0); }

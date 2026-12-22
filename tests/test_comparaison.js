// RG-06, RG-07, RG-08, RG-09, RG-10, RG-11, RG-18, RG-19, RG-24, RG-39, RG-40, RG-41, RG-42 — entreprises entièrement inventées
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
module.exports = { test_rg39_forme_et_taille_masquees, test_rg40_contradictions_et_questions, test_rg41_consigne_du_besoin, test_rg42_la_page_n_appelle_personne, test_faux_montant_jamais_propose, test_rg07_rien_d_identifiant_ne_reste, test_rg09_prix_masques_mesures_gardees, test_rg07_reference_de_chantier_signalee, test_rg06_codes_dans_l_ordre_et_stables, test_autres_candidats_masques, test_rg07_ville_masquee_partout, test_noms_retablis, test_rg08_seconde_lecture, test_rg08_dossier_bloque_sans_relecture, test_rg11_rg24_citation_verifiee, test_montants, test_rg18_note_de_prix, test_rg19_prix_bas_signale_sans_ecarter, test_rg10_ni_classement_ni_note_globale };
if (require.main === module) { let ko = 0; for (const [n, f] of Object.entries(module.exports)) { try { f(); console.log('ok   ' + n); } catch (e) { ko++; console.log('ÉCHEC ' + n + ' : ' + e.message.slice(0, 700)); } } process.exit(ko ? 1 : 0); }

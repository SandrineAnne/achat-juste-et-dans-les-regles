/* Peut-on se le permettre ? (RG-87 à RG-92). Les vrais comptes publiés sont essayés. */
'use strict';
const assert = require('assert'), { execFileSync } = require('child_process'), path = require('path');
const R = require('../src/coeur/referentiels.js'), B = require('../src/coeur/soutenir.js'), T = require('../src/coeur/trames.js'), D = require('../src/coeur/deliberation.js'), P = require('../src/coeur/preuves.js'), G = require('../src/coeur/regles.js'), etat = require('../src/referentiels/etat.json');
R.brancher(nom => execFileSync('unzip', ['-p', path.join(__dirname, '../src/referentiels/referentiels.zip'), nom], { maxBuffer: 1 << 28 }).toString('utf8'));
const pres = (a, b, e = 0.011) => assert(Math.abs(a - b) < e, a + ' ≠ ' + b), a = (b, x) => ({ acheteurId: 'c45082', genre: 'commune', commune: 'Commune de Châteauneuf-sur-Loire', objet: 'Toit', famille: 'batiment', nature: 'travaux', montant: 100000, budget: b, ...x });

function test_rg87_comptes_presents_et_coherents() {
  let n = 0; for (const c of R.tables.communes()) { const x = R.comptes('c' + c[0]); if (!x) continue; n++; assert(Number.isFinite(x.recettes) && x.recettes > 0, c[1]); assert(x.annees >= 1 && x.annees <= 5, c[1]); assert(Number.isFinite(x.epargne) && Number.isFinite(x.reserves), c[1]); }
  assert.equal(n, etat.comptesCommunes); assert(n > .97 * etat.communes); assert(etat.comptesGroupements > .9 * etat.groupements); assert(etat.comptes >= 2025);
  const g = R.tables.groupements().filter(x => R.comptes('g' + x[0])).length; assert.equal(g, etat.comptesGroupements); assert.equal(R.comptes(''), null); assert.equal(R.comptes('c99999'), null); assert.equal(R.comptes('x45234'), null);
}
function test_rg87_valeurs_relues_a_la_source() { // relevées une à une sur data.ofgl.fr le 23/12/2026, exercice 2025, budget principal
  if (etat.comptes !== 2025) return; // les comptes changent chaque année ; les autres essais restent
  const o = R.comptes('c45234'); assert.deepEqual([o.recettes, o.epargne, o.rembourse, o.dette, o.reserves], [189531371, 32801458, 9892660, 90346385, 15683836]); pres(o.equipement, (37921064 + 19105968 + 36276996 + 29303239 + 29189981) / 5, 1);
}
function test_rg87_les_chiffres_saisis_priment() {
  assert.equal(B.comptesRetenus(a({})).origine, 'publies'); const s = B.comptesRetenus(a({ saisis: 'oui', recettes: 500 })); assert.equal(s.recettes, 500); assert.equal(s.dette, null); assert.equal(B.comptesRetenus({ budget: {} }), null);
}
function test_rg88_seuils_de_l_etude() { // chaque borne de l'article D. 1611-35
  for (const [pop, taux] of [[4999, 150], [5000, 100], [14999, 100], [15000, 75], [49999, 75], [50000, 50], [400000, 50], [400001, 25]]) assert.equal(B.etude(pop, 1e6, 1).taux, taux, pop);
  assert.equal(B.etude(640, 610000, 915000).depasse, false); assert.equal(B.etude(640, 610000, 915001).depasse, true); assert.equal(B.etude(640, 610000, 915000).proche, true); // « supérieur » au seuil
  assert.equal(B.etude(60000, 200e6, 1).seuil, 50e6); assert.equal(B.etude(500000, 900e6, 1).seuil, 100e6); assert.equal(B.etude(null, 1e6, 1e9), null); assert.equal(B.etude(500, 0, 1), null);
  for (const k of ['etude1', 'etude2', 'etude3', 'etude4', 'etude5', 'participation', 'fctva', 'avanceDetr', 'acomptesDetr']) assert(P.trouve(G.REGLES[k].ref, G.REGLES[k].citation), k);
}
function test_rg88_population() {
  assert.equal(R.populationDe('c45082'), R.acheteur('c45082').population); assert(R.populationDe('g244500427') > 40000 && R.populationDe('g244500427') < 50000);
  const mixte = R.tables.groupements().find(g => g[3] === 'SMF'); assert.equal(R.populationDe('g' + mixte[0]), null); assert.equal(R.populationDe('a45234'), null); // l'outil ne tranche pas
}
function test_rg89_qui_paie() {
  const r = B.bilan(a({ aides: [{ montant: 20000, etat: 'accordee' }, { montant: 30000, etat: 'attendue' }, { montant: '' }], emprunt: 10000, taux: 3, duree: 10 }));
  assert.equal(r.ttc, 120000); assert.equal(r.accordees, 20000); assert.equal(r.attendues, 30000); pres(r.fctva, 120000 * .11404); pres(r.part, 120000 - 50000 - 13684.8 - 10000); pres(r.partSansAttendues, r.part + 30000); pres(r.avancer, 63684.8);
  pres(B.bilan(a({ fctva: 'plein' })).fctva, 19684.8); assert.equal(B.bilan(a({ fctva: 'aucun' })).fctva, 0); assert.equal(B.bilan(a({ sorte: 'courant' })).fctva, 0); assert.equal(B.bilan(a({ tva: '0' })).ttc, 100000); assert.equal(B.bilan(a({ tva: '5.5' })).ttc, 105500);
  assert.equal(B.bilan(a({ aides: [{ montant: 80000 }] })).aidesEnTrop, false); assert.equal(B.bilan(a({ aides: [{ montant: 80001 }] })).aidesEnTrop, true); assert.equal(B.bilan(a({ aides: [{ montant: 120000 }] })).tropDeRecettes, true);
}
function test_rg89_le_taux_prudent_dit_sa_date() { const F = B.FCTVA_2027; assert(F.taux < G.n('fctva')); assert(F.adopte <= F.lu && F.lu < F.revoir); assert(F.lien.startsWith('https://www.assemblee-nationale.fr/')); }
function test_annuite() { pres(B.annuite(30000, 3.5, 15), 2604.75); assert.equal(B.annuite(12000, 0, 12), 1000); assert.equal(B.annuite(0, 3, 10), 0); assert.equal(B.annuite(1000, 3, ''), 0); assert.equal(B.bilan(a({ emprunt: 1000 })).empruntIncomplet, true); }
function test_rg90_chaque_annee() {
  assert.equal(B.bilan(a({})).chaqueAnnee, null); assert.equal(B.bilan(a({ entretien: 0 })).chaqueAnnee, 0); assert.equal(B.bilan(a({ entretien: 600, economies: 2500 })).chaqueAnnee, -1900);
  const r = B.bilan(a({ entretien: 5000 })); assert.equal(r.netteApres, r.nette - 5000);
  const c = B.bilan(a({ sorte: 'courant', avant: 100000 })); assert.equal(c.annuel, 120000); assert.equal(c.charges, 20000); assert.equal(c.mois, null); assert.equal(B.bilan(a({ sorte: 'courant' }, { annuel: 30000 })).annuel, 36000);
}
function test_sans_epargne_rien_n_est_invente() {
  const r = B.bilan(a({ saisis: 'oui', epargne: 10000, rembourse: 15000, reserves: 200000 })); assert.equal(r.nette, -5000); assert.equal(r.mois, null); assert(r.partReserves > 0); assert.equal(r.investissements, null); assert.equal(r.detteAvant, null);
  const t = T.texteDe(B.notePoids(a({ saisis: 'oui', epargne: 10000, rembourse: 15000, reserves: 200000 }), 2025)); assert(t.includes('ne laissait pas d’épargne (− 5 000 €)'.replace('5 000', (5000).toLocaleString('fr-FR')))); assert(!/undefined|NaN|null|Infinity/.test(t));
}
function test_rg92_quand_proposer() { assert.equal(B.pese(a({}, { montant: 3000 })), false); assert.equal(B.pese(a({}, { montant: 620000 })), true); assert.equal(B.pese({ montant: 620000 }), false); }
function test_rg91_documents() {
  const vide = T.manquants([B.notePoids({ budget: {} }, 2025)]); for (const x of ['montant estimé', 'dépenses de chaque année après l’achat', 'comptes de la commune']) assert(vide.includes(x), x);
  const cc = T.texteDe(B.notePoids(a({ entretien: 0 }, { acheteurId: 'g244500427', genre: 'communauté de communes', commune: 'Communauté de communes des Loges' }), 2025)); assert(cc.includes('Payé par la communauté de communes')); assert(!/ la commune /.test(cc));
  const sans = T.texteDe(D.deliberationAvant(a({}))), avec = T.texteDe(D.deliberationAvant(a({ deliberer: 'oui' }))); assert(!sans.includes('plan de financement')); assert(avec.includes('Approuve le plan de financement'));
  const grand = T.texteDe(D.deliberationAvant(a({ deliberer: 'oui' }, { montant: 9e6 }))); assert(grand.includes('L. 1611-9')); assert(!avec.includes('L. 1611-9'));
  const comp = { choix: 'X', entreprises: [{ nom: 'X', prix: 9000000 }] }; assert(T.manquants([D.deliberationApres(a({ deliberer: 'oui' }), comp)]).includes('plan de financement au prix retenu')); assert(!T.manquants([D.deliberationApres(a({ deliberer: 'oui', cout: 100000 }), comp)]).includes('plan de financement au prix retenu'));
  assert(T.texteDe(D.pageDecider(a({ entretien: 500 }), null)).includes('Poids dans le budget')); assert(!T.texteDe(D.pageDecider(a(undefined), null)).includes('Poids dans le budget'));
}
const essais = { test_rg87_comptes_presents_et_coherents, test_rg87_valeurs_relues_a_la_source, test_rg87_les_chiffres_saisis_priment, test_rg88_seuils_de_l_etude, test_rg88_population, test_rg89_qui_paie, test_rg89_le_taux_prudent_dit_sa_date, test_annuite, test_rg90_chaque_annee, test_sans_epargne_rien_n_est_invente, test_rg92_quand_proposer, test_rg91_documents };
module.exports = essais;
if (require.main === module) { let ko = 0; for (const [n, f] of Object.entries(essais)) { try { f(); console.log('ok   ' + n); } catch (e) { ko++; console.log('ÉCHEC ' + n + ' : ' + e.message.slice(0, 700)); } } process.exit(ko ? 1 : 0); }

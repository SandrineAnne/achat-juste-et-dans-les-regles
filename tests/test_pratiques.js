/* Les bonnes pratiques (RG-70 à RG-72) : un guide public, une page, des mots à nous, et jamais une obligation. */
'use strict';
const assert = require('assert'), fs = require('fs'), path = require('path');
const Q = require('../src/coeur/pratiques.js'), src = f => fs.readFileSync(path.join(__dirname, '../src', f), 'utf8');
const J = '2027-02-01', un = (id, a, s) => { const x = Q.LISTE.find(k => k.id === id); return x.voir(a || {}, J, s); }; // nodate : jour de référence des essais

function test_chaque_conseil_a_son_guide_et_sa_page() {
  assert(Q.LISTE.length >= 30); assert.equal(new Set(Q.LISTE.map(x => x.id)).size, Q.LISTE.length);
  for (const x of Q.LISTE) { const g = Q.GUIDES[x.g]; assert(g && /^https:\/\//.test(g.lien) && g.nom && g.qui && g.date, x.id); assert(Number.isInteger(x.p) && x.p > 0, x.id); assert(x.ou.length && x.cle && x.t.endsWith('.') || x.t.endsWith('?'), x.id); }
  for (const g of Object.keys(Q.GUIDES)) assert(Q.LISTE.some(x => x.g === g), g + ' : guide jamais cité');
}
function test_un_conseil_n_ordonne_pas() { // une obligation a sa place ailleurs, avec son texte officiel
  for (const x of Q.LISTE) assert(!/obligat|interdit|\bdoit\b|\bdoivent\b|\b[LRD]\. ?\d/.test(x.t), x.t);
}
function test_un_guide_ancien_le_dit() { assert(/édition plus récente/.test(Q.GUIDES.sourcing.date)); }
function test_les_constats_disent_ce_qui_est_ecrit() {
  assert.equal(un('mesurable', {}), null); assert.equal(un('mesurable', { attendu: 'Poser 420 m² de tuiles\nNettoyer' }).etat, 'fait'); assert.equal(un('mesurable', { attendu: 'Refaire le toit' }).etat, 'voir'); assert.equal(un('mesurable', { attendu: 'Refaire', quantites: [{ designation: 'Toit', quantite: '420' }] }).etat, 'fait');
  assert.equal(un('hors-conges', { date: '2027-07-20' }).etat, 'voir'); assert.equal(un('hors-conges', { date: '2027-12-26' }).etat, 'voir'); assert.equal(un('hors-conges', { date: '2027-03-10' }).etat, 'fait'); assert.equal(un('hors-conges', {}), null);
  const prix = n => un('prix-60', { criteres: [{ nom: 'Prix', points: n, prix: true }, { nom: 'Qualité', points: 100 - n }] }); assert.equal(prix(60).etat, 'fait'); assert.equal(prix(61).etat, 'voir'); assert.equal(prix(''), null);
  assert.equal(un('temps-reponse', { date: '2027-03-01', dateLimite: '2027-03-29' }).dit.slice(0, 8), '28 jours'); assert.equal(un('temps-reponse', { date: '2027-03-01', dateLimite: '2027-02-20' }).etat, 'voir'); // nodate
  assert.equal(un('prix-recents', { justification: 'Devis de 2026 : 41 000 €' }).etat, 'fait'); assert.equal(un('prix-recents', { justification: 'Achat de 2019' }).etat, 'voir');
}
function test_le_bon_conseil_au_bon_endroit() {
  const p = (ou, cle, a, s) => Q.pour(ou, cle, a || {}, s || {}, J).map(x => x.id); assert(p('preparer', 'attendu').includes('mesurable')); assert(p('premiere', 'attendu').length); assert.deepEqual(p('suivre', 'attendu'), []);
  assert(p('preparer', 'criteres', { type: 'consultation' }).includes('prix-60') && !p('preparer', 'criteres', { type: 'devis' }).includes('prix-60')); assert.deepEqual(p('preparer', 'negociation', { negociation: 'non' }), []);
}
function test_chaque_conseil_a_une_case() { // une case renommée ferait disparaître le conseil sans bruit
  const e = fs.readdirSync(path.join(__dirname, '../src/ecrans')).filter(f => f !== 'pratiques.js').map(f => src('ecrans/' + f)).join('\n'); for (const x of Q.LISTE) assert(e.includes("'" + x.cle + "'"), x.id + ' : ' + x.cle);
}
function test_le_boamp_montre_un_usage() { const e = src('ecrans/pratiques.js'); assert(/Un avis publié montre un usage\. Il n’a pas été vérifié\./.test(e)); assert(!/fetch\(|XMLHttp|sendBeacon/.test(e)); }
const essais = { test_chaque_conseil_a_son_guide_et_sa_page, test_un_conseil_n_ordonne_pas, test_un_guide_ancien_le_dit, test_les_constats_disent_ce_qui_est_ecrit, test_le_bon_conseil_au_bon_endroit, test_chaque_conseil_a_une_case, test_le_boamp_montre_un_usage };
module.exports = essais;
if (require.main === module) { let ko = 0; for (const [n, f] of Object.entries(essais)) { try { f(); console.log('ok   ' + n); } catch (e) { ko++; console.log('ÉCHEC ' + n + ' : ' + e.message.slice(0, 900)); } } process.exit(ko ? 1 : 0); }

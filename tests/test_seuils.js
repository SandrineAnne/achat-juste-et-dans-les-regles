// RG-01, RG-02, RG-14
const assert = require('assert'), S = require('../src/coeur/seuils.js');
const type = (nature, montant, date, plus) => S.demarche({ nature, montant, date, ...plus }).type;
function test_rg02_toiture_120000_selon_la_date() { // nodate : dates de bascule du seuil
  assert.equal(type('travaux', 120000, '2026-12-31'), 'consultation'); // nodate
  assert.equal(type('travaux', 120000, '2027-01-01'), 'devis'); // nodate
}
function test_rg02_bornes_exactes() {
  assert.equal(type('travaux', 99999.99, '2026-12-22'), 'devis'); assert.equal(type('travaux', 100000, '2026-12-22'), 'consultation'); // nodate
  assert.equal(type('travaux', 139999, '2027-02-28'), 'devis'); assert.equal(type('travaux', 140000, '2027-02-28'), 'consultation'); // nodate
  assert.equal(type('services', 59999, '2027-01-31'), 'devis'); assert.equal(type('fournitures', 60000, '2027-01-31'), 'consultation'); // nodate
  assert.equal(type('services', 216000, '2027-01-31'), 'formalisee'); assert.equal(type('travaux', 5404000, '2027-01-31'), 'formalisee'); // nodate
}
function test_rg02_pompes_a_chaleur_jusqu_au_31_decembre() {
  assert.equal(type('travaux', 120000, '2026-12-31', { cas: 'chaleur' }), 'devis'); // nodate
  assert.equal(S.seuilDispense('travaux', '2026-12-31', 'chaleur').source, 'Décret n° 2026-792, art. 1'); // nodate
  assert.equal(S.seuilDispense('travaux', '2027-01-01', 'chaleur').source, 'Loi n° 2026-403, art. 13'); // nodate
}
function test_rg02_base_perimee_refuse() {
  assert.equal(S.demarche({ nature: 'travaux', montant: 1000, date: '2028-01-01' }).erreur, 'E-SEUIL-01'); // nodate
  assert.equal(S.demarche({ nature: 'travaux', montant: 1000, date: '' }).erreur, 'E-SEUIL-01');
  assert.equal(S.etatDeLaBase('2028-01-01').etat, 'perimee'); assert.equal(S.etatDeLaBase('2027-12-31').etat, 'bientot'); assert.equal(S.etatDeLaBase('2026-12-22').etat, 'a-jour'); // nodate
}
function test_dates_de_29_fevrier_et_fin_de_mois() { // nodate
  assert.equal(S.demarche({ nature: 'travaux', montant: 1000, date: '2028-02-29' }).erreur, 'E-SEUIL-01'); // nodate
  assert.equal(type('travaux', 1000, '2027-02-28'), 'devis'); // nodate
}
function test_rg14_achat_entier() {
  assert.equal(S.demarche({ nature: 'services', montant: 40000, autres: 25000, date: '2027-01-15' }).type, 'consultation'); // nodate
  assert.equal(S.demarche({ nature: 'services', montant: 0, date: '2027-01-15' }).erreur, 'E-SEUIL-03'); // nodate
  assert.equal(S.demarche({ nature: 'x', montant: 5, date: '2027-01-15' }).erreur, 'E-SEUIL-02'); // nodate
}
function test_rg01_obligations_selon_le_montant() {
  const src = m => S.demarche({ nature: 'services', montant: m, date: '2027-01-15' }).obligations.map(o => o.source); // nodate
  assert(!src(4999).includes('D. 8222-5') && src(5000).includes('D. 8222-5'));
  assert(!src(24999).includes('R. 2112-1') && src(25000).includes('R. 2112-1') && src(25000).includes('R. 2196-1'));
  assert(src(60000).includes('R. 2132-2') && src(60000).includes('L. 2152-7'));
  assert(S.demarche({ nature: 'travaux', montant: 216000, date: '2027-01-15' }).obligations.some(o => o.source === 'D. 2131-5-1')); // nodate
}
module.exports = { test_dates_de_29_fevrier_et_fin_de_mois, test_rg02_toiture_120000_selon_la_date, test_rg02_bornes_exactes, test_rg02_pompes_a_chaleur_jusqu_au_31_decembre, test_rg02_base_perimee_refuse, test_rg14_achat_entier, test_rg01_obligations_selon_le_montant };
if (require.main === module) { let ko = 0; for (const [n, f] of Object.entries(module.exports)) { try { f(); console.log('ok   ' + n); } catch (e) { ko++; console.log('ÉCHEC ' + n + ' : ' + e.message.slice(0, 700)); } } process.exit(ko ? 1 : 0); }

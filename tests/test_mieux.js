/* Acheter mieux : critères, coût complet, réemploi (RG-64 à RG-67). */
'use strict';
const assert = require('assert'), M = require('../src/coeur/mieux.js'), X = require('../src/coeur/textes.js'), T = require('../src/coeur/trames.js'), P = require('../src/coeur/preuves.js');
const pres = (a, b) => assert(Math.abs(a - b) < 0.011, a + ' ≠ ' + b);

function test_reemploi_conforme_au_decret() { // chaque ligne du tableau officiel, dans l'ordre, et rien d'autre
  const lignes = X.parRef('Décret n° 2024-134, annexe').texte.split('\n').filter(l => /^\d+ \|/.test(l)).map(l => l.split('|').map(x => x.trim()));
  assert.equal(lignes.length, 17); assert.equal(M.REEMPLOI.length, 17);
  lignes.forEach((l, i) => assert.deepEqual([l[1], ...l.slice(2).filter(x => x !== '').map(Number)], M.REEMPLOI[i], 'ligne ' + (i + 1)));
}
function test_reemploi_paliers() {
  assert.deepEqual(M.parts(1, 2026), { palier: 2024, reemploi: 20, recycle: 20 }); assert.deepEqual(M.parts(1, 2027), { palier: 2027, reemploi: 25, recycle: 25 }); assert.equal(M.parts(1, 2031).palier, 2030); assert.equal(M.parts(1, 2023), null); assert.equal(M.parts(99, 2027), null);
}
function test_reemploi_bilan() {
  const a = [{ categorie: '1', date: '2027-03-01', montant: 10000, reemploi: 2000, recycle: 9000 }, { categorie: 1, date: '2027-05-01', montant: 10000 }, { categorie: '', date: '2027-05-01', montant: 500 }, { categorie: '1', date: '2026-05-01', montant: 99 }], [b] = M.bilanReemploi(a, 2027); // nodate
  assert.equal(b.total, 20000); assert.equal(b.manqueReemploi, 3000); assert.equal(b.manqueRecycle, 0); assert.equal(M.bilanReemploi(a, 2027).length, 1);
  assert.equal(M.bilanReemploi([{ categorie: 0, date: '2027-01-01', montant: 100, reemploi: 900 }], 2027)[0].reemploi, 100); // nodate : jamais plus que l'achat
}
function test_points_et_euros() { // prix sur 50 points : 10 % plus cher coûte 4,55 points
  pres(M.pointsPerdus(50, 0.1), 4.5454); pres(M.surcoutAccepte(50, 4.5454), 0.1); assert.equal(M.surcoutAccepte(40, 40), Infinity); assert.equal(M.surcoutAccepte(50, 0), 0);
}
function test_simulation_et_bascules() {
  const o = [{ nom: 'A', prix: 100, qualite: 50 }, { nom: 'B', prix: 120, qualite: 90 }], s = M.simuler(o, 50); pres(s[0].total, 75); pres(s[1].total, 86.67);
  const b = M.bascules(o); assert.equal(b[0].tete, 'B'); assert.equal(b[b.length - 1].tete, 'A'); assert.equal(b[0].de, 0); assert.equal(b[b.length - 1].a, 100);
  // l'égalité exacte : 16,667 p = 40 (100 - p) / 100 → p = 70,59
  assert.equal(b[0].a, 70); assert.deepEqual(M.bascules([o[0]]), []); assert.equal(M.simuler([{ nom: 'x', prix: 0 }], 50).length, 0);
}
function test_cout_complet() {
  const r = { annees: 10, kwh: 0.2, hausse: 0 }, bas = M.coutComplet({ nom: 'Bas', achat: 1000, energie: 1000, entretien: 50, fin: 0 }, r), cher = M.coutComplet({ nom: 'Cher', achat: 1800, energie: 300, entretien: 40, fin: -100 }, r);
  assert.equal(bas.total, 3500); assert.equal(cher.total, 1800 + 10 * 100 - 100); assert.equal(bas.courbe.length, 11); assert.equal(bas.courbe[0], 1000);
  assert.deepEqual(M.rattrapage(bas, cher), { nom: 'Cher', autre: 'Bas', annee: 6 }); assert.deepEqual(M.rattrapage(cher, bas), M.rattrapage(bas, cher)); assert.equal(M.rattrapage(bas, bas), null);
  pres(M.coutComplet({ achat: 0, entretien: 100 }, { annees: 2, hausse: 10 }).total, 210); assert.equal(M.coutComplet({ achat: 'x' }, { annees: 0 }).total, 0);
}
function test_documents_sans_invention() {
  assert(T.manquants([M.notePistes({}, { reparer: { r: 'non' } })]).includes('raison, en une phrase')); assert(T.manquants([M.cadreCout({})]).includes('durée d’usage retenue, en années'));
  assert.equal(M.etudiees({ reparer: { r: 'non' }, louer: { r: '' }, inconnu: { r: 'oui' } }).length, 1);
}
function test_pistes_prouvees() { for (const x of M.PISTES) for (const [r, c] of Object.entries(x.p || {})) assert(P.trouve(r, c), x.cle + ' : ' + r); }
const essais = { test_reemploi_conforme_au_decret, test_reemploi_paliers, test_reemploi_bilan, test_points_et_euros, test_simulation_et_bascules, test_cout_complet, test_documents_sans_invention, test_pistes_prouvees };
module.exports = essais;
if (require.main === module) { let ko = 0; for (const [n, f] of Object.entries(essais)) { try { f(); console.log('ok   ' + n); } catch (e) { ko++; console.log('ÉCHEC ' + n + ' : ' + e.message.slice(0, 700)); } } process.exit(ko ? 1 : 0); }

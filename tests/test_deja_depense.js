/* Ce qui est déjà dépensé, proposé dans « Achats liés » (RG-100). */
'use strict';
const assert = require('assert'), A = require('../src/coeur/annee.js'), S = require('../src/coeur/seuils.js');
const achat = (objet, nature, groupe, montant, date, plus) => A.propre({ objet, nature, groupe, montant, date, ...plus });
const LISTE = [achat('Chaises de classe', 'fournitures', 'Mobilier', 13000, '2027-01-12'), achat('Tables', 'fournitures', 'mobilier ', 12000, '2027-01-20'), achat('Mobilier ancien', 'fournitures', 'Mobilier', 50000, '2026-06-01'), achat('Tonte', 'services', 'Espaces verts', 31000, '2027-02-01'), achat('Toit, tranche 1', 'travaux', 'Toit de l’école', 90000, '2026-09-02'), achat('Mur', 'travaux', '', 9000, '2027-02-01'), achat('Mur ancien', 'travaux', '', 8000, '2026-02-01')];
const MOB = { objet: 'Mobilier de la salle du conseil', nature: 'fournitures', montant: 40000, date: '2027-03-10' };

function test_rg100_le_total_change_la_demarche() { // CA-40 : le cas du commentaire
  const g = A.semblables(LISTE, MOB, {}, ['mobilier', 'salle'])[0]; assert.equal(g.nom, 'Mobilier'); assert.equal(g.total, 25000); assert.equal(g.achats.length, 2); assert.equal(g.depuis, '');
  assert.equal(S.demarche(MOB).type, 'devis'); assert.equal(S.demarche({ ...MOB, autres: g.total }).type, 'consultation'); assert.equal(S.demarche({ ...MOB, autres: g.total }).total, 65000);
}
function test_rg100_le_plus_ressemblant_d_abord() { const l = A.semblables(LISTE, MOB, {}, ['mobilier']); assert.deepEqual(l.map(x => x.nom), ['Mobilier', 'Espaces verts']); assert.deepEqual(A.semblables(LISTE, MOB, {}, []).map(x => x.nom), ['Espaces verts', 'Mobilier']); }
function test_rg100_annee_de_lancement_pour_les_fournitures() { assert.equal(A.semblables(LISTE, { ...MOB, date: '2026-12-31' }, {}, [])[0].total, 50000); assert.equal(A.semblables(LISTE, { ...MOB, date: '2027-01-01' }, {}, ['mobilier'])[0].total, 25000); assert.deepEqual(A.semblables(LISTE, { ...MOB, date: '2028-01-01' }, {}, []), []); }
function test_rg100_operation_entiere_pour_les_travaux() { // R. 2121-5 : les années d'avant comptent si l'opération porte un nom
  const l = A.semblables(LISTE, { objet: 'Toit de l’école, tranche 2', nature: 'travaux', montant: 55000, date: '2027-04-02' }, {}, ['toit']); assert.deepEqual(l.map(x => [x.nom, x.total, x.depuis]), [['Toit de l’école', 90000, '2026'], ['Mur', 9000, '']]);
}
function test_rg100_l_achat_prepare_ne_compte_pas_deux_fois() {
  const avec = LISTE.concat(achat(MOB.objet, 'fournitures', 'Mobilier', 40000, MOB.date)), t = (a, s) => A.semblables(avec, a, s, ['mobilier'])[0].total;
  assert.equal(t(MOB), 25000); assert.equal(t({ ...MOB, date: '2027-05-01' }), 65000, 'même objet, autre date : c’est un autre achat'); assert.equal(t({ ...MOB, date: '2027-05-01', ajoute: MOB.date + '|40000' }), 25000, 'ajouté depuis l’outil, puis date changée');
  assert.equal(t({ ...MOB, montant: 42000, date: '2027-02-01' }, { montant: 40000, notification: MOB.date }), 25000, 'montant signé et date de notification');
  const papier = [1, 2, 3].map(m => achat('Papier', 'fournitures', 'Bureau', 500, '2027-0' + m + '-01')); assert.equal(A.semblables(papier, { objet: 'Papier', nature: 'fournitures', montant: 500, date: '2027-04-01' }, {}, [])[0].total, 1500, 'un achat répété garde les précédents');
}
function test_rg100_rien_a_dire() { assert.deepEqual(A.semblables(LISTE, { ...MOB, nature: '' }, {}, []), []); assert.deepEqual(A.semblables(LISTE, { ...MOB, date: '' }, {}, []), []); assert.deepEqual(A.semblables([], MOB, {}, []), []); assert.deepEqual(A.semblables([achat('x', 'fournitures', 'a', 0, '2027-01-01'), achat('y', 'fournitures', 'a', 10, '')], MOB), []); }
function test_rg100_le_groupe_suit() { const g = A.semblables(LISTE, MOB, {}, ['mobilier'])[0]; assert.equal(A.nomGroupe(LISTE, g.cle), 'Mobilier'); assert.equal(A.nomGroupe(LISTE, A.semblables(LISTE, { nature: 'travaux', date: '2027-04-02' }, {}, []).find(x => x.sansGroupe).cle), ''); assert.equal(A.nomGroupe(LISTE, undefined), ''); assert.equal(A.nomGroupe(LISTE, 'n’importe quoi'), ''); }
module.exports = { test_rg100_le_total_change_la_demarche, test_rg100_le_plus_ressemblant_d_abord, test_rg100_annee_de_lancement_pour_les_fournitures, test_rg100_operation_entiere_pour_les_travaux, test_rg100_l_achat_prepare_ne_compte_pas_deux_fois, test_rg100_rien_a_dire, test_rg100_le_groupe_suit };
if (require.main === module) { let ko = 0; for (const [n, f] of Object.entries(module.exports)) { try { f(); console.log('ok   ' + n); } catch (x) { ko++; console.log('ÉCHEC ' + n + ' : ' + x.message.slice(0, 500)); } } process.exit(ko ? 1 : 0); }

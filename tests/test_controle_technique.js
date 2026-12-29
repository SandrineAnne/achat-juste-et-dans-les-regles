/* Ancien cahier technique du contrôle technique de construction, abrogé (RG-98). Exemples inventés. */
'use strict';
const assert = require('assert'), fs = require('fs'), path = require('path');
const C = require('../src/coeur/controles.js'), P = require('../src/coeur/phrase.js'), X = require('../src/coeur/textes.js');

function test_rg98_la_construction_est_reconnue_pas_les_vehicules() {
  for (const t of ['Contrôle technique pour l’extension de l’école', 'Mission de contrôleur technique, salle des fêtes', 'BUREAU DE CONTRÔLE pour la cantine neuve', 'controle technique de la construction']) assert(C.controleConstruction(t), t);
  for (const t of ['Contrôle technique du camion', 'Contrôle technique annuel des véhicules', 'Contrôle technique de l’ascenseur', 'Vérification électrique par un bureau de contrôle', 'Contrôle technique périodique des aires de jeux', 'Refaire le toit', '', null]) assert(!C.controleConstruction(t), String(t));
}
function test_rg98_un_ancien_modele_recopie_est_signale() {
  const oui = t => assert.equal(C.alertesCahierAbroge(t, '2027-01-10').length, 1, t);
  oui('La mission suit le décret n° 99-443 du 28 mai 1999.'); oui('Le CCTG applicable aux marchés publics de contrôle technique est une pièce du contrat.'); oui('Cahier des clauses techniques générales applicables aux marchés publics de contrôle technique'); oui('Contrôle technique : le CCTG s’applique.');
  for (const t of ['Le CCTG fascicule 65 pour le béton.', 'Référence 99-4431', 'Contrôle technique de solidité et de sécurité.', '', null]) assert.deepEqual(C.alertesCahierAbroge(t, '2027-01-10'), [], String(t));
}
function test_rg98_une_consultation_deja_lancee_garde_l_ancien_cahier() { // article 2 du décret
  const t = 'Décret n° 99-443'; assert.equal(C.alertesCahierAbroge(t, '2026-12-22').length, 0); assert.equal(C.alertesCahierAbroge(t, '2026-12-23').length, 1); assert.equal(C.alertesCahierAbroge(t, '').length, 1, 'sans date, on prévient');
}
function test_rg98_le_decret_est_dans_la_base() {
  const un = X.parRef('Décret n° 2026-1216, art. 1'), deux = X.parRef('Décret n° 2026-1216, art. 2'); assert(/n° 99-443 .* est abrogé\.$/.test(un.texte)); assert(/demeure applicable .* avant l'entrée en vigueur/.test(deux.texte)); assert.equal(un.depuis, '2026-12-22'); // paru le 22, en vigueur le lendemain
  const e = f => fs.readFileSync(path.join(__dirname, '../src/ecrans', f), 'utf8'); assert(/avisControleTechnique\(texte/.test(e('ouverture.js')) && /avisControleTechnique\(a\.objet/.test(e('preparer.js')) && /alertesCahierAbroge\(t, a\.date\)/.test(e('preparer.js')));
}
function test_la_phrase_donne_un_service() {
  for (const t of ['Contrôle technique pour l’extension de l’école, 12 000 €', 'Bureau de contrôle pour la construction de la cantine, 8 000 €']) { const x = P.comprendre(t, '2026-12-29'); assert.equal(x.famille + ' ' + x.nature, 'etude services', t); }
  for (const t of ['Contrôle technique du camion, 200 €', 'Contrôle technique de l’ascenseur, 900 €']) assert.equal(P.comprendre(t, '2026-12-29').nature, 'services', t);
}
module.exports = { test_rg98_la_construction_est_reconnue_pas_les_vehicules, test_rg98_un_ancien_modele_recopie_est_signale, test_rg98_une_consultation_deja_lancee_garde_l_ancien_cahier, test_rg98_le_decret_est_dans_la_base, test_la_phrase_donne_un_service };
if (require.main === module) { let ko = 0; for (const [n, f] of Object.entries(module.exports)) { try { f(); console.log('ok   ' + n); } catch (e) { ko++; console.log('ÉCHEC ' + n + ' : ' + e.message.slice(0, 500)); } } process.exit(ko ? 1 : 0); }

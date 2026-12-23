/* Les exemples montrés dans les cases (RG-69) : complets, inventés, sans règle de droit, et jamais écrits dans un document. */
'use strict';
const assert = require('assert'), fs = require('fs'), path = require('path');
const E = require('../src/coeur/exemples.js'), F = require('../src/coeur/familles.js').FAMILLES, A = require('../src/coeur/controles.js'), T = require('../src/coeur/trames.js'), K = require('../src/coeur/courriers.js'), P = require('../src/coeur/preuves.js'), R = require('../src/coeur/referentiels.js');
const src = f => fs.readFileSync(path.join(__dirname, '../src', f), 'utf8'), CLES = ['objet', 'lieu', 'contexte', 'attendu', 'contraintes', 'delai', 'duree', 'quantites', 'capacites', 'raisonLots', 'lots'];

function test_chaque_famille_a_ses_exemples() {
  assert.deepEqual(Object.keys(E.FAMILLES).sort(), Object.keys(F).sort()); for (const [f, x] of Object.entries(E.FAMILLES)) for (const c of CLES) assert(x[c] && x[c].length, f + ' : ' + c);
  assert.notEqual(E.achat('attendu', { famille: 'cantine' }), E.achat('attendu', { famille: 'voirie' })); assert(E.achat('attendu', {}));
}
function test_un_bon_exemple_se_mesure() { for (const [f, x] of Object.entries(E.FAMILLES)) { assert(x.attendu.split('\n').length >= 3, f); assert(/\d/.test(x.attendu + JSON.stringify(x.quantites)), f); } }
function test_aucune_marque_ni_preference_locale() { for (const t of E.tous()) assert(![...A.alertesMarque(t), ...A.alertesLocal(t)].length, t); }
function test_aucune_regle_de_droit() { // un exemple n'énonce pas une obligation et ne cite aucun article
  for (const t of E.tous()) assert(!/\b[LRD]\. ?\d|\bCCAG\b|code de la commande|Conseil d’État/.test(t), t);
}
function test_rien_de_reel() { // SIRET impossible, adresses de courriel et sites réservés aux exemples
  assert(!R.siretValide(E.achat('siret', {})) && !R.siretValide(E.OFFRE.siret)); for (const t of E.tous()) for (const m of t.match(/@[\w.-]+|https?:\/\/[^\s/]+/g) || []) assert(/\.example$/.test(m), t);
}
function test_chaque_champ_a_un_exemple_ou_une_raison() {
  const manque = [], ecrans = ['preparer', 'suivre', 'premiere', 'calendrier'].map(f => src('ecrans/' + f + '.js')).join('\n');
  for (const m of ecrans.matchAll(/champ\((a|s|etat\.achat|etat\.suivi), '(\w+)', (?:'[^']*'|[^,]+)(?:, \{([^}]*)\})?/g)) { const o = m[3] || ''; if (/type: 'date'|choix:|exemple: false/.test(o) || m[2] in E.SANS) continue; const x = /^a|achat/.test(m[1]) ? E.achat(m[2], {}) : E.suivi(m[2], {}); if (!x && !/exemple:/.test(o)) manque.push(m[2]); }
  assert.deepEqual([...new Set(manque)], []);
  const lettres = Object.keys(K.DOCS).flatMap(d => K.champsDe(d).filter(c => !c.type && !c.choix && !E.lettre(d, c.cle, {}) && !E.achat(c.cle, {}) && !(c.cle in E.SANS)).map(c => d + '.' + c.cle)); assert.deepEqual(lettres, []);
}
function test_un_exemple_n_entre_jamais_dans_un_document() {
  const a = { nature: 'travaux', famille: 'batiment', type: 'consultation' }, docs = [...T.documentsPour(a, 'consultation'), ...T.documentsPour({ ...a, type: 'devis' }, 'devis'), ...Object.keys(K.DOCS).map(d => K.courrier(d, a, {}, '2027-02-01'))].map(T.texteDe).join('\n');
  for (const x of E.tous().filter(t => t.length > 14)) for (const l of x.split('\n').filter(k => k.length > 14 && !(src('coeur/trames.js') + src('coeur/courriers.js')).includes(k) /* déjà dans la trame */)) assert(!docs.includes(l), l);
  assert(!/exemples/.test(['trames', 'courriers', 'deliberation', 'donnees', 'trace'].map(f => src('coeur/' + f + '.js')).join('')), 'un document ne lit jamais les exemples');
}
function test_l_exemple_reste_un_exemple() { // affiché dans « placeholder » et une note, jamais dans la valeur
  const c = src('ecrans/commun.js'); assert(/'Exemple :\\n' : 'Ex\. : '/.test(c)); assert(/saisie\.setAttribute\('aria-describedby'/.test(c)); assert(!/saisie\.value = x\b/.test(c)); for (const [k, r] of Object.entries(E.SANS)) assert(r.length > 10 && !E.achat(k, {}), k);
}
const essais = { test_chaque_famille_a_ses_exemples, test_un_bon_exemple_se_mesure, test_aucune_marque_ni_preference_locale, test_aucune_regle_de_droit, test_rien_de_reel, test_chaque_champ_a_un_exemple_ou_une_raison, test_un_exemple_n_entre_jamais_dans_un_document, test_l_exemple_reste_un_exemple };
module.exports = essais;
if (require.main === module) { let ko = 0; for (const [n, f] of Object.entries(essais)) { try { f(); console.log('ok   ' + n); } catch (e) { ko++; console.log('ÉCHEC ' + n + ' : ' + e.message.slice(0, 900)); } } process.exit(ko ? 1 : 0); }

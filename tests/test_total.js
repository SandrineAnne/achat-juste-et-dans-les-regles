/* Ce qui s'ajoute au montant (RG-99). */
'use strict';
const assert = require('assert'), fs = require('fs'), path = require('path');
const X = require('../src/coeur/textes.js'), S = require('../src/coeur/seuils.js'), e = f => fs.readFileSync(path.join(__dirname, '../src/ecrans', f), 'utf8');
// La fonction d'écran est lue telle quelle, avec des éléments factices : on vérifie ce qui s'affiche vraiment.
const source = e('commun.js').match(/function aideTotal\(nature\) \{[\s\S]*?\n\}/)[0], aideTotal = new Function('el', 'refBouton', source + '; return aideTotal;')((n, a, ...x) => x.join(''), r => '[' + r + ']');

function test_rg99_la_phrase_suit_la_nature() {
  assert(/options/.test(aideTotal('travaux')) && /matériel fourni/.test(aideTotal('travaux')) && !/autres services/.test(aideTotal('travaux')));
  for (const n of ['fournitures', 'services']) assert(/options/.test(aideTotal(n)) && /autres services/.test(aideTotal(n)) && /Exception/.test(aideTotal(n)) && !/matériel fourni/.test(aideTotal(n)), n);
  for (const n of ['', undefined, null]) assert.equal(aideTotal(n), null);
}
function test_rg99_chaque_article_cite_dit_bien_cela() {
  const t = r => X.parRef(r).texte; assert(/Il tient compte des options, des reconductions/.test(t('R. 2121-1'))); assert(/fournitures et des services mis à la disposition du titulaire par l'acheteur/.test(t('R. 2121-5')));
  assert(/différentes unités opérationnelles est prise en compte/.test(t('R. 2121-2')) && /responsable de manière autonome de ses marchés/.test(t('R. 2121-2')));
  for (const n of ['travaux', 'services']) for (const [, r] of aideTotal(n).matchAll(/\[([^\]]+)\]/g)) assert(X.parRef(r), r);
}
function test_rg99_les_deux_parcours_l_affichent() { assert(/remplacer\(total, aideTotal\(a\.nature\)\)/.test(e('preparer.js'))); assert(/aideTotal\(a\.nature\)/.test(e('premiere.js'))); }
function test_rg14_le_total_donne_la_demarche() { // des cas de commune, des deux côtés du seuil
  const d = x => S.demarche({ date: '2027-01-02', ...x }).type; // nodate
  assert.equal(d({ nature: 'travaux', montant: 90000, autres: 60000 }), 'consultation'); assert.equal(d({ nature: 'travaux', montant: 90000, autres: 49999 }), 'devis'); assert.equal(d({ nature: 'fournitures', montant: 35000, autres: 28000 }), 'consultation'); assert.equal(d({ nature: 'services', montant: S.surPlusieursAnnees(28000, 3) }), 'consultation');
}
module.exports = { test_rg99_la_phrase_suit_la_nature, test_rg99_chaque_article_cite_dit_bien_cela, test_rg99_les_deux_parcours_l_affichent, test_rg14_le_total_donne_la_demarche };
if (require.main === module) { let ko = 0; for (const [n, f] of Object.entries(module.exports)) { try { f(); console.log('ok   ' + n); } catch (x) { ko++; console.log('ÉCHEC ' + n + ' : ' + x.message.slice(0, 500)); } } process.exit(ko ? 1 : 0); }

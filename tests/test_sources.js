// Garde-fou « rien d'inventé » : toute référence écrite dans l'outil existe dans la base des textes officiels,
// et chaque montant annoncé figure dans l'article cité.
const assert = require('assert'), fs = require('fs'), path = require('path');
const X = require('../src/coeur/textes.js'), S = require('../src/coeur/seuils.js'), { FAMILLES, CCAG } = require('../src/coeur/familles.js');
const refs = new Set(X.TEXTES.map(t => t.ref)), coeur = path.join(__dirname, '../src/coeur');
const nu = s => s.replace(/[\s\u00a0\u202f]/g, ' ');

function test_toute_reference_existe() {
  const fichiers = fs.readdirSync(coeur).filter(f => f.endsWith('.js') && f !== 'textes.js').map(f => path.join(coeur, f)).concat(['../src/index.html', '../src/interface.js', '../src/aide.js', '../src/ecrans/commun.js', '../src/ecrans/acheteur.js', '../src/ecrans/preparer.js', '../src/ecrans/comparer.js', '../src/ecrans/choix.js', '../src/ecrans/application.js'].map(f => path.join(__dirname, f)).filter(fs.existsSync));
  let n = 0;
  for (const f of fichiers) for (const m of fs.readFileSync(f, 'utf8').matchAll(/(?<![\p{L}\d])([LRD])\. ?(\d{3,4}(?:-\d+)+)(?!\d)/gu)) {
    if (/R\\\. \?2123-/.test(m.input.slice(m.index - 3, m.index + 12))) continue;
    n++; assert(refs.has(m[1] + '. ' + m[2]), path.basename(f) + ' cite ' + m[0] + ', absent de la base');
  }
  assert(n > 40, 'trop peu de références trouvées : ' + n);
}
function test_sources_des_regles_existent() {
  for (const f of Object.values(FAMILLES)) for (const r of f.regles) assert(refs.has(r.source), r.source);
  for (const c of Object.values(CCAG)) { assert(refs.has(c.penalite), c.penalite); if (c.assurance) assert(refs.has(c.assurance), c.assurance); }
  for (const s of [...S.SEUILS_DISPENSE, ...S.SEUILS_FORMALISES]) assert(refs.has(s.source), s.source);
}
function test_montants_dans_le_texte_cite() {
  const contient = (ref, montant) => assert(nu(X.parRef(ref).texte).includes(montant), ref + ' ne contient pas ' + montant);
  contient('R. 2122-8', '100 000 euros'); contient('R. 2122-8', '60 000 euros'); contient('Décret n° 2026-792, art. 1', '140 000 euros');
  for (const a of ['Avis sur les seuils du 04/12/2026', 'Avis sur les seuils du 13/01/2026']) { contient(a, '216 000 € HT'); contient(a, '5 404 000 € HT'); contient(a, '140 000 € HT'); }
  contient('R. 2112-1', '25 000 euros'); contient('R. 2131-12', '90 000 euros'); contient('R. 2132-2', '60 000 euros'); contient('R. 2191-3', '50 000 euros');
  contient('R. 2196-1', '40 000 euros'); contient('R. 2196-1', '25 000 euros'); contient('R. 8222-1', '5 000 euros'); contient('D. 2192-35', '40 euros');
  contient('R. 2191-33', '5 %'); contient('R. 2191-7', '5 % et 30 %'); contient('CCAG-Travaux, art. 19.2', '1/3 000'); contient('CCAG-Travaux, art. 19.2', '10 %');
  contient('CCAG-Fournitures et services, art. 14.1', 'V * R / 1 000'); contient('CCAG-Prestations intellectuelles, art. 14.1', 'V * R / 3 000');
  contient('L. 230-5-1', '50 %'); contient('R. 4512-7', '400 heures'); contient('432-12', '16 000 euros');
}
function test_la_loi_de_2026_renvoie_bien_au_seuil_de_140000() {
  const loi = X.parRef('Loi n° 2026-403, art. 13').texte;
  assert(/autorités publiques centrales/.test(loi) && /1 ?er janvier 2027/.test(loi));
  assert(/Autorités publiques centrales[^|]*\| 140 000 € HT/.test(nu(X.parRef('Avis sur les seuils du 04/12/2026').texte)));
}
function test_adresses_officielles() {
  for (const t of X.TEXTES) assert(/^https:\/\/www\.legifrance\.gouv\.fr\//.test(t.lien) && t.texte.length > 30, t.ref);
  for (const j of X.JURISPRUDENCE) assert(/^https:\/\/(www\.legifrance\.gouv\.fr|opendata\.justice-administrative\.fr)\//.test(j.lien), j.decision);
}
module.exports = { test_toute_reference_existe, test_sources_des_regles_existent, test_montants_dans_le_texte_cite, test_la_loi_de_2026_renvoie_bien_au_seuil_de_140000, test_adresses_officielles };
if (require.main === module) { let ko = 0; for (const [n, f] of Object.entries(module.exports)) { try { f(); console.log('ok   ' + n); } catch (e) { ko++; console.log('ÉCHEC ' + n + ' : ' + e.message.slice(0, 700)); } } process.exit(ko ? 1 : 0); }

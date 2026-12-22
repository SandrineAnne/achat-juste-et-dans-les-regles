// RG-27, RG-28, RG-29, RG-30, RG-31, RG-32, RG-33, RG-34, RG-35, RG-36, RG-37, RG-38 : acheteurs, compétences, codes, achats publiés, données à publier. Les vraies données officielles sont essayées.
const assert = require('assert'), { execFileSync } = require('child_process'), path = require('path');
const R = require('../src/coeur/referentiels.js'), T = require('../src/coeur/trames.js'), D = require('../src/coeur/donnees.js'), X = require('../src/coeur/textes.js'), A = require('../src/coeur/trace.js');
const zip = path.join(__dirname, '../src/referentiels/referentiels.zip'), etat = require('../src/referentiels/etat.json');
const lireZip = nom => execFileSync('unzip', ['-p', zip, nom], { maxBuffer: 1 << 28 }).toString('utf8');
R.brancher(lireZip);
function test_rg27_toutes_les_communes_et_tous_les_groupements() {
  assert.equal(R.tables.communes().length, etat.communes); assert(etat.communes > 34000 && etat.communes < 36000); assert.equal(R.tables.groupements().length, etat.groupements); assert(etat.fiscalitePropre > 1150 && etat.fiscalitePropre < 1350);
  for (const c of R.tables.communes()) assert(R.siretValide(c[4]), c[1] + ' : SIRET invalide');
  for (const c of R.tables.communes()) { const a = R.acheteur('c' + c[0]); assert(a.tribunal && a.departement, c[1]); }
  for (const g of R.tables.groupements()) { const a = R.acheteur('g' + g[0]); assert(a.nom && a.genre && a.tribunal, g[2]); if (a.siret) assert(R.siretValide(a.siret) && a.siret.startsWith(g[0]), g[2]); }
}
function test_rg27_choisir_remplit_sans_inventer() {
  const a = R.acheteur('c45234'); assert.equal(a.nom, 'Commune d’Orléans'); assert.equal(a.siret, '21450234600015'); assert.equal(a.tribunal, 'Tribunal administratif d’Orléans');
  for (const [c, nom] of [['72181', 'Commune du Mans'], ['17300', 'Commune de La Rochelle'], ['94038', 'Commune de L’Haÿ-les-Roses']]) assert.equal(R.acheteur('c' + c).nom, nom);
  assert.equal(R.acheteur('g244500427').nom, 'Communauté de communes des Loges'); assert.equal(R.acheteur('c99999'), null); assert.equal(R.acheteur('x'), null);
  assert.equal(R.acheteur('a45234').genre, 'personne publique');
}
function test_rg27_tribunal_selon_le_code() {
  const texte = X.parRef('R. 221-3').texte;
  for (const [c, siege] of [['32013', 'Pau'], ['93008', 'Montreuil'], ['59350', 'Lille'], ['62041', 'Lille'], ['20', ''], ['2A004', 'Bastia'], ['97209', 'Schœlcher']]) if (siege) { assert(R.acheteur('c' + c).tribunal.endsWith(siege), c + ' ' + R.acheteur('c' + c).tribunal); assert(texte.includes(siege + ' : ')); }
}
function test_rg27_recherche() {
  const un = (q, o) => R.chercherAcheteur(q, o)[0]; assert.equal(un('orlé').id, 'c45234'); assert.equal(un('CC des Loges').id, 'g244500427'); assert.equal(un('st jean de la ruelle').id, 'c45285');
  assert(R.chercherAcheteur('45110').some(x => x.nom === 'Châteauneuf-sur-Loire')); assert(un('Fougères-sur-Bièvre').detail.includes('comprend Fougères-sur-Bièvre'));
  assert.equal(R.chercherAcheteur('zzzz').length, 0); assert(R.chercherAcheteur('orléans', { communesSeules: true }).every(x => x.id[0] === 'c'));
}
function test_rg28_competence_confiee() {
  const r = R.competencesConfiees('45082', 'voirie'); assert(r.some(x => x.groupement.nom === 'Communauté de communes des Loges' && x.competence.interet));
  assert.deepEqual(R.competencesConfiees('45082', 'autre'), []); const noms = R.tables.competences();
  for (const [f, motifs] of Object.entries(R.A_REGARDER)) for (const m of motifs) assert(noms.some(n => m.test(n)), f + ' : aucune compétence ne correspond à ' + m);
}
function test_rg29_documents_accordes_a_l_acheteur() {
  const a = { commune: 'Communauté de communes des Loges', genre: 'communauté de communes', contexte: 'La commune de Jargeau prête le local.', attendu: 'x', objet: 'y', nature: 'services', famille: 'menage', total: 30000, criteres: [{ nom: 'Prix', prix: true }] };
  const t = T.documentsPour(a, 'devis').map(T.texteDe).join('\n'); assert(t.includes('La communauté de communes souhaite recevoir') && t.includes('La commune de Jargeau prête le local.') && !t.includes('\u2060')); assert(!/la commune (souhaite|choisira|a besoin)/.test(t));
  const s = T.documentsPour({ ...a, genre: 'personne publique' }, 'consultation').map(T.texteDe).join('\n'); assert(s.includes('dont la personne publique fixe')); assert(!/ la commune (fixe|peut|paie|invite|vérifie)/.test(s));
  assert(T.manquants(T.documentsPour({ genre: 'métropole' }, 'devis')).includes('nom de la commune'), 'les zones vides gardent leur nom');
  const c = { entreprises: [{ code: 'A', nom: 'Commune Bâtiment', documents: [{ pages: ['x'] }] }], choix: 'Commune Bâtiment', constats: {}, motifs: {}, raisons: 'r', liens: 'l', verifications: ['v'] };
  assert(T.texteDe(A.noteDeChoix(a, c, 'interne')).includes('les agents de la communauté de communes'));
}
function test_rg30_codes_et_index() {
  assert.equal(R.tables.cpv().length, 9454); assert(R.chercherCPV('réfection du toit de l’école', { nature: 'travaux' }).some(x => x.code === '45261210-9')); assert.equal(R.libelleCPV('45261210-9'), 'Travaux de couverture'); assert.equal(R.libelleCPV('99999999-9'), '');
  assert(!R.chercherCPV('cantine').some(x => /réparation/i.test(x.nom))); assert.equal(R.chercherCPV('45261')[0].code, '45261000-4'); assert(R.chercherCPV('photocopieur', { nature: 'services' }).every(x => R.natureCPV(x.code) === 'services'));
  assert.equal(R.chercherIndex('couverture tuiles')[1].code, 'BT32'); for (const [, , id] of R.tables.index()) assert(/^\d{9}$/.test(id));
}
function test_rg31_achats_comparables() {
  const ici = R.acheteur('c45082'), r = R.comparables({ mots: 'toit école', acheteur: ici, max: 10 }); assert(r.total > 100 && r.stats.bas < r.stats.milieu && r.stats.milieu < r.stats.haut); assert.equal(r.liste.length, 10);
  for (const x of r.liste) { assert(x.montant >= 5000 && x.montant <= 1000000 && x.acheteur && x.date >= etat.marchesDu && x.date <= etat.date); assert(/toi|couver|tuil|ardois/i.test(x.objet) && /[ée]col|scolair|enseign/i.test(x.objet), x.objet); }
  const parAcheteur = {}; for (const x of r.liste) parAcheteur[x.qui] = (parAcheteur[x.qui] || 0) + 1; assert(Math.max(...Object.values(parAcheteur)) <= 2);
  assert.equal(R.comparables({ mots: 'zzzzz' }).total, 0); assert.equal(R.comparables({ mots: '' }).total, 0);
}
function test_rg32_achats_du_meme_acheteur() {
  const o = R.acheteur('c45234'), depuis = etat.marchesDu, r = R.dejaAchetes(o, '45261210-9', depuis); assert(r.length && r.every(x => x.cpv.startsWith('4526') && x.date >= depuis)); assert.deepEqual(R.dejaAchetes(o, '', depuis), []); assert.deepEqual(R.dejaAchetes(null, '45261210-9', depuis), []);
}
function test_rg33_donnees_essentielles() {
  assert.deepEqual(['8 semaines', '2 semaines', '6 mois', '2 ans', '15 jours', '1 mois et 3 semaines', ''].map(D.dureeEnMois), [2, 1, 6, 24, 1, null, null]);
  const c = { entreprises: [{ nom: 'X', prix: 9845000, siret: '' }, { nom: 'Y' }], choix: 'X' }, d = D.donneesEssentielles({ type: 'consultation', nature: 'travaux', total: 120000, duree: '6 mois', cpv: '45261210-9', conditionEnv: 'c', criteres: [{ nom: 'E', env: true }], formePrix: 'forfait', delaiCourt: 'non', avance: '5 %' }, c);
  const v = Object.fromEntries(d.blocs.find(b => b.t === 'tab').rangs.map(r => [r[2], r[1]])); assert.equal(v.procedure, 'Procédure adaptée'); assert.equal(v.dureeMois, '6'); assert.equal(v.offresRecues, '2'); assert.equal(v.tauxAvance, '0.05'); assert.equal(v.considerationsEnvironnementales, 'Clause environnementale, Critère environnemental'); assert(v['titulaires.id'].includes('À COMPLÉTER') && v.id.includes('À COMPLÉTER'));
  const arrete = X.parRef('Arrêté du 22/12/2022, art. 1').texte.toLowerCase(); for (const x of ['procédure adaptée', 'marché passé sans publicité ni mise en concurrence préalable', 'pas de ccag', 'définitif actualisable', 'forfaitaire', 'clause environnementale', 'conjoint', 'pas de groupement', 'marché réservé']) assert(arrete.includes(x), x);
}
function test_rg34_siret() {
  assert(R.siretValide('214 502 346 00015') && !R.siretValide('21450234600016') && !R.siretValide('123')); assert(R.siretValide('35600000000048'), 'règle propre à La Poste'); assert.equal(R.ecrireSiret('21450234600015'), '214 502 346 00015');
}
function test_rg07_communes_d_un_code_postal() { assert(R.communesDuCP('45110').includes('Châteauneuf-sur-Loire')); assert.deepEqual(R.communesDuCP('00000'), []); }
function test_rg31_ressemblance_avant_distance() {
  const a = R.acheteur('c45082'), q = { mots: 'toit école', objet: 'Réfection du toit de l’école', cpv: '45261210-9', acheteur: a, max: 10 }, b = R.comparables(q), d = R.comparables({ ...q, tri: 'distance' });
  assert.equal(b.total, d.total); assert.deepEqual(b.stats, d.stats, 'le tri ne change pas les fourchettes'); const moyenne = l => l.reduce((s, x) => s + x.km, 0) / l.length; assert(moyenne(d.liste) < moyenne(b.liste));
  const memeFamille = l => l.filter(x => x.cpv.startsWith('4526')).length; assert(memeFamille(b.liste) >= 9 && memeFamille(b.liste) >= memeFamille(d.liste)); assert(b.liste.every(x => x.raisons.length));
  // L'estimation n'est pas un paramètre : elle ne peut pas influencer les exemples montrés.
  assert.deepEqual(R.comparables({ ...q, montant: 1 }).liste.map(x => x.i), b.liste.map(x => x.i)); assert.equal(R.comparables({ ...q, acheteur: null }).liste.length, 10, 'fonctionne sans collectivité choisie');
}
function test_rg35_monuments_et_sites() {
  const c = R.patrimoine('45082'); assert.equal(c.site, false); assert(c.monuments.some(m => m.nom === 'Château' && m.classe && m.ref === 'PA00098736'));
  const b = R.patrimoine('45029'); assert.equal(b.site, true); assert(b.monuments.some(m => /Saint-Étienne/.test(m.nom))); assert.equal(R.patrimoine('99999'), null);
  assert(R.patrimoine('75056').monuments.length > 1500, 'les arrondissements sont ramenés à Paris'); let n = 0, s = 0; for (const x of R.tables.communes()) { const p = R.patrimoine(x[0]); n += p.monuments.length; s += p.site; for (const m of p.monuments) assert(m.nom && /^PA\d/.test(m.ref)); }
  assert.equal(n, etat.monuments); assert.equal(s, etat.sites);
}
function test_rg36_autorisation_dans_les_documents() {
  const a = { commune: 'x', objet: 'y', nature: 'travaux', famille: 'batiment', total: 120000 }, t = k => T.documentsPour({ ...a, abords: k }, 'consultation').map(T.texteDe).join('\n');
  assert(t('oui').includes('L. 621-32') && t('oui').includes('autorisation préalable')); for (const k of ['non', 'averifier', undefined]) assert(!t(k).includes('L. 621-32')); assert(/abords|autorisation préalable/.test(X.parRef('L. 621-32').texte) && X.parRef('L. 632-1').texte.includes('autorisation préalable'));
}
function test_rg37_vacances() {
  const v = R.vacances('45082', etat.date), noms = v.liste.map(x => x.nom); assert.equal(v.academie, 'Orléans-Tours'); assert.equal(v.liste.length, 6); assert(noms.includes('Vacances d’Été'));
  for (const x of v.liste) assert(x.debut < x.fin && x.fin > etat.date); if (etat.date < '2027-07-01') assert(v.liste.some(x => x.debut === '2027-07-03' && x.fin === '2027-09-02')); // nodate : calendrier officiel 2026-2027
  for (const d of R.tables.departements().keys()) { const w = R.vacances(d.length === 3 ? d + '01' : d + '001', etat.date); assert(w.academie, d); assert(!w.connuAu || w.liste.every(x => x.fin <= w.connuAu), d); } // une académie sans date à venir ne bloque pas les autres : l'écran le dit (RG-43)
}
function test_rg43_calendrier_epuise() { // au-delà de la dernière date connue : l'académie reste, la liste est vide, et l'écran le dit
  const { connuAu } = R.vacances('45082', etat.date), v = R.vacances('45082', connuAu); assert(connuAu > etat.date); assert.equal(v.liste.length, 0); assert.equal(v.academie, 'Orléans-Tours'); assert.equal(v.connuAu, connuAu);
  assert.notEqual(R.vacances('97201', etat.date).connuAu, connuAu); // la Martinique s'arrête plus tôt que la métropole assert(R.vacances('45082', etat.date).liste.length > 0);
  assert(/s’arrêtent au ' \+ enLettres\(connuAu\)/.test(require('fs').readFileSync(require('path').join(__dirname, '../src/ecrans/reperes.js'), 'utf8')));
}
function test_rg38_avis_publies() {
  const r = R.avisSemblables({ mots: 'toit école', acheteur: R.acheteur('c45082'), max: 8 }); assert(r.total > 20 && r.avecCriteres > 3 && r.liste.length === 8 && r.delai.milieu >= 10 && r.delai.milieu <= 60);
  for (const x of r.liste) { assert(/^\d\d-\d+$/.test(x.id) && x.acheteur); if (x.criteres.length) assert.equal(x.criteres.reduce((s, c) => s + c.points, 0), 100); }
  assert.equal(R.avisSemblables({ mots: 'zzzzz' }).total, 0); const brut = lireZip('avis'), col = brut.split('\u001e'); assert.equal(col.length, 9); assert.equal(col[0].split('\n').length, etat.avis);
  assert(!/[\w.+-]+@[\w-]+\.\w+/.test(brut), 'aucune adresse électronique'); assert(!/(?<!\d)0[1-9](?:[ .]?\d{2}){4}(?!\d)/.test(col[8]), 'aucun téléphone'); for (const c of col[7].split('\n')) if (c) assert.equal(c.split('|').reduce((s, x) => s + Number(x.split('~')[1]), 0), 100, c);
}
module.exports = { test_rg31_ressemblance_avant_distance, test_rg35_monuments_et_sites, test_rg36_autorisation_dans_les_documents, test_rg37_vacances, test_rg43_calendrier_epuise, test_rg38_avis_publies, test_rg27_toutes_les_communes_et_tous_les_groupements, test_rg27_choisir_remplit_sans_inventer, test_rg27_tribunal_selon_le_code, test_rg27_recherche, test_rg28_competence_confiee, test_rg29_documents_accordes_a_l_acheteur, test_rg30_codes_et_index, test_rg31_achats_comparables, test_rg32_achats_du_meme_acheteur, test_rg33_donnees_essentielles, test_rg34_siret, test_rg07_communes_d_un_code_postal };
if (require.main === module) { let ko = 0; for (const [n, f] of Object.entries(module.exports)) { try { f(); console.log('ok   ' + n); } catch (e) { ko++; console.log('ÉCHEC ' + n + ' : ' + String(e.message).slice(0, 700)); } } process.exit(ko ? 1 : 0); }

/* La trace du choix (RG-93 à RG-97) : ce que l'outil a conseillé, ce que la collectivité a décidé, ce qu'une IA a proposé. Données inventées. */
'use strict';
const assert = require('assert'), fs = require('fs'), path = require('path');
const T = require('../src/coeur/trames.js'), R = require('../src/coeur/trace.js'), X = require('../src/coeur/textes.js');
const achat = { commune: 'Valmorin-sur-Test', genre: 'commune', objet: 'Toit de l’école', nature: 'travaux', montant: 95000, date: '2026-12-27', criteres: [{ nom: 'Prix', points: 60, prix: true }, { nom: 'Méthode', points: 40 }] }; // nodate
const offres = () => [{ code: 'A', nom: 'Toits Fictifs', prix: 10100000 }, { code: 'B', nom: 'Bois Inventé', prix: 9000000 }];
const comp = plus => ({ choix: 'Toits Fictifs', entreprises: offres(), constats: {}, ...plus }), ligne = (a, c, cle) => R.conseils(a, c).find(x => x.cle === cle), lire = (a, c) => T.texteDe(R.traceDuChoix(a, c));

function test_rg93_l_outil_ne_repond_jamais_a_la_place_de_l_agent() {
  for (const c of [comp(), comp({ suites: {} }), { entreprises: [] }]) { assert.equal(ligne(achat, c, 'demarche').suite, ''); assert(T.manquants([R.traceDuChoix(achat, c)]).includes('conseil suivi ou non (démarche)')); }
  assert.equal(ligne(achat, comp({ suites: { demarche: 'oui', demarchePourquoi: 'ancienne raison' } }), 'demarche').raison, '', 'une raison d’avant ne reste pas collée à « Suivi »');
  assert.equal(ligne(achat, comp({ suites: { proche: 'oui', prochePourquoi: 'Aucun autre achat.' } }), 'proche').raison, 'Aucun autre achat.'); // ici, la précision reste à l'écran avec « Oui »
  const c = comp({ suites: { demarche: 'non' } }); assert(T.manquants([R.traceDuChoix(achat, c)]).includes('raison (démarche)')); c.suites.demarchePourquoi = 'Une consultation a été lancée.'; assert(lire(achat, c).includes('Pas suivi. Une consultation a été lancée.'));
}
function test_rg93_la_demarche_dit_son_seuil_et_son_texte() {
  assert(/Demander des devis.*95\s000 € HT.*seuil de 100\s000 € HT pour des travaux/.test(ligne(achat, comp(), 'demarche').conseil)); assert.equal(ligne(achat, comp(), 'demarche').ref, 'R. 2122-8');
  assert(/^Lancer une consultation/.test(ligne({ ...achat, montant: 120000 }, comp(), 'demarche').conseil)); assert(/^Suivre une procédure formalisée/.test(ligne({ ...achat, montant: 9000000 }, comp(), 'demarche').conseil));
  assert.deepEqual([ligne(achat, comp(), 'proche').ref, ligne({ ...achat, nature: 'services', montant: 58000 }, comp(), 'proche').ref], ['R. 2121-5', 'R. 2121-6'], 'une opération de travaux, ou des achats homogènes : deux règles');
  assert.deepEqual(R.conseils({ ...achat, montant: '' }, { entreprises: [] }), [], 'sans montant, aucun conseil inventé');
}
function test_rg93_chaque_alerte_laisse_une_ligne() {
  const cles = (a, c) => R.conseils(a, c).map(x => x.cle);
  assert.deepEqual(cles(achat, comp()), ['demarche', 'proche', 'depasse', 'moins-cher']); assert.deepEqual(cles({ ...achat, montant: 60000 }, comp({ choix: 'Bois Inventé' })), ['demarche']);
  assert.deepEqual(cles({ ...achat, montant: 60000 }, comp({ choix: 'Bois Inventé', entreprises: [{ code: 'A', nom: 'Toits Fictifs', prix: 10100000 }, { code: 'B', nom: 'Bois Inventé', prix: 5000000 }] })), ['demarche', 'bas-B']);
  assert(lire({ ...achat, justification: 'Deux prix relevés en mars' }, comp({ choix: 'Toits Fictifs' })).includes('Écrit par la commune. Deux prix relevés en mars'));
  const t = lire(achat, comp({ restants: ['Bois Inventé, Méthode'], nonCochees: ['L’assurance est vérifiée'] })); assert(t.includes('Pas validés :\n• Bois Inventé, Méthode\nRaison : [À COMPLÉTER') && t.includes('Pas cochés à cette date :\n• L’assurance est vérifiée'));
  for (const x of R.conseils(achat, comp({ restants: ['x'], nonCochees: ['y'] }))) assert(!x.ref || X.parRef(x.ref), x.ref);
}
function test_rg94_les_propositions_d_une_ia_restent() {
  const k = (constat, plus) => ({ source: 'ia', valide: true, constat, citation: 'p', propose: { constat: 'Dix jours.', citation: 'p' }, ...plus }), suite = x => R.propositionsIA(comp({ constats: { A: { Méthode: x } } }))[0];
  assert.deepEqual(suite(k('Dix jours')), ['Toits Fictifs', 'Méthode', 'Dix jours.', 'Relu et repris']); assert.equal(suite(k('Douze jours'))[3], 'Modifié par l’agent : Douze jours'); assert.equal(suite(k('Dix jours', { citation: 'autre' }))[3], 'Repris, avec un autre passage');
  assert.equal(suite(k('Dix jours', { valide: false }))[3], 'Pas validé'); assert.equal(suite(k('Trouvé à la main', { propose: { constat: '', citation: '' } }))[2], 'Rien trouvé'); assert.equal(suite(k('x', { propose: undefined }))[2], 'Texte de départ non gardé', 'fichier d’une version d’avant : on le dit');
  assert.deepEqual(R.propositionsIA(comp({ questions: [{ code: 'B', texte: 'Quel délai exact ?', propose: 'Quel délai ?', ia: true, garder: true }], contradictions: [{ entreprise: 'Z', constat: 'x' }] })), [['Bois Inventé', 'Question', 'Quel délai ?', 'Retenue pour être posée, texte corrigé : Quel délai exact ?']]);
  const l = R.propositionsIA(comp({ contradictions: [{ entreprise: 'B', constat: 'Deux délais' }], questions: [{ code: 'A', texte: 'Quand ?', ia: true, garder: true }, { code: 'A', texte: 'À la main', garder: true }], suitesIA: [{ quoi: 'contradiction', entreprise: 'A', texte: 'Deux prix', suite: 'Écartée par l’agent' }] })).map(x => x[3]);
  assert.deepEqual(l, ['Pas traitée', 'Retenue pour être posée', 'Écartée par l’agent']); // une question écrite à la main n'est pas une proposition d'une IA
}
function test_rg96_la_note_dit_qui_a_analyse() {
  const fin = (a, c) => T.texteDe(R.noteDeChoix(a, c, 'communicable')), ia = comp({ constats: { A: { Méthode: { source: 'ia', valide: true, constat: 'x' } } } });
  assert(!/IA/.test(fin(achat, comp()))); assert(fin(achat, ia).includes('avec l’aide d’une IA ([À COMPLÉTER : nom de l’IA utilisée])')); assert(fin(achat, { ...ia, iaNom: 'Assistant autorisé' }).includes('avec l’aide d’une IA (Assistant autorisé)'));
  assert(fin(achat, comp()).includes('L’outil a calculé la note de prix')); assert(fin({ ...achat, criteres: [{ nom: 'Prix', prix: true }] }, comp()).includes('L’outil n’a donné ni note, ni classement')); // sans points, rien n'est calculé
  for (const f of ['ecrans/application.js', 'aide.js', 'coeur/trace.js']) assert(!/ne note pas|ni noté/.test(fs.readFileSync(path.join(__dirname, '../src', f), 'utf8')), f + ' : l’outil calcule la note de prix');
  assert(lire(achat, comp()).includes('Aucune réponse d’une IA n’a été collée'));
}
function test_rg25_la_note_communicable_ne_livre_aucune_note() { // avec la formule annoncée, le prix d'une entreprise écartée donne sa note (CADA, 26 janvier 2023, n° 20228008)
  const t = (a, v) => T.texteDe(R.noteDeChoix(a, comp(), v)); assert(/Bois Inventé \| Masqué/.test(t(achat, 'communicable')) && !/90\s000/.test(t(achat, 'communicable')) && /101\s000/.test(t(achat, 'communicable'))); assert(/90\s000/.test(t(achat, 'interne')));
  const sans = { ...achat, criteres: [{ nom: 'Prix', prix: true }] }; assert(/90\s000/.test(t(sans, 'communicable')) && !/n° 20228008/.test(t(sans, 'communicable')), 'sans formule, le prix global se communique en principe (CADA, n° 202401171)');
}
function test_rg97_combien_de_temps_garder() {
  assert(/cinq ans après la signature.*dix ans après la fin/.test(R.aGarder({ nature: 'travaux' }))); assert(/cinq ans après la fin de l’exécution, dix ans pour la maîtrise d’œuvre/.test(R.aGarder({ nature: 'services' })));
  const t = lire(achat, comp()); for (const r of ['R. 2184-12', 'R. 2184-13', 'R. 212-4', 'R. 212-14', 'L. 311-1', 'L. 311-6']) assert(t.includes(r) && X.parRef(r), r);
}
function test_rg95_ce_qui_est_saisi_se_retrouve() { // les réponses entrent dans le fichier de comparaison ; un fichier d'avant s'ouvre toujours
  const e = fs.readFileSync(path.join(__dirname, '../src/ecrans/comparer.js'), 'utf8'), cles = e.match(/CLES_COMPARAISON = \[([^\]]+)\]/)[1];
  for (const k of ['suites', 'suitesIA', 'iaNom', 'constats', 'questions', 'contradictions']) assert(cles.includes("'" + k + "'"), k); assert(/\['motifs', 'constats', 'suites'\]/.test(e) && /'contradictions', 'suitesIA'\]/.test(e));
}
function test_rg29_l_acheteur_garde_son_nom() { const t = lire({ ...achat, genre: 'communauté de communes' }, comp({ suites: { demarche: 'non', demarchePourquoi: 'La commune voisine a aidé.' } })); assert(t.includes('ce que la communauté de communes a décidé') && t.includes('La commune voisine a aidé.')); }
module.exports = { test_rg93_l_outil_ne_repond_jamais_a_la_place_de_l_agent, test_rg93_la_demarche_dit_son_seuil_et_son_texte, test_rg93_chaque_alerte_laisse_une_ligne, test_rg94_les_propositions_d_une_ia_restent, test_rg96_la_note_dit_qui_a_analyse, test_rg25_la_note_communicable_ne_livre_aucune_note, test_rg97_combien_de_temps_garder, test_rg95_ce_qui_est_saisi_se_retrouve, test_rg29_l_acheteur_garde_son_nom };
if (require.main === module) { let ko = 0; for (const [n, f] of Object.entries(module.exports)) { try { f(); console.log('ok   ' + n); } catch (e) { ko++; console.log('ÉCHEC ' + n + ' : ' + e.message.slice(0, 700)); } } process.exit(ko ? 1 : 0); }

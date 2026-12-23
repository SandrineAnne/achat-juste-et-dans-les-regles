// RG-03, RG-04, RG-05, RG-17, RG-20, RG-22, RG-25, RG-26 et relectures RG-15, RG-16, RG-21
const assert = require('assert'), T = require('../src/coeur/trames.js'), C = require('../src/coeur/controles.js'), W = require('../src/coeur/word.js'), R = require('../src/coeur/trace.js');
const plein = { commune: 'Commune de Valmorin', adresse: '1 place des Essais', objet: 'Réfection du toit de l’école', lieu: 'École', nature: 'travaux', famille: 'batiment', montant: 120000, total: 120000, contexte: 'Fuites', attendu: 'Déposer\nPoser', delai: '8 semaines', duree: '6 mois', dateLimite: '2027-02-28', heureLimite: '12 h', dateQuestions: '2027-02-15', courriel: 'mairie@exemple.invalid', contact: 'Secrétariat', signataire: 'Le maire', profil: 'profil.exemple.invalid', casLots: 'unique', raisonLots: 'une seule prestation', validite: 90, preparation: '2 semaines', capacites: 'Références', tribunal: 'Tribunal administratif', indice: 'BT01', avance: '10 %', conditionEnv: 'Tri des déchets', type: 'consultation', // nodate
  criteres: [{ nom: 'Prix', points: 50, prix: true }, { nom: 'Méthode', points: 40, sous: 'Phasage, sécurité' }, { nom: 'Environnement', points: 10, sous: 'Déchets', env: true }], quantites: [{ designation: 'Tuiles', unite: 'm²', quantite: 420 }] };
const texte = (a, t) => T.documentsPour(a, t).map(d => d.titre + '\n' + T.texteDe(d)).join('\n');
function test_rg03_devis_sans_procedure() {
  for (const a of [plein, {}]) assert.equal(C.alertesProcedure(texte(a, 'devis')).length, 0);
  assert(C.alertesProcedure('Selon une procédure adaptée et le règlement de consultation').length === 2);
}
function test_rg04_zones_vides_listees() {
  assert.deepEqual(T.manquants(T.documentsPour(plein, 'consultation')), []);
  const m = T.manquants(T.documentsPour({}, 'consultation'));
  for (const x of ['nom de la commune', 'condition d’exécution sur l’environnement', 'indice d’actualisation', 'tribunal administratif du lieu d’exécution']) assert(m.includes(x), x);
}
function test_rg05_environnement_dans_la_consultation() {
  const t = texte(plein, 'consultation'); assert(t.includes('Tri des déchets') && t.includes('Environnement | Déchets | 10') && t.includes('L. 2112-2'));
}
function test_rg17_criteres_sous_criteres_points() {
  const t = T.texteDe(T.lettreConsultation(plein)); assert(t.includes('Méthode | Phasage, sécurité | 40') && t.includes('× 50'));
  assert(T.manquants([T.lettreConsultation({ ...plein, criteres: [{ nom: 'Méthode', points: 40 }] })]).some(x => x.startsWith('sous-critères')));
}
function test_contrat_penalites_et_derogation() {
  const sans = T.texteDe(T.contrat(plein)), avec = T.texteDe(T.contrat({ ...plein, penalite: '80 €' }));
  assert(sans.includes('1/3 000') && sans.includes('Aucune autre dérogation.'));
  assert(avec.includes('80 €') && avec.includes('déroge à l’article 19.2.3 du CCAG-Travaux'));
  assert(T.texteDe(T.contrat({ ...plein, nature: 'services', famille: 'etude' })).includes('CCAG-Prestations intellectuelles'));
}
function test_rg15_marque_et_fiche() {
  assert.equal(C.alertesMarque('Fenêtre Velux 78 x 98').length, 1);
  assert.equal(C.alertesMarque('Fenêtre Velux ou équivalent').length, 0);
  assert(C.alertesMarque('Pavé 20 cm, 14 cm, 8 cm, 60 N/mm², 4,2 kg').some(a => a.code === 'fiche'));
  assert.equal(C.alertesMarque('Refaire 420 m² de couverture en tuiles').length, 0);
}
function test_rg16_implantation_locale() {
  assert.equal(C.alertesLocal('Seules les entreprises locales peuvent répondre').length, 1);
  assert.equal(C.alertesLocal('Intervention sous 4 heures').length, 0);
}
function test_rg21_durees_contradictoires() {
  const c = C.contradictions([{ nom: 'Lettre', texte: 'La durée du marché est de 12 mois.' }, { nom: 'Contrat', texte: 'Durée du marché : 24 mois.' }]);
  assert.equal(c.length, 1); assert.equal(c[0].sujet, 'durée du marché');
  assert.equal(C.contradictions([{ nom: 'A', texte: 'Durée du marché : 1 an' }, { nom: 'B', texte: 'durée du marché 1 an' }]).length, 0);
}
function test_rg26_courrier_de_rejet() {
  const comp = { choix: 'Toits Fictifs', raisons: 'délai plus court', motifs: { B: 'délai trop long' }, entreprises: [{ code: 'A', nom: 'Toits Fictifs', prix: 100 }, { code: 'B', nom: 'Couvertures Inventées', prix: 200 }] };
  const t = T.texteDe(R.courrierRefus(plein, comp, comp.entreprises[1]));
  for (const x of ['délai trop long', 'Toits Fictifs', 'Tribunal administratif', 'L. 551-1']) assert(t.includes(x), x);
  assert(T.manquants([R.courrierRefus({ ...plein, tribunal: '' }, comp, comp.entreprises[1])]).includes('tribunal administratif du lieu d’exécution'));
}
function test_rg25_trace_communicable() {
  const comp = { date: '2027-03-31', choix: 'A', raisons: 'x', liens: 'aucun', constats: { A: { Méthode: { valide: true, constat: 'SECRET TECHNIQUE', document: 'mémoire', page: 2 } } }, entreprises: [{ code: 'A', nom: 'Toits Fictifs', prix: 100000 }] }; // nodate
  assert(T.texteDe(R.noteDeChoix(plein, comp, 'interne')).includes('SECRET TECHNIQUE'));
  assert(!T.texteDe(R.noteDeChoix(plein, comp, 'communicable')).includes('SECRET TECHNIQUE'));
}
function test_rg22_verifications_dans_la_note() { assert(T.manquants([R.noteDeChoix(plein, { entreprises: [] }, 'interne')]).includes('vérifications avant l’accord')); }
function test_rg19_demande_d_explications_sans_ecarter() { const t = T.texteDe(R.demandeExplications(plein, { code: 'A', nom: 'Toits Fictifs' })); assert(t.includes('R. 2152-3') && t.includes('reste examinée')); }
function test_rg20_pieces_exigees_annoncees() { assert(T.texteDe(T.lettreConsultation({ ...plein, piecesExigees: 'Planning' })).includes('- Planning')); }
function test_word_bien_forme() {
  const f = W.fichiers(T.contrat({ ...plein, objet: 'A & B <x>' }), 'mention');
  assert(f['word/document.xml'].includes('A &amp; B &lt;x&gt;') && !/undefined|NaN/.test(f['word/document.xml']));
  assert.equal(W.nomFichier('Note : l’école / 1'), 'Note l école 1');
}
// La phrase d'accueil porte aussi un « genre » (achat, problème…) : il ne doit jamais remplacer « commune » dans une lettre.
function test_rg29_la_phrase_ne_change_pas_l_acheteur() {
  const P = require('../src/coeur/phrase.js'), x = P.comprendre('Refaire le toit de l’école, environ 160 000 €', '2026-12-23');
  assert.equal(x.genre, 'achat');
  const t = T.documentsPour({ ...plein, genre: x.genre }, 'consultation').map(d => T.texteDe(d)).join('\n');
  assert(!/la achat/i.test(t)); assert(t.includes('dont la commune fixe les modalités'));
  assert(T.documentsPour({ ...plein, genre: 'métropole' }, 'consultation').map(d => T.texteDe(d)).join('\n').includes('dont la métropole fixe les modalités'));
}
module.exports = { test_rg29_la_phrase_ne_change_pas_l_acheteur, test_rg03_devis_sans_procedure, test_rg04_zones_vides_listees, test_rg05_environnement_dans_la_consultation, test_rg17_criteres_sous_criteres_points, test_contrat_penalites_et_derogation, test_rg15_marque_et_fiche, test_rg16_implantation_locale, test_rg21_durees_contradictoires, test_rg26_courrier_de_rejet, test_rg25_trace_communicable, test_rg22_verifications_dans_la_note, test_rg19_demande_d_explications_sans_ecarter, test_rg20_pieces_exigees_annoncees, test_word_bien_forme };
if (require.main === module) { let ko = 0; for (const [n, f] of Object.entries(module.exports)) { try { f(); console.log('ok   ' + n); } catch (e) { ko++; console.log('ÉCHEC ' + n + ' : ' + e.message.slice(0, 700)); } } process.exit(ko ? 1 : 0); }

/* Les erreurs trouvées par les relectures contradictoires du 23 décembre 2026, une par essai (RG-63).
   Chacune était dans l'outil ou pouvait y revenir : elle bloque désormais la publication. */
'use strict';
const assert = require('assert'), T = require('../src/coeur/trames.js'), S = require('../src/coeur/seuils.js'), V = require('../src/coeur/suivi.js'), C = require('../src/coeur/calendrier.js'), K = require('../src/coeur/courriers.js'), B = require('../src/coeur/deliberation.js'), R = require('../src/coeur/trace.js'), N = require('../src/coeur/donnees.js'), Q = require('../src/coeur/situations.js'), F = require('../src/coeur/familles.js').FAMILLES, X = require('../src/coeur/textes.js');
const J = '2027-02-01'; // nodate : jour de référence des essais
const t = d => T.texteDe(d), comp = { entreprises: [{ nom: 'Alpha', code: 'A', prix: 12000000 }], choix: 'Alpha', raisons: 'x', verifications: [] };
const achat = (montant, date, plus) => { const a = { nature: 'travaux', montant, date, objet: 'Voirie', ...plus }, d = S.demarche(a); return { ...a, type: d.type, total: d.total, fondement: d.fondement }; };

function test_le_texte_vise_est_le_bon() { // R. 2122-8 s'arrête à 100 000 € de travaux
  const loi = achat(120000, J), code = achat(90000, J), chaleur = achat(120000, '2026-12-01', { cas: 'chaleur' }), consultation = achat(160000, J); // nodate
  assert(t(B.decision(loi, comp)).includes('L’article 13 de la loi n° 2026-403') && !t(B.decision(loi, comp)).includes('R. 2122-8'));
  assert(t(B.decision(code, comp)).includes('son article R. 2122-8')); assert(t(B.decision(chaleur, comp)).includes('L’article 1 du décret n° 2026-792')); assert(t(B.decision(consultation, comp)).includes('R. 2123-1'));
  assert(t(B.decision({ ...consultation, direct: 'sans-offre' }, comp)).includes('R. 2122-2') && t(B.decision({ ...consultation, direct: 'urgence' }, comp)).includes('R. 2122-1'));
  assert(/Aucune offre n’a été déposée/.test(t(B.deliberationApres({ ...consultation, direct: 'sans-offre' }, comp))));
  assert(T.manquants([B.decision({ type: 'devis' }, comp)]).includes('article qui fonde la procédure')); // inconnu : on le dit, on ne devine pas
}
function test_liste_annuelle_reservee_a_r2122_8() { // R. 2196-1
  const loi = achat(120000, J), code = achat(90000, J), s = { notification: J, montant: 120000 };
  assert(!t(N.donneesEssentielles(loi, comp)).includes('liste annuelle') && t(N.donneesEssentielles(code, comp)).includes('liste annuelle'));
  assert(!V.lancement(loi, s).some(x => /Liste annuelle/.test(x.nom)) && V.lancement(code, s).some(x => /Liste annuelle/.test(x.nom)));
  assert(S.demarche({ nature: 'travaux', montant: 120000, date: J }).obligations.some(o => /ne suffit pas/.test(o.texte)));
}
function test_un_contrat_long_se_compte_en_entier() { // R. 2121-1 : 28 000 € par an sur trois ans
  assert.equal(S.surPlusieursAnnees(28000, 3), 84000); assert.equal(S.surPlusieursAnnees('', 3), 0);
  assert.equal(S.demarche({ nature: 'services', montant: 28000, date: J }).type, 'devis'); assert.equal(S.demarche({ nature: 'services', montant: 84000, date: J }).type, 'consultation');
}
function test_les_preuves_avant_la_signature() { // D. 8222-5, R. 2144-7
  const a = achat(160000, J), l = t(R.courrierPressenti(a, comp)); assert(/ne vaut pas commande/.test(l) && /impôts/.test(l) && /R\. 2144-7/.test(l)); assert(!/impôts/.test(t(R.courrierPressenti(achat(50000, J), comp))));
  for (const d of [R.courrierAccord(a, comp), R.courrierAccord(achat(50000, J), comp), K.courrier('notification', a, {}, J)]) assert(!/remettre vos attestations sociales/.test(t(d)), d.nom);
  assert(/Avant de signer/.test(t(K.courrier('attestations', a, {}, J)))); assert(/avant la signature/.test(t(T.contrat(a))));
}
function test_le_devis_ne_subit_pas_les_conditions_de_l_entreprise() {
  const a = achat(50000, J); assert(/l’emportent sur les conditions générales/.test(t(T.demandeDevis(a))) && /l’emportent sur vos conditions générales/.test(t(R.courrierAccord(a, comp))));
  assert.equal(T.documentsPour({ ...a, contratDevis: 'oui' }, 'devis').length, 3); assert.equal(T.documentsPour(a, 'devis').length, 2);
}
function test_une_notification_compte_a_l_arrivee() { // CCAG 3.1.1, 41.3, 28.2
  const d = V.reception({ nature: 'travaux' }, { cahier: 'oui', pv: J })[0], s = V.reception({ nature: 'services' }, { cahier: 'oui', livraison: J })[0];
  assert(/reçue par l’entreprise/.test(d.nom) && /reçue par l’entreprise/.test(s.nom)); assert.equal(d.date, '2027-03-03'); assert.equal(s.date, '2027-02-16');
}
function test_le_decompte_du_chantier() { // CCAG-Travaux 12.4.2 et 12.4.4
  const l = V.solde({ nature: 'travaux' }, { cahier: 'oui', decompteFinal: J, projetGeneral: '2027-03-10' }); // nodate
  assert.deepEqual(l.map(x => x.date), ['2027-03-03', '2027-03-20']); assert(l.every(x => x.grave)); assert.deepEqual(V.solde({ nature: 'travaux' }, { cahier: 'non', decompteFinal: J }), []);
  assert(T.manquants([K.decompteGeneral({ nature: 'travaux' }, {})]).some(x => /litiges/.test(x)));
}
function test_la_decennale_ne_s_arrete_pas_par_lettre() { // article 2241
  const x = V.garanties({ nature: 'travaux' }, { reception: J }).find(k => /Dernière année/.test(k.nom)); assert.equal(x.date, '2036-02-01'); assert(x.refs.includes('2241') && /lettre n’arrête pas/.test(x.detail));
}
function test_permis_et_batiment_ouvert_au_public() { // R. 423-28, R. 122-16 : cinq et quatre mois
  assert.deepEqual(C.instructions({ autorisation: 'pc', public: true }).map(x => x.mois), [5]); assert.deepEqual(C.instructions({ autorisation: 'dp', public: true }).map(x => x.mois), [1, 4]); assert.deepEqual(C.instructions({ autorisation: 'pc' }).map(x => x.mois), [3]);
}
function test_le_calendrier_rappelle_ce_qui_precede() {
  const e = { objectif: '2028-09-01', type: 'consultation', nature: 'travaux', cahier: true, decideur: 'delegation', reseaux: true, amiante: true, subvention: true, durees: { reception: 50, travaux: 8, signature: 15, analyse: 15, reponse: 30, preparation: 30 } }, r = C.remonter(e, J), d = id => r.dates.find(x => x.id === id).date; // nodate
  assert(d('reseaux') <= d('lancement') && d('amiante') <= d('lancement') && d('subvention') <= d('choix')); assert.deepEqual(r.dates.map(x => x.date), r.dates.map(x => x.date).slice().sort());
}
function test_ne_pas_decouper_a_des_raisons_limitees() { // L. 2113-11
  const l = a => t(T.lettreConsultation({ ...achat(160000, J), ...a })); assert(T.manquants([T.lettreConsultation(achat(160000, J))]).includes('raison prévue par la loi')); assert(/restreindre la concurrence/.test(l({ casLots: 'concurrence' })));
  assert(/variantes ne sont pas acceptées/.test(l({ variantes: 'non' })) && /variantes ne sont pas acceptées/.test(l({})));
}
function test_cantine_trois_parts() { // L. 230-5-1 : 50 %, 20 % et 30 %
  const r = F.cantine.regles[0]; assert(/50 %/.test(r.texte) && /20 %/.test(r.texte) && /30 %/.test(r.texte));
}
function test_substitution_meme_sans_clause() { // Conseil d'État, 12 avril 2023
  const s = Q.pour(Q.parId('abandon'), { nature: 'travaux', cahier: 'non', demarche: 'devis' }).faire; assert(s.some(x => x.r.includes('Conseil d’État, 12 avril 2023, n° 461576')));
  assert(/à vos frais et risques/.test(t(K.courrier('mise-en-demeure', { nature: 'travaux' }, { cahier: 'non', sanction: 'tiers' }, J))));
}
function test_solde_paye_depuis_le_decompte() { // R. 2192-16
  assert.equal(V.paiement({ solde: true, recue: '2027-01-05', decompte: J }).limite, '2027-03-03'); assert.equal(V.paiement({ solde: true, recue: '2027-01-05' }).etat, 'attente'); // nodate
}
function test_offre_non_classee_et_sans_administrateur() { // R. 2181-2, L. 627-2
  const a = { type: 'consultation', objet: 'x' }; assert(!/Avantages de son offre/.test(t(K.courrier('motifs', a, { classee: 'non', motif: 'm' }, J)))); assert(/L\. 627-2/.test(t(K.courrier('administrateur', a, { procedure: 'sans', entreprise: 'E' }, J))));
}
const essais = { test_le_texte_vise_est_le_bon, test_liste_annuelle_reservee_a_r2122_8, test_un_contrat_long_se_compte_en_entier, test_les_preuves_avant_la_signature, test_le_devis_ne_subit_pas_les_conditions_de_l_entreprise, test_une_notification_compte_a_l_arrivee, test_le_decompte_du_chantier, test_la_decennale_ne_s_arrete_pas_par_lettre, test_permis_et_batiment_ouvert_au_public, test_le_calendrier_rappelle_ce_qui_precede, test_ne_pas_decouper_a_des_raisons_limitees, test_cantine_trois_parts, test_substitution_meme_sans_clause, test_solde_paye_depuis_le_decompte, test_offre_non_classee_et_sans_administrateur };
module.exports = essais;
if (require.main === module) { let ko = 0; for (const [n, f] of Object.entries(essais)) { try { f(); console.log('ok   ' + n); } catch (e) { ko++; console.log('ÉCHEC ' + n + ' : ' + e.message.slice(0, 700)); } } process.exit(ko ? 1 : 0); }

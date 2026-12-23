/* Les erreurs trouvées par les relectures contradictoires du 23 décembre 2026, une par essai (RG-63).
   Chacune était dans l'outil ou pouvait y revenir : elle bloque désormais la publication. */
'use strict';
const assert = require('assert'), T = require('../src/coeur/trames.js'), S = require('../src/coeur/seuils.js'), V = require('../src/coeur/suivi.js'), C = require('../src/coeur/calendrier.js'), K = require('../src/coeur/courriers.js'), B = require('../src/coeur/deliberation.js'), R = require('../src/coeur/trace.js'), N = require('../src/coeur/donnees.js'), Q = require('../src/coeur/situations.js'), F = require('../src/coeur/familles.js').FAMILLES, X = require('../src/coeur/textes.js'), G = require('../src/coeur/regles.js'), A = require('../src/coeur/controles.js'), P = require('../src/coeur/preuves.js');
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
  const d = V.reception({ nature: 'travaux' }, { cahier: 'oui', pv: J })[0], s = V.reception({ nature: 'services' }, { cahier: 'oui', lequel: 'services', livraison: J })[0];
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
/* Relecture du carnet reçue le 23 décembre 2026 : chaque point vérifié à la source, puis corrigé. */
const etapes = (id, x) => { const s = Q.parId(id), r = Q.pour(s, x); return JSON.stringify(r); };
const dit = id => { const s = Q.parId(id); return JSON.stringify(s); };
function test_le_sous_traitant_se_verifie() { // L. 8222-1-1, décret n° 2026-1213
  for (const id of ['sous-traitant', 'sous-traitant-propose']) { assert(/5 000 € HT/.test(dit(id)) && /25 décembre 2026/.test(dit(id)) && /L\. 8222-2/.test(dit(id)), id); assert(/reste à fixer par un texte/.test(dit(id)), id); }
  assert.equal(G.n('vigilanceSousTraitant'), 5000); assert(/aucune cession de créance/.test(dit('sous-traitant-propose'))); assert(/L\. 8222-1-1/.test(t(K.courrier('sous-traitance', { objet: 'x', nature: 'travaux' }, {}, J))));
}
function test_les_acomptes_selon_la_nature() { // R. 2191-22
  const c = (nature, type) => t(T.contrat({ nature, type, objet: 'x', duree: '6 mois' }));
  assert(/chaque mois/.test(c('travaux', 'consultation')) && !/et le demande/.test(c('travaux', 'consultation'))); assert(/chaque mois si l’entreprise est petite, moyenne ou artisanale et le demande/.test(c('services', 'consultation')));
}
function test_le_seuil_europeen_est_dit() { // R. 2194-8, R. 2194-3, R. 2194-10
  const x = dit('en-plus'); assert(/5 404 000 € HT/.test(x) && /216 000 € HT/.test(x) && /pour chaque modification/.test(x) && /avis de modification au Journal officiel de l’Union européenne/.test(x));
}
function test_les_taux_des_grandes_collectivites() { // R. 2191-7 et R. 2191-33
  const k = a => A.taux(a).map(x => x.cle); assert.deepEqual(k({ avance: '5 %', retenue: '5 %' }), []); assert.deepEqual(k({ avance: '4 %', retenue: '6 %' }), ['avance', 'retenue']); assert.deepEqual(k({ avance: '5 %', retenue: '5 %', grande: 'oui' }), ['avance', 'retenue']); assert.deepEqual(k({ avance: '10 %', retenue: '3 %', grande: 'oui' }), []); assert.deepEqual(k({ avance: '35 %' }), ['avance']);
  assert(/au moins 10 %/.test(t(T.contrat({ nature: 'travaux', type: 'consultation', grande: 'oui', avance: '10 %', total: 120000, delaiCourt: 'non' })))); assert(!/au moins 10 %/.test(t(T.contrat({ nature: 'travaux', type: 'consultation', grande: 'non', avance: '10 %', total: 120000, delaiCourt: 'non' }))));
}
function test_avant_le_vote_du_budget() { assert(/au plus tard jusqu’au 15 avril/.test(dit('budget-non-vote'))); } // L. 1612-1
function test_le_refere_apres_signature() { const x = dit('conteste'); assert(/jusqu’à six mois, ou trente et un jours après un avis d’attribution publié au Journal officiel de l’Union européenne/.test(x)); } // R. 551-7
function test_les_etudes_ont_deux_mois() { // CCAG-PI, art. 28.2 et 29
  const s = { cahier: 'oui', livraison: J }, r = (a, x) => V.reception(a, { ...s, ...x }).map(d => d.date);
  assert.deepEqual(r({ nature: 'services', famille: 'etude' }), ['2027-04-01']); assert.deepEqual(r({ nature: 'services' }, { lequel: 'etudes' }), ['2027-04-01']); assert.deepEqual(r({ nature: 'services' }, { lequel: 'services' }), ['2027-02-16']); assert.deepEqual(r({ nature: 'services' }, { lequel: 'autre' }), []);
  const x = l => etapes('mal-fait', { nature: 'services', cahier: 'oui', lequel: l }); assert(/deux mois/.test(x('etudes')) && !/quinze jours/.test(x('etudes'))); assert(/quinze jours/.test(x('services')) && !/deux mois/.test(x('services')));
}
function test_cinq_jours_francs_pour_les_intercommunalites() { // L. 5211-1
  const f = (genre, groupement, pop) => B.francs({ genre }, pop, groupement); for (const g of ['CC', 'CA', 'CU', 'METRO', 'SIVU', 'SIVOM', 'SMF']) assert.equal(f('communauté de communes', g, 900), 5, g); assert.equal(f('syndicat', 'SMO', 900), null); assert.equal(f('commune', '', 900), 3); assert.equal(f('commune', '', 4000), 5);
}
function test_les_bons_numeros_du_ccag() {
  const x = dit('abandon') + dit('mal-fait'); for (const r of ['CCAG-Travaux, art. 52.2', 'CCAG-Travaux, art. 41.1.3', 'CCAG-Fournitures et services, art. 30.4.1']) assert(x.includes(r), r);
  assert(/aux frais et risques/.test(X.parRef('CCAG-Travaux, art. 52.2').texte) && !/Si le titulaire n'a pas déféré/.test(X.parRef('CCAG-Travaux, art. 52.1').texte)); for (const c of X.TEXTES.filter(k => /^CCAG/.test(k.ref))) assert(/loda\/article_lc\/LEGIARTI/.test(c.lien), c.ref);
}
function test_les_formules_prudentes() {
  assert(/peut suffire/.test(dit('renoncer')) && /un appel reste possible/i.test(dit('devis-signe')) && /pas un barème/.test(dit('hausse')) && /notamment parce qu’elle/.test(dit('abandon')));
  const l = t(K.courrier('signaler-defaut', { objet: 'x', nature: 'travaux' }, { reception: '2026-06-01' }, J)); assert(/principes dont s’inspire l’article 1792-6/.test(l));
  assert(/L\. 2151-2/.test(t(T.lettreConsultation({ nature: 'travaux', type: 'consultation' })))); assert(/L\. 631-21/.test(t(K.courrier('administrateur', { objet: 'x' }, { procedure: 'sans' }, J))));
}
function test_le_code_est_a_cote_du_numero() { // le même numéro existe dans deux codes
  assert.equal(P.codeDe('L. 2131-1'), 'code général des collectivités'); for (const x of X.TEXTES.filter(k => /^[LRD]\. /.test(k.ref))) assert(P.codeDe(x.ref), x.ref);
}
function test_les_contrats_visent_le_bon_cahier() { // garantie : l'article du cahier cité, pas celui d'un autre
  const c = (nature, famille, plus) => t(T.contrat({ nature, famille, type: 'consultation', objet: 'x', ...plus })); assert(/\(article 44\.1\)/.test(c('travaux', 'batiment'))); assert(/article 33/.test(c('services', 'menage')) && /article 30/.test(c('services', 'etude')));
}
function test_les_donnees_personnelles_ont_leur_clause() { // RGPD, art. 28
  const c = oui => t(T.contrat({ nature: 'services', famille: 'cantine', type: 'consultation', objet: 'x', donneesPerso: oui })); assert(/Données personnelles/.test(c('oui')) && /instruction écrite/.test(c('oui')) && /efface les données ou les rend/.test(c('oui')) && !/Données personnelles/.test(c('non')));
}
const essais = { test_les_contrats_visent_le_bon_cahier, test_les_donnees_personnelles_ont_leur_clause, test_le_texte_vise_est_le_bon, test_liste_annuelle_reservee_a_r2122_8, test_un_contrat_long_se_compte_en_entier, test_les_preuves_avant_la_signature, test_le_devis_ne_subit_pas_les_conditions_de_l_entreprise, test_une_notification_compte_a_l_arrivee, test_le_decompte_du_chantier, test_la_decennale_ne_s_arrete_pas_par_lettre, test_permis_et_batiment_ouvert_au_public, test_le_calendrier_rappelle_ce_qui_precede, test_ne_pas_decouper_a_des_raisons_limitees, test_cantine_trois_parts, test_substitution_meme_sans_clause, test_solde_paye_depuis_le_decompte, test_offre_non_classee_et_sans_administrateur, test_le_sous_traitant_se_verifie, test_les_acomptes_selon_la_nature, test_le_seuil_europeen_est_dit, test_les_taux_des_grandes_collectivites, test_avant_le_vote_du_budget, test_le_refere_apres_signature, test_les_etudes_ont_deux_mois, test_cinq_jours_francs_pour_les_intercommunalites, test_les_bons_numeros_du_ccag, test_les_formules_prudentes, test_le_code_est_a_cote_du_numero };
module.exports = essais;
if (require.main === module) { let ko = 0; for (const [n, f] of Object.entries(essais)) { try { f(); console.log('ok   ' + n); } catch (e) { ko++; console.log('ÉCHEC ' + n + ' : ' + e.message.slice(0, 700)); } } process.exit(ko ? 1 : 0); }

/* Une phrase suffit pour commencer (RG-73 à RG-75) : ce qui est écrit est compris, ce qui n'est pas écrit n'est jamais supposé. */
'use strict';
const assert = require('assert'), P = require('../src/coeur/phrase.js'), S = require('../src/coeur/situations.js'), F = require('../src/coeur/familles.js').FAMILLES, D = require('../src/coeur/seuils.js');
const J = '2026-12-23', c = t => P.comprendre(t, J), a = (t, attendu) => { const x = c(t); for (const [k, v] of Object.entries(attendu)) assert.deepEqual(x[k], v, t + ' : ' + k + ' = ' + JSON.stringify(x[k])); return x; }; // nodate : jour de référence des essais

function test_un_achat_se_comprend() {
  a('Refaire le toit de l’école, environ 45 000 €', { genre: 'achat', famille: 'batiment', nature: 'travaux', montant: 45000, lieu: 'École', public: 'oui', objet: 'Réfection du toit de l’école' });
  a('entre 40 000 et 50 000 € pour goudronner la rue des Tilleuls', { famille: 'voirie', montant: 50000, fourchette: true, objet: 'Goudronnage de la rue des Tilleuls' });
  a('Acheter 120 chaises pour la salle des fêtes', { famille: 'fournitures', nature: 'fournitures', quantite: { designation: 'Chaises', unite: 'unité', quantite: '120' }, montant: undefined, objet: 'Achat de 120 chaises pour la salle des fêtes' });
  a('changer la chaudière du gymnase Pierre Dupont pour la rentrée, budget de 1,2 million d\'euros', { montant: 1200000, objectif: '2027-09-01', lieu: 'Gymnase Pierre Dupont', objet: 'Remplacement de la chaudière du gymnase Pierre Dupont' });
}
function test_le_premier_mot_decide() { a('Peinture de la cantine', { famille: 'batiment' }); a('Repas de la cantine', { famille: 'cantine' }); a('Chaises de la cantine', { famille: 'fournitures' }); a('Tonte du stade', { famille: 'espacesverts' }); a('Tondeuse pour le stade', { famille: 'fournitures' }); a('maintenance de la chaudière', { nature: 'services' }); a('Une étude pour rénover la salle', { famille: 'etude' }); }
function test_les_montants_s_ecrivent_de_mille_facons() {
  for (const [t, n] of [['45 000 €', 45000], ['45000€', 45000], ['45.000 euros', 45000], ['45 k€', 45000], ['45k', 45000], ['45 mille euros', 45000], ['1,5 M€', 1500000], ['1\u202f200,50 €', 1201], ['budget de 18000', 18000]]) a('Refaire le toit, ' + t, { montant: n });
  for (const t of ['Refaire 420 m² de toit', 'Refaire le toit en 2027', 'Repas pour 85 enfants', 'Refaire le toit avant le 15 mars', 'Changer 12 fenêtres']) assert.equal(c(t).montant, undefined, t);
}
function test_un_contrat_long_se_compte_en_entier() { a('Le ménage de la mairie, 28 000 € par an pendant 3 ans', { annuel: 28000, annees: 3, montant: 84000 }); assert.equal(D.demarche({ nature: 'services', montant: 84000, date: J }).type, 'consultation'); a('Le ménage, 28 000 € par an', { annuel: 28000, montant: undefined }); }
function test_le_ttc_n_est_pas_converti() { a('Des chaises, 4 000 euros TTC', { montant: undefined, montantTtc: 4000 }); }
function test_les_dates() { for (const [t, d] of [['avant septembre', '2027-09-01'], ['pour le 14 juillet', '2027-07-14'], ['avant le 15 août 2028', '2028-08-15'], ['d’ici janvier', '2027-01-01'], ['pour la rentrée', '2027-09-01']]) a('Refaire le toit ' + t, { objectif: d }); for (const t of ['avant le 31 février', 'avant mars 2020', 'bientôt']) assert.equal(c('Refaire le toit ' + t).objectif, undefined, t); }
function test_les_autres_situations() {
  for (const [t, id] of [['L’entreprise ne vient plus', 'abandon'], ['aucune entreprise n\'a répondu', 'aucune-offre'], ['la facture est fausse', 'facture-fausse'], ['un élu connaît l\'entreprise', 'connait'], ['chantier en retard', 'retard'], ['l\'entreprise a fait faillite', 'faillite'], ['prix trop bas', 'prix-bas']]) { const x = c(t); assert.equal(x.genre, 'probleme', t); assert.equal(x.situations[0], id, t); assert(x.situations.every(S.parId), t); }
  for (const s of S.SITUATIONS) { const x = c(s.titre); assert.equal(x.genre, 'probleme', s.titre); assert.equal(x.situations[0], s.id, s.titre); }
  assert.equal(c('j\'ai reçu trois devis').genre, 'offres'); a('payer une facture', { genre: 'suivi', etape: 3 }); a('les travaux sont finis', { genre: 'suivi', etape: 2 }); a('le contrat est signé', { genre: 'suivi', etape: 0 });
}
function test_cinquante_phrases_de_tous_les_jours() { // relevées pendant les essais : chacune a une fois été mal comprise, ou aurait pu l'être
  const famille = { fournitures: ['changer la photocopieuse de la mairie', 'il nous faut un nouveau tracteur tondeuse', 'remplacer les ordinateurs du secrétariat', 'décorations de Noël', 'sel de déneigement', 'jeux pour enfants dans le parc', 'vêtements de travail pour les agents'], voirie: ['refaire la cour de l\'école', 'curage des fossés', 'marquage au sol', 'peinture routière', 'réfection voirie chemin du moulin 80 000'], batiment: ['étanchéité du toit terrasse', 'mise aux normes électriques de la salle des fêtes', 'les volets de la mairie sont cassés', 'réparer l\'horloge du clocher'], cantine: ['portage de repas à domicile'], espacesverts: ['élagage des platanes'], etude: ['diagnostic amiante'], autre: ['déneigement', 'feu d\'artifice du 14 juillet'] };
  for (const [f, l] of Object.entries(famille)) for (const t of l) { const x = c(t); assert.equal(x.genre, 'achat', t); assert.equal(x.famille, f, t); }
  for (const [t, id] of [['le maçon a disparu', 'abandon'], ['mon prestataire de ménage travaille mal', 'mal-fait'], ['le peintre a abîmé le sol', 'mal-fait'], ['l\'entreprise réclame plus d\'argent', 'hausse'], ['j\'ai signé un devis et je regrette', 'devis-signe'], ['on me demande les offres des concurrents', 'documents'], ['facture en double', 'facture-fausse'], ['le contrat de ménage se termine en juin', 'renouvellement']]) assert.equal((c(t).situations || [])[0], id, t);
  assert.equal(c('étanchéité du toit').objet, 'Étanchéité du toit'); assert.equal(c('acheter un terrain').horsPerimetre, 'terrain'); assert.equal(c('réfection voirie chemin du moulin 80 000').montant, 80000);
}
function test_ne_rien_supposer() { // une phrase vague ne remplit rien
  for (const t of ['', '   ', 'bonjour', 'zzz qsdf', '???', '<img src=x onerror=alert(1)>', '45 000']) assert.equal(c(t).genre, '', t);
  const x = c('le toit'); assert.equal(x.montant, undefined); assert.equal(x.lieu, undefined); assert.equal(x.objectif, undefined); assert.equal(x.public, undefined);
}
function test_architecte_annonce_la_limite() { assert.equal(c('architecte pour l’école 60 000 €').horsPerimetre, 'moe'); }
function test_les_familles_existent() { for (const k of Object.keys(P.NOMS)) assert(F[k], k); assert.deepEqual(Object.keys(P.NOMS).sort(), Object.keys(F).sort()); }
function test_une_phrase_etrange_ne_casse_rien() { // longue, répétée, avec des caractères rares
  const morceaux = ['toit', '45 000 €', 'par an', '3 ans', 'avant', 'septembre', '€', '😀', '’', 'entre', 'et', 'k€', '99999999999999 €', 'École Jules-Ferry', '\n', '\u202e', 'TTC', '%', '(((', '\\', '$&']; let g = 7; const h = n => (g = (g * 1103515245 + 12345) % 2147483648) % n;
  for (let i = 0; i < 4000; i++) { const t = Array.from({ length: h(9) }, () => morceaux[h(morceaux.length)]).join(' '), x = c(t); assert(['', 'achat', 'probleme', 'offres', 'suivi'].includes(x.genre)); if (x.montant != null) assert(Number.isFinite(x.montant) && x.montant > 0 && x.montant < 1e11, t); if (x.objet) assert(!/[\u0001<>]/.test(x.objet) && x.objet.length <= 140, t); }
  const debut = Date.now(); c('toit entre 1 et '.repeat(400)); c(' '.repeat(5000) + 'toit'); c('1'.repeat(5000)); assert(Date.now() - debut < 300, 'trop lent');
}
const essais = { test_cinquante_phrases_de_tous_les_jours, test_un_achat_se_comprend, test_le_premier_mot_decide, test_les_montants_s_ecrivent_de_mille_facons, test_un_contrat_long_se_compte_en_entier, test_le_ttc_n_est_pas_converti, test_les_dates, test_les_autres_situations, test_ne_rien_supposer, test_architecte_annonce_la_limite, test_les_familles_existent, test_une_phrase_etrange_ne_casse_rien };
module.exports = essais;
if (require.main === module) { let ko = 0; for (const [n, f] of Object.entries(essais)) { try { f(); console.log('ok   ' + n); } catch (e) { ko++; console.log('ÉCHEC ' + n + ' : ' + e.message.slice(0, 900)); } } process.exit(ko ? 1 : 0); }

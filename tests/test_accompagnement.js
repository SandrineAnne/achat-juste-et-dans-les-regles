/* Essais de la version 0.5 : dates, calendrier à l'envers, suivi, situations, courriers, délibération, achats de l'année (RG-44 à RG-57). */
'use strict';
const assert = require('assert'), D = require('../src/coeur/dates.js'), C = require('../src/coeur/calendrier.js'), V = require('../src/coeur/suivi.js'), A = require('../src/coeur/annee.js'), S = require('../src/coeur/situations.js'), K = require('../src/coeur/courriers.js'), B = require('../src/coeur/deliberation.js'), T = require('../src/coeur/trames.js'), X = require('../src/coeur/textes.js');
const J = '2026-12-22'; // nodate : jour de référence des essais
const refs = new Set(X.TEXTES.map(t => t.ref)), decisions = new Set(X.JURISPRUDENCE.map(j => j.decision)), nu = t => t.replace(/[\s\u00a0\u202f]+/g, ' ');

function test_dates_aux_bornes() { // RG-51
  assert.equal(D.plusMois('2027-01-31', 1), '2027-02-28'); assert.equal(D.plusMois('2028-01-31', 1), '2028-02-29'); assert.equal(D.plusMois('2028-02-29', 12), '2029-02-28');
  assert.equal(D.plusMois('2026-12-22', 1), '2027-01-22'); assert.equal(D.plusMois('2027-03-31', -1), '2027-02-28'); assert.equal(D.plusMois('2027-01-15', -1), '2026-12-15');
  assert.equal(D.plus('2026-12-31', 1), '2027-01-01'); assert.equal(D.plus('2027-03-27', 2), '2027-03-29'); // passage à l'heure d'été
  assert(!D.bonne('2027-02-29') && !D.bonne('') && !D.bonne('27/02/2027'));
}
function test_jours_feries() { // RG-51 : Pâques vérifié sur des années connues
  for (const [a, p] of [[2024, '2024-03-31'], [2025, '2025-04-20'], [2026, '2026-04-05'], [2027, '2027-03-28'], [2028, '2028-04-16']]) assert.equal(D.paques(a), p);
  assert.equal(D.feries(2027).length, 11); assert(D.feries(2027).includes('2027-05-06') && D.feries(2027).includes('2027-05-17')); // Ascension, lundi de Pentecôte
  assert(!D.ouvre('2027-07-14') && !D.ouvre('2027-08-28') && D.ouvre('2027-08-30')); assert.equal(D.ouvreAvant('2027-01-01'), '2026-12-31');
  assert.equal((X.parRef('L. 3133-1').texte.match(/\d+° /g) || []).length, 11);
}
function test_jours_francs() { // RG-51 : ni le jour de l'envoi ni celui de la séance
  assert.equal(D.convocation('2027-03-19', 3), '2027-03-15'); assert.equal(D.convocation('2027-03-19', 5), '2027-03-13');
  assert(/trois jours francs/.test(X.parRef('L. 2121-11').texte) && /cinq jours francs/.test(X.parRef('L. 2121-12').texte));
  assert.equal(B.francs({ genre: 'commune' }, 3499), 3); assert.equal(B.francs({ genre: 'commune' }, 3500), 5); assert.equal(B.francs({ genre: 'communauté de communes' }), 5); assert.equal(B.francs({ genre: 'personne publique' }), null); assert.equal(B.francs({ acheteurId: 'a45234' }), null);
}
function test_agenda() {
  const t = D.agenda([{ date: '2027-08-31', nom: 'Fin ; travaux, école', detail: 'Ligne 1\nLigne 2 ' + 'é'.repeat(80) }, { date: '', nom: 'inconnue' }], 'Toit', J);
  assert.equal((t.match(/BEGIN:VEVENT/g) || []).length, 1); assert(t.includes('DTSTART;VALUE=DATE:20270831') && t.includes('DTEND;VALUE=DATE:20270901')); assert(t.includes('Fin \\; travaux\\, école')); assert(t.endsWith('END:VCALENDAR\r\n'));
  for (const l of t.split('\r\n')) assert(Buffer.byteLength(l) <= 75, l);
}
const base = { objectif: '2027-09-01', type: 'devis', nature: 'travaux', cahier: false, decideur: 'delegation', durees: { reception: 7, travaux: 8, signature: 10, analyse: 10, reponse: 30, preparation: 21 } };
function test_calendrier_remonte() { // RG-50
  const r = C.remonter(base, J), d = id => r.dates.find(x => x.id === id).date;
  assert.equal(r.etat, 'possible'); assert.deepEqual(r.dates.map(x => x.id), ['commencer', 'lancement', 'limite', 'choix', 'debut', 'achevement', 'objectif']);
  assert.equal(d('achevement'), '2027-08-25'); assert.equal(d('debut'), '2027-06-30'); for (const x of r.dates.slice(0, -1)) assert(D.ouvre(x.date), x.id);
  for (let i = 1; i < r.dates.length; i++) assert(r.dates[i].date >= r.dates[i - 1].date);
  assert.equal(C.remonter({ ...base, objectif: '2027-02-01' }, J).etat, 'tard');
}
function test_calendrier_ne_devine_pas_une_duree() { // RG-50
  const r = C.remonter({ ...base, durees: { ...base.durees, analyse: '' } }, J); assert.equal(r.etat, 'attente'); assert.deepEqual(r.manque, ['analyse']);
  assert.equal(r.dates.find(x => x.id === 'choix').date !== '', true); for (const id of ['limite', 'lancement', 'commencer']) assert.equal(r.dates.find(x => x.id === id).date, '');
  assert.deepEqual(C.remonter({ ...base, objectif: '' }, J).dates, []);
}
function test_calendrier_conseil_et_urbanisme() { // RG-50, RG-52
  const r = C.remonter({ ...base, decideur: 'apres', francs: 3, autorisation: 'dp', abords: true }, J), d = id => r.dates.find(x => x.id === id);
  assert(d('convocation').date < d('conseil').date && d('choix').date <= d('convocation').date && D.ecart(d('conseil').date, d('debut').date) >= 10 && d('conseil').date <= d('debut').date); assert.equal(d('autorisation').date, D.ouvreAvant(D.plusMois(d('debut').date, -2)));
  assert(/Un mois pour les déclarations préalables/.test(X.parRef('R. 423-23').texte) && /Trois mois pour les autres demandes de permis/.test(X.parRef('R. 423-23').texte) && /majoré d'un mois/.test(X.parRef('R. 423-24').texte));
  assert.equal(C.remonter({ ...base, decideur: 'apres', seance: '2027-12-01' }, J).dates.find(x => x.id === 'conseil').probleme, 'La séance prévue tombe trop tard.');
  assert.equal(C.remonter({ ...base, decideur: 'apres', seance: '2027-05-10' }, J).dates.find(x => x.id === 'conseil').date, '2027-05-10');
  assert(/vingt jours/.test(X.parRef('CCAG-Travaux, art. 41.1').texte) && /trente jours/.test(X.parRef('CCAG-Travaux, art. 41.3').texte)); assert.equal(C.RECEPTION_CCAG, 50);
}
function test_modifications_cumulees() { // RG-48
  const m = (nature, montant, l) => V.modifications({ nature }, { montant, modifications: l.map(x => ({ montant: x })) });
  assert.equal(m('travaux', 100000, [14999.99]).etat, 'sous'); assert.equal(m('travaux', 100000, [15000]).etat, 'depasse'); assert.equal(m('travaux', 100000, [10000, 5000]).etat, 'depasse');
  assert.equal(m('services', 100000, [9999]).etat, 'sous'); assert.equal(m('fournitures', 100000, [10000]).etat, 'depasse'); assert.equal(m('travaux', 100000, [10000, -5000]).cumul, 10000); assert.equal(m('travaux', 100000, [10000, -5000]).baisse, true); assert.equal(m('travaux', '', [1]).etat, 'attente');
  const t = nu(X.parRef('R. 2194-8').texte); assert(t.includes('inférieur') && t.includes('10 % du montant du marché initial pour les marchés de services et de fournitures') && t.includes('15 % du montant du marché initial pour les marchés de travaux'));
}
function test_paiement() { // RG-47
  const f = x => V.paiement({ recue: '2027-03-01', ...x });
  assert.equal(f({}).limite, '2027-03-31'); assert.equal(f({ executee: '2027-03-10' }).limite, '2027-04-09'); assert.equal(f({ executee: '2027-02-10' }).limite, '2027-03-31'); assert.equal(f({ interrompue: '2027-03-15' }).etat, 'interrompu');
  assert.equal(f({ interrompue: '2027-03-15', completee: '2027-04-02' }).limite, '2027-05-02'); assert.equal(f({ interrompue: '2027-04-15' }).etat, 'erreur'); assert.equal(f({ interrompue: '2027-02-15' }).etat, 'erreur'); assert.equal(f({ interrompue: '2027-03-15', completee: '2027-03-10' }).etat, 'erreur'); assert.equal(V.paiement({}).etat, 'attente');
}
function test_cahier_seulement_si_le_contrat_y_renvoie() { // RG-49
  const a = { nature: 'travaux' }, s = { reception: '2027-08-25', avis: '2027-08-01', pv: '2027-08-10', notification: '2027-01-04', montant: 60000, retenue: 'oui', reserves: 'oui' };
  assert.equal(V.cahierDe(a, {}), ''); assert.equal(V.cahierDe({ nature: 'services', famille: 'etude' }, { cahier: 'oui' }), 'etudes'); assert.equal(V.cahierDe({ nature: 'services' }, { cahier: 'oui' }), ''); assert.equal(V.cahierDe({ nature: 'services' }, { cahier: 'oui', lequel: 'autre' }), '');
  for (const x of ['', 'non']) assert(![...V.lancement(a, { ...s, cahier: x }), ...V.reception(a, { ...s, cahier: x }), ...V.garanties(a, { ...s, cahier: x })].some(d => d.refs.some(r => /CCAG/.test(r))));
  const r = V.reception(a, { ...s, cahier: 'oui' }); assert.deepEqual(r.map(x => x.date), ['2027-08-21', '2027-09-09']); assert.equal(V.reception({ nature: 'fournitures' }, { cahier: 'oui', livraison: '2027-03-01' })[0].date, '2027-03-16');
}
function test_garanties() { // RG-47
  const g = V.garanties({ nature: 'travaux' }, { cahier: 'oui', reception: '2027-08-25', retenue: 'oui', reserves: 'oui' }), d = m => g.find(x => x.nom.includes(m)).date;
  assert.equal(d('parfait'), '2028-08-25'); assert.equal(d('équipements'), '2029-08-25'); assert.equal(d('décennale'), '2037-08-25'); assert.equal(d('Retenue'), '2028-09-24'); assert.equal(d('Réserves'), '2028-05-25');
  assert.equal(V.garanties({ nature: 'travaux' }, { cahier: 'non', reception: '2027-08-25', retenue: 'oui' }).find(x => x.nom.includes('Retenue')).date, '');
}
function test_dates_du_suivi_ont_un_texte() {
  const s = { cahier: 'oui', notification: '2027-01-04', fin: '2028-01-04', montant: 90000, avis: '2027-08-01', pv: '2027-08-10', livraison: '2027-08-01', admission: '2027-08-10', reception: '2027-08-25', retenue: 'oui', reserves: 'oui' };
  for (const nature of ['travaux', 'services']) for (const x of [...V.lancement({ nature }, s), ...V.reception({ nature }, s), ...V.garanties({ nature }, s)]) { for (const r of x.refs) assert(refs.has(r), r); if (x.texte) assert(x.refs.length, x.nom); }
  assert.deepEqual(V.lancement({ nature: 'services' }, s).filter(x => /attestations/.test(x.nom)).map(x => x.date), ['2027-07-04']);
}
function test_situations_sourcees() { // RG-45
  const ids = new Set(S.SITUATIONS.map(s => s.id)); assert.equal(ids.size, S.SITUATIONS.length); assert(S.SITUATIONS.length >= 25);
  for (const s of S.SITUATIONS) {
    assert(s.faire.length >= 2 && s.eviter.length >= 1 && s.bref && S.MOMENTS.some(m => m[0] === s.quand), s.id); for (const v of s.voir) assert(ids.has(v), v);
    for (const x of [...s.faire, ...s.eviter]) { for (const r of x.r) assert(refs.has(r) || decisions.has(r), s.id + ' : ' + r); if (!x.r.length) assert(!/\d|\b(quinze|trente|vingt|dix|deux ans|un mois|obligatoire)\b/.test(x.t), s.id + ', chiffre ou obligation sans texte : ' + x.t); }
  }
}
function test_situations_selon_le_cas() { // RG-45, RG-49
  const s = S.parId('retard'); assert.deepEqual(S.pour(s, { nature: 'travaux', cahier: '' }).attente, ['cahier']); assert.deepEqual(S.pour(s, {}).attente.sort(), ['cahier', 'nature']);
  const t = S.pour(s, { nature: 'travaux', cahier: 'oui' }).faire.flatMap(x => x.r).join(), n = S.pour(s, { nature: 'travaux', cahier: 'non' }).faire.flatMap(x => x.r).join(); assert(/CCAG-Travaux/.test(t) && !/Fournitures/.test(t) && !/CCAG/.test(n));
  assert.equal(S.pour(S.parId('hors-delai'), { demarche: 'devis' }).faire.some(x => x.r.includes('R. 2151-5')), false);
  for (const [q, id] of [['personne ne répond', 'aucune-offre'], ['devis trop cher', 'trop-cher'], ['entreprise en faillite', 'faillite'], ['fissure', 'defaut'], ['facture sans commande', 'facture-surprise'], ['avenant', 'en-plus']]) assert.equal(S.chercher(q)[0].id, id, q);
}
function test_courriers_sans_invention() { // RG-46 : tout champ vide reste visible, et tout champ sert
  for (const id of [...Object.keys(K.DOCS), 'explications', 'retrait', 'reception', 'modification']) for (const nature of ['travaux', 'services']) {
    const m = T.manquants([K.courrier(id, { nature, genre: 'commune', type: 'consultation' }, {}, J)]); for (const c of K.champsDe(id).filter(x => x.manque && id !== 'reception')) assert(m.includes(c.manque) || (nature === 'services' && id === 'reception'), id + ' : ' + c.manque);
  }
  const t = T.texteDe(K.courrier('mise-en-demeure', { nature: 'travaux', objet: 'Toit' }, { cahier: 'non', entreprise: 'X', constat: 'a', attendu: 'b', delaiJours: 15, sanction: 'resilier' }, J)); assert(!/clauses administratives/.test(t) && /vos observations/.test(t));
  const d = (r, n = 'travaux') => T.texteDe(K.courrier('signaler-defaut', { nature: n }, { reception: r }, J)); assert(/1792-6/.test(d('2026-01-10')) && !/1792-6/.test(d('2025-01-10')) && /plus de dix ans/.test(d('2015-01-10')));
  assert(/La métropole vous a confié/.test(T.texteDe(K.courrier('mise-en-demeure', { genre: 'métropole' }, {}, J))));
}
function test_modification_ne_choisit_pas_a_la_place() { // RG-48
  const a = { nature: 'travaux' }; assert(/R\. 2194-8/.test(T.texteDe(K.modification(a, { montant: 100000, modifications: [{ montant: 5000 }] }, { montant: 5000 })))); assert(T.manquants([K.modification(a, { montant: 100000, modifications: [{ montant: 20000 }] }, { montant: 20000 })]).includes('article du code qui autorise la modification'));
}
function test_deliberations() { // RG-52
  const a = { genre: 'commune', type: 'consultation', objet: 'Toit', total: 120000, commune: 'Commune de Test', attendu: 'Couvrir\nIsoler', contexte: 'Fuites', chapitre: '21', tribunal: 'Tribunal X', signataire: 'Le maire', delegation: '1' }, comp = { choix: 'Durand', raisons: 'délai court', entreprises: [{ nom: 'Durand', prix: 11845000 }, { nom: 'Autre', prix: 12000000 }] };
  const av = nu(T.texteDe(B.deliberationAvant(a))); assert(/L\. 2122-21-1/.test(av) && /Couvrir ; Isoler/.test(av) && /120 000 € HT/.test(av)); const ap = nu(T.texteDe(B.deliberationApres(a, comp))); assert(/avec Durand, pour un montant de 118 450(,00)? € HT/.test(ap) && /L\. 2131-11/.test(ap)); assert.deepEqual(T.manquants([B.deliberationApres(a, comp), B.decision(a, comp)]), []);
  assert(/L\. 2122-23/.test(T.texteDe(B.decision(a, comp)))); const cc = T.texteDe(B.decision({ ...a, genre: 'communauté de communes', signataire: 'S' }, comp)); assert(/L\. 5211-10/.test(cc) && !/L\. 2122-22/.test(cc) && !/maire/.test(cc)); const ccas = T.texteDe(B.decision({ ...a, genre: 'personne publique', acheteurId: 'a45234' }, comp)); assert(/R\. 123-21/.test(ccas) && !/rendu compte/.test(ccas));
  for (const r of ['L. 2121-29', 'L. 2122-21-1', 'L. 2122-22', 'L. 2122-23', 'L. 5211-10', 'R. 123-21', 'L. 2131-11', 'R. 421-1']) assert(refs.has(r), r);
  const page = nu(T.texteDe(B.pageDecider({ ...a, montant: 120000, decideur: 'apres', delai: '8 semaines' }, comp, { restantes: ['Crédits'] }))); assert(/1 % de moins que l’estimation/.test(page) && /ordre du jour/.test(page) && /Crédits/.test(page));
}
const achat = (objet, nature, groupe, montant, date, plus) => A.propre({ objet, nature, groupe, montant, date, ...plus });
function test_annee_regroupe() { // RG-54
  const l = [achat('Tonte', 'services', 'Espaces verts', 30000, '2026-05-02'), achat('Taille', 'services', 'espaces verts ', 31000, '2026-09-02'), achat('Mur', 'travaux', 'Espaces verts', 20000, '2026-06-01'), achat('Copieur', 'fournitures', '', 4000, '2026-07-01'), achat('Ancien', 'services', 'Espaces verts', 9000, '2025-07-01')], g = A.groupes(l, 2026);
  assert.equal(g.length, 3); assert.equal(g[0].total, 61000); assert.equal(g[0].etat, 'depasse'); assert.equal(g[0].seuil, 60000); assert.equal(g.find(x => x.nature === 'travaux').total, 20000);
  assert.equal(A.groupes([achat('x', 'services', 'a', 70000, '2026-05-01', { concurrence: 'oui' })], 2026)[0].etat, 'couvert'); assert.deepEqual(A.aPublier([achat('a', 'services', '', 30000, '2026-05-01'), achat('b', 'services', '', 30000, '2026-05-01', { concurrence: 'oui' }), achat('c', 'services', '', 40000, '2026-05-01', { concurrence: 'oui' })], 2026).map(x => x.objet), ['a', 'c']);
  assert.equal(A.groupes([achat('x', 'travaux', 'a', 48000, '2020-01-01')], 2020)[0].etat, 'inconnu'); assert.equal(A.groupes([achat('x', 'services', 'a', 48000, '2026-05-01')], 2026)[0].etat, 'proche');
}
function test_annee_operation_sur_deux_ans() { // RG-54 : R. 2121-5, une opération de travaux se compte en entier
  const l = [achat('Toit, tranche 1', 'travaux', 'Toit de l’école', 90000, '2026-09-02'), achat('Toit, tranche 2', 'travaux', 'toit de l’ecole', 55000, '2027-04-02'), achat('Tonte', 'services', 'Espaces verts', 30000, '2026-05-02'), achat('Tonte', 'services', 'Espaces verts', 31000, '2027-05-02'), achat('Mur', 'travaux', '', 9000, '2027-02-01')], g = A.groupes(l, 2027), t = g.find(x => /Toit|toit/.test(x.nom));
  assert.equal(t.total, 55000); assert.equal(t.avant, 90000); assert.equal(t.operation, 145000); assert.equal(t.operationDepasse, true);
  assert.equal(g.find(x => x.nom === 'Espaces verts').avant, 0, 'fournitures et services : le besoin se compte sur l’année'); assert.equal(g.find(x => x.nom === 'Mur').avant, 0); assert.equal(A.groupes(l, 2026).find(x => /Toit/.test(x.nom)).avant, 0);
}
function test_annee_fins_de_contrat() {
  const l = [achat('A', 'services', '', 1, '2026-01-01', { fin: '2027-03-31', avance: 4 }), achat('B', 'services', '', 1, '2026-01-01', { fin: '2027-12-31', avance: 4 }), achat('C', 'services', '', 1, '2020-01-01', { fin: '2022-12-31' })], f = A.fins(l, J);
  assert.deepEqual(f.map(x => [x.objet, x.etat]), [['A', 'maintenant'], ['B', 'plus-tard']]); assert.equal(f[0].preparer, '2026-11-30');
}
function test_annee_export_et_lecture() { // RG-55
  const l = [achat('=2+2;"x"', 'services', '@g', 12.5, '2026-05-02', { entreprise: '+33' })], t = A.csv(l); assert(t.includes('"\'=2+2;""x"""') && t.includes(";'@g;12,5;'+33;"));
  assert.equal(A.lire('{}'), null); assert.equal(A.lire('pas du json'), null); const r = A.lire(JSON.stringify({ format: 'achat-juste-annee', annee: '<b>', achats: [{ objet: 1, montant: 'abc', date: '2026-02-31', nature: 'autre', intrus: 'x' }] })); assert.deepEqual(r.achats[0], { objet: '1', nature: '', groupe: '', montant: 0, date: '', entreprise: '', fin: '', avance: 0, concurrence: '', categorie: '', reemploi: 0, recycle: 0 }); assert.equal(r.annee, '');
}
module.exports = { test_dates_aux_bornes, test_jours_feries, test_jours_francs, test_agenda, test_calendrier_remonte, test_calendrier_ne_devine_pas_une_duree, test_calendrier_conseil_et_urbanisme, test_modifications_cumulees, test_paiement, test_cahier_seulement_si_le_contrat_y_renvoie, test_garanties, test_dates_du_suivi_ont_un_texte, test_situations_sourcees, test_situations_selon_le_cas, test_courriers_sans_invention, test_modification_ne_choisit_pas_a_la_place, test_deliberations, test_annee_regroupe, test_annee_operation_sur_deux_ans, test_annee_fins_de_contrat, test_annee_export_et_lecture };
if (require.main === module) { let ko = 0; for (const [n, f] of Object.entries(module.exports)) { try { f(); console.log('ok   ' + n); } catch (e) { ko++; console.log('ÉCHEC ' + n + ' : ' + e.stack.slice(0, 700)); } } process.exit(ko ? 1 : 0); }

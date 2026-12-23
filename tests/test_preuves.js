// Le garde-fou contre les affirmations inventées (RG-58 à RG-62) : pas de phrase sans preuve, pas de preuve sans texte, pas de chiffre absent du texte.
const assert = require('assert'), fs = require('fs'), path = require('path');
const P = require('../src/coeur/preuves.js'), X = require('../src/coeur/textes.js'), G = require('../src/coeur/regles.js'), V = require('../src/coeur/suivi.js'), C = require('../src/coeur/calendrier.js'), K = require('../src/coeur/courriers.js'), B = require('../src/coeur/deliberation.js'), T = require('../src/coeur/trames.js'), S = require('../src/coeur/situations.js');
const { liste, registre, PHRASES } = require('../build/affirmations.js'), { recenser } = require('../build/phrases.js');
const L = liste(), src = f => fs.readFileSync(path.join(__dirname, '../src', f), 'utf8'), citations = x => Object.values(x.preuves);
const tout = (l, f) => { const ko = l.map(f).filter(Boolean); assert(!ko.length, ko.length + ' défaut(s) : ' + ko.slice(0, 6).join(' || ')); };

function test_le_controle_refuse_une_invention() {
  assert(P.trouve('R. 2151-5', 'Les offres reçues hors délai sont éliminées.') && !P.trouve('R. 2151-5', 'Les offres reçues hors délai peuvent être acceptées.') && !P.trouve('R. 9999-1', 'x') && !P.trouve('R. 2151-5', ''));
  assert(!P.trouve('R. 2151-5', 'sont éliminées […] Les offres')); // l'ordre des morceaux compte
  assert.deepEqual(P.sansPreuve('Payer sous soixante jours', ['est fixé à trente jours']), ['60 jour']); assert.deepEqual(P.sansPreuve('Payer sous 30 jours', ['est fixé à trente jours']), []);
  assert.deepEqual([...P.quantites('un an, 10 000 € HT, 1,49 %, vingt-et-un jours, trente et unième jour')], ['12 mois', '10000 €', '1.49 %', '21 jour', '31 jour']);
  for (const p of ['L’entreprise doit payer', 'Répondre sous dix jours', 'C’est interdit', 'Voir l’article L. 2111-1', 'L’entreprise a droit à une indemnité']) assert(P.ordonne(p), p); assert(!P.ordonne('Garder une trace de la décision.'));
}
function test_chaque_passage_existe_mot_a_mot() {
  assert(L.length > 400); tout(L.filter(x => !x.resume), x => { for (const [r, p] of Object.entries(x.preuves)) for (const m of p.split(' ¶ ')) if (!P.trouve(r, m)) return x.phrase + ' → ' + r + ' : ' + m.slice(0, 80); });
}
function test_chaque_chiffre_est_dans_le_passage() {
  tout(L.filter(x => !x.seuil && !x.regle && !x.sans && !x.guide), x => { const q = x.somme ? [] : P.sansPreuve(x.phrase, citations(x)); return q.length && x.lieu + ' : ' + x.phrase + ' → ' + q.join(', '); });
  for (const x of L.filter(k => k.somme)) assert(P.quantites(x.phrase).has(x.somme.reduce((t, k) => t + G.n(k), 0) + ' jour'), x.phrase);
}
function test_les_regles_chiffrees_disent_leur_texte() { tout(Object.entries(G.REGLES), ([k, x]) => !P.quantites(x.citation).has(x.u === 'an' ? x.n * 12 + ' mois' : x.n + ' ' + x.u) && k); }
function test_les_seuils_disent_leur_texte() {
  for (const { seuil: s } of L.filter(x => x.seuil && x.seuil.preuve)) if (!/seuil européen/.test(s.preuve)) assert(P.quantites(s.preuve).has(s.montant + ' €'), s.source);
  for (const { seuil: s } of L.filter(x => x.seuil && x.seuil.travaux)) for (const m of [s.travaux, s.fournitures]) assert(P.quantites(P.source(s.source)).has(m + ' €'), s.source);
}
function test_pas_d_ordre_sans_texte() { // une phrase qui commande ou interdit sans texte ne peut être qu'un conseil
  tout(L.filter(x => !x.sans && !x.guide && !x.resume && x.role !== 'Quand demander de l’aide'), x => !Object.keys(x.preuves).length && P.ordonne(x.phrase) && x.lieu + ' : ' + x.phrase);
}
function test_aucune_phrase_hors_registre() {
  const connues = JSON.parse(fs.readFileSync(PHRASES, 'utf8')), vivantes = new Set(recenser().map(x => x.phrase));
  tout(L, x => x.inconnue && x.lieu + ' : ' + x.phrase); tout(connues, x => !vivantes.has(x.phrase) && 'phrase disparue du code : ' + x.phrase); assert.equal(new Set(connues.map(x => x.phrase)).size, connues.length);
  tout(connues, x => !x.preuve && !x.regles && !(x.sans && x.sans.length > 10) && x.phrase);
}
function test_aucune_duree_legale_hors_de_la_table() { // les calculs prennent leurs durées dans regles.js
  for (const f of ['suivi', 'calendrier', 'courriers', 'deliberation']) for (const l of src('coeur/' + f + '.js').split('\n')) for (const m of l.matchAll(/D\.plus(?:Mois)?\([^()]*(?:\([^()]*\)[^()]*)*?, ?(-?\d+)\)( \/\* conseil \*\/)?/g)) assert(m[2] || m[1] === '1' /* le lendemain */, f + '.js : durée écrite en dur : ' + m[0]);
  for (const f of fs.readdirSync(path.join(__dirname, '../src/ecrans')).map(x => 'ecrans/' + x).concat(['coeur/suivi.js', 'coeur/annee.js', 'coeur/trames.js', 'coeur/donnees.js'])) assert(!/[<>]=? ?(?:5000|25000|40000|50000|60000|90000|216000|3500)\b(?!\d)/.test(src(f).replace(/m > 5000 && m < 2e7/, '')), f + ' : seuil écrit en dur');
}
function test_les_dates_calculees_portent_leur_passage() {
  const s = { cahier: 'oui', demarche: 'devis', notification: '2027-01-04', fin: '2028-01-04', montant: 90000, avis: '2027-08-01', pv: '2027-08-10', livraison: '2027-08-01', admission: '2027-08-10', reception: '2027-08-25', retenue: 'oui', reserves: 'oui' };
  const dates = [['travaux', ''], ['services', 'services'], ['services', 'etudes']].flatMap(([nature, lequel]) => ['oui', 'non'].flatMap(cahier => [V.lancement, V.reception, V.garanties].flatMap(f => f({ nature }, { ...s, cahier, lequel }))));
  for (const public_ of [true, false]) for (const autorisation of ['', 'dp', 'pc']) for (const abords of [true, false]) dates.push(...C.remonter({ objectif: '2028-09-01', type: 'devis', nature: 'travaux', autorisation, abords, public: public_, durees: { reception: 7, travaux: 8, signature: 10, analyse: 10, reponse: 30, preparation: 21 } }, '2026-12-23').dates.filter(x => /autorisation|public/.test(x.id)));
  assert(dates.length > 30);
  tout(dates, x => { for (const [r, p] of Object.entries(x.p || {})) if (!P.trouve(r, p)) return x.nom + ' → ' + r; if (x.texte && !Object.keys(x.p || {}).length) return x.nom + ' : sans preuve'; const q = P.sansPreuve(x.nom + ' ' + (x.texte ? x.detail : ''), Object.values(x.p || {})); return x.id !== 'autorisation' && q.length && x.nom + ' → ' + q; });
}
/* Un document généré ne cite que des articles de la base, avec le bon code. */
function test_les_documents_citent_le_bon_code() {
  const docs = [], achat = { commune: 'Valmorin-sur-Test', objet: 'Toit', nature: 'travaux', famille: 'batiment', type: 'consultation', total: 120000, abords: 'oui', public: 'oui', decideur: 'apres', formePrix: 'unitaire', negociation: 'oui', retenue: '5 %' };
  for (const nature of ['travaux', 'services', 'fournitures']) for (const lequel of ['services', 'etudes']) for (const cahier of ['oui', 'non']) for (const type of ['devis', 'consultation']) for (const famille of ['batiment', 'voirie', 'cantine', 'espacesverts', 'menage', 'etude', 'fournitures']) {
    const a = { ...achat, nature, type, famille }, s = { cahier, lequel, reserves: 'oui', masque: 'prix', pieces: 'x', procedure: 'sans', sanction: 'deux', issue: 'ajournement', reception: '2026-06-01', modifications: [{ montant: 100 }], montant: 1000 };
    docs.push(...T.documentsPour(a, type), ...Object.keys(K.DOCS).concat('retrait', 'reception', 'modification', 'explications').map(id => K.courrier(id, a, s, '2026-12-23')), B.deliberationAvant(a), B.deliberationApres(a, { entreprises: [] }), B.decision(a, { entreprises: [] }));
  }
  const cites = new Set(); for (const d of docs) for (const m of JSON.stringify(d).matchAll(/articles? ((?:[LRD]\. )?\d[\d-]*(?:(?:, | et )(?:[LRD]\. )?\d[\d-]*)*)(?: du (code .{0,70}))?/g)) for (const r of m[1].split(/, | et /)) cites.add(r + '|' + (m[2] || ''));
  assert(cites.size > 30); tout([...cites], k => { const [r, code] = k.split('|'); if (!/^[LRD]\. /.test(r)) return false; const t = X.parRef(r); return !t ? r + ' absent de la base' : code && !code.startsWith((t.code.charAt(0).toLowerCase() + t.code.slice(1)).replace(/'/g, '’')) && r + ' : « ' + code + ' » au lieu de « ' + t.code + ' »'; });
}
// Texte publié qui s'applique dans quelques jours : admis seulement si la phrase qui le cite donne la date.
const A_VENIR = { 'L. 8222-1-1': '25 décembre 2026', 'L. 8222-2': '' };
function test_textes_en_vigueur() { // aucun texte lu avant d'être applicable, aucune lecture trop ancienne ne passe inaperçue
  for (const x of L.filter(k => 'L. 8222-1-1' in k.preuves && /obligat|vérifier que le sous-traitant/i.test(k.phrase) && /^Que faire/.test(k.lieu) && !k.resume)) assert(x.phrase.includes(A_VENIR['L. 8222-1-1']), x.phrase);
  for (const t of X.TEXTES) assert(!t.depuis || t.depuis <= X.VERIFIE_LE || t.ref in A_VENIR, t.ref + ' : pas encore en vigueur à la date de lecture'); assert.equal(new Set(X.TEXTES.map(t => t.ref)).size, X.TEXTES.length);
  for (const j of X.JURISPRUDENCE) assert(j.extraits.length && j.extraits.every(x => x.length > 30), j.decision);
}
function test_tout_est_relu() { // RG-61
  const r = registre().relues; tout(L, x => !r[x.id] && 'à relire (node build/relire.js) : ' + x.phrase); const ids = new Set(L.map(x => x.id)); tout(Object.keys(r), id => !ids.has(id) && 'empreinte périmée ' + id);
}
module.exports = { test_le_controle_refuse_une_invention, test_chaque_passage_existe_mot_a_mot, test_chaque_chiffre_est_dans_le_passage, test_les_regles_chiffrees_disent_leur_texte, test_les_seuils_disent_leur_texte, test_pas_d_ordre_sans_texte, test_aucune_phrase_hors_registre, test_aucune_duree_legale_hors_de_la_table, test_les_dates_calculees_portent_leur_passage, test_les_documents_citent_le_bon_code, test_textes_en_vigueur, test_tout_est_relu };
if (require.main === module) { let ko = 0; for (const [n, f] of Object.entries(module.exports)) { try { f(); console.log('ok   ' + n); } catch (e) { ko++; console.log('ÉCHEC ' + n + ' : ' + e.message.slice(0, 1500)); } } process.exit(ko ? 1 : 0); }

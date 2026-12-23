/* Achat juste — la liste complète des affirmations de l'outil, chacune avec sa preuve (RG-58 à RG-62).
   Sert aux essais (tests/test_preuves.js), au registre de relecture et au carnet destiné à un juriste. */
'use strict';
const fs = require('fs'), path = require('path'), crypto = require('crypto'), R = path.join(__dirname, '..'), c = f => require('../src/coeur/' + f + '.js');
const { recenser } = require('./phrases.js'), G = c('regles'), S = c('situations'), U = c('seuils'), { FAMILLES } = c('familles');
const PHRASES = path.join(R, 'docs/relecture/phrases.json'), REGISTRE = path.join(R, 'docs/relecture/registre.json');
const CAS = { travaux: 'travaux', services: 'fournitures ou services', devis: 'demande de devis', consultation: 'consultation', 'cahier-travaux': 'contrat citant le CCAG-Travaux', 'cahier-services': 'contrat citant le CCAG-Fournitures et services', 'cahier-etudes': 'contrat citant le CCAG-Prestations intellectuelles', 'sans-cahier': 'contrat sans CCAG' };
function liste() {
  const l = [], ajoute = (lieu, phrase, preuves, plus) => l.push({ lieu, phrase, preuves: preuves || {}, ...plus });
  for (const s of S.SITUATIONS) {
    const lieu = 'Que faire si… ? — ' + s.titre, toutes = {}; for (const x of [...s.faire, ...s.eviter]) for (const [r, p] of Object.entries(x.p)) toutes[r] = toutes[r] ? toutes[r] + ' ¶ ' + p : p;
    ajoute(lieu, s.bref, toutes, { resume: true });
    for (const [k, t] of [['faire', 'À faire'], ['eviter', 'À éviter']]) for (const x of s[k]) ajoute(lieu, x.t, x.p, { role: t, cas: x.si ? CAS[x.si] : '' });
    if (s.aide) ajoute(lieu, s.aide, {}, { role: 'Quand demander de l’aide' });
  }
  for (const s of U.SEUILS_DISPENSE) ajoute('Seuils', 'Sans mise en concurrence sous ' + s.montant.toLocaleString('fr-FR') + ' € HT, ' + (s.nature === 'travaux' ? 'travaux' : 'fournitures et services') + (s.cas ? ', pompe à chaleur ou réseau de chaleur' : '') + ', du ' + s.du + ' au ' + s.au, { [s.source]: s.preuve }, { seuil: s });
  for (const s of U.SEUILS_FORMALISES) ajoute('Seuils', 'Procédure formalisée à partir de ' + s.travaux.toLocaleString('fr-FR') + ' € HT pour des travaux, ' + s.fournitures.toLocaleString('fr-FR') + ' € HT pour le reste, du ' + s.du + ' au ' + s.au, { [s.source]: '5 404 000 € HT', }, { seuil: s });
  const vues = new Set();
  for (const f of [(t, s) => U.obligationsDevis(t, s, 'R. 2122-8'), (t, s) => U.obligationsDevis(t, s, 'autre'), U.obligationsConsultation, (t, s) => U.obligationsCommunes(t, '', s)]) for (const total of [1, 6000, 30000, 45000, 70000, 95000, 300000]) for (const o of f(total, /obligationsDevis/.test(String(f)) ? U.SEUILS_DISPENSE[0] : U.SEUILS_FORMALISES[1])) if (!vues.has(o.texte)) { vues.add(o.texte); ajoute('Obligations selon le montant', o.texte, o.p); }
  for (const f of Object.values(FAMILLES)) for (const r of f.regles) if (!vues.has(r.texte)) { vues.add(r.texte); ajoute('Règles propres à un achat — ' + f.nom, r.texte, { [r.source]: r.preuve }); }
  for (const x of c('mieux').PISTES) ajoute('Acheter autrement', x.nom + ' : ' + x.aide, x.p || {});
  for (const x of c('pratiques').LISTE) ajoute('Bonnes pratiques tirées de guides publics', x.t, {}, { guide: { ...c('pratiques').GUIDES[x.g], page: x.p } });
  for (const [cle, x] of Object.entries(G.REGLES)) ajoute('Règles chiffrées', cle + ' = ' + x.n.toLocaleString('fr-FR') + ' ' + x.u, { [x.ref]: x.citation }, { regle: x });
  const connues = new Map(JSON.parse(fs.readFileSync(PHRASES, 'utf8')).map(x => [x.phrase, x]));
  for (const { phrase, ou } of recenser()) { const x = connues.get(phrase); ajoute('Écrans, lettres et actes — ' + ou.join(', '), phrase, !x ? {} : x.preuve || (x.regles ? G.preuve(...x.regles) : {}), { inconnue: !x, sans: x && x.sans, somme: x && x.somme, cas: x && x.quand }); }
  return l.map(x => ({ ...x, id: crypto.createHash('sha256').update(JSON.stringify([x.lieu, x.role || '', x.cas || '', x.phrase, x.preuves].concat(x.guide ? [x.guide.nom, x.guide.page] : []))).digest('hex').slice(0, 16) }));
}
const registre = () => (fs.existsSync(REGISTRE) ? JSON.parse(fs.readFileSync(REGISTRE, 'utf8')) : { relues: {} });
module.exports = { liste, registre, REGISTRE, PHRASES };
// node build/affirmations.js "R. 2192-10" : les phrases qui s'appuient sur ce texte.
if (require.main === module) for (const x of liste().filter(y => process.argv[2] in y.preuves)) console.log(x.lieu + (x.role ? ', ' + x.role.toLowerCase() : '') + ' : ' + x.phrase);

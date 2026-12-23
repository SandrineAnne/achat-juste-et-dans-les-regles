/* Achat juste — recense les phrases de l'outil qui commandent, interdisent, chiffrent ou citent un texte (RG-60).
   Il lit les chaînes de caractères du code, pas l'écran : aucune phrase ne peut donc lui échapper parce qu'elle s'affiche rarement. */
'use strict';
const fs = require('fs'), path = require('path'), P = require('../src/coeur/preuves.js'), X = require('../src/coeur/textes.js'), R = path.join(__dirname, '..');
const FICHIERS = () => ['src/ecrans', 'src/coeur'].flatMap(d => fs.readdirSync(path.join(R, d)).filter(f => f.endsWith('.js')).map(f => d + '/' + f)).concat('src/aide.js')
  // Bases recopiées par programme, ou déjà contrôlées phrase par phrase par tests/test_preuves.js.
  .filter(f => !/coeur\/(textes|referentiels|preuves|regles|situations|familles|seuils|exemples|pratiques|phrase|lexique)\.js$/.test(f));
function chaines(code) {
  const l = []; let i = 0;
  while (i < code.length) {
    const c = code[i];
    if (c === '/' && code[i + 1] === '/') { i = code.indexOf('\n', i); if (i < 0) break; continue; }
    if (c === '/' && code[i + 1] === '*') { i = code.indexOf('*/', i) + 2; continue; }
    if (c === '/' && /(?:[(,=:[!&|?{};>\n]|return)\s*$/.test(code.slice(Math.max(0, i - 8), i))) { let k = i + 1, cl = false; while (code[k] !== '/' || cl) { if (code[k] === '\\') k++; else if (code[k] === '[') cl = true; else if (code[k] === ']') cl = false; k++; } i = k + 1; continue; } // expression régulière
    if (c === "'" || c === '"' || c === '`') { let k = i + 1, s = ''; while (code[k] !== c) { if (k >= code.length || (c !== "`" && code[k] === "\n")) throw new Error("Lecture impossible vers : " + code.slice(i - 80, i + 60)); if (code[k] === '\\') { s += code[k + 1] === 'n' ? '\n' : code[k + 1]; k += 2; } else s += code[k++]; } l.push({ s, i }); i = k + 1; continue; }
    i++;
  }
  return l;
}
const phrases = html => html.split(/<[^>]+>/).flatMap(x => x.split(/(?<=[.?!…])(?<!(?:^|[^\p{L}])(?:[LRD]|art|n°)\.)\s+/u)).map(x => P.net(x)).filter(x => x.length > 8 && /[ ’]/.test(x));
// Un passage officiel recopié mot à mot est déjà sa propre preuve.
const SOURCES = [...X.TEXTES.map(t => P.net(t.texte)), ...X.JURISPRUDENCE.flatMap(j => j.extraits.map(P.net))];
const REFS = new Set([...X.TEXTES.map(t => t.ref), ...X.JURISPRUDENCE.map(j => j.decision)]);
const recopie = p => REFS.has(p) || /^\[…\]|'/.test(p) && P.morceaux(p).every(m => SOURCES.some(s => s.includes(m)));
function recenser() {
  const r = new Map();
  for (const f of FICHIERS()) { const code = fs.readFileSync(path.join(R, f), 'utf8');
    for (const { s } of chaines(code)) for (const p of phrases(s)) if (P.ordonne(p) && !recopie(p)) { const x = r.get(p) || { phrase: p, ou: [] }; if (!x.ou.includes(path.basename(f))) x.ou.push(path.basename(f)); r.set(p, x); } }
  return [...r.values()];
}
module.exports = { recenser, chaines, phrases };
if (require.main === module) { const l = recenser(); for (const x of l) console.log(x.ou.join('+') + ' | ' + x.phrase); console.log(l.length); }

/* Achat juste — le registre de relecture (RG-61). Une phrase ou une preuve modifiée change d'empreinte : elle redevient « à relire » et la publication s'arrête.
   Usage : node build/relire.js                         ce qui reste à relire, avec les preuves
           node build/relire.js --par ia 2026-12-23      note comme relu ce qui a été affiché (après lecture réelle, jamais avant)
           node build/relire.js --par juriste 2027-01-15 empreinte [empreinte…]   note la relecture humaine de certaines affirmations */
'use strict';
const fs = require('fs'), { liste, registre, REGISTRE } = require('./affirmations.js');
const l = liste(), r = registre(), a = process.argv.slice(2), i = a.indexOf('--par');
if (i < 0) {
  const reste = l.filter(x => !r.relues[x.id]);
  for (const x of reste) console.log('\n[' + x.id + '] ' + x.lieu + (x.role ? ' / ' + x.role : '') + (x.cas ? ' (' + x.cas + ')' : '') + '\n  ' + x.phrase + Object.entries(x.preuves).map(([k, p]) => '\n    ' + k + ' : « ' + p + ' »').join('') + (x.sans ? '\n    ' + x.sans : '') + (x.guide ? '\n    ' + x.guide.nom + ', page ' + x.guide.page : ''));
  console.log('\n' + reste.length + ' à relire sur ' + l.length); process.exit(reste.length ? 1 : 0);
}
const [par, le, ...ids] = a.slice(i + 1); if (!['ia', 'juriste'].includes(par) || !/^\d{4}-\d{2}-\d{2}$/.test(le || '')) { console.error('Usage : --par ia|juriste AAAA-MM-JJ [empreintes]'); process.exit(2); }
if (par === 'juriste' && !ids.length) { console.error('Une relecture humaine se note affirmation par affirmation : donner les empreintes, ou le fichier exporté du carnet.'); process.exit(2); }
const cibles = new Set(ids.length ? ids.flatMap(x => (x.endsWith('.json') ? JSON.parse(fs.readFileSync(x, 'utf8')).avis.filter(k => k.avis === 'juste').map(k => k.id) : x)) : l.map(x => x.id)), garde = {};
for (const x of l) { const avant = r.relues[x.id] || {}; garde[x.id] = cibles.has(x.id) ? { ...avant, [par]: avant[par] && !ids.length ? avant[par] : le } : avant; if (!Object.keys(garde[x.id]).length) delete garde[x.id]; }
fs.writeFileSync(REGISTRE, JSON.stringify({ relues: garde }, null, 1) + '\n'); console.log(Object.keys(garde).length + ' affirmations relues sur ' + l.length + ', dont ' + Object.values(garde).filter(x => x.juriste).length + ' par un juriste');

/* Achat juste — la preuve derrière chaque phrase (RG-58, RG-59).
   Une affirmation porte la référence d'un texte ET le passage recopié qui la fonde. Ce module retrouve le passage mot à mot et compare les nombres.
   « […] » marque une coupe : chaque morceau doit exister, dans le même ordre. */
(function (racine) {
  'use strict';
  const nodeReq = typeof require === 'function' && typeof module !== 'undefined';
  const X = nodeReq ? require('./textes.js') : racine.AJ.textes;
  const net = t => String(t || '').replace(/[\s\u00a0\u202f]+/g, ' ').trim();
  const morceaux = citation => net(citation).split('[…]').map(x => x.trim()).filter(Boolean);
  // Le texte officiel d'un article, ou les passages recopiés d'une décision.
  function source(ref) {
    const t = X.parRef(ref); if (t) return net(t.texte);
    const j = X.JURISPRUDENCE.find(x => x.decision === ref); return j ? j.extraits.map(net).join(' ¶ ') : '';
  }
  function trouve(ref, citation) {
    const s = source(ref), m = morceaux(citation); if (!s || !m.length) return false;
    let i = 0; for (const x of m) { const k = s.indexOf(x, i); if (k < 0) return false; i = k + x.length; } return true;
  }

  const MOTS = { un: 1, une: 1, deux: 2, trois: 3, quatre: 4, cinq: 5, six: 6, sept: 7, huit: 8, neuf: 9, dix: 10, onze: 11, douze: 12, quinze: 15, vingt: 20, 'vingt et un': 21, 'vingt-et-un': 21, trente: 30, 'trente et un': 31, 'trente-et-un': 31, quarante: 40, 'quarante-cinq': 45, cinquante: 50, soixante: 60, cent: 100 };
  const N = '\\d[\\d ]*(?:,\\d+)?|(?:vingt|trente)[- ]et[- ]un|' + Object.keys(MOTS).filter(m => !/(?:vingt|trente).et/.test(m)).sort((a, b) => b.length - a.length).join('|');
  const U = 'jours?|mois|ans?|années?|semaines?|heures?|%|€|euros|points?|habitants?|membres|repas|séances?';
  const UNITES = [[/^jour/, 'jour'], [/^mois/, 'mois'], [/^an/, 'an'], [/^semaine/, 'semaine'], [/^heure/, 'heure'], [/^(€|euro)/, '€'], [/^point/, 'point'], [/^habitant/, 'habitant'], [/^membre/, 'membre'], [/^s[ée]ance/, 'séance']];
  const RE = new RegExp("(^|[^\\p{L}\\d])(" + N + ")(?: (?:premiers?|derniers?|bons|francs))? ?(" + U + ")(?![\\p{L}])(?! (?:ouvré|férié|franc au))", 'giu');
  /* Les quantités d'une phrase : « quinze jours » et « 15 jours » donnent la même clé, « 15 jour ». « Un an » et « douze mois » aussi. */
  function quantites(texte) {
    const t = net(texte).replace(/trente et unième jour/gi, '31 jours').replace(/(\d) (?=\d{3})/g, '$1'), r = new Set(); let m;
    RE.lastIndex = 0;
    while ((m = RE.exec(t))) {
      const mot = m[2].toLowerCase().trim(), n = MOTS[mot] != null ? MOTS[mot] : Number(mot.replace(/ /g, '').replace(',', '.')), brut = m[3].toLowerCase(), u = (UNITES.find(([re]) => re.test(brut)) || [0, brut])[1];
      r.add(u === 'an' ? n * 12 + ' mois' : n + ' ' + u); RE.lastIndex = m.index + m[0].length - 1;
    }
    return r;
  }
  // Ce que la phrase chiffre et que ses citations ne disent pas : la liste doit être vide.
  function sansPreuve(phrase, citations) { const p = new Set(citations.flatMap(c => [...quantites(c)])); return [...quantites(phrase)].filter(q => !p.has(q)); }
  // Une phrase qui commande, interdit ou promet un droit a besoin d'un texte. Sans texte, elle ne peut être qu'un conseil.
  const OBLIGE = /(^|[^\p{L}])(doi(?:t|vent)|obligatoire|obligation|interdite?s?|illégale?s?|nulle?s? de plein droit|de plein droit|a droit|ont droit|n’a pas droit|la loi|le code(?! postal| d’achat| européen)|le juge|puni|délit|réputée?s?|ne peu(?:t|vent) (?:pas|plus))(?![\p{L}])/iu;
  const ordonne = phrase => OBLIGE.test(phrase) || quantites(phrase).size > 0 || /(^|[^\p{L}])art(?:\.|icles?) [LRD]?\.? ?\d/u.test(phrase);
  // Un même numéro existe dans plusieurs codes : le nom du code suit toujours le numéro (L. 2131-1 du code de la commande publique, ou des collectivités).
  const COURTS = { 'Code général des collectivités territoriales': 'code général des collectivités', 'Code de la construction et de l’habitation': 'code de la construction', 'Code des relations entre le public et l’administration': 'relations avec le public', 'Code rural et de la pêche maritime': 'code rural', "Code de l'action sociale et des familles": 'code de l’action sociale' };
  function codeDe(ref) { const t = X.parRef(ref); return !t || !/^([LRD]\. ?)?\d/.test(ref) ? '' : COURTS[t.code] || t.code.charAt(0).toLowerCase() + t.code.slice(1).replace(/'/g, '’'); }
  const api = { net, morceaux, source, trouve, quantites, sansPreuve, ordonne, codeDe };
  racine.AJ = Object.assign(racine.AJ || {}, { preuves: api });
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);

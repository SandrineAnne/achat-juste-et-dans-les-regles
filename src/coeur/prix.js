/* Achat juste — montants, note de prix et prix très bas (RG-09, RG-18, RG-19). Calculs en centimes. */
(function (racine) {
  'use strict';
  // « 12 345,60 € », « 12.345,60 », « 12345.6 » → centimes ; null si illisible.
  function lireMontant(texte) {
    let t = String(texte == null ? '' : texte).replace(/[\s\u00a0\u202f]/g, '').replace(/€|euros?|eur|ht|ttc/gi, '');
    if (!t || !/^-?[\d.,]+$/.test(t)) return null;
    const v = t.lastIndexOf(','), p = t.lastIndexOf('.');
    if (v >= 0) t = t.replace(/\./g, '').replace(/,(?=.*,)/g, '').replace(',', '.');
    else if (p >= 0 && /^\d{1,3}(\.\d{3})+$/.test(t)) t = t.replace(/\./g, '');
    const n = Number(t);
    return Number.isFinite(n) && n >= 0 ? Math.round(n * 100) : null;
  }
  const afficher = c => (c == null ? '' : (c / 100).toLocaleString('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' €');

  // Formule annoncée : (prix le plus bas ÷ prix de l'offre) × points.
  const proportionnelle = (prix, minimum, points) => (minimum / prix) * points;

  // RG-18 : le moins cher a la meilleure note, un plus cher a toujours moins, et les écarts restent visibles.
  function verifierFormule(formule, points) {
    const essais = [1, 1.1, 1.25, 1.5, 2].map(x => formule(x * 100000, 100000, points));
    const defauts = [];
    if (Math.abs(essais[0] - points) > 0.01) defauts.push('Le moins cher n’a pas la note maximale.');
    if (essais.some((n, i) => i && n >= essais[i - 1])) defauts.push('Une offre plus chère n’a pas toujours une note plus basse.');
    if (essais[4] > points * 0.75) defauts.push('Une offre deux fois plus chère perd moins d’un quart des points : les écarts de prix sont écrasés.');
    return { valable: !defauts.length, defauts };
  }
  function notesPrix(prix, points, formule) {
    const valides = prix.filter(p => p > 0);
    if (!valides.length) return prix.map(() => null);
    const minimum = Math.min(...valides);
    return prix.map(p => (p > 0 ? Math.round((formule || proportionnelle)(p, minimum, points) * 100) / 100 : null));
  }

  // RG-19 : un écart important se questionne, il n'écarte personne. Le repère de 30 % n'est pas un seuil légal.
  const REPERE_ECART = 0.3;
  function prixAExpliquer(prix) {
    return prix.map((p, i) => {
      const autres = prix.filter((q, j) => j !== i && q > 0).sort((a, b) => a - b);
      if (!(p > 0) || !autres.length) return null;
      const m = Math.floor(autres.length / 2), mediane = autres.length % 2 ? autres[m] : (autres[m - 1] + autres[m]) / 2;
      const ecart = 1 - p / mediane;
      return ecart >= REPERE_ECART ? { ecart: Math.round(ecart * 100) } : null;
    });
  }
  /* Totaux écrits en toutes lettres dans une offre (« Total HT : 98 450,00 € »). Un montant sans le mot « total » n'est jamais proposé :
     dans un tableau, une quantité peut se coller au prix et former un faux nombre. Sans signe €, la ligne ne doit porter qu'un seul nombre.
     « ttc » : le total comprend la TVA, il ne se compare pas. La ligne de TVA n'est pas un total. */
  function totauxEcrits(texte) {
    const N = '(\\d{1,3}(?:[ \u00a0\u202f.,]?\\d{3})*(?:[.,]\\d{1,2})?)';
    return String(texte).split('\n').map(l => l.trim()).filter(l => /total|montant/i.test(l)).map(l => {
      const ttc = /t\.?t\.?c|toutes taxes/i.test(l), ht = /(?<!\p{L})h\.?t(?!\p{L})|hors[ \u00a0]*tax/iu.test(l); if (!ttc && !ht && /tva|remise|acompte|avance|assur|garanti/i.test(l)) return null; if (/tva/i.test(l) && !ttc && !/total[^|]{0,12}h\.?t/i.test(l)) return null;
      const u = '\\s?(?:€|euros?|EUR|E(?!\\p{L}))', avecSigne = [...l.matchAll(new RegExp('(?<![\\d,.])' + N + u, 'giu'))], apres = /(?:€|EUR)\s?(\d[\d \u00a0\u202f.]*(?:,\d{1,2})?)/i.exec(l), nus = l.match(new RegExp('(?<![\\d,.])' + N + '(?![\\d%]|[ \u00a0]?(?:%|m²|m2|ml|jours?|ans?))', 'gu')) || [];
      const x = avecSigne.length ? avecSigne[avecSigne.length - 1][1] : apres ? apres[1] : nus.length === 1 && /[.,]\d{2}$|\d{3}/.test(nus[0]) ? nus[0] : null;
      return x ? { ligne: l.replace(/[ \u00a0]+/g, ' ').slice(0, 90), montant: lireMontant(x.replace(/,(?=\d{3})/g, '')), ttc: ttc && !ht, ht } : null;
    }).filter(x => x && x.montant);
  }
  const api = { totauxEcrits, lireMontant, afficher, proportionnelle, verifierFormule, notesPrix, prixAExpliquer, REPERE_ECART };
  racine.AJ = Object.assign(racine.AJ || {}, { prix: api });
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);

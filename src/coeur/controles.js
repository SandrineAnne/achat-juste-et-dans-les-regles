/* Achat juste — relecture automatique de ce que la commune écrit (RG-03, RG-04, RG-15, RG-16, RG-21, RG-98).
   Ces contrôles alertent, ils ne corrigent rien à la place de l'agent. */
(function (racine) {
  'use strict';
  const G = typeof require === 'function' && typeof module !== 'undefined' ? require('./regles.js') : racine.AJ.regles;
  const MARQUES = ['velux', 'tyvek', 'karcher', 'kärcher', 'placo', 'sika', 'weber', 'grohe', 'legrand', 'schneider', 'dell', 'hp', 'lenovo', 'microsoft', 'apple', 'samsung', 'renault', 'peugeot', 'citroën', 'kubota', 'john deere', 'stihl', 'husqvarna', 'kompan', 'proludic', 'philips', 'bosch', 'makita', 'hilti', 'tarkett', 'gerflor', 'daikin', 'atlantic', 'viessmann'];
  const extrait = (texte, i, n) => texte.slice(Math.max(0, i - 25), Math.min(texte.length, i + n + 35)).replace(/\s+/g, ' ').trim();
  const echappe = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

  // RG-15 : marque, modèle ou fiche de fabricant recopiée.
  function alertesMarque(texte) {
    const t = String(texte || ''), alertes = [];
    const motifs = [
      new RegExp('(?<![\\p{L}\\d])(' + MARQUES.map(echappe).join('|') + ')(?![\\p{L}\\d])', 'giu'),
      /[\p{L}\d]+\s?[®™]/gu,
      /(?<![\p{L}])(de marque|la marque|mod[èe]le|r[ée]f(?:[ée]rence)?\.?(?: catalogue)?)\s*:?\s+(?!ou\b)[A-Z0-9][\p{L}\d-]+/gu,
    ];
    for (const re of motifs) for (const m of t.matchAll(re)) {
      const suite = t.slice(m.index, m.index + m[0].length + 60);
      const equivalent = /ou\s+(?:produit\s+|mod[èe]le\s+)?(?:[ée]quivalent|similaire)/i.test(suite);
      if (!equivalent) alertes.push({ code: 'marque', passage: extrait(t, m.index, m[0].length) });
    }
    for (const phrase of t.split(/[\n.;]+(?=\s|$)/)) {
      const mesures = phrase.match(/\d+(?:[.,]\d+)?\s?(?:mm|cm|kg|g\/m²|n\/mm²|mpa|w|kw|db|v|°c)(?![\p{L}])/giu) || [];
      if (mesures.length >= 4) alertes.push({ code: 'fiche', passage: phrase.trim().slice(0, 110) });
    }
    return alertes;
  }

  // RG-16 : l'implantation locale ne peut pas être une condition.
  function alertesLocal(texte) {
    const t = String(texte || ''), re = /(entreprises?|artisans?|fournisseurs?|prestataires?|candidats?|soci[ée]t[ée]s?)[^.\n]{0,60}?(locales?|locaux|de la commune|du canton|du d[ée]partement|implant[ée]e?s? (?:[àa]|dans|sur)|situ[ée]e?s? [àa] moins)/giu;
    return [...t.matchAll(re)].map(m => ({ code: 'local', passage: extrait(t, m.index, m[0].length) }));
  }

  // RG-03 : une demande de devis ne renvoie jamais à une procédure qu'elle n'a pas à suivre.
  const MOTS_INTERDITS_DEVIS = /proc[ée]dure adapt[ée]e|\bmapa\b|r[èe]glement de (?:la )?consultation|appel d.offres|R\. ?2123-/giu;
  const alertesProcedure = texte => [...String(texte || '').matchAll(MOTS_INTERDITS_DEVIS)].map(m => ({ code: 'procedure', passage: m[0] }));

  /* RG-98 : le cahier technique (CCTG) de 1999 pour le contrôle technique de la construction est abrogé. Un ancien modèle recopié y renvoie encore.
     Le même mot sert pour un véhicule, un ascenseur ou une vérification périodique : ceux-là ne sont pas concernés. */
  const FIN_CCTG_1999 = '2026-12-23', AUTRE_CONTROLE = 'vehicule|voiture|camion|fourgon|utilitaire|tracteur|remorque|(?:mini)?bus(?![a-z])|autocar|poids lourd|moto|ambulance|benne|balayeuse|engins?(?![a-z])|ascenseur|monte.charge|aires? de jeux|extincteur|installations? (?:electri|de gaz)|periodique|verification';
  const plat = t => String(t || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[’\u2011]/g, x => (x === '’' ? '\'' : '-')).toLowerCase();
  function controleConstruction(texte) { const t = plat(texte); return /controles? techniques?(?![a-z])|controleurs? techniques?(?![a-z])|bureaux? de controle/.test(t) && !new RegExp('(?:^|[^a-z])(?:' + AUTRE_CONTROLE + ')').test(t); }
  function alertesCahierAbroge(texte, date) {
    if (date && date < FIN_CCTG_1999) return []; // une consultation déjà lancée garde l'ancien cahier (article 2 du décret)
    const t = String(texte || '').normalize('NFC'), re = /99\s?[-‑–]\s?443(?!\d)|(?:CCTG|cahiers? des clauses techniques g[ée]n[ée]rales)[^.;\n]{0,90}contr[ôo]l(?:e|eur)s? techniques?|contr[ôo]l(?:e|eur)s? techniques?[^.;\n]{0,90}(?:CCTG|cahiers? des clauses techniques g[ée]n[ée]rales)/giu;
    return [...t.matchAll(re)].map(m => ({ code: 'cctg', passage: extrait(t, m.index, m[0].length) }));
  }

  // RG-21 : durées et délais qui se contredisent d'une pièce à l'autre.
  const SUJETS = [
    ['durée du marché', /dur[ée]e (?:totale )?(?:du march[ée]|du contrat|de l.accord)/giu],
    ['délai d’exécution', /d[ée]lais? (?:maximum |maximal )?(?:d.ex[ée]cution|de r[ée]alisation|des travaux|de livraison)|dur[ée]e d.ex[ée]cution/giu],
    ['délai de paiement', /d[ée]lai (?:global |maximum )?de paiement|r[èe]glement [àa]/giu],
    ['validité des offres', /validit[ée] (?:des |de l.)?(?:offres?|devis)/giu],
  ];
  const JOURS = { jour: 1, semaine: 7, mois: 30, an: 365, année: 365 };
  function duree(texte) {
    const m = /(\d{1,3})(?:\s*\([^)]*\))?\s*(jour|semaine|mois|an|année)s?/iu.exec(texte);
    return m ? { texte: m[1] + ' ' + m[2].toLowerCase() + (Number(m[1]) > 1 && m[2].toLowerCase() !== 'mois' ? 's' : ''), jours: Number(m[1]) * JOURS[m[2].toLowerCase()] } : null;
  }
  function contradictions(pieces) {
    const resultat = [];
    for (const [sujet, re] of SUJETS) {
      const trouves = [];
      for (const p of pieces) for (const m of String(p.texte).matchAll(re)) {
        const d = duree(p.texte.slice(m.index, m.index + 110));
        if (d) trouves.push({ piece: p.nom, ...d });
      }
      const valeurs = [...new Set(trouves.map(t => t.jours))];
      if (valeurs.length > 1) resultat.push({ sujet, trouves: trouves.filter((t, i) => trouves.findIndex(u => u.piece === t.piece && u.jours === t.jours) === i) });
    }
    return resultat;
  }

  /* Avance et retenue hors des bornes du code (R. 2191-7, R. 2191-33). Les bornes changent pour une petite ou moyenne entreprise si la collectivité dépasse 60 millions d'euros. */
  const pourcent = t => { const m = String(t == null ? '' : t).replace(',', '.').match(/(\d+(?:\.\d+)?)\s*%/) || String(t == null ? '' : t).trim().replace(',', '.').match(/^(\d+(?:\.\d+)?)$/); return m ? Number(m[1]) : null; };
  function taux(a) {
    const r = [], v = pourcent(a.avance), g = pourcent(a.retenue), grande = a.grande === 'oui';
    if (v != null && v < G.n('avanceMin')) r.push({ cle: 'avance', regle: 'avanceMin', texte: 'L’avance est d’au moins 5 %.' });
    else if (v != null && v > G.n('avanceMax')) r.push({ cle: 'avance', regle: 'avanceMax', texte: 'Au-delà de 30 %, d’autres règles s’ajoutent : à faire vérifier.' });
    else if (v != null && grande && v < G.n('avanceMinPme')) r.push({ cle: 'avance', regle: 'avanceMinPme', texte: 'Pour une petite ou moyenne entreprise, l’avance est ici d’au moins 10 %.' });
    if (g != null && g > G.n('retenueMax')) r.push({ cle: 'retenue', regle: 'retenueMax', texte: 'La retenue est de 5 % au plus.' });
    else if (g != null && grande && g > G.n('retenueMaxPme')) r.push({ cle: 'retenue', regle: 'retenueMaxPme', texte: 'Pour une petite ou moyenne entreprise, la retenue est ici de 3 % au plus.' });
    return r;
  }
  const api = { taux, alertesMarque, alertesLocal, alertesProcedure, controleConstruction, alertesCahierAbroge, FIN_CCTG_1999, contradictions, duree };
  racine.AJ = Object.assign(racine.AJ || {}, { controles: api });
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);

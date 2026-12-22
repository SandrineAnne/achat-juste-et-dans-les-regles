/* Achat juste — repérer et masquer les identités et les prix (RG-06, RG-07, RG-08, RG-09, RG-39).
   Principe : on calcule des « passages » (début, fin, genre, valeur) sur le texte d'origine ; l'agent les confirme ; on remplace ensuite. */
(function (racine) {
  'use strict';
  const GENRES = {
    entreprise: 'Entreprise', autre: 'Autre entreprise', personne: 'Personne', siret: 'Numéro d’entreprise', iban: 'Coordonnées bancaires',
    telephone: 'Téléphone', courriel: 'Courriel', site: 'Site internet', adresse: 'Adresse', prix: 'Prix', profil: 'Forme ou taille', numero: 'Numéro de certificat', signature: 'Nom possible', reference: 'Référence de chantier', manuel: 'Masqué à la main',
  };
  const PRIORITE = ['manuel', 'iban', 'courriel', 'site', 'entreprise', 'siret', 'telephone', 'adresse', 'autre', 'profil', 'numero', 'personne', 'prix', 'signature', 'reference'];
  const FORMES = 'SARL|SASU|SAS|EURL|SNC|SCOP|SCIC|SCI|SA|EI|EIRL|GIE';
  const echappe = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

  // Texte sans accents ni majuscules, de même longueur que l'original : les positions restent justes.
  function plier(texte) {
    let r = '';
    for (const c of String(texte)) {
      const p = c.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
      r += p.length === c.length ? p : c;
    }
    return r;
  }
  // RG-06 : A, B, C… dans l'ordre de dépôt.
  const code = i => (i < 26 ? String.fromCharCode(65 + i) : 'A' + String.fromCharCode(65 + i - 26));

  function luhn(chiffres) {
    let s = 0;
    for (let i = 0; i < chiffres.length; i++) { let n = Number(chiffres[chiffres.length - 1 - i]); if (i % 2) { n *= 2; if (n > 9) n -= 9; } s += n; }
    return s % 10 === 0;
  }
  // « SARL Toitures du Val » → aussi « Toitures du Val », « TOITURES-DU-VAL ».
  function variantes(nom) {
    const base = String(nom || '').trim();
    const nu = base.replace(new RegExp('(^|\\s)(' + FORMES + '|entreprise|soci[ée]t[ée]|[ée]tablissements|ets)(?=\\s|$)', 'giu'), ' ').replace(/\s+/g, ' ').trim();
    return [...new Set([base, nu])].filter(v => v.replace(/[^\p{L}\d]/gu, '').length >= 2);
  }
  const motifNom = v => plier(v).split(/[^\p{L}\d]+/u).filter(Boolean).map(echappe).join('[\\s\\-_.&\'’]*(?:et|&)?[\\s\\-_.&\'’]*');

  function chercherNoms(plie, noms, genre) {
    const trouves = [];
    for (const nom of noms) for (const v of (genre === 'entreprise' ? variantes(nom) : [nom])) {
      const motif = motifNom(v);
      if (!motif) continue;
      for (const m of plie.matchAll(new RegExp('(?<![\\p{L}\\d])' + motif + '(?![\\p{L}\\d])', 'gu'))) trouves.push({ d: m.index, f: m.index + m[0].length, genre });
    }
    return trouves;
  }

  const MOT_NOM = "(?:[A-ZÀ-ÖØ-Þ][\\p{L}'’-]+|[A-ZÀ-ÖØ-Þ]{2,})";
  const SIMPLES = [
    ['courriel', /[\w.+-]+\s?@\s?[\w-]+(?:\.[\w-]+)+/gu],
    ['site', /(?:https?:\/\/|www\.)[^\s,;)]+/giu],
    ['site', /(?<![\p{L}\d@.-])[\p{L}\d][\p{L}\d-]{2,}(?:\.[\p{L}\d-]+)*\.(?:fr|com|net|org|eu|bzh|pro|paris)(?:\/[^\s,;)]*)?(?![\p{L}\d])/giu],
    ['iban', /\bFR\s?\d{2}(?:[\s.]?[\dA-Z]{4}){5}[\s.]?[\dA-Z]{3}\b/gu],
    ['siret', /\bFR\s?\d{2}[\s.]?\d{3}[\s.]?\d{3}[\s.]?\d{3}\b/gu],
    ['telephone', /(?<!\d)(?:\+33|0033|0)[\s.-]?(?:\(0\)[\s.-]?)?[1-9](?:[\s.-]?\d{2}){4}(?!\d)/gu],
    ['adresse', /(?<![\d,])\d{1,4}\s?(?:bis|ter|quater)?,?\s+(?:rue|avenue|av\.|boulevard|bd|chemin|route|impasse|all[ée]e|place|quai|square|cours|faubourg|lieu[- ]dit|zone|za|zi|zac)\s[^\n|]{2,60}/giu],
    ['adresse', /(?<!\d)(?:F-)?\d{5}\s+[A-ZÀ-ÖØ-Þ][\p{L}'’-]+(?:[ -][A-ZÀ-ÖØ-Þ][\p{L}'’-]+|[ -](?:sur|sous|le|la|les|en|de|du|des|lès|aux)(?=[ -])){0,6}/gu],
    ['adresse', new RegExp("(?<=(?:RCS|R\\.C\\.S\\.?)(?: de)? )[A-ZÀ-ÖØ-Þ][\\p{L}'’-]+(?:[ -][A-ZÀ-ÖØ-Þ][\\p{L}'’-]+)*", 'gu')],
    ['adresse', /\b(?:BP|CS)\s?\d{2,6}\b/gu],
    ['autre', new RegExp('(?<![\\p{L}])(?:' + FORMES + '|Ets|[ÉE]tablissements)[ \u00a0]+' + MOT_NOM + '(?:[ \u00a0]+(?:de|du|des|et|&|la|le)?[ \u00a0]?' + MOT_NOM + '){0,3}', 'gu')],
  ];
  /* RG-39 : ce qui dit la forme ou la taille de l'entreprise la désigne souvent, surtout dans une petite commune.
     L'équipe prévue pour l'achat (« une équipe de trois personnes ») reste lisible : elle sert à juger l'offre. */
  const N = '(?:\\d{1,3}(?:[ \u00a0.]\\d{3})*|une?|deux|trois|quatre|cinq|six|sept|huit|neuf|dix|onze|douze|quinze|vingt|trente|quarante|cinquante|soixante|cent)(?:[ -](?:et[ -])?(?:une?|deux|trois|quatre|cinq|six|sept|huit|neuf|dix|douzaine|dizaine|vingtaine|trentaine|centaine))?(?: ?(?:à|-) ?\\d{1,3})?(?:aine)?(?: d[e’\'])?', G = '(?:personnes|salari[ée]e?s?|employ[ée]e?s?|collaborat(?:eur|rice)s?|agents|associ[ée]s)';
  const PROFILS = [
    new RegExp('(?<![\\p{L}])(?:SARL|SASU|SAS(?![ \u00a0]+(?:d[’\']|D[’\']|entr))|EURL|SNC|SCOP|SCIC|EIRL|GIE|SA(?=[ \u00a0]+(?:au[ \u00a0]+capital|à[ \u00a0]+)))(?![\\p{L}])', 'gu'),
    /(?<![\p{L}])(?:soci[ée]t[ée][ \u00a0]+(?:[àa][ \u00a0]+responsabilit[ée][ \u00a0]+limit[ée]e|par[ \u00a0]+actions[ \u00a0]+simplifi[ée]e(?:[ \u00a0]+unipersonnelle)?|anonyme|coop[ée]rative(?:[ \u00a0]+(?:et[ \u00a0]+participative|ouvri[èe]re|d['’]int[ée]r[êe]t[ \u00a0]+collectif))?|en[ \u00a0]+nom[ \u00a0]+collectif)|entreprise[ \u00a0]+(?:individuelle|unipersonnelle|familiale|artisanale)|(?:auto|micro)-?[ \u00a0]?entrepr(?:ise|eneur|eneuse))(?![\p{L}])/giu,
    /(?:au[ \u00a0]+)?capital(?:[ \u00a0]+social)?(?:[ \u00a0]+(?:variable|de|minimum))*[ \u00a0]*:?[ \u00a0]*\d[\d \u00a0\u202f.,]*(?:€|euros?|EUR)?/giu,
    new RegExp('(?<![\\p{L}])(?:entreprise|soci[ée]t[ée]|structure|maison)[ \u00a0]+(?:de|compte|comptant|emploie|employant|d[’\'])[ \u00a0]*' + N + '[ \u00a0]*' + G + '(?![\\p{L}])', 'giu'),
    new RegExp('(?<![\\p{L}])effectifs?(?:[ \u00a0]+(?:moyen|total|global|annuel|actuel))*[ \u00a0]*(?::|de|est de)?[ \u00a0]*' + N + '(?:[ \u00a0]*' + G + ')?(?![\\p{L}\\d])', 'giu'),
    new RegExp('(?<![\\p{L}\\d])' + N + '[ \u00a0]+(?:salari[ée]e?s?|employ[ée]e?s?|collaborat(?:eur|rice)s?|associ[ée]s)(?![\\p{L}])', 'giu'),
    /(?<![\p{L}])(?:cr[ée]{2,3}e?s?|fond[ée]e?s?|implant[ée]e?s?|install[ée]e?s?|immatricul[ée]e?s?|existe|sp[ée]cialis[ée]e?s?)[ \u00a0]+(?:(?:en|depuis)[ \u00a0]+(?:l['’]an(?:n[ée]e)?[ \u00a0]+)?(?:19|20)\d{2}|depuis[ \u00a0]+(?:plus[ \u00a0]+de[ \u00a0]+)?\d{1,3}[ \u00a0]+ans)(?![\p{L}\d])/giu,
    /(?<![\p{L}])depuis[ \u00a0]+(?:l['’]ann[ée]e[ \u00a0]+)?(?:19|20)\d{2}(?!\d)/giu,
  ];
  // Numéros qui mènent à une entreprise dans un annuaire public : qualification, assurance, code d'activité, répertoire des métiers.
  const NUMEROS = [
    /(?<![\p{L}])(?:qualibat|qualifelec|qualipac|qualisol|qualibois|qualipv|qualigaz|qualit['’]?enr|rge|cofrac|ecocert|iso[ \u00a0]?\d{4,5}|r[ée]pertoire des m[ée]tiers|rm|rne|ape|naf|n°[ \u00a0]*(?:de[ \u00a0]+)?tva|tva intracommunautaire|police|contrat|sociétaire|certificat|attestation|agr[ée]ment|qualification|adh[ée]rent|client)[ \u00a0]*(?:RGE[ \u00a0]*)?(?:d['’]assurance[ \u00a0]*)?(?:n°|no\.?|num[ée]ro|:|°)?[ \u00a0]*:?[ \u00a0]*((?=[A-Z\d./-]*\d)[A-Z]{0,4}[ \u00a0]?[A-Z\d][A-Z\d./-]{3,20})(?![\p{L}\d])/giu,
    /(?<![\p{L}\d])[A-Z]{2}-\d{3}-[A-Z]{2}(?![\p{L}\d])/gu,
  ];
  // Une ligne courte « Prénom NOM » ressemble à une signature : on demande, on ne décide pas.
  const SIGNATURE = /^[ \u00a0\t]*([A-ZÀ-ÖØ-Þ][a-zà-öø-ÿ]{2,}(?:-[A-ZÀ-ÖØ-Þ][a-zà-öø-ÿ]{2,})?[ \u00a0]+[A-ZÀ-ÖØ-Þ][A-ZÀ-ÖØ-Þ'’-]{2,}(?:[ \u00a0]+[A-ZÀ-ÖØ-Þ][A-ZÀ-ÖØ-Þ'’-]{2,})?)[ \u00a0\t]*$/gmu;
  const PAS_UN_NOM = /^(?:Prix|Total|Montant|Devis|Lot|Norme|Tva|Option|Variante|Tranche|Page|Annexe|Classe|Type|Label|Marque|Date|Code|Tuile|Fourniture|Pose|Offre|Dossier|Sous|Taux|Remise|Validité|Référence|Objet)(?![\p{L}])/iu;
  const PERSONNES = [
    new RegExp('(?<![\\p{L}])(?:M\\.|Mr|MM\\.|Mme|Mlle|Monsieur|Madame)[ \u00a0]+(' + MOT_NOM + '(?:[ \u00a0]+' + MOT_NOM + '){0,2})', 'gu'),
    new RegExp('(?:[Rr]epr[ée]sent[ée]e? par|[Ii]nterlocut(?:eur|rice)|[Gg][ée]rante?|[Dd]irig[ée]e? par|[Ss]ignataire|[Cc]ontact|[Cc]onducteur de travaux|[Cc]hef de chantier|[Rr]esponsable(?: [\\p{L}]+){0,2}|[Dd]ossier suivi par|[Nn]om(?: et pr[ée]nom)?)[ \u00a0]*:?[ \u00a0]+(' + MOT_NOM + '(?:[ \u00a0]+' + MOT_NOM + '){1,2})', 'gu'),
  ];
  // Nombre à deux décimales, sauf s'il est suivi d'une unité de mesure ; ou nombre suivi de €.
  const PRIX = [
    /(?<![\d,])\d{1,3}(?:[\s\u00a0\u202f.]?\d{3})*(?:[.,]\d{1,2})?\s?(?:€|euros?\b|EUR\b|k€)(?:\s?(?:HT|TTC))?/giu,
    /(?<![\d,.])\d{1,3}(?:[ \u00a0\u202f.]?\d{3})*,\d{2}(?!\d)(?!\s?(?:m|ml|m²|m2|m³|m3|kg|g|t|l|cm|mm|h|j|%|ans?|mois|jours?|°)(?![\p{L}\d]))/giu,
  ];
  const REFERENCES = /(?<![\p{L}])(?:[Mm]airie|[Cc]ommune|[Vv]ille|[Cc]ommunaut[ée] de communes|[Ss]yndicat|[ÉEée]cole|[Cc]oll[èe]ge|[Ll]yc[ée]e|[ÉEée]glise|[Gg]ymnase|EHPAD|[Ee]hpad|[Hh][ôo]pital|[Mm][ée]diath[èe]que|[Ss]alle)[ \u00a0\t]+(?:(?:de|du|des|d['’]|à|la|le|les)[ \u00a0\t]?){0,2}[A-ZÀ-ÖØ-Þ][\p{L}'’-]+(?:[ -](?:sur|sous|le|la|les|en|de|du|des)?[ -]?[A-ZÀ-ÖØ-Þ][\p{L}'’-]+){0,4}/gu;

  function numerosEntreprise(texte) {
    return [...texte.matchAll(/(?<![\d,.])\d{3}[\s.\u00a0]?\d{3}[\s.\u00a0]?\d{3}(?:[\s.\u00a0]?\d{5}|[\s.\u00a0]?\d{3}[\s.\u00a0]?\d{2})?(?![\d,])/gu)].filter(m => {
      const n = m[0].replace(/\D/g, ''), avant = texte.slice(Math.max(0, m.index - 25), m.index);
      return (n.length === 14 || n.length === 9) && (/sire[nt]|rcs|r\.c\.s|n°\s*$/i.test(avant) || luhn(n));
    }).map(m => ({ d: m.index, f: m.index + m[0].length, genre: 'siret' }));
  }
  function personnes(texte) {
    const trouves = [], noms = new Set();
    for (const re of PERSONNES) for (const m of texte.matchAll(re)) {
      const d = m.index + m[0].length - m[1].length;
      trouves.push({ d, f: d + m[1].length, genre: 'personne' });
      const mots = m[1].split(/\s+/);
      const nom = mots.find(x => x.length > 2 && x === x.toUpperCase()) || mots[mots.length - 1];
      if (nom.length > 2) noms.add(nom);
      noms.add(m[1]);
    }
    return trouves.concat(chercherNoms(plier(texte), [...noms], 'personne'));
  }

  /* Villes citées dans une adresse ou un registre : elles seront masquées partout dans l'offre, même sans code postal. */
  function villesDe(texte) {
    const V = "([A-ZÀ-ÖØ-Þ][\\p{L}'’-]+(?:[ -](?:[A-ZÀ-ÖØ-Þ][\\p{L}'’-]+|sur|sous|le|la|les|en|de|du|des|lès|aux)(?![\\p{L}]))*)", r = new Set();
    for (const re of [new RegExp('(?<!\\d)\\d{5}[ \u00a0]+' + V, 'gu'), new RegExp('(?:RCS|R\\.C\\.S\\.?)(?: de)?[ \u00a0]+' + V, 'gu')]) for (const m of String(texte).matchAll(re)) {
      r.add(m[1]); const court = m[1].split(/[ -](?:sur|sous|lès|en)[ -]/)[0]; if (court.length >= 5) r.add(court);
    }
    return [...r];
  }

  function sansChevauchement(passages) {
    const tries = passages.slice().sort((a, b) => PRIORITE.indexOf(a.genre) - PRIORITE.indexOf(b.genre) || (b.f - b.d) - (a.f - a.d));
    const gardes = [];
    for (const p of tries) if (!gardes.some(g => p.d < g.f && g.d < p.f)) gardes.push(p);
    return gardes.sort((a, b) => a.d - b.d);
  }

  /* RG-07, RG-09 : repère tout ce qui identifie une entreprise ou donne un prix.
     Les références de chantier sont seulement signalées : l'agent décide (etat « a-decider »). */
  function reperer(texte, { noms = [], tousLesNoms = [], personnesConnues = [], ajouts = [], lieux = [], garder = [] } = {}) {
    const t = String(texte || ''), plie = plier(t);
    let p = chercherNoms(plie, noms, 'entreprise');
    p = p.concat(chercherNoms(plie, tousLesNoms.filter(n => !noms.includes(n)), 'autre'));
    p = p.concat(chercherNoms(plie, personnesConnues, 'personne'), chercherNoms(plie, ajouts, 'manuel'), chercherNoms(plie, lieux, 'adresse'));
    for (const [genre, re] of SIMPLES) for (const m of t.matchAll(re)) p.push({ d: m.index, f: m.index + m[0].length, genre });
    p = p.concat(numerosEntreprise(t), personnes(t));
    for (const re of PRIX) for (const m of t.matchAll(re)) p.push({ d: m.index, f: m.index + m[0].length, genre: 'prix' });
    for (const re of PROFILS) for (const m of t.matchAll(re)) { const s = m[0].replace(/[ \u00a0.,:]+$/, ''); if (/\p{L}/u.test(s)) p.push({ d: m.index, f: m.index + s.length, genre: 'profil' }); }
    for (const re of NUMEROS) for (const m of t.matchAll(re)) { const x = m[1] || m[0], d = m.index + m[0].length - x.length; if (!/^(?:19|20)\d{2}$/.test(x)) p.push({ d, f: d + x.length, genre: 'numero' }); }
    for (const m of t.matchAll(SIGNATURE)) if (!PAS_UN_NOM.test(m[1])) { const d = m.index + m[0].indexOf(m[1]); p.push({ d, f: d + m[1].length, genre: 'signature' }); }
    for (const m of t.matchAll(REFERENCES)) p.push({ d: m.index, f: m.index + m[0].length, genre: 'reference' });
    const ignores = garder.map(plier);
    return sansChevauchement(p).map(x => {
      const valeur = t.slice(x.d, x.f);
      return { ...x, valeur, etat: ignores.includes(plier(valeur)) ? 'garde' : x.genre === 'reference' || x.genre === 'signature' ? 'a-decider' : 'masque' };
    });
  }

  // Table de correspondance : une même valeur reçoit toujours le même code.
  function nouvelleTable() { return { parValeur: new Map(), parCode: new Map(), compteurs: {} }; }
  function codePour(table, codeEntreprise, genre, valeur) {
    if (genre === 'entreprise') { const c = '[Entreprise ' + codeEntreprise + ']'; if (!table.parCode.has(c)) table.parCode.set(c, valeur); return c; }
    const cle = codeEntreprise + '|' + genre + '|' + plier(valeur).replace(/[\s.\-]+/g, '');
    if (table.parValeur.has(cle)) return table.parValeur.get(cle);
    // « Mme EXEMPLE » et « Jeanne EXEMPLE » reçoivent le même code.
    if (genre === 'personne') for (const [k, c] of table.parValeur) if (k.startsWith(codeEntreprise + '|personne|') && k.endsWith(plier(valeur).replace(/[\s.\-]+/g, ''))) return c;
    const base = codeEntreprise + '-' + GENRES[genre], n = (table.compteurs[base] = (table.compteurs[base] || 0) + 1);
    const c = '[' + GENRES[genre] + ' ' + codeEntreprise + n + ']';
    table.parValeur.set(cle, c); table.parCode.set(c, valeur);
    return c;
  }
  function masquer(texte, passages, table, codeEntreprise) {
    let r = '', i = 0;
    for (const p of passages) {
      if (p.etat !== 'masque') continue;
      r += texte.slice(i, p.d) + codePour(table, codeEntreprise, p.genre, p.valeur); i = p.f;
    }
    return r + texte.slice(i);
  }
  function retablir(texte, table) {
    return String(texte).replace(/\[[^\]\n]{3,60}\]/g, c => (table.parCode.has(c) ? table.parCode.get(c) : c));
  }

  // RG-08, RG-09 : seconde lecture du texte masqué. Ce qui reste empêche la sortie du dossier.
  function resteAMasquer(texteMasque, contexte, passagesGardes) {
    const nu = texteMasque.replace(/\[[^\]\n]{3,60}\]/g, c => '¤'.repeat(c.length));
    const gardes = (passagesGardes || []).map(p => plier(p.valeur));
    return reperer(nu, contexte).filter(p => p.genre !== 'reference' && p.genre !== 'signature' && !gardes.includes(plier(p.valeur)));
  }
  const api = { GENRES, plier, code, variantes, villesDe, reperer, sansChevauchement, nouvelleTable, masquer, retablir, resteAMasquer, luhn };
  racine.AJ = Object.assign(racine.AJ || {}, { masquage: api });
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);

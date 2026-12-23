/* Achat juste — repérer et masquer les identités et les prix, puis remettre les vrais noms (RG-06 à RG-09, RG-39, RG-79 à RG-82).
   Principe : on calcule des « passages » (début, fin, genre, valeur) sur le texte d'origine ; l'agent les confirme ; on remplace ensuite. */
(function (racine) {
  'use strict';
  const nodeReq = typeof require === 'function' && typeof module !== 'undefined', L = nodeReq ? require('./lexique.js') : racine.AJ.lexique;
  const GENRES = {
    entreprise: 'Entreprise', autre: 'Autre entreprise', personne: 'Personne', siret: 'Numéro d’entreprise', iban: 'Coordonnées bancaires',
    telephone: 'Téléphone', courriel: 'Courriel', site: 'Site internet', adresse: 'Adresse', prix: 'Prix', profil: 'Forme ou taille', numero: 'Numéro de certificat', signature: 'Nom possible', reference: 'Référence de chantier', manuel: 'Masqué à la main',
  };
  const PRIORITE = ['manuel', 'iban', 'courriel', 'site', 'entreprise', 'siret', 'telephone', 'adresse', 'autre', 'profil', 'numero', 'personne', 'prix', 'signature', 'reference'];
  const FORMES = 'SARL|SASU|SAS|EURL|SNC|SCOP|SCIC|SCI|SA|EI|EIRL|GIE';
  const echappe = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

  // Texte sans accents ni majuscules, de même longueur que l'original : les positions restent justes.
  const plies = new Map(); // les pages déjà pliées : le même texte est lu plusieurs fois
  function plier(texte) {
    const t = String(texte); if (t.length < 200) return plierUn(t);
    if (!plies.has(t)) { if (plies.size > 400) plies.clear(); plies.set(t, plierUn(t)); } return plies.get(t);
  }
  function plierUn(texte) {
    if (/^[\x00-\x7f]*$/.test(texte)) return texte.toLowerCase();
    let r = '';
    for (const c of texte) {
      const p = c.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
      r += p.length === c.length ? p : c;
    }
    return r;
  }
  /* RG-79 : prénoms de l'Insee et mots ordinaires des achats publiés. Un mot à majuscule qui n'est pas un mot ordinaire est peut-être un nom. */
  const AUSSI = new Set('mme mlle cordialement monsieur madame mesdames messieurs mademoiselle gravats interlocutrice gerante sarl sasu sas eurl snc scop scic eirl gie rcs siret siren iban bic tva ttc euros eur janvier fevrier avril juin juillet aout septembre octobre novembre decembre france french republique francaise loi article'.split(' '));
  const simple = w => plier(w).replace(/œ/g, 'oe').replace(/æ/g, 'ae').replace(/^(?:[ldnsjmtc]|qu)['’]/, '');
  const estMot = w => simple(w).split(/['’-]/).filter(Boolean).every(x => L.MOTS.has(x) || AUSSI.has(x) || (x.length > 4 && /[sx]$/.test(x) && L.MOTS.has(x.slice(0, -1))) || x.length < 3);
  const estPrenom = w => { const x = simple(w).split('-').filter(Boolean); return x.length > 0 && x.every(y => L.PRENOMS.has(y)); };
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
      // « ToitsFictifs », « T O I T S  F I C T I F S », « toits_fictifs45 » : les lettres du nom, quel que soit ce qui les sépare.
      const lettres = plier(v).replace(/[^\p{L}\d]/gu, '');
      if (lettres.length >= 7 && genre !== 'personne') for (const m of plie.matchAll(new RegExp('(?<!\\p{L})' + [...lettres].map(echappe).join('[\\s\\-_.&\'’]{0,3}') + '(?!\\p{L})', 'gu'))) trouves.push({ d: m.index, f: m.index + m[0].length, genre });
    }
    return trouves;
  }
  /* RG-81 : une sélection faite à la souris contient des virgules, des retours à la ligne, un mot coupé. On retrouve ses mots, et on complète le premier et le dernier. */
  function chercherChoix(plie, ajouts) {
    const trouves = [];
    for (const a of ajouts) {
      const mots = plier(a).split(/[^\p{L}\d]+/u).filter(Boolean).map(echappe); if (!mots.length) continue;
      const long = mots.join('').length >= 4, bord = long ? ['[\\p{L}\\d]*', '[\\p{L}\\d]*'] : ['(?<![\\p{L}\\d])', '(?![\\p{L}\\d])'];
      for (const m of plie.matchAll(new RegExp(bord[0] + mots.join('[^\\p{L}\\d]{1,8}') + bord[1], 'gu'))) trouves.push({ d: m.index, f: m.index + m[0].length, genre: 'manuel' });
    }
    return trouves;
  }

  const MOT_NOM = "(?:[A-ZÀ-ÖØ-Þ][\\p{L}'’-]+|[A-ZÀ-ÖØ-Þ]{2,})";
  const PARTICULE = "(?:(?:de|du|des|la|le|van|von|den|der|ben|el|al)[ \u00a0]+|d['’]){0,2}", NOM_LONG = PARTICULE + MOT_NOM;
  const SIMPLES = [
    ['courriel', /[\w.+-]+\s?@\s?[\w-]+(?:\.[\w-]+)+/gu],
    ['courriel', /[\w.+-]+\s*[[(]\s*(?:at|arobase|a)\s*[\])]\s*[\w-]+(?:\s*(?:\.|[[(]\s*(?:dot|point)\s*[\])])\s*[\w-]+)+/giu],
    ['courriel', /(?<![\p{L}\d.])@[\w.-]{3,}/gu],
    ['site', /(?:https?:\/\/|www\.)[^\s,;)]+/giu],
    ['site', /(?<![\p{L}\d@.-])[\p{L}\d][\p{L}\d-]{2,}(?:\.[\p{L}\d-]+)*\.(?:fr|com|net|org|eu|bzh|pro|paris)(?:\/[^\s,;)]*)?(?![\p{L}\d])/giu],
    ['iban', /\bFR\s?\d{2}(?:[\s.]?[\dA-Z]{4}){5}[\s.]?[\dA-Z]{3}\b/gu],
    ['iban', /(?<![\p{L}\d])[A-Z]{2}\d{2}(?:[ \u00a0]?[\dA-Z]{4}){3,7}(?:[ \u00a0]?[\dA-Z]{1,3})?(?![\p{L}\d])/gu],
    ['iban', /(?<=(?:BIC|SWIFT)(?:\s*\/\s*SWIFT)?\s*:?\s*)[A-Z]{6}[A-Z\d]{2}(?:[A-Z\d]{3})?(?![\p{L}\d])/gu],
    ['siret', /\bFR\s?\d{2}[\s.]?\d{3}[\s.]?\d{3}[\s.]?\d{3}\b/gu],
    ['telephone', /(?<!\d)(?:\+33|0033|0)[\s.-]?(?:\(0\)[\s.-]?)?[1-9](?:[\s.-]?\d{2}){4}(?!\d)/gu],
    ['adresse', /(?<![\d,])\d{1,4}\s?(?:bis|ter|quater)?,?\s+(?:rue|avenue|av\.|boulevard|bd|chemin|route|impasse|all[ée]e|place|quai|square|cours|faubourg|lieu[- ]dit|zone|za|zi|zac)\s[^\n|]{2,60}/giu],
    ['adresse', /(?<!\d)(?:F-)?\d{5}\s+[A-ZÀ-ÖØ-Þ][\p{L}'’-]+(?:[ -][A-ZÀ-ÖØ-Þ][\p{L}'’-]+|[ -](?:sur|sous|le|la|les|en|de|du|des|lès|aux)(?=[ -])){0,6}/gu],
    ['adresse', new RegExp("(?<=(?:RCS|R\\.C\\.S\\.?)(?: de)? )[A-ZÀ-ÖØ-Þ][\\p{L}'’-]+(?:[ -][A-ZÀ-ÖØ-Þ][\\p{L}'’-]+)*", 'gu')],
    ['adresse', new RegExp("(?<=(?<!\\p{L})(?:[Ff]ait|[Ss]igné|[Éé]tabli)[ \u00a0]+(?:en[ \u00a0]+\\p{L}+[ \u00a0]+exemplaires?,?[ \u00a0]+)?[àÀ][ \u00a0]+)[A-ZÀ-ÖØ-Þ][\\p{L}'’-]+(?:[ -](?:[A-ZÀ-ÖØ-Þ][\\p{L}'’-]+|(?:sur|sous|le|la|les|en|de|du|des|lès|aux)(?=[ -])))*", 'gu')],
    ['adresse', new RegExp("(?<=(?<!\\p{L})(?:[Ss]i[èe]ge(?:[ \u00a0]+social)?|[Dd][ée]p[ôo]t|[Aa]gence|[Ll]ocaux|[Bb]ureaux?|[Ii]mplant[ée]e?s?|[Bb]as[ée]e?s?|[Ii]nstall[ée]e?s?)[ \u00a0]+(?:(?:est|sont|situ[ée]e?s?)[ \u00a0]+)*(?:(?:à|de|en)[ \u00a0]+|d['’]))[A-ZÀ-ÖØ-Þ][\\p{L}'’-]+(?:[ -](?:[A-ZÀ-ÖØ-Þ][\\p{L}'’-]+|(?:sur|sous|le|la|les|en|de|du|des|lès|aux)(?=[ -])))*", 'gu')],
    ['adresse', /\b(?:BP|CS)\s?\d{2,6}\b/gu],
    ['autre', new RegExp('(?<![\\p{L}])(?:' + FORMES + '|Ets|[ÉE]tablissements)[ \u00a0]+' + MOT_NOM + '(?:[ \u00a0]+(?:de|du|des|et|&|la|le)?[ \u00a0]?' + MOT_NOM + '){0,3}', 'gu')],
    // « Dupont Zinguerie SARL », « Sous-traitant : Dupont Zinguerie »
    ['autre', new RegExp('(?<!\\p{L})(?!(?:Le|La|Un|Une|Notre|Votre|Porte|Forme|Statut|Société|Entreprise)(?!\\p{L}))' + MOT_NOM + '(?:[ \u00a0]+(?:(?:de|du|des|et|&)[ \u00a0]+)?' + MOT_NOM + '){0,3}(?=[ \u00a0,]+(?:SARL|SASU|EURL|SNC|SCOP|SCIC|EIRL|SAS(?![ \u00a0]+(?:d[’\']|entr)))(?!\\p{L}))', 'gu')],
    ['autre', new RegExp('(?<=(?<!\\p{L})(?:[Ss]ous-?[Tt]raitant|[Cc]o-?[Tt]raitant|[Mm]andataire|[Ff]iliale|[Gg]roupement avec|[Mm]embre du groupe)e?s?[ \u00a0]*(?::|de|du groupe)[ \u00a0]+)' + MOT_NOM + '(?:[ \u00a0]+(?:(?:de|du|des|et|&)[ \u00a0]+)?' + MOT_NOM + '){0,3}', 'gu')],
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
    /(?<![\p{L}\d])[A-Z]{1,3}-[A-Z]{0,2}(?!(?:19|20)\d{2}(?!\d))\d{4,}(?![\p{L}\d])/gu,
  ];
  // Une ligne courte « Prénom NOM » ressemble à une signature : on demande, on ne décide pas.
  const SIGNATURE = /^[ \u00a0\t]*([A-ZÀ-ÖØ-Þ][a-zà-öø-ÿ]{2,}(?:-[A-ZÀ-ÖØ-Þ][a-zà-öø-ÿ]{2,})?[ \u00a0]+[A-ZÀ-ÖØ-Þ][A-ZÀ-ÖØ-Þ'’-]{2,}(?:[ \u00a0]+[A-ZÀ-ÖØ-Þ][A-ZÀ-ÖØ-Þ'’-]{2,})?)[ \u00a0\t]*$/gmu;
  const PAS_UN_NOM = /^(?:Prix|Total|Montant|Devis|Lot|Norme|Tva|Option|Variante|Tranche|Page|Annexe|Classe|Type|Label|Marque|Date|Code|Tuile|Fourniture|Pose|Offre|Dossier|Sous|Taux|Remise|Validité|Référence|Objet)(?![\p{L}])/iu;
  const CIVILITE = new RegExp('(?<!\\p{L})(?:M\\.|Mr|MM\\.|Mme|Mlle|Monsieur|Madame|Messieurs|Mesdames)[ \u00a0]+(' + NOM_LONG + '(?:[ \u00a0]+' + NOM_LONG + '){0,2})', 'gu');
  const CIVILITE_BAS = /(?<!\p{L})(?:monsieur|madame|mr|mme|mlle)[ \u00a0]+(\p{L}[\p{L}'’-]{2,})/giu;
  // Le métier avant le nom (« Chef d'équipe : Paul Durand », « votre interlocuteur sera… ») ou après (« Paul Durand, gérant »).
  const METIER = "(?:co-?)?(?:g[ée]rante?|pr[ée]sidente?|direct(?:eur|rice)|dirigeante?|conduct(?:eur|rice)|chef(?:fe)?|responsable|ing[ée]nieure?|technicien(?:ne)?|artisan|couvreur|charpentier|ma[çc]on|m[ée]treur|m[ée]treuse|commerciale?|assistante?|secr[ée]taire|associ[ée]e?|charg[ée]e?|compagnon|ouvri[èe]re?|apprentie?|architecte|animat(?:eur|rice)|r[ée]f[ée]rente?|interlocut(?:eur|rice)|contact|signataire)";
  const LABELS = new RegExp("(?<!\\p{L})(?:repr[ée]sent[ée]e? par|dirig[ée]e? par|suivie? par|men[ée]e? par|assur[ée]e? par|r[ée]dig[ée]e? par|[ée]tablie? par|sign[ée]e? par|nom(?: et pr[ée]nom)?|pr[ée]nom(?: et nom)?|" + METIER + "(?:[ \u00a0]+(?:de|du|des|d['’]|en|technique|commerciale?|adjointe?)[ \u00a0]*\\p{L}*){0,3})(?:[ \u00a0]+(?:sera|est|:))?[ \u00a0]*:?[ \u00a0]+", 'giu');
  const APRES = new RegExp('^[ \u00a0]*[,(–—:-][ \u00a0]*(?:notre|votre|le|la|son)?[ \u00a0]*' + METIER + '(?!\\p{L})', 'iu');
  const LIEU_AVANT = /(?:rue|avenue|av\.|boulevard|bd|place|chemin|route|impasse|all[ée]e|square|quai|pont|[ée]cole|coll[èe]ge|lyc[ée]e|gymnase|stade|salle|espace|centre|r[ée]sidence|maison|h[ôo]pital|clinique|p[ôo]le|groupe scolaire|cr[èe]che|m[ée]diath[èe]que|biblioth[èe]que|[ée]glise|chapelle|mairie|commune|ville|maternelle|[ée]l[ée]mentaire|primaire|nautique|complexe(?: sportif)?|sportif|multi-?[ \u00a0]?accueil|parking|th[ée][âa]tre|esplanade|rond-point|parc|jardin|piscine|cuisine centrale|restaurant scolaire|saint|sainte|st|ste|march[ée]|marque|type|mod[èe]le|gamme)[ \u00a0-]+(?:(?:de|du|des|la|le)[ \u00a0]+|d['’]|l['’])?$/iu;
  // Un titre n'est pas un nom : « Madame la Directrice », « Responsable Sécurité ».
  const capital = w => /^\p{Lu}/u.test(w), toutCapital = w => w.length > 1 && w === w.toUpperCase() && w !== w.toLowerCase();
  // Nombre à deux décimales, sauf s'il est suivi d'une unité de mesure ; ou nombre suivi de €.
  const PAS_MESURE = "(?!\\s?(?:m|ml|m²|m2|m³|m3|kg|g|t|l|cm|mm|km|h|j|kw|kwh|w|%|ans?|mois|jours?|heures?|semaines?|°|points?|m[èe]tres?|centim[èe]tres?|millim[èe]tres?|kilom[èe]tres?|litres?|tonnes?|kilos?)(?![\\p{L}\\d]))", UNITES = '(?:€|euros?(?!\\p{L})|EUR(?!\\p{L})|k€|K€|M€)';
  const NOMBRE_LETTRES = '(?:zéro|un|une|deux|trois|quatre|cinq|six|sept|huit|neuf|dix|onze|douze|treize|quatorze|quinze|seize|vingts?|trente|quarante|cinquante|soixante|cents?|mille|millions?)';
  const PRIX = [
    /(?<![\d,])\d{1,3}(?:[\s\u00a0\u202f.]?\d{3})*(?:[.,]\d{1,2})?\s?(?:€|euros?\b|EUR\b|k€)(?:\s?(?:HT|TTC))?/giu,
    new RegExp('(?<![\\d,.])\\d{1,3}(?:[ \u00a0\u202f.]?\\d{3})*,\\d{2}(?!\\d|,\\d)' + PAS_MESURE, 'giu'),
    // « 98 450.00 », « € 98 450 », « 98 450 HT », « Total : 98 450 », « neuf mille euros »
    new RegExp('(?<![\\d,.])(?:\\d{1,3}(?:[ \u00a0\u202f,]\\d{3})+|(?!(?:19|20)\\d\\d\\.(?:0\\d|1[0-2]))\\d{3,})\\.\\d{2}(?![\\d.])' + PAS_MESURE, 'giu'),
    /(?:€|(?<!\p{L})EUR)[ \u00a0\u202f]?\d[\d \u00a0\u202f.]*(?:,\d{1,2})?(?!\d)/gu,
    /(?<![\d,.])\d{1,3}(?:[ \u00a0\u202f.]?\d{3})*(?:[.,]\d{1,2})?[ \u00a0]?(?:€[ \u00a0]?)?(?:HT|TTC|H\.T\.?|T\.T\.C\.?|hors[ \u00a0]taxes?)(?!\p{L})/gu,
    new RegExp('(?<!\\p{L})(?:total|montant|prix|forfait|somme|co[ûu]t|tarif|p\\.?u\\.?)[^\\d\\n]{0,30}(\\d{1,3}(?:[ \u00a0\u202f.]\\d{3})+|(?!(?:19|20)\\d\\d(?!\\d))\\d{4,})(?!\\d|[\\d,.]\\d|\\s?(?!hors|euro)\\p{L}{4,})' + PAS_MESURE, 'giu'),
    new RegExp('(?<!\\p{L})' + NOMBRE_LETTRES + '(?:(?:[ \u00a0-]+et)?[ \u00a0-]+' + NOMBRE_LETTRES + ')*[ \u00a0]+euros?(?!\\p{L})(?:[ \u00a0]+(?:et[ \u00a0]+)?' + NOMBRE_LETTRES + '(?:[ \u00a0-]+' + NOMBRE_LETTRES + ')*[ \u00a0]+centimes?)?', 'giu'),
  ];
  const REFERENCES = /(?<![\p{L}])(?:[Mm]airie|[Cc]ommune|[Vv]ille|[Cc]ommunaut[ée] de communes|[Ss]yndicat|[ÉEée]cole|[Cc]oll[èe]ge|[Ll]yc[ée]e|[ÉEée]glise|[Gg]ymnase|EHPAD|[Ee]hpad|[Hh][ôo]pital|[Mm][ée]diath[èe]que|[Ss]alle|[Cc]h[âa]teau|[Cc]r[èe]che|[Rr][ée]sidence|[Ss]tade|MAIRIE|COMMUNE|VILLE|[ÉE]COLE|COLL[ÈE]GE|LYC[ÉE]E|[ÉE]GLISE|GYMNASE|H[ÔO]PITAL|SALLE|CH[ÂA]TEAU|CR[ÈE]CHE|R[ÉE]SIDENCE|STADE)[ \u00a0\t]+(?:(?:de|du|des|d['’]|à|la|le|les|DE|DU|DES|D['’]|LA|LE|LES)[ \u00a0\t]?){0,2}[A-ZÀ-ÖØ-Þ][\p{L}'’-]+(?:[ -](?:sur|sous|le|la|les|en|de|du|des)?[ -]?[A-ZÀ-ÖØ-Þ][\p{L}'’-]+){0,4}/gu;

  function numerosEntreprise(texte) {
    return [...texte.matchAll(/(?<![\d,.])\d{3}[\s.\u00a0]?\d{3}[\s.\u00a0]?\d{3}(?:[\s.\u00a0]?\d{5}|[\s.\u00a0]?\d{3}[\s.\u00a0]?\d{2})?(?![\d,])/gu)].filter(m => {
      const n = m[0].replace(/\D/g, ''), avant = texte.slice(Math.max(0, m.index - 25), m.index);
      return (n.length === 14 || n.length === 9) && (/sire[nt]|rcs|r\.c\.s|n°\s*$/i.test(avant) || luhn(n));
    }).map(m => ({ d: m.index, f: m.index + m[0].length, genre: 'siret' }));
  }
  const SAUT = /^[ \u00a0]{1,3}$/;
  /* RG-79 : les personnes, reconnues par la civilité, le métier ou un prénom de l'Insee. « sur » : à masquer ; sinon l'agent décide. */
  function trouverPersonnes(texte) {
    const r = [], mots = [...texte.matchAll(/\p{L}[\p{L}'’]*(?:-\p{L}[\p{L}'’]*)*/gu)].map(m => ({ t: m[0], d: m.index, f: m.index + m[0].length }));
    const ajouter = (d, f, sur) => { if (f > d) r.push({ d, f, sur }); };
    const colle = (a, b) => a && b && SAUT.test(texte.slice(a.f, b.d));
    for (const m of texte.matchAll(CIVILITE)) { const g = m[1].split(/[ \u00a0]+/); if (/^(?:le|la|les|l['’].*)$/i.test(g[0]) && !toutCapital(g[0]) && (g.length < 2 || (estMot(g[1]) && !toutCapital(g[1])))) continue; const garde = g.findIndex((w, i) => i && !(i === 1 && estPrenom(g[0])) && capital(w) && !toutCapital(w) && estMot(w) && !estPrenom(w)), nom = garde > 0 ? g.slice(0, garde).join(' ') : m[1]; if (g.every(w => estMot(w) && !toutCapital(w) && !estPrenom(w)) && g.length === 1 && /^(?:maire|adjoint|directeur|directrice|pr[ée]sident|pr[ée]sidente|responsable|secr[ée]taire|tr[ée]sorier)/i.test(g[0])) continue; const d = m.index + m[0].length - m[1].length; ajouter(d, d + nom.length, true); }
    for (const m of texte.matchAll(CIVILITE_BAS)) if (!estMot(m[1])) { const d = m.index + m[0].length - m[1].length; ajouter(d, d + m[1].length, true); }
    for (const m of texte.matchAll(LABELS)) {
      const debut = m.index + m[0].length, n = mots.findIndex(x => x.d >= debut); if (n < 0 || mots[n].d - debut > 0 || !capital(mots[n].t) || /^(?:M|Mr|MM|Mme|Mlle|Monsieur|Madame|Messieurs|Mesdames)$/.test(mots[n].t)) continue;
      let k = n; while (k - n < 3 && mots[k + 1] && capital(mots[k + 1].t) && colle(mots[k], mots[k + 1])) k++;
      const g = mots.slice(n, k + 1), connus = g.filter(x => estPrenom(x.t) || !estMot(x.t)); if (!connus.length) continue;
      let fin = k; while (fin > n && estMot(mots[fin].t) && !toutCapital(mots[fin].t) && fin - n >= 2) fin--;
      if (g.length === 1 && FORME.test(mots[n].t)) continue; ajouter(mots[n].d, mots[fin].f, true);
    }
    const lignes = new Set(texte.match(/^[ \t]*[A-Z]\.(?=[ \u00a0])/gmu) || []), enumeration = [...lignes].some(x => /A\./.test(x)) && [...lignes].some(x => /B\./.test(x));
    for (let i = 0; i < mots.length; i++) {
      const w = mots[i], avant = texte.slice(Math.max(0, w.d - 40), w.d), suivant = mots[i + 1], nomCapital = x => x && capital(x.t) && x.t.length > 1 && !FORME.test(x.t);
      if (!capital(w.t) || /^(?:Mme|Mlle|Mr|MM|Monsieur|Madame|Messieurs|Mesdames)$/.test(w.t)) continue;
      // « École Gustave Roch » : tout le nom est celui d'un lieu.
      if (LIEU_AVANT.test(avant)) { while (mots[i + 1] && colle(mots[i], mots[i + 1]) && capital(mots[i + 1].t)) i++; continue; }
      // « P. DURAND », « J.-P. Durand » ; « A. Description » est un titre.
      if (w.t.length === 1 && /^\.(?:-?\p{Lu}\.)?[ \u00a0]{1,2}$/u.test(texte.slice(w.f, (suivant || w).d)) && nomCapital(suivant) && suivant.t.length > 2 && !/[\p{L}\d.]$/u.test(avant)) { const seul = /(?:^|\n)[ \t]*$/.test(avant); if (!(seul && enumeration) && !(estMot(suivant.t) && !toutCapital(suivant.t))) ajouter(w.d, suivant.f, !estMot(suivant.t)); continue; }
      // « Karim Exemple », « Jean de La Tour » : un prénom, puis un nom.
      if (estPrenom(w.t)) {
        let k = i; const particule = /^(?:de|du|des|la|le|van|von|den|der|ben|el|al|d['’].*)$/i;
        while (k - i < 4 && mots[k + 1] && colle(mots[k], mots[k + 1]) && (nomCapital(mots[k + 1]) || (particule.test(mots[k + 1].t) && mots[k + 2] && colle(mots[k + 1], mots[k + 2]) && (capital(mots[k + 2].t) || particule.test(mots[k + 2].t))))) { k++; if (!estPrenom(mots[k].t) && !particule.test(mots[k].t) && !(toutCapital(mots[k].t) && mots[k + 1] && toutCapital(mots[k + 1].t))) break; }
        if (k > i) { const reste = mots.slice(i + 1, k + 1), certain = !estMot(w.t) || reste.some(x => !estMot(x.t) && !estPrenom(x.t)) || APRES.test(texte.slice(mots[k].f, mots[k].f + 40)); if (!(toutCapital(w.t) && estMot(w.t) && reste.every(x => estMot(x.t)))) ajouter(w.d, mots[k].f, certain); i = k; continue; }
      }
      // « Lucas, Enzo et Matteo » : un prénom seul, l'agent décide.
      if (estPrenom(w.t) && !estMot(w.t) && w.t.length > 3) { ajouter(w.d, w.f, false); continue; }
      // « DURAND Paul », « Durand Karim » ; « Avec Karim » n'est pas un nom complet.
      if (suivant && colle(w, suivant) && nomCapital(w) && capital(suivant.t) && estPrenom(suivant.t) && !estPrenom(w.t) && (!estMot(suivant.t) || (toutCapital(w.t) && !toutCapital(suivant.t)))) { if (!estMot(w.t) || (toutCapital(w.t) && !toutCapital(suivant.t))) { ajouter(w.d, suivant.f, !estMot(w.t)); i++; continue; } }
      // Un nom inconnu suivi d'un métier : « Zed Exemple, gérant ».
      if (suivant && colle(w, suivant) && nomCapital(suivant) && !(estMot(w.t) && estMot(suivant.t)) && !FORME.test(w.t) && APRES.test(texte.slice(suivant.f, suivant.f + 40))) { ajouter(w.d, suivant.f, true); i++; }
    }
    return r;
  }
  const FORME = new RegExp('^(?:' + FORMES + '|Ets|Établissements|Entreprise|Société)$', 'u');
  // Une fois un nom complet connu, le nom seul ou le prénom seul désignent la même personne, sur toutes les pages de l'offre.
  function morceauxDeNom(nom) {
    const g = nom.split(/[ \u00a0]+/).filter(w => w.replace(/\P{L}/gu, '').length > 2 && !/^(?:de|du|des|la|le|van|von)$/i.test(w));
    return g.length > 1 ? g : [];
  }
  function chercherPersonnes(texte, noms) {
    const r = [];
    for (const n of new Set(noms)) for (const [v, entier] of [[n, true], ...morceauxDeNom(n).map(x => [x, false])]) {
      const motif = motifNom(v); if (!motif) continue;
      for (const m of plier(texte).matchAll(new RegExp('(?<![\\p{L}\\d])' + motif + '(?![\\p{L}\\d])', 'gu'))) {
        const vu = texte.slice(m.index, m.index + m[0].length), debutPhrase = /(?:^|[.!?:•\n-])\s*$/.test(texte.slice(0, m.index));
        // « Petit » est aussi un mot : il ne désigne la personne qu'avec sa majuscule, hors début de phrase.
        // En début de phrase, on ne sait pas : l'agent décide.
        if (!entier && capital(vu) && estMot(vu) && debutPhrase && !estPrenom(vu)) { r.push({ d: m.index, f: m.index + m[0].length, genre: 'signature' }); continue; }
        if (!entier && (!capital(vu) || (estMot(vu) && (debutPhrase || !toutCapital(vu) && !toutCapital(v) && LIEU_AVANT.test(texte.slice(Math.max(0, m.index - 40), m.index)))))) continue;
        r.push({ d: m.index, f: m.index + m[0].length, genre: 'personne' });
      }
    }
    return r;
  }
  /* RG-79 : ce qu'une page apprend sert à toutes les autres. À calculer sur l'offre entière, avant de repérer page par page. */
  function connus(textes) {
    const personnesConnues = new Set(), autresConnus = new Set();
    for (const t of textes) {
      for (const p of trouverPersonnes(t)) if (p.sur) personnesConnues.add(t.slice(p.d, p.f));
      for (const [genre, re] of SIMPLES) if (genre === 'autre') for (const m of t.matchAll(re)) for (const v of variantes(m[0])) if (v.split(/\s+/).length > 1 || !estMot(v)) autresConnus.add(v);
    }
    return { personnesConnues: [...personnesConnues], autresConnus: [...autresConnus] };
  }
  /* Les mots propres au nom de l'entreprise : « Fictifs » dans « SARL Toits Fictifs ». Un mot ordinaire ne compte pas. */
  const motsPropres = (noms, communs = []) => { const ici = new Set(communs.flatMap(x => simple(x).split(/[^\p{L}\d]+/u))); return noms.flatMap(variantes).flatMap(v => v.split(/[^\p{L}\d]+/u)).filter(w => w.length > 2 && /\p{L}/u.test(w) && !FORME.test(w.toUpperCase()) && !ici.has(simple(w)) && !/^\d/.test(w)); };

  /* Villes citées dans une adresse ou un registre : elles seront masquées partout dans l'offre, même sans code postal. */
  function villesDe(texte) {
    const V = "([A-ZÀ-ÖØ-Þ][\\p{L}'’-]+(?:[ -](?:[A-ZÀ-ÖØ-Þ][\\p{L}'’-]+|sur|sous|le|la|les|en|de|du|des|lès|aux)(?![\\p{L}]))*)", r = new Set();
    for (const re of [new RegExp('(?<!\\d)\\d{5}[ \u00a0]+' + V, 'gu'), new RegExp('(?:RCS|R\\.C\\.S\\.?)(?: de)?[ \u00a0]+' + V, 'gu'), new RegExp('(?<!\\p{L})(?:[Ff]ait|[Ss]igné)[ \u00a0]+[àÀ][ \u00a0]+' + V, 'gu')]) for (const m of String(texte).matchAll(re)) {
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
  function reperer(texte, { noms = [], tousLesNoms = [], personnesConnues = [], autresConnus = [], ajouts = [], lieux = [], communs = [], garder = [], publics = '' } = {}) {
    const t = String(texte || ''), plie = plier(t);
    let p = chercherNoms(plie, noms, 'entreprise');
    p = p.concat(chercherNoms(plie, tousLesNoms.filter(n => !noms.includes(n)).flatMap(variantes), 'autre'), chercherNoms(plie, autresConnus, 'autre').filter(x => capital(t.slice(x.d))));
    p = p.concat(chercherChoix(plie, ajouts), chercherNoms(plie, lieux, 'adresse'));
    for (const w of new Set(motsPropres(noms, communs))) for (const m of plie.matchAll(new RegExp('(?<![\\p{L}\\d])' + echappe(plier(w)) + '(?![\\p{L}\\d])', 'gu'))) if (capital(t.slice(m.index))) { if (!estMot(w)) p.push({ d: m.index, f: m.index + m[0].length, genre: 'entreprise' }); else if (estPrenom(w)) p.push({ d: m.index, f: m.index + m[0].length, genre: 'signature' }); }
    for (const [genre, re] of SIMPLES) for (const m of t.matchAll(re)) p.push({ d: m.index, f: m.index + m[0].length, genre });
    const ici = trouverPersonnes(t);
    p = p.concat(numerosEntreprise(t), ici.map(x => ({ d: x.d, f: x.f, genre: x.sur ? 'personne' : 'signature' })), chercherPersonnes(t, personnesConnues.concat(ici.filter(x => x.sur).map(x => t.slice(x.d, x.f)))));
    for (const re of PRIX) for (const m of t.matchAll(re)) { const x = m[1] || m[0], d = m.index + (m[1] ? m[0].lastIndexOf(m[1]) : 0); p.push({ d, f: d + x.replace(/\s+$/, '').length, genre: 'prix' }); }
    for (const re of PROFILS) for (const m of t.matchAll(re)) { const s = m[0].replace(/[ \u00a0.,:]+$/, ''); if (/\p{L}/u.test(s)) p.push({ d: m.index, f: m.index + s.length, genre: 'profil' }); }
    for (const re of NUMEROS) for (const m of t.matchAll(re)) { const x = m[1] || m[0], d = m.index + m[0].length - x.length; if (!/^(?:19|20)\d{2}(?:-\d{2}-\d{2})?$/.test(x)) p.push({ d, f: d + x.length, genre: 'numero' }); }
    for (const m of t.matchAll(SIGNATURE)) if (!PAS_UN_NOM.test(m[1])) { const d = m.index + m[0].indexOf(m[1]); p.push({ d, f: d + m[1].length, genre: 'signature' }); }
    for (const m of t.matchAll(REFERENCES)) p.push({ d: m.index, f: m.index + m[0].length, genre: 'reference' });
    // Ce que l'acheteur a lui-même publié (lieu, objet, commune) ne désigne aucune entreprise.
    const ignores = garder.map(plier), annonce = ' ' + plier(publics).replace(/[^\p{L}\d]+/gu, ' ') + ' ', publie = x => ['personne', 'signature', 'reference', 'adresse'].includes(x.genre) && annonce.includes(' ' + plier(t.slice(x.d, x.f)).replace(/[^\p{L}\d]+/gu, ' ').trim() + ' ');
    return sansChevauchement(p).map(x => {
      const valeur = t.slice(x.d, x.f);
      return { ...x, valeur, etat: ignores.includes(plier(valeur)) || publie(x) ? 'garde' : x.genre === 'reference' || x.genre === 'signature' ? 'a-decider' : 'masque' };
    });
  }
  /* RG-80 : seconde lecture, indépendante des motifs : les mots à majuscule qui ne sont pas des mots ordinaires. Marques et villes y figurent aussi ; l'agent regarde. */
  function visibles(textesMasques, laisses = []) {
    const n = new Map(), oui = new Set(laisses.map(plier));
    for (const t of textesMasques) for (const m of String(t).replace(/\[[^\]\n]{3,60}\]/g, c => ' '.repeat(c.length)).matchAll(/(?<![\p{L}\d.@/-])\p{Lu}[\p{L}'’]*(?:-\p{L}[\p{L}'’]*)*(?![\d@])/gu)) {
      const w = m[0].replace(/^(?:[LDNSJMC]|Qu)['’](?=\p{Lu})/u, ''); if (w.length < 3 || (toutCapital(w) && w.length < 5) || estMot(w) || oui.has(plier(w))) continue;
      const k = plier(w); n.set(k, { mot: (n.get(k) || { mot: w }).mot, fois: (n.get(k) || { fois: 0 }).fois + 1 });
    }
    return [...n.values()].sort((a, b) => b.fois - a.fois || a.mot.localeCompare(b.mot, 'fr'));
  }
  /* Le nom que l'offre donne d'elle-même : proposé quand celui du fichier n'y figure pas. */
  function nomsProbables(textes) {
    const n = new Map(), noter = x => { const v = x.replace(/\s+/g, ' ').replace(/[\s,.;:—–-]+$/, '').trim(); if (v.replace(/[^\p{L}]/gu, '').length > 2) n.set(v, (n.get(v) || 0) + 1); };
    for (const t of textes) {
      for (const m of t.matchAll(/(?:raison sociale|d[ée]nomination(?: sociale)?|nom commercial|nom de l['’]entreprise)[ \u00a0]*:?[ \u00a0]*([^\n,;|]{3,60})/giu)) noter(m[1]);
      for (const [genre, re] of SIMPLES) if (genre === 'autre') for (const m of t.matchAll(re)) if (!/(?:[Tt]raitant|[Mm]andataire|[Gg]roupe)[^\n]{0,12}$/.test(t.slice(0, m.index)) && !m[0].split(/[ \u00a0]+/).every(w => estMot(w) && !toutCapital(w) && !FORME.test(w))) noter(m[0]);
    }
    return [...n].sort((a, b) => b[1] - a[1]).map(x => x[0]).slice(0, 3);
  }

  /* Table de correspondance : une même valeur reçoit toujours le même code. Un code donné ne change jamais de sens : la table s'allonge, elle ne se refait pas (RG-82). */
  function nouvelleTable() { return { parValeur: new Map(), parCode: new Map(), compteurs: {} }; }
  const enMots = v => plier(v).split(/[^\p{L}\d]+/u).filter(x => x && !/^(?:de|du|des|la|le|van|von|d)$/.test(x));
  // « Mme EXEMPLE », « J. EXEMPLE » et « Jeanne EXEMPLE » désignent la même personne ; « Paul » et « Marie EXEMPLE » non.
  const memeMot = (x, y) => x === y || (x.length === 1 && y.startsWith(x)) || (y.length === 1 && x.startsWith(y));
  const memePersonne = (a, b) => { const x = enMots(a), y = enMots(b), [c, l] = x.length <= y.length ? [x, y] : [y, x]; return c.some(w => w.length > 1) && c.every(w => l.some(z => memeMot(w, z))); };
  function codePour(table, codeEntreprise, genre, valeur) {
    if (genre === 'entreprise') { const c = '[Entreprise ' + codeEntreprise + ']'; if (!table.parCode.has(c)) table.parCode.set(c, valeur); return c; }
    const noyau = genre === 'autre' ? variantes(valeur).pop() || valeur : valeur, cle = codeEntreprise + '|' + genre + '|' + plier(noyau).replace(/[\s.\-]+/g, '');
    if (table.parValeur.has(cle)) { const c = table.parValeur.get(cle); if (genre === 'autre' && valeur.length > (table.parCode.get(c) || '').length) table.parCode.set(c, valeur); return c; }
    if (genre === 'personne') for (const [k, c] of table.parValeur) if (k.startsWith(codeEntreprise + '|personne|') && memePersonne(table.parCode.get(c), valeur)) {
      table.parValeur.set(cle, c); if (enMots(valeur).join('').length > enMots(table.parCode.get(c)).join('').length) table.parCode.set(c, valeur); return c;
    }
    const base = codeEntreprise + '-' + GENRES[genre], n = (table.compteurs[base] = (table.compteurs[base] || 0) + 1);
    const c = '[' + GENRES[genre] + ' ' + codeEntreprise + n + ']';
    table.parValeur.set(cle, c); table.parCode.set(c, valeur);
    return c;
  }
  const versFichier = t => ({ valeurs: [...t.parValeur], codes: [...t.parCode], compteurs: { ...t.compteurs } });
  function depuisFichier(x) {
    const t = nouvelleTable(), paires = l => (Array.isArray(l) ? l.filter(p => Array.isArray(p) && p.length === 2).map(p => p.map(String)) : []);
    if (!x || typeof x !== 'object') return t;
    for (const [k, v] of paires(x.valeurs)) t.parValeur.set(k, v); for (const [k, v] of paires(x.codes)) t.parCode.set(k, v);
    for (const [k, v] of Object.entries(x.compteurs || {})) if (Number.isInteger(v) && v >= 0) t.compteurs[k] = v;
    return t;
  }
  // Le texte masqué, morceau par morceau, avec la place de chacun dans l'original.
  function decouper(texte, passages, table, codeEntreprise) {
    const r = []; let i = 0, n = 0;
    const poser = (d, f, x, code) => { if (f > d || x) r.push({ d, f, md: n, mf: n + x.length, x, code }); n += x.length; };
    for (const p of passages) if (p.etat === 'masque') { poser(i, p.d, texte.slice(i, p.d), false); poser(p.d, p.f, codePour(table, codeEntreprise, p.genre, p.valeur), true); i = p.f; }
    poser(i, texte.length, texte.slice(i), false); return r;
  }
  const masquer = (texte, passages, table, codeEntreprise) => decouper(texte, passages, table, codeEntreprise).map(x => x.x).join('');
  // Où se trouve ce passage ? Seuls les mots comptent, entiers et dans l'ordre : « 5 jours » n'est pas dans « 15 jours ».
  function situer(texte, passage) {
    const mots = plier(passage).split(/[^\p{L}\d]+/u).filter(Boolean).map(echappe); if (!mots.length) return null;
    const m = new RegExp('(?<![\\p{L}\\d])' + mots.join('[^\\p{L}\\d]+') + '(?![\\p{L}\\d])', 'u').exec(plier(texte)); return m ? { d: m.index, f: m.index + m[0].length } : null;
  }
  /* RG-82 : le passage tel qu'il est écrit dans l'offre, retrouvé par sa place et non par ses codes. */
  function original(texte, passages, table, codeEntreprise, place) {
    const s = decouper(texte, passages, table, codeEntreprise), a = s.find(x => place.d < x.mf), b = [...s].reverse().find(x => place.f > x.md); if (!a || !b) return '';
    return texte.slice(a.code ? a.d : a.d + place.d - a.md, b.code ? b.f : b.d + place.f - b.md);
  }
  /* RG-82 : remettre les vrais noms. Une IA abîme parfois les codes : crochets perdus, espace ajouté, accent oublié. Un code inconnu est signalé, jamais deviné. */
  const PAR_GENRE = new Map(Object.values(GENRES).map(g => [simple(g).replace(/[^a-z]+/g, ' '), g]));
  const LIBELLES = Object.values(GENRES).map(g => [...plier(g)].map(c => (/[a-z]/.test(c) ? { a: '[aàâ]', e: '[eéèê]', i: '[iîï]', o: '[oô]', u: '[uùû]', c: '[cç]' }[c] || c : '[^\\p{L}\\d]')).join('')).sort((a, b) => b.length - a.length).join('|');
  const CODE = new RegExp('(\\\\?\\[|\\()?[ \u00a0]*(?<!\\p{L})(' + LIBELLES + ')[ \u00a0]*[-_ \u00a0]?[ \u00a0]*([A-Za-z]{1,2})[ \u00a0]?(\\d{1,4})?(?![\\p{L}\\d])[ \u00a0]*(\\\\?\\]|\\))?', 'giu');
  function remettre(texte, table) {
    const t = String(texte == null ? '' : texte), morceaux = [], inconnus = new Set(); let i = 0, n = 0;
    for (const m of t.matchAll(CODE)) {
      const [tout, avant, libelle, lettres, numero, apres] = m, genre = PAR_GENRE.get(simple(libelle).replace(/[^a-z]+/g, ' ')), crochets = /\[/.test(avant || ''), entreprise = genre === GENRES.entreprise;
      // Sans crochets, il faut le code exact : « l'entreprise a fini » et « ENTREPRISE A » en titre ne sont pas des codes.
      if (!genre || (entreprise ? numero : !numero) || (!crochets && (lettres !== lettres.toUpperCase() || libelle === libelle.toUpperCase()))) continue;
      const c = '[' + genre + ' ' + lettres.toUpperCase() + (numero || '') + ']', connu = table.parCode.get(c);
      if (connu == null) { if (crochets) inconnus.add(c); continue; }
      const debut = m.index + tout.search(crochets ? /\\?\[/ : /\p{L}/u), g = crochets && !/\]/.test(apres || '') ? tout.trimEnd().length : crochets ? tout.length : tout.replace(/[ \u00a0]*(?:\\?\]|\))?$/, '').length;
      // « L'[Entreprise A] » devient « L'entreprise SARL Toits », et non « L'SARL Toits ».
      const elision = entreprise && /(?<!\p{L})[ld]['’]$/iu.test(t.slice(Math.max(0, debut - 3), debut)) && !/^[aeiouyhàâéèêëîïôöùûü]/i.test(connu);
      morceaux.push({ x: t.slice(i, debut) + (elision ? 'entreprise ' : '') }, { x: connu, code: c }); i = m.index + g; n++;
    }
    morceaux.push({ x: t.slice(i) }); return { texte: morceaux.map(x => x.x).join(''), morceaux: morceaux.filter(x => x.x), remis: n, inconnus: [...inconnus] };
  }
  const retablir = (texte, table) => remettre(texte, table).texte;
  // Toutes les offres d'un coup : la lettre de l'entreprise est dans chaque code, donc rien ne se mélange.
  function tableCommune(entreprises, nomDe) {
    const t = nouvelleTable(); for (const e of entreprises) { if (e.table) for (const [c, v] of e.table.parCode) t.parCode.set(c, v); t.parCode.set('[Entreprise ' + e.code + ']', nomDe(e)); } return t;
  }

  // RG-08, RG-09 : seconde lecture du texte masqué. Ce qui reste empêche la sortie du dossier.
  function resteAMasquer(texteMasque, contexte, passagesGardes) {
    const nu = texteMasque.replace(/\[[^\]\n]{3,60}\]/g, c => '¤'.repeat(c.length));
    const gardes = (passagesGardes || []).map(p => plier(p.valeur));
    return reperer(nu, contexte).filter(p => p.genre !== 'reference' && p.genre !== 'signature' && !gardes.includes(plier(p.valeur)));
  }
  const api = { GENRES, plier, compterChoix: (texte, mot) => chercherChoix(plier(texte), [mot]).length, code, variantes, villesDe, connus, reperer, visibles, nomsProbables, estMot, estPrenom, sansChevauchement, nouvelleTable, versFichier, depuisFichier, masquer, situer, original, remettre, retablir, tableCommune, resteAMasquer, luhn };
  racine.AJ = Object.assign(racine.AJ || {}, { masquage: api });
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);

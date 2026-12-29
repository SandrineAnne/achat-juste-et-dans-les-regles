/* Achat juste — une phrase suffit pour commencer (RG-73 à RG-75).
   Lit une phrase écrite avec des mots ordinaires et range ce qu'elle dit : l'objet, le type d'achat, le montant, le lieu, la date.
   Sans IA : des listes de mots, écrites ici. Ce qui n'est pas dans la phrase n'est jamais supposé ; ce qui est compris est montré et se retire. */
(function (racine) {
  'use strict';
  const nodeReq = typeof require === 'function' && typeof module !== 'undefined';
  const S = nodeReq ? require('./situations.js') : racine.AJ.situations;
  // Même longueur que la phrase d'origine : un mot trouvé dans le texte plié se retrouve à la même place dans le texte écrit.
  const plie = t => [...String(t || '')].map(c => { const x = c.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase(); return c === '’' ? '\'' : /[\u00a0\u202f\t\n]/.test(c) ? ' ' : x.length === 1 ? x : c === 'œ' ? 'e' : ' '; }).join('');
  const mot = s => new RegExp('(?:^|[^a-z])(?:' + s + ')(?![a-z])'), debut = s => new RegExp('(?:^|[^a-z])(?:' + s + ')');

  // Le premier mot reconnu décide : « peinture de la cantine » est une peinture, « repas de la cantine » est un repas.
  const FAMILLES = [
    ['menage', debut('menage|nettoy|lavage des vitres|vitrerie|proprete|entretien des locaux|entretien (?:de la|du|des) (?:mairie|ecole|salle|batiment|gymnase|vestiaire)')],
    ['espacesverts', debut('tonte|tondre|pelouse|gazon|haies?(?![a-z])|elag|abattage|abattre|arbres?(?![a-z])|espaces? verts?|fleur|desherb|debroussaill|tailler les|entretien du (?:cimetiere|stade|parc)')],
    ['cantine', debut('repas|restauration (?:scolaire|collective)|cantine|traiteur|gouters?(?![a-z])|denrees')],
    ['etude', debut('controles? techniques?(?![a-z])(?!.{0,60}(?:vehicule|voiture|camion|fourgon|utilitaire|tracteur|remorque|bus(?![a-z])|autocar|poids lourd|ascenseur|engins?(?![a-z])))|controleurs? techniques?(?![a-z])|bureaux? de controle|etudes?(?![a-z])|diagnostic|audit|assistance|schema directeur|plan local|geometre|programmiste|releve topographique')],
    ['voirie', debut('rues?(?![a-z])|routes?(?![a-z])|chaussee|trottoir|voirie|goudron|enrobe|bitum|nids?[ -]de[ -]poule|parking|rond[ -]point|assainissement|egout|canalisation|eclairage public|lampadaire|chemins?(?![a-z])|carrefour|place du|ralentisseur|dos d.ane|reseau|curage|fosses?(?![a-z])|marquage|peinture routiere|traversee|signalisation|bornes?(?![a-z])|plaques? de rue|cour(?:s de|)(?= d)|enfouissement|reverbere')],
    ['fournitures', debut('chaises?|tables?(?![a-z])|mobilier|meubles?|bureaux|armoire|ordinateur|informatique|imprimante|photocopieur|copieur|tablettes?|videoprojecteur|tondeuse|tracteur|camion|vehicule|voiture|utilitaire|fourgon|velos?(?![a-z])|outillage|papier|livres?(?![a-z])|jeux?(?![a-z])|manuels|fournitures|vetement|gants|chaussures|barnum|podium|echafaudage|produits|fioul|carburant|granules|defibrillateur|panneaux? (?!photo)|illuminations|guirlande|drapeau|barnum|tente|remorque|balayeuse|debroussailleuse|materiel|materiels|refrigerateur|lave|four(?![a-z])|vaisselle|appareil|machines?|videosurveillance|videoprotection|cameras?(?![a-z])|decorations?|sel de deneigement|signaletique|plaques?(?![a-z])|columbarium|photocopieuse|serveur|instruments?')],
    ['batiment', debut('toit|tuiles?|charpente|couverture|facade|peinture|repein|peindre|fenetre|menuiserie|portes?(?![a-z])|chaudiere|chauffage|isol|electricite|plomberie|sanitaire|toilettes|wc(?![a-z])|maconnerie|mur(?:s|et)?(?![a-z])|carrelage|sols?(?![a-z])|plafond|preau|vestiaire|ascenseur|gouttiere|volets?|cloture|grillage|escalier|douches?|clocher|vitrail|vitraux|panneaux? photo|climatisation|ventilation|pompe a chaleur|renov|agrandi|extension|constru|demol|rehabilit|batiment|ravalement|etancheite|accessibilite|rampe|mise aux normes|horloge|cloches?(?![a-z])|fuite|infiltration|salles? de bains?|travaux dans')],
    ['autre', debut('assurances?(?![a-z])|transport|navette|autocar|bus(?![a-z])|telephon|internet|maintenance|gardiennage|formation|spectacle|feu d.artifice|site web|logiciel|abonnement|collecte|location|animation|concert|impression|bulletin municipal|fourriere|deneigement|hebergement|menages? spectacle|capture|sonorisation|securite|surveillance')],
  ];
  const NOMS = { menage: 'du ménage', espacesverts: 'des espaces verts', cantine: 'des repas', etude: 'une étude ou un conseil', voirie: 'de la voirie', fournitures: 'des fournitures', batiment: 'des travaux sur un bâtiment', autre: 'un service' };
  const NATURES = { menage: 'services', espacesverts: 'services', cantine: 'services', etude: 'services', voirie: 'travaux', fournitures: 'fournitures', batiment: 'travaux', autre: 'services' };
  // L'infinitif devient le nom qu'on lit en tête d'un document : « refaire le toit » → « Réfection du toit ».
  const VERBES = { refaire: 'Réfection', renover: 'Rénovation', rehabiliter: 'Réhabilitation', remplacer: 'Remplacement', changer: 'Remplacement', acheter: 'Achat', commander: 'Achat', louer: 'Location', reparer: 'Réparation', nettoyer: 'Nettoyage', entretenir: 'Entretien', tondre: 'Tonte', repeindre: 'Peinture', peindre: 'Peinture', construire: 'Construction', installer: 'Installation', poser: 'Pose', isoler: 'Isolation', goudronner: 'Goudronnage', amenager: 'Aménagement', creer: 'Création', agrandir: 'Agrandissement', demolir: 'Démolition', elaguer: 'Élagage', abattre: 'Abattage', livrer: 'Livraison', organiser: 'Organisation', renouveler: 'Renouvellement' };
  const PRENEUR = "(?:(?:bonjour|bonsoir|alors|voila|donc|et)(?![a-z])|pour (?=[a-z]+er )|[,. ])*(?:(?:il (?:nous )?faut|il faudrait|on (?:doit|veut|voudrait|souhaite|va|a besoin (?:de|d')|cherche(?: a)?|aimerait)|nous (?:devons|voulons|voudrions|souhaitons|allons|avons besoin (?:de|d')|cherchons(?: a)?|aimerions)|je (?:dois|veux|voudrais|souhaite|vais|cherche(?: a)?)|j'(?:ai besoin (?:de|d')|aimerais)|la (?:commune|mairie) (?:doit|veut|souhaite|va)|besoin (?:de|d')|faire (?=une? |des |le |la |l'))[ ]*)?";
  const MOIS = ['janvier', 'fevrier', 'mars', 'avril', 'mai', 'juin', 'juillet', 'aout', 'septembre', 'octobre', 'novembre', 'decembre'], MOIS_FR = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
  const LIEUX = [['ecole(?: (?:maternelle|elementaire|primaire))?', 1], ['creche', 1], ['mairie', 1], ['salle des fetes', 1], ['salle polyvalente', 1], ['salle communale', 1], ['gymnase', 1], ['mediatheque', 1], ['bibliotheque', 1], ['eglise', 1], ['cantine', 1], ['maison de sante', 1], ['foyer(?: rural)?', 1], ['stade', 0], ['cimetiere', 0], ['parc', 0], ['ateliers? municipa(?:l|ux)', 0], ['presbytere', 0], ['camping', 0], ['piscine', 1]];
  const PUBLIC_OUVERT = new Set(LIEUX.filter(x => x[1]).map(x => x[0]));

  /* Les montants en euros. « 45 k€ », « 45 mille euros », « 1,2 million d'euros », « entre 40 000 et 50 000 € » (le plus haut est retenu). */
  function montants(p) {
    const r = [], N = '(\\d{1,3}(?:[ .]\\d{3})+|\\d+)(?:,(\\d{1,2}))?';
    for (const m of p.matchAll(new RegExp(N + ' ?(millions?|mille|k|m)? ?(?:d\'|de )?(€|euros?(?![a-z])|eur(?![a-z]))|' + N + ' ?k(?![a-z€])', 'g'))) {
      const entier = m[1] || m[5], n = Number(entier.replace(/[ .]/g, '') + '.' + (m[2] || m[6] || '0')) * ({ mille: 1e3, k: 1e3, m: 1e6, million: 1e6, millions: 1e6 }[m[5] ? 'k' : m[3]] || 1); if (n > 0 && n < 1e9) r.push({ n: Math.round(n), i: m.index, f: m.index + m[0].length });
    }
    if (!r.length) { const m = p.match(new RegExp('(?:environ|budget (?:de|d\'environ)|autour de|a peu pres|dans les|coute|estime a|montant de) ' + N + '(?! ?(?:m2|m²|metres?|ans?|mois|jours?|semaines?|habitants?|eleves|enfants|repas|chaises|tables|personnes|exemplaires|km|h(?![a-z])))')); if (m) { const n = Number(m[1].replace(/[ .]/g, '')); if (n >= 500 && !(n > 1990 && n < 2100)) r.push({ n, i: m.index, f: m.index + m[0].length, sansUnite: true }); } }
    // Un nombre écrit à la fin, avec ses milliers séparés, est un prix : « réfection du chemin 80 000 ».
    if (!r.length) { const m = p.match(/(?:^|[ ,:])(\d{1,3}(?: \d{3})+)[ .]*$/); if (m && /[a-z]{3}/.test(p)) r.push({ n: Number(m[1].replace(/ /g, '')), i: m.index, f: p.length, sansUnite: true }); }
    return r;
  }
  function echeance(p, jour) {
    const annee = Number(jour.slice(0, 4)), iso = (a, m, j) => a + '-' + String(m).padStart(2, '0') + '-' + String(j).padStart(2, '0'), suivant = (m, j) => (iso(annee, m, j) > jour ? iso(annee, m, j) : iso(annee + 1, m, j));
    let x = p.match(new RegExp('(?:avant|pour|d\'ici(?: a)?|des)(?: le| la| debut| fin)? (?:(\\d{1,2})(?:er)? )?(' + MOIS.join('|') + ')(?: (20\\d\\d))?'));
    if (x) { const m = MOIS.indexOf(x[2]) + 1, j = x[1] ? Number(x[1]) : 1; if (j < 1 || j > new Date(Date.UTC(2027, m, 0)).getUTCDate()) return null; const d = x[3] ? iso(Number(x[3]), m, j) : suivant(m, j); return d > jour ? { date: d, i: x.index, f: x.index + x[0].length } : null; }
    x = p.match(/(?:avant|pour|a) la rentree(?: scolaire)?(?: (20\d\d))?/); if (x) { const d = x[1] ? iso(Number(x[1]), 9, 1) : suivant(9, 1); return d > jour ? { date: d, i: x.index, f: x.index + x[0].length } : null; }
    return null;
  }
  const majuscule = t => t.charAt(0).toUpperCase() + t.slice(1);
  const enFrancais = d => { const [a, m, j] = d.split('-').map(Number); return (j === 1 ? '1er' : j) + ' ' + MOIS_FR[m - 1] + ' ' + a; };
  // « de le » → « du ». Les autres mots restent tels qu'ils ont été écrits.
  function relier(nom, suite) {
    let s = suite.trim(); const p = plie(s);
    if (/^les /.test(p)) return nom + ' des' + s.slice(3); if (/^le /.test(p)) return nom + ' du' + s.slice(2); if (/^des /.test(p)) { s = s.slice(4); return nom + (/^[aeiouyh]/.test(plie(s)) ? ' d’' : ' de ') + s; }
    if (/^(?:un|une) /.test(p)) return nom + ' d’' + s; if (/^(?:de |d'|du )/.test(p)) return nom + ' ' + s; return nom + (/^(?:[aeiouy]|h(?!a))/.test(p) ? ' d’' : ' de ') + s;
  }
  function objetDe(phrase, trous) {
    let t = [...phrase]; for (const [i, f] of trous) for (let k = i; k < f; k++) t[k] = '\u0001'; t = t.join('');
    t = t.replace(/(?:[ ,;:.(-]|\b(?:environ|pour|budget|autour|à peu près|a peu pres|dans les|un|de|d['’]|entre|et|soit|coût|cout|estimé à|hors taxes?|HT|TTC|le|la|au|prix|montant|total)\b)*\u0001+(?:[ ,;:.)]|\b(?:environ|hors taxes?|HT|TTC|max(?:imum)?|à peu près|de budget)(?![\p{L}]))*/giu, ' ').replace(/\s+/g, ' ').trim().replace(/(?:[ ,;:.!?]+|\s(?:à|a|de|du|pour|et|avec|en|d['’]))+$/iu, '');
    t = t.slice((plie(t).match(new RegExp('^' + PRENEUR)) || [''])[0].length).trim();
    const v = plie(t).match(/^([a-z]+) (?=.)/), nom = v && VERBES[v[1]]; return majuscule(nom ? relier(nom, t.slice(v[0].length)) : t).slice(0, 140);
  }

  const RATE = /(?:^|[^a-z])(?:ne|n'|pas|plus|aucune?|sans|retard|erreur|fausse?|conteste|litige|panne|defauts?|malfacons?|mal(?![a-z])|abim|degats?|disparu|injoignable|termine en|se termine|expire|problemes?|faillite|liquidation|redressement|refuse|trop|abandonn|fissure|conflit|bloque|casse|annul|resili|suspen|infructueu|reclame|penalites?|inconnu|surpris|oublie|avenant|supplement|en plus)/, ACTEURS = /(?:^|[^a-z])(?:entreprises?|titulaire|fournisseur|artisan|prestataire|sous[ -]traitant|candidats?|factures?|offres?|devis|chantier|contrat|marche|elue?|maire|conseiller|livraison|decompte|garantie|reception|reponses?|macon|peintre|electricien|plombier|couvreur|paysagiste|chauffagiste|menuisier|societe|livreur)(?![a-z])/;
  /* Que dit la phrase ? genre : « achat », « probleme », « offres », « suivi », ou vide si rien n'est reconnu. */
  function comprendre(phrase, jour) {
    const brut = String(phrase || '').slice(0, 400), p = plie(brut), r = { genre: '', compris: [] }; if (p.replace(/[^a-z]/g, '').length < 3) return r;
    const verbe = new RegExp('^' + PRENEUR + '(?:' + Object.keys(VERBES).join('|') + ')(?![a-z])').test(p), euros = montants(p), famille = FAMILLES.map(([k, re]) => { const m = p.match(re); return m && [m.index, k]; }).filter(Boolean).sort((x, y) => x[0] - y[0])[0];
    const situations = S.classer(brut), forte = situations[0] && situations[0][0] >= 3 ? situations[0] : null, acteur = ACTEURS.test(p), rate = RATE.test(p);
    const recu = /(?:recu|recois|recevons|arrive|comparer|depouiller|analyser|ouvrir)[a-z]* .{0,40}(?:offres|devis|reponses|propositions)(?![a-z])/.test(p);
    if (!verbe && recu && !rate) return { ...r, genre: 'offres' };
    if (!verbe && (acteur || /travaux/.test(p)) && !rate && !euros.length) {
      const e = /(?:payer|regler|reglement|paiement).{0,30}facture|facture.{0,30}(?:a payer|a regler|recue)/.test(p) ? 3 : /(?:reception|recevoir|receptionner).{0,30}(?:travaux|chantier)|(?:travaux|chantier).{0,20}(?:finis?|termines?|acheves?)/.test(p) ? 2 : /garantie/.test(p) ? 4 : /(?:contrat|marche|devis).{0,20}(?:signe|notifie)|(?:signe|notifie).{0,20}(?:contrat|marche)/.test(p) ? 0 : null; if (e != null) return { ...r, genre: 'suivi', etape: e };
    }
    if (!verbe && acteur && rate && !forte && situations[0] && situations[0][0] === 2) return { ...r, genre: 'probleme', situations: situations.slice(0, 3).map(x => x[1].id) };
    if (!verbe && forte && ((acteur && rate) || (forte[0] >= 5 && !euros.length) || (acteur && forte[0] >= 4 && !euros.length))) return { ...r, genre: 'probleme', situations: situations.slice(0, 3).map(x => x[1].id) };
    if (verbe && !famille && !euros.length && forte && !new RegExp('^' + PRENEUR + '[a-z]+ (?:le|la|les|un|une|des|du|de|notre|nos|\\d|l\'|d\')').test(p)) return { ...r, genre: 'probleme', situations: situations.slice(0, 3).map(x => x[1].id) };
    if (!verbe && !famille && !euros.length) return forte ? { ...r, genre: 'probleme', situations: situations.slice(0, 3).map(x => x[1].id), incertain: true } : r;

    const x = { ...r, genre: 'achat' }, trous = euros.map(e => [e.i, e.f]);
    if (famille) { x.famille = famille[1]; x.nature = (/(?:^|[^a-z])(?:maintenance|entretien|entretenir|verification|controles? techniques?)(?![a-z])/.test(p) && ['batiment', 'fournitures', 'voirie'].includes(x.famille)) || (/(?:^|[^a-z])repar/.test(p) && x.famille === 'fournitures') ? 'services' : NATURES[x.famille]; if (x.nature === 'services' && NATURES[x.famille] !== 'services') x.famille = 'autre'; }
    if (x.famille === 'autre' && /(?:^|[^a-z])(?:location|louer|logiciel|abonnement)/.test(p)) delete x.nature; // louer un objet est une fourniture, louer avec chauffeur est un service : l'agent le dit
    if (/(?:^|[^a-z])(?:achat|acheter|acquerir|acquisition)[a-z ]{0,14}(?:terrain|maison|immeuble|batiment|appartement|parcelle)/.test(p)) x.horsPerimetre = 'terrain';
    const moeuvre = p.match(debut('maitrise d.oeuvre|maitrise d.\\s?uvre|architecte|maitre d.oeuvre')); if (moeuvre) { x.horsPerimetre = 'moe'; }
    for (const m of p.matchAll(/entre \d[\d .]*(?:€|euros?|k)? et /g)) trous.push([m.index, m.index + m[0].length]);
    const parAn = p.match(/par an(?:nee)?|chaque annee|annuel(?:le)?s?|\/ ?an(?![a-z])/), duree = p.match(/(?:pendant|sur|durant|pour)? ?(\d{1,2}|un|deux|trois|quatre|cinq) ans(?![a-z])/);
    if (parAn) trous.push([parAn.index, parAn.index + parAn[0].length]); const ans = duree ? Number(duree[1]) || { un: 1, deux: 2, trois: 3, quatre: 4, cinq: 5 }[duree[1]] : 0; if (duree && (parAn || /(?:pendant|sur|durant)/.test(duree[0]))) trous.push([duree.index, duree.index + duree[0].length]);
    if (euros.length) { const n = Math.max(...euros.map(e => e.n)), suite = p.slice(euros[euros.length - 1].f, euros[euros.length - 1].f + 14); x.ttc = /^ ?(?:ttc|toutes taxes)/.test(suite); x.fourchette = euros.length > 1 || /entre \d[\d .]*(?:€|euros?|k)? et /.test(p); if (x.ttc) x.montantTtc = n; else if (parAn) { x.annuel = n; if (ans) { x.annees = ans; x.montant = n * ans; } } else x.montant = n; }
    const e = echeance(p, jour); if (e) { x.objectif = e.date; trous.push([e.i, e.f]); }
    const lieu = LIEUX.map(([l, ouvert]) => { const m = p.match(new RegExp('(?:^|[^a-z])(' + l + ')(?![a-z])')); return m && { i: m.index + m[0].length - m[1].length, l: m[1].length, ouvert }; }).filter(Boolean).sort((a, b) => a.i - b.i)[0];
    if (lieu && !(x.famille === 'cantine' && p.slice(lieu.i, lieu.i + 7) === 'cantine')) { const nom = brut.slice(lieu.i + lieu.l).match(/^(?: (?:de |du |des |d['’])?\p{Lu}[\p{L}'’-]+)+/u); x.lieu = majuscule(brut.slice(lieu.i, lieu.i + lieu.l) + (nom ? nom[0] : '')); if (lieu.ouvert && x.nature === 'travaux') x.public = 'oui'; }
    if (x.nature === 'fournitures') { const q = p.match(/(?:^| )(\d{1,3}(?: \d{3})+|\d{1,5}) ([a-z]{4,})/); if (q && !euros.some(m => q.index + 1 >= m.i && q.index < m.f) && !/^(?:euros?|ans?|mois|jours|semaines|metres|mille|millions?)$/.test(q[2]) && !MOIS.includes(q[2])) { const i = q.index + q[0].length - q[2].length; x.quantite = { designation: majuscule(brut.slice(i, i + q[2].length)), unite: 'unité', quantite: q[1].replace(/ /g, '') }; } }
    if (forte && (rate || /fuit|fuite|infiltration/.test(p))) x.aussi = /fuit|infiltration/.test(p) ? 'defaut' : forte[1].id;
    x.objet = objetDe(brut, trous.sort((a, b) => a[0] - b[0])); if (x.objet.replace(/[^\p{L}]/gu, '').length < 3) delete x.objet;
    return x;
  }
  const api = { comprendre, enFrancais, NOMS };
  racine.AJ = Object.assign(racine.AJ || {}, { phrase: api });
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);

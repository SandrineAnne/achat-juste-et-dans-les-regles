/* Achat juste — peut-on se le permettre ? (RG-87 à RG-92). Cœur pur.
   Les comptes viennent de l'OFGL (budget principal) ou de ce que l'agent saisit. L'outil montre des ordres de grandeur ; il ne dit jamais oui ou non. */
(function (racine) {
  'use strict';
  const nodeReq = typeof require === 'function' && typeof module !== 'undefined';
  const T = nodeReq ? require('./trames.js') : racine.AJ.trames, G = nodeReq ? require('./regles.js') : racine.AJ.regles, R = nodeReq ? require('./referentiels.js') : racine.AJ.ref;
  const nb = x => { const n = Number(x); return Number.isFinite(n) ? n : 0; }, dit = x => x !== '' && x != null, arrondi = n => Math.round(n * 100) / 100;

  /* RG-89 : le taux du FCTVA baisse avec la loi de finances pour 2027, publiée le 31 décembre 2026 (loi n° 2026-1330, article 107 ; mesure maintenue par le Conseil constitutionnel, décision 2026-919 DC). L'outil compte au plus bas tant que l'arrêté qui fixe les dépenses gardées à 16,404 % n'est pas publié.
     Valable jusqu'au 2027-03-31 : à relire dès la publication de l'arrêté (docs/mise-a-jour.md). */
  const FCTVA_2027 = { taux: 11.404, article: 'article 107', publie: '2026-12-31', lu: '2026-12-31', revoir: '2027-03-31', lien: 'https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000055398620' }; // nodate : loi publiée, datée
  const tauxFctva = f => (f.sorte === 'courant' || f.fctva === 'aucun' ? 0 : f.fctva === 'plein' ? G.n('fctva') : FCTVA_2027.taux);

  const CLES = ['cout', 'tva', 'sorte', 'fctva', 'emprunt', 'taux', 'duree', 'entretien', 'personnel', 'economies', 'avant', 'saisis', 'recettes', 'epargne', 'rembourse', 'dette', 'reserves', 'equipement', 'deliberer'];
  const COMPTES = ['recettes', 'epargne', 'rembourse', 'dette', 'reserves', 'equipement'];
  // Une dépense courante chaque année, ou un bien qui dure : proposition d'après la famille, à changer si besoin.
  const sorteProposee = a => (a.nature === 'travaux' ? 'durable' : ['menage', 'cantine', 'fournitures'].includes(a.famille) ? 'courant' : '');
  function depart(a) { const f = a.budget || {}; return { ...f, cout: dit(f.cout) ? f.cout : a.montant, tva: dit(f.tva) ? f.tva : '20', sorte: f.sorte || sorteProposee(a), fctva: f.fctva || 'prudent', aides: f.aides || [] }; }

  // Les chiffres saisis priment sur les comptes publiés ; une case vide reste inconnue.
  function comptesRetenus(a) {
    const f = a.budget || {}, publies = R.comptes(a.acheteurId || '');
    if (f.saisis === 'oui' || !publies) { const c = {}; let n = 0; for (const k of COMPTES) if (dit(f[k])) { c[k] = nb(f[k]); n++; } else c[k] = null; return n ? { ...c, origine: 'saisis' } : null; }
    return { ...publies, origine: 'publies' };
  }
  // Échéances constantes, une par an.
  function annuite(capital, taux, annees) { const c = nb(capital), t = nb(taux) / 100, n = Math.round(nb(annees)); if (!(c > 0) || !(n > 0)) return 0; return arrondi(t > 0 ? c * t / (1 - Math.pow(1 + t, -n)) : c / n); }

  /* RG-88 : l'étude d'impact obligatoire. « Recettes » : celles du budget de l'année ; à défaut, les derniers comptes publiés, et l'outil le dit. */
  const PALIERS = [[5000, 'etude1', null], [15000, 'etude2', null], [50000, 'etude3', null], [400001, 'etude4', 50e6], [Infinity, 'etude5', 100e6]];
  function etude(population, recettes, cout) {
    if (!(population > 0) || !(recettes > 0) || !(cout > 0)) return null;
    const [, regle, plafond] = PALIERS.find(([p]) => population < p), part = recettes * G.n(regle) / 100, seuil = plafond ? Math.min(part, plafond) : part;
    return { regle, taux: G.n(regle), seuil: arrondi(seuil), depasse: cout > seuil, proche: cout <= seuil && cout >= seuil * .8 };
  }

  /* Le bilan complet. Une valeur impossible à calculer vaut null : rien n'est supposé en silence. */
  function bilan(a) {
    const f = depart(a), c = comptesRetenus(a), ht = nb(f.cout), ttc = arrondi(ht * (1 + nb(f.tva) / 100)), durable = f.sorte !== 'courant';
    const aides = f.aides.filter(x => nb(x.montant) > 0), accordees = arrondi(aides.filter(x => x.etat === 'accordee').reduce((s, x) => s + nb(x.montant), 0)), attendues = arrondi(aides.reduce((s, x) => s + nb(x.montant), 0) - accordees);
    const fctva = arrondi(ttc * tauxFctva(f) / 100), emprunt = durable ? nb(f.emprunt) : 0, part = arrondi(ttc - accordees - attendues - fctva - emprunt), echeance = annuite(emprunt, f.taux, f.duree), interets = arrondi(emprunt * nb(f.taux) / 100);
    // Une dépense courante revient chaque année : seule la différence avec le contrat d'avant pèse en plus.
    const annuel = durable ? null : arrondi((nb(a.annuel) > 0 ? nb(a.annuel) : ht) * (1 + nb(f.tva) / 100)), chiffre = durable ? ['entretien', 'personnel', 'economies'].some(k => dit(f[k])) : dit(f.avant) && ht > 0;
    const charges = !chiffre ? null : durable ? arrondi(nb(f.entretien) + nb(f.personnel) - nb(f.economies)) : arrondi(annuel - nb(f.avant)), chaqueAnnee = charges == null && !echeance ? null : arrondi((charges || 0) + echeance);
    const r = { f, c, ht, ttc, durable, annuel, aides, accordees, attendues, fctva, emprunt, part, partSansAttendues: arrondi(part + attendues), avancer: arrondi(accordees + attendues + fctva), echeance, interets, charges, chaqueAnnee,
      empruntIncomplet: emprunt > 0 && !(nb(f.duree) > 0 && dit(f.taux)), tropDeRecettes: ht > 0 && part < 0, aidesEnTrop: ht > 0 && accordees + attendues > ht * (100 - G.n('participation')) / 100 };
    if (c) {
      const su = k => c[k] != null; r.nette = su('epargne') && su('rembourse') ? arrondi(c.epargne - c.rembourse) : null;
      r.investissements = durable && su('equipement') && c.equipement > 0 && ttc > 0 ? ttc / c.equipement : null; r.partRecettes = !durable && annuel > 0 && c.recettes > 0 ? annuel / c.recettes * 100 : null; r.mois = durable && r.nette > 0 && part > 0 ? part / (r.nette / 12) : null; r.partReserves = durable && su('reserves') && c.reserves > 0 && part > 0 ? part / c.reserves * 100 : null;
      r.netteApres = r.nette != null && chaqueAnnee != null ? arrondi(r.nette - chaqueAnnee) : null;
      const brute = su('epargne') ? c.epargne - (charges || 0) - interets : null; r.detteAvant = su('dette') && su('epargne') && c.epargne > 0 ? c.dette / c.epargne : null; r.detteApres = emprunt > 0 && su('dette') && brute > 0 ? (c.dette + emprunt) / brute : null;
      r.etude = durable ? etude(R.populationDe(a.acheteurId || ''), c.recettes, ttc) : null;
    }
    return r;
  }
  /* RG-92 : quand proposer l'étape ? Dès que l'achat atteint un dixième de l'équipement d'une année ou de l'épargne d'une année. Repère de l'outil, pas une règle. */
  function pese(a) {
    const c = comptesRetenus(a), ttc = nb(a.montant) * 1.2; if (!c || !(ttc > 0)) return false;
    const reperes = [c.equipement, c.epargne].filter(x => x > 0); return reperes.length ? reperes.some(x => ttc >= x / 10) : c.recettes > 0 && ttc >= c.recettes / 100;
  }

  // ——— Les mêmes mots à l'écran et dans le document ———
  const un = x => x.toLocaleString('fr-FR', { maximumFractionDigits: x < 10 ? 1 : 0 }), rond = x => T.euros(Math.round(x)).replace(/^-/, '− ');
  const enMois = m => (m < 1 ? 'moins d’un mois' : m < 24 ? Math.round(m) + ' mois' : un(m / 12) + ' ans') + ' d’épargne';
  const enInvestissement = x => (x < 1 ? un(x * 100) + ' % de ce que la commune investit en moyenne chaque année' : x < 1.05 ? 'autant que ce que la commune investit en moyenne chaque année' : un(x) + ' années d’investissement de la commune');
  const enAnnees = x => un(x) + (x < 2 ? ' an' : ' ans');

  function notePoids(a, annee) {
    const { h, p, l, tab, v, entete } = T, r = bilan(a), f = r.f, c = r.c, sur = x => (r.ttc > 0 ? un(x / r.ttc * 100) + ' %' : ''), ligne = (n, x) => [n, rond(x), sur(x)];
    const publies = c && c.origine === 'publies', origine = publies ? 'année ' + annee + ', budget principal, publiés par l’Observatoire des finances et de la gestion publique locales' : 'chiffres donnés par la commune';
    return { id: 'poids-budget', nom: 'Poids dans le budget', titre: 'Ce que l’achat pèse dans le budget', blocs: [entete(a), h('Qui paie'),
      !(r.ht > 0) ? p('Coût total : ' + v('', 'montant estimé')) : tab(['', 'Montant', 'Part'], [ligne('Coût total, TVA comprise', r.ttc), ...(r.accordees ? [ligne('Aides accordées', r.accordees)] : []), ...(r.attendues ? [ligne('Aides demandées, pas encore accordées', r.attendues)] : []), ...(r.fctva ? [ligne('TVA rendue par l’État (FCTVA), estimation', r.fctva)] : []), ...(r.emprunt ? [ligne('Emprunt', r.emprunt)] : []), ligne('Payé par la commune sur ses propres moyens', r.part)], [56, 26, 18]),
      ...(r.attendues ? [p('Sans les aides pas encore accordées, la commune paierait ' + rond(r.partSansAttendues) + '.')] : []), ...(r.avancer ? [p('À avancer avant le retour des aides et de la TVA : jusqu’à ' + rond(r.avancer) + '.')] : []),
      h('Chaque année ensuite'), !r.durable ? p(r.annuel > 0 ? 'Dépense de chaque année : ' + rond(r.annuel) + ' TVA comprise. ' + (dit(f.avant) ? 'Avant : ' + rond(nb(f.avant)) + '. Différence : ' + rond(r.charges) + '.' : 'Coût du contrat précédent, par an : ' + v('', 'coût actuel par an, TVA comprise')) : v('', 'montant estimé')) : r.chaqueAnnee == null ? p('Entretien, énergie, personnel : ' + v('', 'dépenses de chaque année après l’achat')) : tab(['', 'Par an'], [...(dit(f.entretien) ? [['Entretien, énergie, assurance', rond(nb(f.entretien))]] : []), ...(dit(f.personnel) ? [['Personnel', rond(nb(f.personnel))]] : []), ...(nb(f.economies) ? [['Économies ou recettes nouvelles', '− ' + rond(nb(f.economies))]] : []), ...(r.echeance ? [['Remboursement de l’emprunt', rond(r.echeance)]] : []), ['Total', rond(r.chaqueAnnee)]], [68, 32]),
      h('Face aux comptes'), !c ? p(v('', 'comptes de la commune')) : l([r.investissements != null && 'Coût total : ' + enInvestissement(r.investissements) + '.', r.mois != null && 'Part payée par la commune : ' + enMois(r.mois) + ' (épargne restant après le remboursement des emprunts : ' + rond(r.nette) + ').',
        r.partRecettes != null && 'Dépense de chaque année : ' + un(r.partRecettes) + ' % des recettes d’une année.',
        r.nette != null && r.nette <= 0 && 'Après le remboursement des emprunts, l’année ne laissait pas d’épargne (' + rond(r.nette) + ').' + (r.partReserves != null ? (r.partReserves > 100 ? ' La part payée par la commune dépasse toutes ses réserves.' : ' La part payée par la commune représente ' + un(r.partReserves) + ' % de ses réserves.') : ''), c.reserves != null && 'Réserves en fin d’année : ' + rond(c.reserves) + '. Une partie peut déjà être promise.', r.netteApres != null && 'Épargne restante une année ordinaire après l’achat : ' + rond(r.netteApres) + ', contre ' + rond(r.nette) + ' avant.',
        r.detteApres != null && r.detteAvant != null && 'Dette : ' + enAnnees(r.detteAvant) + ' d’épargne pour la rembourser avant l’achat, ' + enAnnees(r.detteApres) + ' après.']),
      ...(r.etude && r.etude.depasse ? [h('Étude à joindre'), p('Le coût dépasse ' + r.etude.taux + ' % des recettes de fonctionnement, soit ' + rond(r.etude.seuil) + (publies ? ' d’après les comptes ' + annee + ' (celles du budget de l’année font foi)' : '') + '. Une étude de l’effet du projet sur les dépenses de fonctionnement des années suivantes est présentée au conseil (articles L. 1611-9 et D. 1611-35 du code général des collectivités territoriales).')] : []),
      h('D’où viennent ces chiffres'), l(['Comptes : ' + origine + '.', 'TVA à ' + String(f.tva).replace('.', ',') + ' %.', r.fctva ? 'FCTVA compté à ' + String(tauxFctva(f)).replace('.', ',') + ' %' + (f.fctva === 'plein' ? '.' : ', par prudence.') : 'Aucun retour de TVA compté.', r.emprunt ? 'Emprunt : ' + (r.empruntIncomplet ? v('', 'taux et durée de l’emprunt') : String(f.taux).replace('.', ',') + ' % sur ' + f.duree + ' ans, échéances constantes') + '.' : '']),
      h('À vérifier avant de décider'), l(['Les projets déjà votés et les factures à venir, que ces comptes ne montrent pas.', 'La trésorerie du moment, avec le comptable.', r.attendues ? 'L’accord écrit de chaque financeur.' : '', 'Les dépenses des années suivantes, avec le service qui utilisera l’achat.'])] };
  }
  // Ce qui s'ajoute à la page pour décider, dès qu'un vrai plan existe.
  function lignesPourDecider(a) {
    if (!a.budget || !(nb(depart(a).cout) > 0)) return []; const r = bilan(a), t = [];
    t.push(['Qui paie', [rond(r.ttc) + ' TVA comprise', r.accordees && 'aides accordées : ' + rond(r.accordees), r.attendues && 'aides demandées : ' + rond(r.attendues), r.fctva && 'TVA rendue : ' + rond(r.fctva), r.emprunt && 'emprunt : ' + rond(r.emprunt), 'part de la commune : ' + rond(r.part)].filter(Boolean).join(' ; ') + '.']);
    const poids = r.mois != null ? enMois(r.mois) : r.partReserves != null ? (r.partReserves > 100 ? 'plus que toutes les réserves' : un(r.partReserves) + ' % des réserves') : r.partRecettes != null ? un(r.partRecettes) + ' % des recettes d’une année' : r.investissements != null ? enInvestissement(r.investissements) : '';
    if (poids) t.push(['Poids dans le budget', poids.replace(/^./, x => x.toUpperCase()) + '.']);
    if (r.chaqueAnnee != null) t.push(['Chaque année ensuite', rond(r.chaqueAnnee) + '.']); return t;
  }
  // Pour la délibération, seulement si l'agent l'a demandé.
  function planPourDeliberer(a, prix) {
    if (!a.budget || a.budget.deliberer !== 'oui') return null; const r = bilan(a); if (!(r.ht > 0)) return null;
    const ancien = prix != null && Math.abs(prix - r.ht) > 1 && !dit(a.budget.cout); // le plan suivait l'estimation : il est à refaire au prix retenu
    return { plan: ancien ? 'Approuve le plan de financement : ' + T.v('', 'plan de financement au prix retenu') + '.' : 'Approuve le plan de financement : coût total ' + rond(r.ttc) + ' TVA comprise' + [r.accordees && 'aides accordées ' + rond(r.accordees), r.attendues && 'aides demandées ' + rond(r.attendues), r.fctva && 'FCTVA estimé ' + rond(r.fctva), r.emprunt && 'emprunt ' + rond(r.emprunt), 'part de la commune ' + rond(r.part)].filter(Boolean).map(x => ' ; ' + x).join('') + '.',
      etude: r.etude && r.etude.depasse ? 'L’étude de l’impact du projet sur les dépenses de fonctionnement, jointe (articles L. 1611-9 et D. 1611-35 du code général des collectivités territoriales)' : '' };
  }
  const api = { FCTVA_2027, tauxFctva, CLES, COMPTES, depart, sorteProposee, comptesRetenus, annuite, etude, bilan, pese, enMois, enInvestissement, enAnnees, rond, un, notePoids: T.selonAcheteur(notePoids), lignesPourDecider, planPourDeliberer };
  racine.AJ = Object.assign(racine.AJ || {}, { soutenir: api });
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);

/* Achat juste — acheter mieux (RG-64 à RG-67) : les autres solutions, l'effet des critères, le coût complet, le réemploi.
   Cœur pur. L'outil calcule et montre ; il ne recommande aucune offre et n'invente aucun montant. */
(function (racine) {
  'use strict';
  const nodeReq = typeof require === 'function' && typeof module !== 'undefined';
  const T = nodeReq ? require('./trames.js') : racine.AJ.trames, P = nodeReq ? require('./prix.js') : racine.AJ.prix;
  const nb = x => { const n = Number(x); return Number.isFinite(n) ? n : 0; }, arrondi = n => Math.round(n * 100) / 100;

  /* RG-64 : huit questions avant d'acheter. Celles qui s'appuient sur un texte le disent ; les autres sont des conseils. */
  const PISTES = [
    { cle: 'reparer', nom: 'Réparer ou prolonger', aide: 'Demander le prix d’une réparation et la disponibilité des pièces, avant celui du neuf.' },
    { cle: 'moins', nom: 'Prendre moins, ou plus simple', aide: 'Quelle quantité a vraiment servi l’an dernier ? Quelle option ne sert jamais ?', p: { 'L. 2111-1': "La nature et l'étendue des besoins à satisfaire sont déterminées avec précision avant le lancement de la consultation" } },
    { cle: 'partager', nom: 'Emprunter ou partager', aide: 'Une commune voisine, l’intercommunalité ou le département en a peut-être déjà un.' },
    { cle: 'reemploi', nom: 'Prendre d’occasion, reconditionné ou recyclé', aide: 'Souvent moins cher. Et une part minimale est obligatoire chaque année pour dix-sept sortes de produits.', p: { 'Loi n° 2020-105, art. 58': "les biens acquis annuellement par les services de l'Etat ainsi que par les collectivités territoriales et leurs groupements sont issus du réemploi ou de la réutilisation ou intègrent des matières recyclées" }, reemploi: true },
    { cle: 'louer', nom: 'Louer plutôt qu’acheter', aide: 'Utile pour un usage rare ou un matériel qui vieillit vite. L’étape « Le coût complet » permet de comparer.' },
    { cle: 'grouper', nom: 'Acheter à plusieurs', aide: 'Un groupement ou une centrale peut faire baisser le prix. À comparer avec un devis local.', p: { 'L. 2113-6': "Des groupements de commandes peuvent être constitués entre des acheteurs afin de passer conjointement un ou plusieurs marchés." }, situation: 'centrale' },
    { cle: 'demander', nom: 'Demander aux entreprises ce qui coûte cher', aide: 'Avant de consulter, en appeler deux ou trois : quelle exigence fait monter le prix sans rien apporter ? Leur dire la même chose à toutes, et le noter.', p: { 'R. 2111-1': "l'acheteur peut effectuer des consultations ou réaliser des études de marché, solliciter des avis ou informer les opérateurs économiques de son projet et de ses exigences. […] à condition que leur utilisation n'ait pas pour effet de fausser la concurrence" } },
    { cle: 'date', nom: 'Changer la date', aide: 'Des travaux hors des périodes chargées et un délai plus long attirent plus de réponses, et souvent de meilleurs prix.' },
  ];
  const REPONSES = { oui: 'À retenir', non: 'Écarté', voir: 'À étudier' };
  const etudiees = pistes => PISTES.filter(x => pistes && pistes[x.cle] && REPONSES[pistes[x.cle].r]);
  function notePistes(a, pistes) {
    const { h, p, tab, v, entete } = T, l = etudiees(pistes);
    return { id: 'avant-acheter', nom: 'Autres solutions étudiées', titre: 'Autres solutions étudiées avant d’acheter', blocs: [entete(a), p('Cette page garde la trace de ce qui a été regardé avant de dépenser.'),
      l.length ? tab(['Solution', 'Conclusion', 'Pourquoi'], l.map(x => [x.nom, REPONSES[pistes[x.cle].r], v(pistes[x.cle].note, 'raison, en une phrase')]), [34, 18, 48]) : p(v('', 'solutions étudiées')), h('Conclusion'), p(v(a.conclusionPistes, 'ce qui est finalement acheté, et pourquoi'))] };
  }

  /* RG-65 : ce que les points veulent dire en euros. La formule est celle que l'outil annonce : prix le plus bas ÷ prix de l'offre × points. */
  const pointsPerdus = (points, surcout) => points * surcout / (1 + surcout);
  // Avec « avance » points de plus sur tout le reste, combien plus chère une offre peut-elle être et rester à égalité ?
  const surcoutAccepte = (points, avance) => (avance >= points ? Infinity : avance / (points - avance));
  const total = (o, points, bas) => (o.prix > 0 ? P.proportionnelle(o.prix, bas, points) + (100 - points) * nb(o.qualite) / 100 : 0);
  function simuler(offres, points) { const l = offres.filter(o => o.prix > 0), bas = Math.min(...l.map(o => o.prix)); return l.map(o => ({ ...o, notePrix: arrondi(P.proportionnelle(o.prix, bas, points)), noteReste: arrondi((100 - points) * nb(o.qualite) / 100), total: arrondi(total(o, points, bas)) })); }
  // Le poids du prix varie de 0 à 100 : à quels moments l'offre en tête change-t-elle ?
  function bascules(offres) {
    const l = offres.filter(o => o.prix > 0), r = []; if (l.length < 2) return r;
    for (let p = 0; p <= 100; p++) { const s = simuler(l, p), max = Math.max(...s.map(x => x.total)), t = s.filter(x => max - x.total < 0.005).map(x => x.nom).join(' et '); if (r.length && r[r.length - 1].tete === t) r[r.length - 1].a = p; else r.push({ de: p, a: p, tete: t }); }
    return r;
  }

  /* RG-66 : le coût complet, sans actualisation ni taux caché. « hausse » : hausse annuelle des dépenses, choisie par l'agent. */
  const parAn = (o, kwh) => nb(o.energie) * nb(kwh) + nb(o.entretien);
  function coutComplet(o, { annees, kwh, hausse }) {
    const n = Math.max(1, Math.min(40, Math.round(nb(annees)))), h = nb(hausse) / 100, courbe = [arrondi(nb(o.achat))]; let usage = 0;
    for (let t = 1; t <= n; t++) { usage += parAn(o, kwh) * Math.pow(1 + h, t - 1); courbe.push(arrondi(nb(o.achat) + usage)); }
    const fin = nb(o.fin); courbe[n] = arrondi(courbe[n] + fin); const tout = courbe[n];
    return { nom: o.nom, achat: arrondi(nb(o.achat)), usage: arrondi(usage), fin: arrondi(fin), total: tout, parAn: arrondi(tout / n), courbe, annees: n };
  }
  // Première année où la solution la plus chère à l'achat a coûté moins, tout compris. null : jamais sur la durée choisie.
  function rattrapage(x, y) { const [cher, bas] = x.achat >= y.achat ? [x, y] : [y, x]; if (cher.achat === bas.achat) return null; for (let t = 1; t < cher.courbe.length; t++) if (cher.courbe[t] <= bas.courbe[t]) return { nom: cher.nom, autre: bas.nom, annee: t }; return null; }
  function noteCout(a, options, reglage) {
    const { h, p, l, tab, v, entete } = T, euros = x => T.euros(Math.round(x)), r = options.filter(o => nb(o.achat) > 0 && o.nom).map(o => coutComplet(o, reglage));
    return { id: 'cout-complet', nom: 'Coût complet', titre: 'Coût complet sur ' + (nb(reglage.annees) || '…') + ' ans', blocs: [entete(a), r.length ? tab(['Solution', 'Achat et pose', 'Usage', 'Fin de vie', 'Total', 'Par an'], r.map(x => [x.nom, euros(x.achat), euros(x.usage), euros(x.fin), euros(x.total), euros(x.parAn)]), [25, 16, 16, 14, 15, 14]) : p(v('', 'solutions à comparer')),
      h('Ce qui a été supposé'), l(['Durée d’usage : ' + v(reglage.annees, 'durée d’usage') + ' ans', 'Prix de l’électricité ou de l’énergie : ' + (nb(reglage.kwh) ? String(reglage.kwh).replace('.', ',') + ' € par kWh' : 'non utilisé'), 'Hausse annuelle des dépenses : ' + (nb(reglage.hausse) ? String(reglage.hausse).replace('.', ',') + ' %' : 'aucune')]), p('Les montants viennent des devis et des informations des fabricants, saisis par les agents. Un calcul de ce type éclaire un choix : il ne le remplace pas.')] };
  }
  // À joindre au dossier quand le coût complet servira à choisir : les données demandées et la méthode (R. 2152-10).
  function cadreCout(a) {
    const { h, p, l, tab, v, entete } = T, r = a.coutAnnees || '';
    return { id: 'cadre-cout', nom: 'Données de coût à remplir', titre: 'Données de coût à remplir par l’entreprise', blocs: [entete(a), p('Le critère du coût tient compte de toute la durée d’usage (articles R. 2152-9 et R. 2152-10 du code de la commande publique). Merci de remplir chaque ligne et de joindre un justificatif.'),
      tab(['Donnée', 'Valeur', 'Justificatif'], [['Prix d’achat, livraison et pose comprises, hors taxes', '', ''], ['Consommation d’énergie par an, en kWh', '', ''], ['Entretien et consommables par an, hors taxes', '', ''], ['Reprise ou élimination à la fin, hors taxes', '', ''], ['Durée de disponibilité des pièces, en années', '', '']], [50, 22, 28]),
      h('Comment le coût sera calculé'), l(['Prix d’achat et de pose', '+ ' + v(r, 'durée d’usage retenue, en années') + ' années × (consommation × ' + v(a.coutKwh, 'prix du kWh retenu') + ' € + entretien et consommables)', '+ reprise ou élimination']), p('Les mêmes durées et les mêmes prix de référence s’appliquent à toutes les offres.')] };
  }

  /* RG-67 : parts minimales de produits issus du réemploi ou contenant des matières recyclées. Décret n° 2024-134, annexe.
     [nom, réemploi 2024, recyclé 2024, réemploi 2027, recyclé 2027, réemploi 2030, recyclé 2030] ; contrôlé ligne à ligne par tests/test_mieux.js. */
  const REEMPLOI = [['Produits textiles à l\'exception des équipements de protection individuels', 8, 20, 15, 25, 15, 30], ['Matériel informatique et téléphonie', 20, 20, 25, 25, 30, 30], ['Matériel de reprographie et d\'impression', 20, 20, 25, 25, 25, 30], ['Consommables d\'impression', 20, 20, 25, 25, 30, 30], ['Papier', 0, 40, 0, 40, 0, 40], ['Fournitures de bureau', 0, 30, 0, 40, 0, 50], ['Engins de transport et pièces détachées', 20, 10, 20, 10, 25, 15], ['Véhicules et pièces détachées', 5, 40, 10, 50, 10, 70], ['Mobilier et aménagement d\'intérieur', 20, 15, 20, 20, 25, 25],
    ['Mobilier urbain', 5, 20, 5, 30, 5, 40], ['Equipements de collecte des déchets', 5, 20, 10, 25, 15, 30], ['Bocaux et flacons', 10, 10, 15, 15, 20, 20], ['Articles et équipement sportifs', 5, 20, 10, 25, 10, 30], ['Matériel d\'entretien des espaces verts', 10, 10, 11, 10, 17, 15], ['Bâtiments modulaires ou préfabriqués', 20, 20, 25, 25, 30, 30], ['Gros électroménager, y compris appareils professionnels', 20, 20, 25, 25, 30, 30], ['Jeux et jouets', 5, 20, 10, 25, 15, 30]];
  const PALIERS = [2030, 2027, 2024]; // les trois années écrites dans le tableau officiel
  const nomReemploi = i => { const n = REEMPLOI[i][0].replace(/'/g, '’').replace(/^Equip/, 'Équip'); return n; };
  function parts(i, annee) { const y = PALIERS.find(p => Number(annee) >= p); if (!REEMPLOI[i] || !y) return null; const c = { 2024: 1, 2027: 3, 2030: 5 }[y]; return { palier: y, reemploi: REEMPLOI[i][c], recycle: REEMPLOI[i][c + 1] }; }
  // Le bilan d'une année : par catégorie, ce qui est acheté, la part atteinte et ce qui manque, en euros.
  function bilanReemploi(achats, annee) {
    const m = new Map();
    for (const x of achats) { const i = x.categorie === '' || x.categorie == null ? -1 : Number(x.categorie); if (!REEMPLOI[i] || !String(x.date).startsWith(String(annee)) || !(x.montant > 0)) continue; const g = m.get(i) || { i, nom: nomReemploi(i), total: 0, reemploi: 0, recycle: 0 }; g.total = arrondi(g.total + x.montant); g.reemploi = arrondi(g.reemploi + Math.min(x.montant, nb(x.reemploi))); g.recycle = arrondi(g.recycle + Math.min(x.montant, nb(x.recycle))); m.set(i, g); }
    return [...m.values()].sort((a, b) => b.total - a.total).map(g => { const s = parts(g.i, annee); return s ? { ...g, ...{ palier: s.palier, minReemploi: s.reemploi, minRecycle: s.recycle }, manqueReemploi: Math.max(0, arrondi(g.total * s.reemploi / 100 - g.reemploi)), manqueRecycle: Math.max(0, arrondi(g.total * s.recycle / 100 - g.recycle)) } : null; }).filter(Boolean);
  }
  const S = T.selonAcheteur;
  const api = { PISTES, REPONSES, etudiees, notePistes: S(notePistes), pointsPerdus, surcoutAccepte, simuler, bascules, coutComplet, rattrapage, noteCout: S(noteCout), cadreCout: S(cadreCout), REEMPLOI, nomReemploi, parts, bilanReemploi };
  racine.AJ = Object.assign(racine.AJ || {}, { mieux: api });
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);

/* Achat juste — la décision : délibération, décision par délégation, page pour décider (RG-52, RG-53). */
(function (racine) {
  'use strict';
  const nodeReq = typeof require === 'function' && typeof module !== 'undefined';
  const T = nodeReq ? require('./trames.js') : racine.AJ.trames, P = nodeReq ? require('./prix.js') : racine.AJ.prix, B = nodeReq ? require('./soutenir.js') : racine.AJ.soutenir, G = nodeReq ? require('./regles.js') : racine.AJ.regles;
  const { h, p, l, tab, v, dateFr, lignes, euros } = T, POINTS = '…………………';

  /* Qui décide, et avec quels mots. Le texte de la délégation change avec la nature de l'acheteur. */
  function qui(a) {
    const g = a.genre || 'commune';
    if (/^a/.test(a.acheteurId || '')) return { chef: 'président', chefs: 'du président', organe: 'conseil d’administration', titre: 'Conseil d’administration', delegation: 'R. 123-21', code: 'code de l’action sociale et des familles', avant: false, compte: '' };
    if (g === 'commune') return { chef: 'maire', chefs: 'du maire', organe: 'conseil municipal', titre: 'Conseil municipal', delegation: 'L. 2122-22', code: 'code général des collectivités territoriales', avant: true, compte: 'L. 2122-23' };
    const epci = /^communauté/.test(g);
    return { chef: 'président', chefs: 'du président', organe: epci ? 'conseil communautaire' : 'organe délibérant', titre: epci ? 'Conseil communautaire' : 'Organe délibérant', delegation: 'L. 5211-10', code: 'code général des collectivités territoriales', avant: epci || g === 'métropole', compte: 'L. 5211-10' };
  }
  // Trois ou cinq jours francs avant la séance ; null quand l'outil ne peut pas le savoir.
  // Une intercommunalité, un syndicat de communes ou un syndicat mixte fermé suit toujours la règle des communes de 3 500 habitants et plus (L. 5211-1, L. 5711-1).
  const CINQ_JOURS = ['CC', 'CA', 'CU', 'METRO', 'SIVU', 'SIVOM', 'SMF'];
  function francs(a, population, groupement) { const g = a.genre || 'commune'; if (/^a/.test(a.acheteurId || '')) return null; if (g !== 'commune') return (groupement ? CINQ_JOURS.includes(groupement) : /^communauté/.test(g)) ? G.n('convocationGrande') : null; return population == null ? null : population >= G.n('habitants') ? G.n('convocationGrande') : G.n('convocationPetite'); }

  const seance = (a, q) => tab([], [['Séance du', dateFr(a.seance) || POINTS], ['Convocation du', POINTS], ['Membres en exercice, présents, pouvoirs', '………   ………   ………'], ['Secrétaire de séance', POINTS]], [38, 62]);
  const fin = (a, q) => [h('Vote'), p('Pour : ………   Contre : ………   Abstentions : ………'), p('Ne prennent part ni au débat ni au vote, en raison d’un intérêt à l’affaire (article L. 2131-11 du code général des collectivités territoriales) : ' + POINTS), tab(['Le ' + q.chef, 'Le secrétaire de séance'], [['\n\n', '\n\n']], [50, 50]),
    executoire(), recours(a, 'cette délibération')];
  // L. 2131-1 : l'acte n'a d'effet qu'une fois publié et transmis. Signer avant est une irrégularité (Conseil d'État, 10 novembre 2010, n° 314449).
  const executoire = () => p('Transmise au représentant de l’État le ' + POINTS + '. Rendue publique le ' + POINTS + '. Le contrat se signe après ces deux dates (article L. 2131-1 du code général des collectivités territoriales).');
  // Depuis 2014, un tiers conteste le contrat signé, et l'acte qui autorise à le signer à cette occasion seulement ; le préfet garde son propre recours.
  const recours = (a, acte) => p('Recours : un tiers peut contester le contrat signé, et ' + acte + ' à cette occasion, devant le tribunal compétent (' + v(a.tribunal, 'tribunal administratif du lieu d’exécution') + ') dans les deux mois qui suivent la publicité du contrat (Conseil d’État, 4 avril 2014, n° 358994). Cette publicité indique au moins l’objet du contrat, les parties et le service où le consulter (Conseil d’État, 19 juillet 2023, n° 465308).');
  const credits = a => 'Les crédits sont inscrits au budget, chapitre ' + v(a.chapitre, 'chapitre budgétaire') + '.';
  /* Le texte visé est celui du seuil réellement appliqué : au-delà de 100 000 € de travaux, ce n'est plus R. 2122-8.
     Un marché conclu directement après une consultation sans offre, ou dans l'urgence, a son propre fondement. */
  const DIRECT = { 'sans-offre': 'R. 2122-2', urgence: 'R. 2122-1' };
  const fondement = a => DIRECT[a.direct] || (a.type === 'consultation' ? 'R. 2123-1' : a.fondement || '');
  function base(a) { const f = fondement(a), m = /^(Loi|Décret) (n° [\d-]+), art\. (\d+)$/.exec(f); return m ? 'L’article ' + m[3] + (m[1] === 'Loi' ? ' de la loi ' : ' du décret ') + m[2] : 'Le code de la commande publique, notamment son article ' + v(f, 'article qui fonde la procédure'); }
  // RG-91 : le plan de financement et l'étude d'impact n'entrent dans la délibération que si l'agent l'a demandé.
  const etudeJointe = a => { const x = B.planPourDeliberer(a); return x && x.etude ? [x.etude] : []; }, planApprouve = (a, prix) => { const x = B.planPourDeliberer(a, prix); return x ? [x.plan] : []; };
  const attendus = a => { const t = lignes(a.attendu); return t.length ? t : [v('', 'ce que l’entreprise doit faire ou fournir')]; };

  // Avant de lancer : étendue du besoin et montant prévisionnel (L. 2122-21-1).
  function deliberationAvant(a) {
    const q = qui(a);
    return { id: 'deliberation', nom: 'Délibération', titre: 'Délibération : ' + v(a.objet, 'objet de l’achat'), blocs: [p(v(a.commune, 'nom de la commune')), seance(a, q), h('Pourquoi cet achat'), p(v(a.contexte, 'situation actuelle et raison de l’achat')), h('Sur quels textes'),
      l(['Le code général des collectivités territoriales, notamment ses articles L. 2121-29 et L. 2122-21-1', base(a), 'Le budget de l’exercice', ...etudeJointe(a)]), h('Ce que décide le ' + q.organe), p('Après en avoir délibéré, le ' + q.organe + ' :'),
      l(['Définit ainsi l’étendue du besoin : ' + attendus(a).map(x => x.replace(/[.;]$/, '')).join(' ; ') + '.', 'Fixe le montant prévisionnel à ' + (a.total ? euros(a.total) + ' HT' : v('', 'montant estimé')) + '.', ...planApprouve(a), 'Charge le ' + q.chef + ' de souscrire ce marché avec l’entreprise retenue.', credits(a)]), ...fin(a, q)] };
  }
  // Après le choix : objet précis, montant exact, entreprise (Conseil d'État, 13 octobre 2004).
  function deliberationApres(a, comp) {
    const q = qui(a), e = (comp.entreprises || []).find(x => x.nom === comp.choix) || {};
    return { id: 'deliberation', nom: 'Délibération', titre: 'Délibération : ' + v(a.objet, 'objet de l’achat'), blocs: [p(v(a.commune, 'nom de la commune')), seance(a, q), h('Pourquoi cet achat'), p(v(a.contexte, 'situation actuelle et raison de l’achat')), h('Comment l’entreprise a été choisie'),
      p((a.direct === 'sans-offre' ? 'Les entreprises ont été consultées. Aucune offre n’a été déposée dans les délais. Le marché est conclu directement, aux conditions annoncées. ' : a.direct === 'urgence' ? 'Le marché est conclu sans publicité ni mise en concurrence, en raison d’une urgence. Circonstances : ' + v(a.urgence, 'événement extérieur et imprévisible') + '. ' : a.type === 'consultation' ? 'Les entreprises ont été consultées selon une procédure adaptée. ' : 'Des propositions ont été demandées. ') + ((comp.entreprises || []).length || POINTS) + ' réponse' + ((comp.entreprises || []).length > 1 ? 's ont été étudiées' : ' a été étudiée') + ' au regard des critères annoncés. Raisons du choix : ' + v(comp.raisons, 'raisons du choix') + '.'),
      h('Sur quels textes'), l(['Le code général des collectivités territoriales, notamment son article L. 2121-29', base(a), 'Le budget de l’exercice', ...etudeJointe(a)]), h('Ce que décide le ' + q.organe), p('Après en avoir délibéré, le ' + q.organe + ' :'),
      l(['Autorise le ' + q.chef + ' à signer le marché « ' + v(a.objet, 'objet de l’achat') + ' » avec ' + v(comp.choix, 'entreprise retenue') + ', pour un montant de ' + (e.prix != null ? P.afficher(e.prix) + ' HT' : v('', 'prix retenu')) + '.', ...planApprouve(a, e.prix != null ? e.prix / 100 : null), credits(a)]), ...fin(a, q)] };
  }
  // Par délégation : le chef de l'exécutif décide et rend compte.
  function decision(a, comp) {
    const q = qui(a), e = (comp.entreprises || []).find(x => x.nom === comp.choix) || {};
    return { id: 'decision-delegation', nom: 'Décision ' + q.chefs, titre: 'Décision ' + q.chefs, blocs: [p(v(a.commune, 'nom de la commune')), tab([], [['Objet', v(a.objet, 'objet de l’achat')], ['Date', POINTS]], [28, 72]), h('Sur quels textes'), l(['L’article ' + q.delegation + ' du ' + q.code, 'La délibération accordant délégation au ' + q.chef + ' : ' + v(a.delegation, 'date et numéro de la délégation'), base(a)]), h('Décision'),
      l(['Le marché « ' + v(a.objet, 'objet de l’achat') + ' » est attribué à ' + v(comp.choix, 'entreprise retenue') + ', pour un montant de ' + (e.prix != null ? P.afficher(e.prix) + ' HT' : v('', 'prix retenu')) + '.', credits(a), ...(q.compte ? ['Il est rendu compte de cette décision à la prochaine réunion du ' + q.organe + ' (article ' + q.compte + ' du code général des collectivités territoriales).'] : [])]),
      p(v(a.signataire, 'nom et fonction du signataire')), executoire(), recours(a, 'cette décision')] };
  }

  /* RG-53 : une page pour décider. Rien de nouveau : ce que l'agent a déjà écrit, dans l'ordre où l'élu en a besoin. */
  function pageDecider(a, comp, verifications) {
    const q = qui(a), e = comp && (comp.entreprises || []).find(x => x.nom === comp.choix), vf = verifications || { restantes: [] }, prix = e && e.prix != null ? e.prix / 100 : null, estime = Number(a.montant) || 0;
    const ecart = prix != null && estime ? Math.round((prix - estime) / estime * 100) : null, DEM = { delegation: 'Signer la décision, la transmettre à la préfecture et la publier, puis signer le contrat.', avant: 'Signer le contrat, dans la limite de ce que le ' + q.organe + ' a décidé, une fois sa délibération transmise à la préfecture et publiée.', apres: 'Inscrire la délibération à l’ordre du jour du ' + q.organe + '. Signer le contrat une fois cette délibération transmise à la préfecture et publiée.' };
    const pistes = String(a.conclusionPistes || '').trim();
    return { id: 'page-decider', nom: 'Page pour le ' + q.chef, titre: 'L’essentiel pour décider', blocs: [p(v(a.objet, 'objet de l’achat')), tab([], [['Pourquoi', v(a.contexte, 'situation actuelle et raison de l’achat')], ...(pistes ? [['Autres solutions étudiées', pistes]] : []), ['Démarche suivie', { devis: 'Demande de devis', consultation: 'Consultation des entreprises' }[a.type] || v('', 'démarche suivie')], ...(comp ? [['Réponses', String((comp.entreprises || []).length || POINTS)], ['Entreprise proposée', v(comp.choix, 'entreprise retenue')], ['Prix', prix != null ? P.afficher(e.prix) + ' HT' + (ecart == null ? '' : ecart === 0 ? ', égal à l’estimation' : ', soit ' + Math.abs(ecart) + ' % ' + (ecart > 0 ? 'de plus' : 'de moins') + ' que l’estimation') : v('', 'prix retenu')], ['Pourquoi elle', v(comp.raisons, 'raisons du choix')]] : [['Estimation', estime ? euros(estime) + ' HT' : v('', 'montant estimé')]]), ...B.lignesPourDecider(a), ['Délai', v(a.delai, 'délai d’exécution')]], [30, 70]),
      h('Ce qui est demandé'), p(comp ? DEM[a.decideur] || v('', 'qui décide de cet achat') : 'Accord pour lancer l’achat' + (a.decideur === 'avant' ? ', après délibération du ' + q.organe : '') + '.'), ...(comp ? [h('À régler avant de signer'), vf.restantes.length ? l(vf.restantes) : p('Toutes les vérifications sont cochées.')] : [])] };
  }
  const S = T.selonAcheteur, api = { qui, francs, fondement, deliberationAvant: S(deliberationAvant), deliberationApres: S(deliberationApres), decision: S(decision), pageDecider: S(pageDecider) };
  racine.AJ = Object.assign(racine.AJ || {}, { deliberation: api });
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);

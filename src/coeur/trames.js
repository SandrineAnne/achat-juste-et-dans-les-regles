/* Achat juste — rédaction des documents (RG-03, RG-04, RG-05, RG-17, RG-20, RG-22, RG-26).
   Un document = { id, nom, titre, blocs } ; un bloc = { t:'h'|'p'|'l'|'tab'|'note', … }.
   Ce qui manque s'écrit « [À COMPLÉTER : …] » : jamais de valeur inventée. */
(function (racine) {
  'use strict';
  const nodeReq = typeof require === 'function' && typeof module !== 'undefined';
  const F = nodeReq ? require('./familles.js') : racine.AJ.familles, G = nodeReq ? require('./regles.js') : racine.AJ.regles, X = nodeReq ? require('./textes.js') : racine.AJ.textes;
  const MANQUE = /\[À COMPLÉTER : ([^\]]+)\]/g;

  const v = (x, libelle) => (String(x == null ? '' : x).trim() || '[À COMPLÉTER : ' + libelle + ']');
  const lignes = x => String(x || '').split('\n').map(l => l.replace(/^[-•*]\s*/, '').trim()).filter(Boolean);
  const h = x => ({ t: 'h', x }), p = x => ({ t: 'p', x: String(x).replace(/([^.])\.\.(?=\s|$)/g, '$1.') }), l = x => ({ t: 'l', x: x.filter(Boolean) });
  const tab = (entetes, rangs, largeurs) => ({ t: 'tab', entetes, rangs, largeurs });
  const dateFr = d => (/^\d{4}-\d{2}-\d{2}$/.test(d || '') ? d.split('-').reverse().join('/') : '');
  const euros = n => Number(n).toLocaleString('fr-FR', { minimumFractionDigits: Number(n) % 1 ? 2 : 0, maximumFractionDigits: 2 }) + ' €';
  const code = ref => 'article ' + ref + ' du code de la commande publique';
  const listeOuManque = (x, libelle) => { const t = lignes(x); return t.length ? t : [v('', libelle)]; };

  const ecrireSiret = s => String(s || '').replace(/\D/g, '').replace(/^(\d{3})(\d{3})(\d{3})(\d{5})$/, '$1 $2 $3 $4');
  // Le lieu décrit par l'agent, suivi de la commune choisie dans la liste officielle si elle n'y figure pas déjà.
  const lieuComplet = a => (a.lieu && a.lieuCommune && !String(a.lieu).toLowerCase().includes(String(a.lieuCommune).toLowerCase()) ? a.lieu + ', ' + a.lieuCommune : a.lieu);
  const codeAchat = a => (a.cpv ? [['Code européen (CPV)', a.cpv + ' ' + (a.cpvNom || '')]] : []);
  const entete = (a, fin) => tab([], [['Acheteur', v(a.commune, 'nom de la commune')], ['Adresse', v(a.adresse, 'adresse de la mairie')]].concat(a.siret ? [['SIRET', ecrireSiret(a.siret)]] : [], [['Objet', v(a.objet, 'objet de l’achat')], ['Lieu', v(lieuComplet(a), 'lieu d’exécution')]], fin || []), [28, 72]);

  const quantites = a => (a.quantites || []).filter(q => q.designation);
  function tableauPrix(a) {
    const q = quantites(a);
    const rangs = (q.length ? q : [{ designation: v('', 'lignes de prix'), unite: '', quantite: '' }]).map(x => [x.designation, x.unite || '', String(x.quantite || ''), '', '']);
    return tab(['Désignation', 'Unité', 'Quantité', 'Prix unitaire HT', 'Total HT'], rangs.concat([['Total HT', '', '', '', ''], ['TVA (taux : ………)', '', '', '', ''], ['Total TTC', '', '', '', '']]), [44, 12, 12, 16, 16]);
  }
  // Règles de la famille : seules celles qui s'adressent à l'entreprise ou l'informent.
  const reglesFamille = a => (F.FAMILLES[a.famille] || F.FAMILLES.autre).regles.filter(r => !r.interne).map(r => r.texte.replace(/\.$/, '') + ' (' + refLongue(r.source) + ').');
  // Le nom du code vient de la base officielle, jamais d'une liste tenue à la main : une référence inconnue arrête tout.
  const refLongue = ref => { const t = X.parRef(ref); if (!t) throw new Error('Référence absente de la base : ' + ref); return 'article ' + ref + ' du ' + t.code.charAt(0).toLowerCase() + t.code.slice(1).replace(/'/g, '’'); };

  function blocsBesoin(a) {
    const b = [h('Ce dont la commune a besoin'), p(v(a.contexte, 'situation actuelle et raison de l’achat')), l(listeOuManque(a.attendu, 'ce que l’entreprise doit faire ou fournir'))];
    if (quantites(a).length) b.push(tab(['Désignation', 'Unité', 'Quantité'], quantites(a).map(q => [q.designation, q.unite || '', String(q.quantite || '')]), [64, 18, 18]));
    if (lignes(a.contraintes).length) b.push(h('Contraintes à connaître'), l(lignes(a.contraintes)));
    b.push(h('Délais'), l(['Délai ou date d’exécution : ' + v(a.delai, 'délai d’exécution'), a.intervention ? 'Délai d’intervention en cas de demande : ' + a.intervention : '', a.visite ? 'Visite sur place' + (a.visiteObligatoire === 'oui' ? ' obligatoire' : '') + ' : ' + a.visite + (a.visiteObligatoire === 'oui' ? '. L’attestation signée ce jour-là est à joindre à la réponse. Les réponses aux questions posées sur place sont envoyées à toutes les entreprises' : '') : '']));
    if (a.nature === 'travaux' && a.abords === 'oui') b.push(h('Patrimoine protégé'), p('Le lieu est concerné par la protection d’un monument historique ou d’un site patrimonial remarquable. Les travaux qui modifient l’aspect extérieur demandent une autorisation préalable (articles L. 621-32 et L. 632-1 du code du patrimoine). Ils ne commencent pas avant cette autorisation et respectent ses prescriptions.'));
    if (a.nature === 'travaux' && a.public === 'oui') b.push(h('Bâtiment ouvert au public'), p('Le bâtiment reçoit du public. Si les travaux l’aménagent ou le modifient, ils ne commencent pas avant l’autorisation prévue à l’' + refLongue('L. 122-3') + ', et respectent ses prescriptions.'));
    const r = reglesFamille(a);
    if (r.length) b.push(h('Règles à respecter'), l(r));
    if (a.conditionEnv) b.push(h('Environnement'), p(a.conditionEnv));
    return b;
  }
  const criteres = a => (a.criteres || []).filter(c => c.nom);
  const attestations = 'les attestations sociales et l’immatriculation prévues à l’article D. 8222-5 du code du travail';
  // La durée pendant laquelle l'offre engage l'entreprise : fixée par la commune, pour laisser le temps de décider.
  const validite = a => v(a.validite, 'durée de validité des offres, en jours') + ' jours';
  const RAISONS_LOTS = { coordination: 'la commune n’est pas en mesure d’assurer par elle-même l’organisation, le pilotage et la coordination', concurrence: 'le découpage est de nature à restreindre la concurrence', execution: 'le découpage risque de rendre l’exécution techniquement difficile ou financièrement plus coûteuse', unique: 'l’achat ne permet pas d’identifier des prestations distinctes' };
  const AMIANTE_JOINT = a => (a.nature === 'travaux' && a.amiante === 'fait' ? ['Le rapport de recherche d’amiante'] : []);
  const RESEAUX_JOINTS = a => (a.famille === 'voirie' ? ['La déclaration de projet de travaux et les réponses des exploitants de réseaux'] : []);

  // ——— Demande de devis (RG-03 : ni procédure adaptée, ni règlement de consultation) ———
  function demandeDevis(a) {
    const c = criteres(a);
    return { id: 'demande-devis', nom: 'Demande de devis', titre: 'Demande de devis', blocs: [
      entete(a, [['Réponse attendue avant le', v(dateFr(a.dateLimite), 'date limite de réponse')], ['À envoyer à', v(a.courriel, 'adresse de réponse')], ['Questions', v(a.contact, 'service à contacter')]]),
      p('Madame, Monsieur,'), p('La commune souhaite recevoir votre meilleure proposition pour le besoin décrit ci-dessous.'),
      ...blocsBesoin(a),
      h('Ce que votre devis doit contenir'),
      l(['Le prix hors taxes de chaque ligne, le taux de TVA et le total toutes taxes comprises', 'Votre délai d’exécution', 'Un prix valable au moins ' + validite(a) + ' après la date limite de réponse', 'La description des produits ou des méthodes proposés', ...(a.visiteObligatoire === 'oui' ? ['L’attestation de visite'] : []), ...lignes(a.piecesExigees)]),
      p('Le tableau de prix joint peut vous servir de modèle.'),
      ...(AMIANTE_JOINT(a).concat(RESEAUX_JOINTS(a), a.contratDevis === 'oui' ? ['Le contrat qui sera signé avec l’entreprise retenue'] : []).length ? [h('Documents joints'), l(AMIANTE_JOINT(a).concat(RESEAUX_JOINTS(a), a.contratDevis === 'oui' ? ['Le contrat qui sera signé avec l’entreprise retenue'] : []))] : []),
      h('Comment la commune choisira'),
      c.length ? l(c.map(x => x.nom + (x.points ? ' : ' + x.points + ' points' : '') + (x.sous ? ' (' + x.sous + ')' : ''))) : p(v('', 'critères de choix')),
      ...(a.coutComplet === 'oui' ? [p(COUT_ANNONCE(a))] : []),
      h('Bon à savoir'),
      l(['Cette demande n’engage pas la commune. Seul un accord écrit de la commune vaut commande.', 'Les conditions de cette demande l’emportent sur les conditions générales de l’entreprise, même jointes au devis. Aucune somme n’est versée à la commande, sauf avance écrite.', 'Le paiement intervient sous trente jours (' + code('R. 2192-10') + ').', 'Les factures sont transmises sous forme électronique (' + code('L. 2192-1') + ')' + (a.siret ? ', au nom de l’acheteur, SIRET ' + ecrireSiret(a.siret) : '') + '.', a.total >= G.n('vigilance') ? 'Avant l’accord, l’entreprise retenue remet ' + attestations + '.' : '']),
      p('Cordialement,'), p(v(a.signataire, 'nom et fonction du signataire')),
    ] };
  }
  const cadrePrix = a => ({ id: 'cadre-prix', nom: 'Tableau de prix à remplir', titre: 'Tableau de prix à remplir par l’entreprise', blocs: [entete(a), tableauPrix(a), p('Entreprise : ……………………………………………   Date : …………………'), p('Validité du prix : ' + validite(a) + ' après la date limite de réponse')] });

  // ——— Consultation ———
  function description(a) { return { id: 'description', nom: 'Description du besoin', titre: 'Description du besoin', blocs: [entete(a), ...blocsBesoin(a)] }; }

  function tableauCriteres(a) {
    const c = criteres(a);
    if (!c.length) return p(v('', 'critères et points'));
    return tab(['Critère', 'Ce qui sera regardé', 'Points'], c.map(x => [x.nom, x.sous || (x.prix ? 'Total du tableau de prix' : v('', 'sous-critères de « ' + x.nom + ' »')), String(x.points || v('', 'points de « ' + x.nom + ' »'))]), [26, 58, 16]);
  }
  function lettreConsultation(a) {
    const prix = criteres(a).find(c => c.prix);
    return { id: 'lettre-consultation', nom: 'Lettre de consultation', titre: 'Lettre de consultation', blocs: [
      entete(a, [['Date et heure limites', v(dateFr(a.dateLimite), 'date limite de réponse') + ' à ' + v(a.heureLimite, 'heure limite')], ['Réponse à déposer sur', v(a.profil, 'adresse du profil d’acheteur')], ['Questions', 'Sur le profil d’acheteur, au plus tard le ' + v(dateFr(a.dateQuestions), 'date limite des questions')]].concat(codeAchat(a))),
      h('1. La procédure'),
      p('Ce marché est passé selon une procédure adaptée, dont la commune fixe les modalités (articles R. 2123-1 et R. 2123-4 du code de la commande publique).'),
      p(a.lots ? 'Le marché est découpé en lots : ' + a.lots : 'Le marché n’est pas découpé en lots. Raison : ' + (RAISONS_LOTS[a.casLots] || v('', 'raison prévue par la loi')) + '. ' + 'Dans les faits : ' + v(a.raisonLots, 'faits qui expliquent l’absence de lots') + ' ' + '(articles L. 2113-10 et L. 2113-11 du code de la commande publique).'),
      p(a.variantes === 'oui' ? 'Les variantes sont acceptées : l’entreprise peut proposer une autre solution, en plus de l’offre demandée.' : 'Les variantes ne sont pas acceptées (article L. 2151-2 du code de la commande publique).'),
      p('Chaque offre reste valable ' + validite(a) + ' après la date limite de réponse.'),
      h('2. Les documents remis'), l(['La présente lettre', 'Le contrat, à compléter et à signer par l’entreprise retenue', 'La description du besoin', 'Le tableau de prix', ...(a.coutComplet === 'oui' ? ['Les données de coût à remplir'] : []), 'Le cadre de réponse technique', ...AMIANTE_JOINT(a), ...RESEAUX_JOINTS(a)]),
      h('3. Ce que vous devez envoyer'),
      p('La réponse est envoyée par voie électronique (article R. 2132-7 du code de la commande publique).'),
      l(['Une déclaration sur l’honneur indiquant que vous n’êtes dans aucun cas d’exclusion (article R. 2143-3 du code de la commande publique)', ...listeOuManque(a.capacites, 'renseignements utiles sur l’entreprise, ou « aucun »'), 'Le tableau de prix rempli', ...(a.coutComplet === 'oui' ? ['Les données de coût remplies, avec les justificatifs'] : []), 'Le cadre de réponse technique rempli', ...(a.visiteObligatoire === 'oui' ? ['L’attestation de visite'] : []), ...lignes(a.piecesExigees)]),
      p('Une pièce exigée qui manque peut faire rejeter l’offre. La commune peut demander à toutes les entreprises concernées de régulariser leur offre (article R. 2152-2 du code de la commande publique).'),
      h('4. Comment la commune choisira'), tableauCriteres(a),
      ...(a.coutComplet === 'oui' ? [p(COUT_ANNONCE(a))] : []),
      p((a.coutComplet === 'oui' ? 'Note de coût = (coût complet le plus bas ÷ coût complet de l’offre) × ' : 'Note de prix = (prix le plus bas ÷ prix de l’offre) × ') + (prix && prix.points ? prix.points : v('', 'points du critère prix')) + '.'),
      p('Un prix qui paraît anormalement bas donne lieu à une demande d’explications avant toute décision (article R. 2152-3 du code de la commande publique).'),
      h('5. Négociation'),
      p(a.negociation === 'oui' ? 'La commune peut négocier avec les entreprises, dans le respect de leur égalité. Elle se réserve la possibilité d’attribuer le marché sur la base des offres initiales, sans négociation (article R. 2123-5 du code de la commande publique).' : 'Il n’y aura pas de négociation.'),
      h('6. Après le choix'),
      l(['Avant la signature, l’entreprise pressentie remet ' + attestations + ', ainsi que le certificat montrant que ses impôts sont à jour (articles L. 2141-2 et R. 2143-7 du code de la commande publique).', 'Chaque entreprise non retenue est informée sans délai (article R. 2181-1 du code de la commande publique). Elle peut demander les raisons du rejet, qui lui sont données sous quinze jours (article R. 2181-2).', 'Tribunal compétent en cas de litige : ' + v(a.tribunal, 'tribunal administratif du lieu d’exécution') + '. Son greffe renseigne sur les voies et les délais de recours.']),
    ] };
  }

  // ——— Contrat unique : clauses particulières valant acte d'engagement ———
  function clausePrix(a) {
    const b = [p(a.formePrix === 'unitaire' ? 'Les prix sont unitaires. Ils s’appliquent aux quantités réellement exécutées (article R. 2112-6 du code de la commande publique).' : 'Le prix est forfaitaire : il reste le même quelles que soient les quantités exécutées (article R. 2112-6 du code de la commande publique). Les quantités du tableau de prix sont indicatives.')];
    if (a.revision === 'revisable') return b.concat(p('Le prix est révisable. Date du prix initial, formule et périodicité : ' + v(a.formuleRevision, 'formule de révision') + '.'));
    return b.concat(p('Le prix est ferme. Il est actualisé si plus de trois mois s’écoulent entre la date à laquelle l’entreprise a fixé son prix et le début de l’exécution. L’actualisation se fait aux conditions économiques d’une date antérieure de trois mois au début de l’exécution (article R. 2112-11 du code de la commande publique). Indice utilisé : ' + v(a.indice, 'indice d’actualisation') + '.'));
  }
  function clauseAvance(a) {
    if (!(a.total > G.n('avance')) || a.delaiCourt === 'oui') return p('Aucune avance n’est prévue. Elle devient obligatoire si le montant du marché dépasse 50 000 € HT et le délai d’exécution deux mois (article R. 2191-3 du code de la commande publique).');
    return p('Une avance est versée à l’entreprise si le montant du marché dépasse 50 000 € HT et le délai d’exécution deux mois. Taux : ' + v(a.avance, 'taux de l’avance, entre 5 et 30 %') + '.' + (a.grande === 'oui' ? ' Si l’entreprise est petite ou moyenne, ce taux est d’au moins 10 %.' : '') + ' (Articles R. 2191-3 et R. 2191-7 du code de la commande publique.)');
  }
  function contrat(a) {
    const g = F.ccagPour(a.famille, a.nature), propre = lignes(a.penalite)[0], art = [];
    const ajoute = (titre, ...b) => art.push(h('Article ' + (art.filter(x => x.t === 'h').length + 1) + '. ' + titre), ...b);
    ajoute('Objet', p(v(a.objet, 'objet de l’achat') + '. Lieu d’exécution : ' + v(lieuComplet(a), 'lieu d’exécution') + '.'));
    ajoute('Documents du marché', p('En cas de contradiction, les documents s’appliquent dans cet ordre :'), l(['Le présent contrat, qui vaut acte d’engagement, et son tableau de prix', 'La description du besoin', 'Le ' + g.long + ' (« ' + g.nom + ' »), approuvé par arrêté du 30 mars 2021 modifié', 'L’offre technique de l’entreprise']));
    ajoute('Durée et délai', p('Durée du marché : ' + v(a.duree, 'durée du marché') + '. Délai d’exécution : ' + v(a.delai, 'délai d’exécution') + '.' + (a.nature === 'travaux' ? ' Ce délai part de la date fixée par l’ordre de service.' : '')), ...(a.nature === 'travaux' ? [p('La période de préparation du chantier dure ' + v(a.preparation, 'durée de la préparation du chantier') + '. Elle est comprise dans le délai d’exécution (article 28.1 du ' + g.nom + ').')] : []));
    ajoute('Prix', ...clausePrix(a));
    ajoute('Avance', clauseAvance(a));
    ajoute('Paiement', p('Les factures sont transmises sous forme électronique (article L. 2192-1 du code de la commande publique). La commune paie sous trente jours (article R. 2192-10). Tout retard donne droit à des intérêts moratoires et à une indemnité de 40 € (articles L. 2192-13 et D. 2192-35).'), ...(a.comptable ? [p('Comptable chargé du paiement : ' + a.comptable + '.')] : []));
    ajoute('Acomptes', p((a.nature === 'travaux' ? 'Pour ces travaux, des acomptes sont versés chaque mois, quelle que soit la taille de l’entreprise.' : 'Pour ces fournitures ou ces services, des acomptes sont versés au moins tous les trois mois, ou chaque mois si l’entreprise est petite, moyenne ou artisanale et le demande.') + ' Ils paient les prestations déjà exécutées. Un acompte ne dépasse pas leur valeur (articles L. 2191-4 et R. 2191-22 du code de la commande publique).'));
    ajoute('Retenue de garantie', p(a.retenue ? 'Une retenue de garantie de ' + a.retenue + ' est appliquée. Elle ne dépasse pas 5 % du montant du marché' + (a.grande === 'oui' ? ', ou 3 % si l’entreprise est petite ou moyenne' : a.grande === 'non' ? '' : ', ou le plafond plus bas prévu pour certaines entreprises') + ' (article R. 2191-33 du code de la commande publique).' : 'Aucune retenue de garantie n’est appliquée.'));
    ajoute('Retard', p(propre ? 'Pénalité par jour de retard : ' + propre + '. Avant de l’appliquer, la commune invite l’entreprise, par écrit, à présenter ses observations. Les autres règles du ' + g.nom + ' sur les pénalités restent applicables.' : 'Les pénalités sont celles du ' + g.nom + ' (article ' + g.penalite.split('art. ')[1] + ') : ' + g.formule + '. Leur total ne dépasse pas 10 % du montant hors taxes du marché.'), ...(a.sansFranchise === 'oui' && g.franchise ? [p('Elles sont dues dès le premier euro.')] : []));
    ajoute('Environnement', p(v(String(a.conditionEnv || '').trim().replace(/\.$/, ''), 'condition d’exécution sur l’environnement') + ' (article L. 2112-2 du code de la commande publique).'));
    ajoute('Assurances et attestations', l(['L’entreprise justifie de ses assurances ' + (g.assurance ? 'dans les quinze jours de la notification et ' : '') + 'avant tout début d’exécution' + (g.assurance ? ' (' + g.nom + ', article ' + g.assurance.split('art. ')[1] + ')' : '') + '.', 'Elle a remis avant la signature ' + attestations + '. Elle les redonne tous les six mois.']));
    if (a.nature === 'travaux' && a.moe === 'non') ajoute('Conduite du chantier', p('Aucun maître d’œuvre n’est désigné. La commune exerce elle-même les missions que le ' + g.nom + ' lui confie, notamment la visite de fin de chantier, le procès-verbal et la vérification des décomptes.'));
    if (a.servicePublic === 'oui') ajoute('Égalité, laïcité et neutralité', p('L’entreprise participe à l’exécution d’un service public. Elle assure l’égalité des usagers et veille au respect des principes de laïcité et de neutralité. Ses salariés s’abstiennent notamment de manifester leurs opinions politiques ou religieuses et traitent chacun de façon égale (article 1 de la loi n° 2021-1109).'), p('Contrôle et sanction : ' + v(a.sanctionLaicite, 'comment la commune contrôle ces obligations, et ce qui se passe si l’entreprise ne les respecte pas') + '.'));
    if (a.donneesPerso === 'oui') ajoute('Données personnelles', p('Pour exécuter le contrat, l’entreprise utilise des données sur des personnes pour le compte de la commune (article 28 du règlement général sur la protection des données). Objet, durée et but : ' + v(a.donneesObjet, 'quelles données, sur qui, pour quoi faire, pendant combien de temps') + '.'), l(['L’entreprise n’utilise ces données que sur instruction écrite de la commune', 'Les personnes qui y accèdent sont tenues à la confidentialité', 'Elle les protège contre la perte et l’accès non autorisé', 'Elle ne fait pas appel à une autre entreprise pour ces données sans l’accord écrit de la commune', 'Elle aide la commune à répondre aux personnes et à traiter une fuite de données', 'À la fin, elle efface les données ou les rend, au choix de la commune', 'Elle fournit les informations qui prouvent le respect de ces règles et accepte les contrôles']));
    ajoute('Sous-traitance', p('L’entreprise peut sous-traiter une partie du marché si elle l’a déclaré et si la commune a accepté le sous-traitant et ses conditions de paiement (article L. 2193-4 du code de la commande publique). À partir de 5 000 € HT sous-traités, elle remet aussi les documents montrant que le sous-traitant est en règle. La commune les demande à nouveau pendant l’exécution (article L. 8222-1-1 du code du travail).'));
    ajoute(a.nature === 'travaux' ? 'Réception et garantie' : 'Vérification et garantie', p(a.nature === 'travaux' ? 'La réception est prononcée dans les conditions du ' + g.nom + ' (articles 41 à 44). L’entreprise doit la garantie de parfait achèvement pendant un an (article 44.1).' : 'La commune vérifie les prestations dans les conditions du ' + g.nom + '.' + (g.nom.includes('Fournitures') ? ' La garantie minimale est d’un an (article 33).' : g.nom.includes('intellectuelles') ? ' La garantie minimale est d’un an (article 30).' : '')));
    ajoute('Modification et fin du marché', p('Le marché peut être modifié dans les cas prévus à l’article L. 2194-1 du code de la commande publique. La commune peut le résilier en cas de faute d’une gravité suffisante ou pour un motif d’intérêt général (article L. 2195-3).'));
    ajoute('Litiges', p('Tribunal compétent : ' + v(a.tribunal, 'tribunal administratif du lieu d’exécution') + '.'));
    ajoute('Dérogations au ' + g.nom, p([propre ? g.derogation : '', a.sansFranchise === 'oui' ? g.franchise : ''].filter(Boolean).length ? 'L’article « Retard » du présent contrat déroge à l’article ' + [propre ? g.derogation : '', a.sansFranchise === 'oui' ? g.franchise : ''].filter(Boolean).join(' et à l’article ') + ' du ' + g.nom + '.' : a.nature === 'travaux' ? 'L’article « Durée et délai » fixe la durée de la préparation, comme l’article 28.1 du ' + g.nom + ' le permet. Aucune autre dérogation.' : 'Aucune.'));
    return { id: 'contrat', nom: 'Contrat', titre: 'Contrat', blocs: [entete(a, codeAchat(a)), ...art, { t: 'h', x: 'Engagement', saut: true },
      tab([], [['Entreprise', ''], ['Adresse', ''], ['Numéro SIRET', ''], ['Montant HT', ''], ['TVA', ''], ['Montant TTC', '']], [35, 65]),
      tab(['Pour l’entreprise', 'Pour la commune'], [['Nom et fonction :\n\nDate et signature :\n\n\n', v(a.signataire, 'nom et fonction du signataire') + '\n\nDate et signature :\n\n\n']], [50, 50])] };
  }
  /* Le texte à recopier dans le formulaire du BOAMP, du journal d'annonces légales ou du profil d'acheteur. */
  function avisPublicite(a) {
    const c = criteres(a);
    return { id: 'avis-publicite', nom: 'Texte pour publier l’avis', titre: 'Texte pour publier l’avis', blocs: [p('À recopier dans le formulaire du support choisi. Ce document ne s’envoie pas tel quel : le formulaire peut demander d’autres informations.'), entete(a, codeAchat(a)),
      l(['Procédure adaptée, ' + (a.negociation === 'oui' ? 'avec négociation possible' : 'sans négociation'), a.lots ? 'Lots : ' + a.lots : 'Marché non découpé en lots', a.variantes === 'oui' ? 'Variantes acceptées' : 'Variantes non acceptées', 'Durée ou délai : ' + v(a.duree || a.delai, 'durée ou délai du marché'), 'Critères : ' + (c.length ? c.map(x => x.nom + (x.points ? ', ' + x.points + ' points' : '')).join(' ; ') : v('', 'critères et points')), 'Date et heure limites : ' + v(dateFr(a.dateLimite), 'date limite de réponse') + ' à ' + v(a.heureLimite, 'heure limite'), 'Documents et dépôt des réponses : ' + v(a.profil, 'adresse du profil d’acheteur'), 'Tribunal compétent : ' + v(a.tribunal, 'tribunal administratif du lieu d’exécution')]),
      h('Après la publication'), l(['Garder la preuve de la parution : date, support et copie de l’avis.', 'Vérifier que les documents se téléchargent sans compte ni paiement.', 'Vérifier que la date limite est la même partout.'])] };
  }
  function cadreReponse(a) {
    const b = [entete(a), p('Répondez dans chaque case. La commune ne regarde que ce qui correspond aux critères annoncés.')];
    for (const c of criteres(a).filter(x => !x.prix)) for (const s of (c.sous ? c.sous.split(/,\s*/) : [c.nom])) b.push(tab([c.nom + ' — ' + s], [['\n\n\n']], [100]));
    return { id: 'cadre-reponse', nom: 'Cadre de réponse technique', titre: 'Cadre de réponse technique', blocs: b };
  }

  /* RG-29 : « la commune » devient « la communauté de communes », « la métropole » ou « la personne publique » selon l'acheteur.
     Les textes de l'agent sont protégés par un signe invisible avant la rédaction : seuls nos propres mots changent. */
  const SIGNE = '\u2060', copie = (x, f, sauf = []) => (typeof x === 'string' ? f(x) : Array.isArray(x) ? x.map(y => copie(y, f, sauf)) : x && typeof x === 'object' && !(ArrayBuffer.isView(x) || x instanceof Map) ? Object.fromEntries(Object.entries(x).map(([k, y]) => [k, sauf.includes(k) ? y : copie(y, f, sauf)])) : x);
  const proteger = x => copie(x, t => t.replace(/ommune/g, 'omm' + SIGNE + 'une'), ['documents', 'table', 'genre']);
  const accorder = (doc, genre) => copie(doc, t => t.split(/(\[À COMPLÉTER : [^\]]+\])/).map(m => (m.startsWith('[À COMPLÉTER') ? m : m.replace(/([Ll]a )commune(?![\p{L}])/gu, '$1' + genre))).join('').split(SIGNE).join(''));
  // Un mot qui ne désigne pas un acheteur (« achat », venu de la phrase d'accueil) laisse « la commune ».
  const ACHETEUR = /^(?:communauté|métropole|personne publique)/;
  const selonAcheteur = f => (a, ...suite) => { if (!ACHETEUR.test(a.genre || '')) return f(a, ...suite); const d = f(proteger(a), ...suite.map(proteger)); return Array.isArray(d) ? d.map(x => accorder(x, a.genre)) : accorder(d, a.genre); };

  // Le coût complet s'annonce dans le dossier : mêmes données et même méthode pour tous (R. 2152-10). Module chargé à l'appel : il dépend de celui-ci.
  const coutDemande = a => (a.coutComplet === 'oui' ? [(nodeReq ? require('./mieux.js') : racine.AJ.mieux).cadreCout(a)] : []);
  const COUT_ANNONCE = a => 'Le prix est jugé sur le coût complet : achat, énergie, entretien et fin de vie, pendant ' + v(a.coutAnnees, 'durée d’usage retenue, en années') + ' ans. La méthode et les données demandées figurent dans le document « Données de coût à remplir » (articles R. 2152-9 et R. 2152-10 du code de la commande publique).';
  const documentsPour = selonAcheteur((a, type) => (type === 'devis' ? [demandeDevis(a), cadrePrix(a), ...coutDemande(a), ...(a.contratDevis === 'oui' ? [contrat(a)] : [])] : type === 'consultation' ? [lettreConsultation(a), contrat(a), description(a), cadrePrix(a), ...coutDemande(a), cadreReponse(a), avisPublicite(a)] : []));

  function texteDe(doc) {
    return doc.blocs.map(b => (b.t === 'l' ? b.x.map(x => '- ' + x).join('\n') : b.t === 'tab' ? [b.entetes, ...b.rangs].filter(r => r.length).map(r => r.join(' | ')).join('\n') : b.x)).join('\n');
  }
  // RG-04 : ce qui reste vide, sans doublon.
  const manquants = docs => [...new Set(docs.flatMap(d => [...(d.titre + '\n' + texteDe(d)).matchAll(MANQUE)].map(m => m[1])))];

  const api = { selonAcheteur, ecrireSiret, documentsPour, demandeDevis, cadrePrix, lettreConsultation, contrat, description, cadreReponse, texteDe, manquants, v, h, p, l, tab, entete, dateFr, euros, lignes, criteres, refLongue };
  racine.AJ = Object.assign(racine.AJ || {}, { trames: api });
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);

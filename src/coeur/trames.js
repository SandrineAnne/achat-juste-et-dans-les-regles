/* Achat juste — rédaction des documents (RG-03, RG-04, RG-05, RG-17, RG-20, RG-22, RG-26).
   Un document = { id, nom, titre, blocs } ; un bloc = { t:'h'|'p'|'l'|'tab'|'note', … }.
   Ce qui manque s'écrit « [À COMPLÉTER : …] » : jamais de valeur inventée. */
(function (racine) {
  'use strict';
  const nodeReq = typeof require === 'function' && typeof module !== 'undefined';
  const F = nodeReq ? require('./familles.js') : racine.AJ.familles;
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
  const reglesFamille = a => (F.FAMILLES[a.famille] || F.FAMILLES.autre).regles.map(r => r.texte + ' (' + refLongue(r.source) + ')');
  const CODES = { 'L. 621-32': 'code du patrimoine', 'L. 632-1': 'code du patrimoine', 'L. 541-2': 'code de l’environnement', 'R. 554-21': 'code de l’environnement', 'R. 554-25': 'code de l’environnement', 'R. 4412-97': 'code du travail', 'R. 4512-7': 'code du travail', 'L. 4532-2': 'code du travail', 'D. 8222-5': 'code du travail', 'L. 241-1': 'code des assurances', '1792-6': 'code civil', 'L. 253-7': 'code rural et de la pêche maritime', 'L. 230-5-1': 'code rural et de la pêche maritime', 'L. 230-5-6': 'code rural et de la pêche maritime' };
  const refLongue = ref => 'article ' + ref + ' du ' + (CODES[ref] || 'code de la commande publique');

  function blocsBesoin(a) {
    const b = [h('Ce dont la commune a besoin'), p(v(a.contexte, 'situation actuelle et raison de l’achat')), l(listeOuManque(a.attendu, 'ce que l’entreprise doit faire ou fournir'))];
    if (quantites(a).length) b.push(tab(['Désignation', 'Unité', 'Quantité'], quantites(a).map(q => [q.designation, q.unite || '', String(q.quantite || '')]), [64, 18, 18]));
    if (lignes(a.contraintes).length) b.push(h('Contraintes à connaître'), l(lignes(a.contraintes)));
    b.push(h('Délais'), l(['Délai ou date d’exécution : ' + v(a.delai, 'délai d’exécution'), a.intervention ? 'Délai d’intervention en cas de demande : ' + a.intervention : '', a.visite ? 'Visite sur place : ' + a.visite : '']));
    if (a.nature === 'travaux' && a.abords === 'oui') b.push(h('Patrimoine protégé'), p('Le lieu est concerné par la protection d’un monument historique ou d’un site patrimonial remarquable. Les travaux qui modifient l’aspect extérieur demandent une autorisation préalable (articles L. 621-32 et L. 632-1 du code du patrimoine). Ils ne commencent pas avant cette autorisation et respectent ses prescriptions.'));
    const r = reglesFamille(a);
    if (r.length) b.push(h('Règles à respecter'), l(r));
    if (a.conditionEnv) b.push(h('Environnement'), p(a.conditionEnv));
    return b;
  }
  const criteres = a => (a.criteres || []).filter(c => c.nom);
  const attestations = 'les attestations sociales et l’immatriculation prévues à l’article D. 8222-5 du code du travail, à redonner tous les six mois';

  // ——— Demande de devis (RG-03 : ni procédure adaptée, ni règlement de consultation) ———
  function demandeDevis(a) {
    const c = criteres(a);
    return { id: 'demande-devis', nom: 'Demande de devis', titre: 'Demande de devis', blocs: [
      entete(a, [['Réponse attendue avant le', v(dateFr(a.dateLimite), 'date limite de réponse')], ['À envoyer à', v(a.courriel, 'adresse de réponse')], ['Questions', v(a.contact, 'service à contacter')]]),
      p('Madame, Monsieur,'), p('La commune souhaite recevoir votre meilleure proposition pour le besoin décrit ci-dessous.'),
      ...blocsBesoin(a),
      h('Ce que votre devis doit contenir'),
      l(['Le prix hors taxes de chaque ligne, le taux de TVA et le total toutes taxes comprises', 'Votre délai d’exécution et la durée de validité de votre prix', 'La description des produits ou des méthodes proposés', ...lignes(a.piecesExigees)]),
      p('Le tableau de prix joint peut vous servir de modèle.'),
      h('Comment la commune choisira'),
      c.length ? l(c.map(x => x.nom + (x.points ? ' : ' + x.points + ' points' : '') + (x.sous ? ' (' + x.sous + ')' : ''))) : p(v('', 'critères de choix')),
      h('Bon à savoir'),
      l(['Cette demande n’engage pas la commune. Seul un accord écrit de la commune vaut commande.', 'Le paiement intervient sous trente jours (' + code('R. 2192-10') + ').', 'Les factures sont transmises sous forme électronique (' + code('L. 2192-1') + ')' + (a.siret ? ', au nom de l’acheteur, SIRET ' + ecrireSiret(a.siret) : '') + '.', a.total >= 5000 ? 'L’entreprise retenue remet ' + attestations + '.' : '']),
      p('Cordialement,'), p(v(a.signataire, 'nom et fonction du signataire')),
    ] };
  }
  const cadrePrix = a => ({ id: 'cadre-prix', nom: 'Tableau de prix à remplir', titre: 'Tableau de prix à remplir par l’entreprise', blocs: [entete(a), tableauPrix(a), p('Entreprise : ……………………………………………   Date : …………………'), p('Validité du prix : ………… jours')] });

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
      p(a.lots ? 'Le marché est découpé en lots : ' + a.lots : 'Le marché n’est pas découpé en lots. Raison : ' + v(a.raisonLots, 'raison du choix de ne pas découper en lots') + ' (articles L. 2113-10 et L. 2113-11 du code de la commande publique).'),
      h('2. Les documents remis'), l(['La présente lettre', 'Le contrat, à compléter et à signer par l’entreprise retenue', 'La description du besoin', 'Le tableau de prix', 'Le cadre de réponse technique']),
      h('3. Ce que vous devez envoyer'),
      p('La réponse est envoyée par voie électronique (article R. 2132-7 du code de la commande publique).'),
      l(['Une déclaration sur l’honneur indiquant que vous n’êtes dans aucun cas d’exclusion (article R. 2143-3 du code de la commande publique)', ...listeOuManque(a.capacites, 'renseignements utiles sur l’entreprise, ou « aucun »'), 'Le tableau de prix rempli', 'Le cadre de réponse technique rempli', ...lignes(a.piecesExigees)]),
      p('Une pièce exigée qui manque peut faire rejeter l’offre. La commune peut demander à toutes les entreprises concernées de régulariser leur offre (article R. 2152-2 du code de la commande publique).'),
      h('4. Comment la commune choisira'), tableauCriteres(a),
      p('Note de prix = (prix le plus bas ÷ prix de l’offre) × ' + (prix && prix.points ? prix.points : v('', 'points du critère prix')) + '.'),
      p('Un prix qui paraît anormalement bas donne lieu à une demande d’explications avant toute décision (article R. 2152-3 du code de la commande publique).'),
      h('5. Négociation'),
      p(a.negociation === 'oui' ? 'La commune peut négocier avec les entreprises, dans le respect de leur égalité. Elle se réserve la possibilité d’attribuer le marché sur la base des offres initiales, sans négociation (article R. 2123-5 du code de la commande publique).' : 'Il n’y aura pas de négociation.'),
      h('6. Après le choix'),
      l(['L’entreprise retenue remet ' + attestations + '.', 'Chaque entreprise non retenue est informée sans délai (article R. 2181-1 du code de la commande publique). Elle peut demander les raisons du rejet, qui lui sont données sous quinze jours (article R. 2181-2).', 'Tribunal compétent en cas de litige : ' + v(a.tribunal, 'tribunal administratif du lieu d’exécution') + '. Son greffe renseigne sur les voies et les délais de recours.']),
    ] };
  }

  // ——— Contrat unique : clauses particulières valant acte d'engagement ———
  function clausePrix(a) {
    const b = [p(a.formePrix === 'unitaire' ? 'Les prix sont unitaires. Ils s’appliquent aux quantités réellement exécutées (article R. 2112-6 du code de la commande publique).' : 'Le prix est forfaitaire (article R. 2112-6 du code de la commande publique).')];
    if (a.revision === 'revisable') return b.concat(p('Le prix est révisable. Date du prix initial, formule et périodicité : ' + v(a.formuleRevision, 'formule de révision') + '.'));
    return b.concat(p('Le prix est ferme. Il est actualisé si plus de trois mois s’écoulent entre la date à laquelle l’entreprise a fixé son prix et le début de l’exécution. L’actualisation se fait aux conditions économiques d’une date antérieure de trois mois au début de l’exécution (article R. 2112-11 du code de la commande publique). Indice utilisé : ' + v(a.indice, 'indice d’actualisation') + '.'));
  }
  function clauseAvance(a) {
    if (!(a.total > 50000) || a.delaiCourt === 'oui') return p('Aucune avance n’est prévue. Elle devient obligatoire si le montant du marché dépasse 50 000 € HT et le délai d’exécution deux mois (article R. 2191-3 du code de la commande publique).');
    return p('Une avance est versée à l’entreprise si le montant du marché dépasse 50 000 € HT et le délai d’exécution deux mois. Taux : ' + v(a.avance, 'taux de l’avance, entre 5 et 30 %') + ' (articles R. 2191-3 et R. 2191-7 du code de la commande publique).');
  }
  function contrat(a) {
    const g = F.ccagPour(a.famille, a.nature), propre = lignes(a.penalite)[0], art = [];
    const ajoute = (titre, ...b) => art.push(h('Article ' + (art.filter(x => x.t === 'h').length + 1) + '. ' + titre), ...b);
    ajoute('Objet', p(v(a.objet, 'objet de l’achat') + '. Lieu d’exécution : ' + v(lieuComplet(a), 'lieu d’exécution') + '.'));
    ajoute('Documents du marché', p('En cas de contradiction, les documents s’appliquent dans cet ordre :'), l(['Le présent contrat, qui vaut acte d’engagement, et son tableau de prix', 'La description du besoin', 'Le ' + g.long + ' (« ' + g.nom + ' »), approuvé par arrêté du 30 mars 2021 modifié', 'L’offre technique de l’entreprise']));
    ajoute('Durée et délai', p('Durée du marché : ' + v(a.duree, 'durée du marché') + '. Délai d’exécution : ' + v(a.delai, 'délai d’exécution') + '.'));
    ajoute('Prix', ...clausePrix(a));
    ajoute('Avance', clauseAvance(a));
    ajoute('Paiement', p('Les factures sont transmises sous forme électronique (article L. 2192-1 du code de la commande publique). La commune paie sous trente jours (article R. 2192-10). Tout retard donne droit à des intérêts moratoires et à une indemnité de 40 € (articles L. 2192-13 et D. 2192-35).'), ...(a.comptable ? [p('Comptable chargé du paiement : ' + a.comptable + '.')] : []));
    ajoute('Retenue de garantie', p(a.retenue ? 'Une retenue de garantie de ' + a.retenue + ' est appliquée. Elle ne dépasse pas 5 % du montant du marché, ou le plafond plus bas prévu pour certaines entreprises (article R. 2191-33 du code de la commande publique).' : 'Aucune retenue de garantie n’est appliquée.'));
    ajoute('Retard', p(propre ? 'Pénalité par jour de retard : ' + propre + '. Avant de l’appliquer, la commune invite l’entreprise, par écrit, à présenter ses observations. Les autres règles du ' + g.nom + ' sur les pénalités restent applicables.' : 'Les pénalités sont celles du ' + g.nom + ' (article ' + g.penalite.split('art. ')[1] + ') : ' + g.formule + '. Leur total ne dépasse pas 10 % du montant hors taxes du marché.'));
    ajoute('Environnement', p(v(String(a.conditionEnv || '').trim().replace(/\.$/, ''), 'condition d’exécution sur l’environnement') + ' (article L. 2112-2 du code de la commande publique).'));
    ajoute('Assurances et attestations', l(['L’entreprise justifie de ses assurances ' + (g.assurance ? 'dans les quinze jours de la notification et ' : '') + 'avant tout début d’exécution' + (g.assurance ? ' (' + g.nom + ', article ' + g.assurance.split('art. ')[1] + ')' : '') + '.', 'Elle remet ' + attestations + '.']));
    ajoute('Sous-traitance', p('L’entreprise peut sous-traiter une partie du marché si elle l’a déclaré et si la commune a accepté le sous-traitant et ses conditions de paiement (article L. 2193-4 du code de la commande publique).'));
    ajoute(a.nature === 'travaux' ? 'Réception et garantie' : 'Vérification et garantie', p(a.nature === 'travaux' ? 'La réception est prononcée dans les conditions du ' + g.nom + ' (articles 41 à 44). L’entreprise doit la garantie de parfait achèvement pendant un an (article 1792-6 du code civil).' : 'La commune vérifie les prestations dans les conditions du ' + g.nom + '.' + (g.nom.includes('Fournitures') ? ' La garantie minimale est d’un an (article 33).' : '')));
    ajoute('Modification et fin du marché', p('Le marché peut être modifié dans les cas prévus à l’article L. 2194-1 du code de la commande publique. La commune peut le résilier pour faute grave ou pour un motif d’intérêt général (article L. 2195-3).'));
    ajoute('Litiges', p('Tribunal compétent : ' + v(a.tribunal, 'tribunal administratif du lieu d’exécution') + '.'));
    ajoute('Dérogations au ' + g.nom, p(propre ? 'L’article « Retard » du présent contrat déroge à l’article ' + g.derogation + ' du ' + g.nom + '.' : 'Aucune.'));
    return { id: 'contrat', nom: 'Contrat', titre: 'Contrat', blocs: [entete(a, codeAchat(a)), ...art, { t: 'h', x: 'Engagement', saut: true },
      tab([], [['Entreprise', ''], ['Adresse', ''], ['Numéro SIRET', ''], ['Montant HT', ''], ['TVA', ''], ['Montant TTC', '']], [35, 65]),
      tab(['Pour l’entreprise', 'Pour la commune'], [['Nom et fonction :\n\nDate et signature :\n\n\n', v(a.signataire, 'nom et fonction du signataire') + '\n\nDate et signature :\n\n\n']], [50, 50])] };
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
  const selonAcheteur = f => (a, ...suite) => { if (!a.genre || a.genre === 'commune') return f(a, ...suite); const d = f(proteger(a), ...suite.map(proteger)); return Array.isArray(d) ? d.map(x => accorder(x, a.genre)) : accorder(d, a.genre); };

  const documentsPour = selonAcheteur((a, type) => (type === 'devis' ? [demandeDevis(a), cadrePrix(a)] : type === 'consultation' ? [lettreConsultation(a), contrat(a), description(a), cadrePrix(a), cadreReponse(a)] : []));

  function texteDe(doc) {
    return doc.blocs.map(b => (b.t === 'l' ? b.x.map(x => '- ' + x).join('\n') : b.t === 'tab' ? [b.entetes, ...b.rangs].filter(r => r.length).map(r => r.join(' | ')).join('\n') : b.x)).join('\n');
  }
  // RG-04 : ce qui reste vide, sans doublon.
  const manquants = docs => [...new Set(docs.flatMap(d => [...(d.titre + '\n' + texteDe(d)).matchAll(MANQUE)].map(m => m[1])))];

  const api = { selonAcheteur, ecrireSiret, documentsPour, demandeDevis, cadrePrix, lettreConsultation, contrat, description, cadreReponse, texteDe, manquants, v, h, p, l, tab, entete, dateFr, euros, lignes, criteres, refLongue };
  racine.AJ = Object.assign(racine.AJ || {}, { trames: api });
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);

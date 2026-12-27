/* Achat juste — trace du choix et courriers (RG-10, RG-19, RG-22, RG-24, RG-25, RG-26, RG-93 à RG-97). */
(function (racine) {
  'use strict';
  const nodeReq = typeof require === 'function' && typeof module !== 'undefined';
  const T = nodeReq ? require('./trames.js') : racine.AJ.trames, P = nodeReq ? require('./prix.js') : racine.AJ.prix, S = nodeReq ? require('./seuils.js') : racine.AJ.seuils;
  const { h, p, l, tab, v, entete, dateFr } = T, plein = x => String(x == null ? '' : x).trim(), nu = x => plein(x).toLowerCase().replace(/[\s.,;:]+/g, ' ').trim();

  // Un constat n'entre dans la note que si l'agent l'a validé (RG-24).
  const valide = (constats, e, c) => { const x = (constats[e] || {})[c]; return x && x.valide ? x : null; };

  // RG-96 : dire si une IA a aidé, et ce que l'outil a calculé. Jamais une phrase toute faite.
  const aideIA = comp => Object.values(comp.constats || {}).some(k => Object.values(k || {}).some(x => x && x.source === 'ia')) || (comp.suitesIA || []).length > 0 || (comp.contradictions || []).length > 0 || (comp.questions || []).some(q => q && q.ia);
  const noteCalculee = (a, comp) => T.criteres(a).some(c => c.prix && Number(c.points) > 0) && (comp.entreprises || []).some(e => e.prix != null);
  function quiAnalyse(a, comp) {
    return 'L’analyse a été faite par les agents de la commune' + (aideIA(comp) ? ', avec l’aide d’une IA (' + v(comp.iaNom, 'nom de l’IA utilisée') + ') pour lire les offres. Seuls les constats validés par un agent comptent.' : '.')
      + (noteCalculee(a, comp) ? ' L’outil a calculé la note de prix avec la formule annoncée. Il n’a donné ni note globale, ni classement.' : ' L’outil n’a donné ni note, ni classement.');
  }

  /* interne : tout. communicable : ni prix unitaires, ni détail technique (RG-25). */
  function noteDeChoix(a, comp, version) {
    const interne = version === 'interne', c = T.criteres(a), masque = e => !interne && e.nom !== comp.choix && noteCalculee(a, comp); // avec la formule, le prix donne la note : elle ne se communique qu'à l'entreprise (CADA, n° 20228008)
    const b = [entete(a, [['Montant estimé', a.total ? T.euros(a.total) + ' HT' : v('', 'montant estimé')], ['Date', dateFr(comp.date) || v('', 'date de la décision')]]),
      h('Entreprises qui ont répondu'), tab(['Entreprise', 'Prix total HT'], comp.entreprises.map(e => [e.nom, masque(e) ? 'Masqué' : e.prix != null ? P.afficher(e.prix) : 'Non relevé']), [60, 40]),
      h('Critères annoncés'), l(c.length ? c.map(x => x.nom + (x.points ? ' : ' + x.points + ' points' : '')) : [v('', 'critères')])];
    if (interne) for (const e of comp.entreprises) {
      b.push(h('Constats : ' + e.nom), tab(['Critère', 'Constat', 'Source'], c.filter(x => !x.prix).map(x => { const k = valide(comp.constats, e.code, x.nom); return [x.nom, k ? k.constat : 'Non validé', k ? k.document + ', page ' + k.page : '']; }), [22, 53, 25]));
      if (e.explications) b.push(p('Prix : ' + e.explications));
    }
    b.push(h('Choix de la commune'), p('Entreprise retenue : ' + v(comp.choix, 'entreprise retenue') + '.'), p('Raisons, au regard des critères annoncés : ' + v(comp.raisons, 'raisons du choix') + '.'));
    if (interne) b.push(h('Liens déclarés'), p(v(comp.liens, 'déclaration des liens avec les entreprises')), h('Vérifications avant l’accord'), l(comp.verifications && comp.verifications.length ? comp.verifications : [v('', 'vérifications avant l’accord')]));
    else b.push({ t: 'note', x: 'Cette version ne contient ni prix unitaires ni détail technique des offres (article L. 311-6 du code des relations entre le public et l’administration). ' + (comp.entreprises.some(masque) ? 'Les prix des entreprises non retenues sont masqués : avec la formule annoncée, ils donneraient leur note (Commission d’accès aux documents administratifs, 26 janvier 2023, n° 20228008). ' : '') + 'Relisez-la avant de la communiquer.' });
    b.push(p(quiAnalyse(a, comp)));
    return { id: 'note-choix-' + version, nom: interne ? 'Note de choix interne' : 'Note de choix communicable', titre: interne ? 'Note de choix (document interne)' : 'Note de choix', blocs: b };
  }
  /* RG-93 : chaque conseil affiché par l'outil, et la suite donnée. « suite » vide = à dire par l'agent ; l'outil ne répond jamais à sa place. */
  const REPONSE = { oui: 'Suivi', non: 'Pas suivi' };
  function conseils(a, comp) {
    const d = S.demarche(a), c = comp.suites || {}, e = comp.entreprises || [], retenue = e.find(x => x.nom === comp.choix) || {}, bas = P.prixAExpliquer(e.map(x => x.prix)), r = [];
    const ajoute = (cle, sujet, conseil, x) => r.push({ cle, sujet, conseil, ref: '', suite: '', raison: '', ...x }), dit = cle => ({ suite: REPONSE[c[cle]] || '', raison: c[cle] === 'non' || (cle === 'proche' && c[cle]) ? plein(c[cle + 'Pourquoi']) : '', choix: true });
    if (!d.erreur) {
      const pour = a.nature === 'travaux' ? ' pour des travaux' : ' pour des fournitures ou des services', quand = dateFr(a.date), estime = ' L’achat est estimé à ' + T.euros(d.total) + ' HT : ', fin = pour + (quand ? ', à la date du ' + quand : '') + '.';
      ajoute('demarche', 'Démarche', d.type === 'devis' ? 'Demander des devis.' + estime + 'c’est moins que le seuil de ' + T.euros(d.seuil.montant) + ' HT' + fin
        : d.type === 'consultation' ? 'Lancer une consultation.' + estime + 'le seuil est de ' + T.euros(d.seuil.montant) + ' HT' + fin
          : 'Suivre une procédure formalisée.' + estime + 'le seuil est de ' + T.euros(d.formalise) + ' HT' + fin, { ref: d.type === 'formalisee' ? d.sourceFormalise : d.seuil.source, type: d.type, ...dit('demarche') });
      if (d.proche) ajoute('proche', 'Montant proche du seuil', a.nature === 'travaux' ? 'Compter tous les travaux de la même opération, même confiés à plusieurs entreprises.' : 'Compter ensemble tous les achats homogènes, même confiés à plusieurs entreprises.', { ref: a.nature === 'travaux' ? 'R. 2121-5' : 'R. 2121-6', ...dit('proche') });
      if (d.type === 'devis' && retenue.prix != null && retenue.prix / 100 >= d.seuil.montant) ajoute('depasse', 'Prix retenu au-dessus du seuil', 'Garder l’estimation faite avant de lancer l’achat, avec sa date. Si l’écart est grand, demander un avis juridique avant de signer.', { ref: 'R. 2121-3', suite: plein(a.justification) ? 'Écrit par la commune' : '', raison: plein(a.justification), champ: 'justification' });
    }
    e.forEach((x, i) => { if (bas[i]) ajoute('bas-' + x.code, 'Prix bas de ' + x.nom, 'Demander des explications : son prix est inférieur de ' + bas[i].ecart + '\u00a0% au prix médian des autres offres.', { ref: 'L. 2152-6', suite: plein(x.explications) ? 'Réponse de l’entreprise' : '', raison: plein(x.explications), champ: 'explications' }); });
    if (retenue.prix != null && e.some(x => x.prix != null && x.prix < retenue.prix)) ajoute('moins-cher', 'Un prix plus bas a été reçu', 'Dire pourquoi l’offre retenue est meilleure au regard des critères annoncés.', { suite: plein(comp.raisons) ? 'Raisons écrites' : '', raison: plein(comp.raisons), champ: 'raisons' });
    // Ce qui reste ouvert le jour du choix : l'outil le sait, il ne le cache pas ; la raison se demande.
    const ouvert = (cle, sujet, conseil, liste, debut) => { if (liste && liste.length) ajoute(cle, sujet, conseil, { suite: debut + '\n• ' + liste.join('\n• '), raison: plein(c[cle + 'Pourquoi']), pourquoi: cle + 'Pourquoi', nombre: liste.length }); };
    ouvert('constats', 'Constats non validés', 'Valider chaque constat avec le passage de l’offre.', comp.restants, 'Pas validés :');
    ouvert('verifications', 'Vérifications avant l’accord', 'Vérifier chaque point avant de s’engager.', comp.nonCochees, 'Pas cochés à cette date :');
    return r;
  }
  // La suite donnée, telle qu'elle s'écrit dans le document : réponse, puis raison. Rien n'est supposé.
  function suiteEcrite(x) {
    const sujet = ' (' + x.sujet.charAt(0).toLowerCase() + x.sujet.slice(1) + ')', raison = x.raison || (x.suite === REPONSE.non || x.pourquoi ? v('', 'raison' + sujet) : '');
    return (x.suite || v('', (x.choix ? 'conseil suivi ou non' : 'suite donnée') + sujet)) + (raison ? (x.pourquoi ? '\nRaison : ' : '. ') + raison : '');
  }
  // RG-94 : ce qu'une IA a proposé, et ce que l'agent en a fait.
  function suiteConstat(k) {
    const q = k.propose || {};
    if (!k.valide) return 'Pas validé';
    if (!plein(q.constat)) return 'Trouvé par l’agent : ' + k.constat;
    return nu(q.constat) === nu(k.constat) ? (nu(q.citation) === nu(k.citation) ? 'Relu et repris' : 'Repris, avec un autre passage') : 'Modifié par l’agent : ' + k.constat;
  }
  function propositionsIA(comp) {
    const nom = code => ((comp.entreprises || []).find(x => x.code === code) || {}).nom || 'Entreprise ' + code, r = [];
    for (const e of comp.entreprises || []) for (const [critere, k] of Object.entries((comp.constats || {})[e.code] || {})) if (k && k.source === 'ia') r.push([e.nom, critere, k.propose && plein(k.propose.constat) || (k.propose ? 'Rien trouvé' : 'Texte de départ non gardé'), suiteConstat(k)]);
    const la = code => (comp.entreprises || []).some(x => x.code === code); // une entreprise retirée n'attend plus de réponse
    for (const x of comp.contradictions || []) if (la(x.entreprise)) r.push([nom(x.entreprise), 'Contradiction', plein(x.constat), 'Pas traitée']);
    for (const q of comp.questions || []) if (q && q.ia && la(q.code)) r.push([nom(q.code), 'Question', plein(q.propose) || plein(q.texte), (q.garder ? 'Retenue pour être posée' : 'Pas retenue') + (plein(q.propose) && nu(q.propose) !== nu(q.texte) ? ', texte corrigé : ' + plein(q.texte) : '')]);
    for (const x of comp.suitesIA || []) if (x && typeof x.texte === 'string' && plein(x.texte)) r.push([nom(x.entreprise), x.quoi === 'question' ? 'Question' : 'Contradiction', plein(x.texte), plein(x.suite)]);
    return r;
  }
  // RG-97 : deux durées, deux points de départ. Le contrat se garde plus longtemps que les offres. Sans point final : les articles suivent.
  const aGarder = a => 'Garder les offres et tous les documents de la procédure au moins cinq ans après la signature, et le contrat avec ses pièces ' + (a.nature === 'travaux' ? 'au moins dix ans après la fin de l’exécution des travaux' : 'au moins cinq ans après la fin de l’exécution, dix ans pour la maîtrise d’œuvre et le contrôle technique');
  /* La trace du choix : ce que l'outil a conseillé, ce que la commune a décidé, et pourquoi (RG-93 à RG-97). */
  function traceDuChoix(a, comp) {
    const ia = propositionsIA(comp), c = T.criteres(a).find(x => x.prix && Number(x.points) > 0), complet = a.coutComplet === 'oui', article = ref => (!ref ? '' : / /.test(ref) && !/^[LRD]\. /.test(ref) ? ref : T.refLongue(ref));
    const b = [entete(a, [['Entreprise retenue', v(comp.choix, 'entreprise retenue')], ['Date', dateFr(comp.date) || v('', 'date de la décision')]]),
      h('Ce que l’outil a conseillé, ce que la commune a décidé'),
      tab(['Sujet', 'Conseil de l’outil', 'Suite donnée'], conseils(a, comp).map(x => [x.sujet, x.conseil.replace(/\.$/, '') + (x.ref ? ' (' + article(x.ref) + ').' : '.'), suiteEcrite(x)]), [18, 44, 38]),
      h('Comment le montant a été estimé'), p(v(a.justification, 'justification de l’estimation')),
      h('Le choix'), p('L’outil n’a proposé aucune entreprise. La commune a choisi, pour ces raisons : ' + v(plein(comp.raisons).replace(/\.$/, ''), 'raisons du choix') + '.')];
    if (c && noteCalculee(a, comp)) b.push(p('Note de prix calculée par l’outil : (' + (complet ? 'coût complet le plus bas ÷ coût complet de l’offre' : 'prix le plus bas ÷ prix de l’offre') + ') × ' + c.points + '.'));
    b.push(h('Liens avec les entreprises'), p(v(comp.liens, 'déclaration des liens avec les entreprises')), h('Aide d’une IA'));
    if (aideIA(comp)) b.push(p('IA utilisée : ' + v(comp.iaNom, 'nom de l’IA utilisée') + '. L’outil n’a contacté aucune IA : il a préparé un dossier masqué, et un agent a collé la réponse.'), ia.length ? tab(['Entreprise', 'Sujet', 'Proposé par l’IA', 'Suite donnée'], ia, [18, 16, 34, 32]) : p('Aucune proposition reprise.'));
    else b.push(p('Aucune réponse d’une IA n’a été collée dans l’outil pour cette comparaison.'));
    b.push(h('Signature'), p(v(a.signataire, 'nom et fonction du signataire')), p('Date et signature : ……………………………………………'),
      { t: 'note', x: 'À signer et à classer au dossier le jour de la décision. ' + aGarder(a) + ' (articles R. 2184-12 et R. 2184-13 du code de la commande publique). Ensuite, rien ne se détruit sans l’accord préalable des archives, en général le directeur des archives départementales (articles R. 212-4 et R. 212-14 du code du patrimoine).' }, { t: 'note', x: 'Une fois le marché signé, toute personne peut demander cette page (article L. 311-1 du code des relations entre le public et l’administration). Masquer d’abord le secret des affaires, la vie privée, tout jugement sur une personne et, par prudence, tout ce qui concerne les entreprises non retenues (article L. 311-6 du même code). Chacune peut voir ce qui la concerne.' });
    return { id: 'trace-du-choix', nom: 'La trace du choix', titre: 'La trace du choix', blocs: b };
  }
  const lettre = (id, nom, a, destinataire, corps) => ({ id, nom, titre: nom, blocs: [tab([], [['De', v(a.commune, 'nom de la commune') + ', ' + v(a.adresse, 'adresse de la mairie')], ['À', destinataire], ['Objet', v(a.objet, 'objet de l’achat')], ['Date', '…………………']], [18, 82]), p('Madame, Monsieur,'), ...corps, p('Cordialement,'), p(v(a.signataire, 'nom et fonction du signataire'))] });

  /* L'entreprise pressentie donne ses preuves AVANT la signature : après, on ne peut plus l'écarter pour solliciter la suivante (R. 2144-7, D. 8222-5). */
  function courrierPressenti(a, comp) {
    const c = a.type === 'consultation';
    return lettre('entreprise-pressentie', 'Demande de preuves avant signature', a, v(comp.choix, 'entreprise retenue'), [p('Nous envisageons de vous confier « ' + v(a.objet, 'objet de l’achat') + ' ». Avant tout accord, merci de nous envoyer, au plus tard le ' + v(T.dateFr(comp.preuvesAvant), 'date limite pour envoyer les preuves') + ' :'),
      l(['L’attestation de vos déclarations et paiements sociaux, datée de moins de six mois (article D. 8222-5 du code du travail)', 'La preuve de votre immatriculation', c ? 'Le certificat montrant que vos impôts sont à jour (articles L. 2141-2 et R. 2143-7 du code de la commande publique)' : '', 'Votre attestation d’assurance de responsabilité', a.nature === 'travaux' ? 'Votre attestation d’assurance décennale, si les travaux l’exigent' : '']),
      p('Cette lettre ne vaut pas commande : rien ne commence avant notre accord écrit.' + (c ? ' Sans ces preuves dans le délai indiqué, votre candidature devrait être écartée et l’entreprise suivante sollicitée (article R. 2144-7 du même code).' : ''))]);
  }
  function courrierAccord(a, comp) {
    const e = comp.entreprises.find(x => x.nom === comp.choix) || {};
    return lettre('courrier-accord', 'Courrier d’accord', a, v(comp.choix, 'entreprise retenue'), [p('Votre proposition est retenue pour « ' + v(a.objet, 'objet de l’achat') + ' », au prix de ' + (e.prix != null ? P.afficher(e.prix) + ' HT' : v('', 'prix retenu')) + '. Nous vous remercions pour le travail fourni.'),
      p(a.type === 'consultation' || a.contratDevis === 'oui' ? 'Vous trouverez ci-joint le contrat signé. Le marché prend effet à la date à laquelle vous recevez cette notification (article R. 2182-4 du code de la commande publique).' : 'Ce courrier vaut commande, aux conditions écrites dans notre demande de devis. Elles l’emportent sur vos conditions générales, y compris celles qui figurent sur votre devis.'),
      p('Nous sommes heureux de travailler avec vous.')]);
  }
  // RG-26 : motifs et tribunal. Le nom de l'attributaire et les avantages de son offre figurent d'emblée.
  function courrierRefus(a, comp, e) {
    const corps = [p('Votre proposition pour « ' + v(a.objet, 'objet de l’achat') + ' » n’a pas été retenue. Nous savons le temps que demande une réponse et vous en remercions.'),
      p('Raisons : ' + v((comp.motifs || {})[e.code], 'raisons du rejet de ' + e.nom) + '.'), p('Le marché est attribué à ' + v(comp.choix, 'entreprise retenue') + '. Avantages de son offre : ' + v(comp.raisons, 'raisons du choix') + '.')];
    if (a.type === 'consultation') corps.push(p('Tribunal compétent : ' + v(a.tribunal, 'tribunal administratif du lieu d’exécution') + '. Avant la signature du contrat, un recours en référé peut être déposé devant lui (article L. 551-1 du code de justice administrative). Son greffe renseigne sur les autres voies de recours et leurs délais.'));
    return lettre('courrier-refus-' + e.code, 'Courrier de rejet ' + e.nom, a, e.nom, corps);
  }
  // RG-19 : on demande, on n'écarte pas.
  const demandeExplications = (a, e) => lettre('explications-prix-' + e.code, 'Demande d’explications sur le prix ' + e.nom, a, e.nom, [p('Le prix de votre offre paraît bas au regard du besoin. Avant toute décision, nous souhaitons le comprendre (article R. 2152-3 du code de la commande publique).'),
    p('Merci de nous préciser, avant le ' + v('', 'date de réponse') + ' :'), l(['Le mode de fabrication, les moyens et les méthodes prévus', 'Les solutions techniques ou les conditions favorables dont vous disposez', 'Le respect des règles sociales et environnementales', 'La part sous-traitée et son prix, le cas échéant']), p('Votre offre reste examinée pendant cet échange.')]);

  // RG-40 : faire préciser, sans faire changer. Une seule lettre par entreprise.
  const demandePrecisions = (a, e, questions) => lettre('precisions-' + e.code, 'Demande de précisions ' + e.nom, a, e.nom, [p('Nous étudions votre proposition pour « ' + v(a.objet, 'objet de l’achat') + ' ». Pour bien la comprendre, merci de répondre aux questions suivantes avant le ' + v('', 'date de réponse') + ' :'), l(questions), p('Votre réponse précise votre offre. Elle ne change ni son contenu ni son prix.')]);

  const Q = T.selonAcheteur, api = { noteDeChoix: Q(noteDeChoix), traceDuChoix: Q(traceDuChoix), courrierPressenti: Q(courrierPressenti), courrierAccord: Q(courrierAccord), courrierRefus: Q(courrierRefus), demandeExplications: Q(demandeExplications), demandePrecisions: Q(demandePrecisions), conseils, propositionsIA, aideIA, aGarder, valide, lettre };
  racine.AJ = Object.assign(racine.AJ || {}, { trace: api });
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);

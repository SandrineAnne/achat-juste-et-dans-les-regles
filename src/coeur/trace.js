/* Achat juste — trace du choix et courriers (RG-10, RG-19, RG-22, RG-24, RG-25, RG-26). */
(function (racine) {
  'use strict';
  const nodeReq = typeof require === 'function' && typeof module !== 'undefined';
  const T = nodeReq ? require('./trames.js') : racine.AJ.trames, P = nodeReq ? require('./prix.js') : racine.AJ.prix;
  const { h, p, l, tab, v, entete, dateFr } = T;

  // Un constat n'entre dans la note que si l'agent l'a validé (RG-24).
  const valide = (constats, e, c) => { const x = (constats[e] || {})[c]; return x && x.valide ? x : null; };

  /* interne : tout. communicable : ni prix unitaires, ni détail technique (RG-25). */
  function noteDeChoix(a, comp, version) {
    const interne = version === 'interne', c = T.criteres(a);
    const b = [entete(a, [['Montant estimé', a.total ? T.euros(a.total) + ' HT' : v('', 'montant estimé')], ['Date', dateFr(comp.date) || v('', 'date de la décision')]]),
      h('Entreprises qui ont répondu'), tab(['Entreprise', 'Prix total HT'], comp.entreprises.map(e => [e.nom, e.prix != null ? P.afficher(e.prix) : 'Non relevé']), [60, 40]),
      h('Critères annoncés'), l(c.length ? c.map(x => x.nom + (x.points ? ' : ' + x.points + ' points' : '')) : [v('', 'critères')])];
    if (interne) for (const e of comp.entreprises) {
      b.push(h('Constats : ' + e.nom), tab(['Critère', 'Constat', 'Source'], c.filter(x => !x.prix).map(x => { const k = valide(comp.constats, e.code, x.nom); return [x.nom, k ? k.constat : 'Non validé', k ? k.document + ', page ' + k.page : '']; }), [22, 53, 25]));
      if (e.explications) b.push(p('Prix : ' + e.explications));
    }
    b.push(h('Choix de la commune'), p('Entreprise retenue : ' + v(comp.choix, 'entreprise retenue') + '.'), p('Raisons, au regard des critères annoncés : ' + v(comp.raisons, 'raisons du choix') + '.'));
    if (interne) b.push(h('Liens déclarés'), p(v(comp.liens, 'déclaration des liens avec les entreprises')), h('Vérifications avant l’accord'), l(comp.verifications && comp.verifications.length ? comp.verifications : [v('', 'vérifications avant l’accord')]));
    else b.push({ t: 'note', x: 'Cette version ne contient ni prix unitaires ni détail technique des offres (article L. 311-6 du code des relations entre le public et l’administration). Relisez-la avant de la communiquer.' });
    b.push(p('L’analyse a été faite par les agents de la commune. L’outil n’a ni noté ni classé les offres.'));
    return { id: 'note-choix-' + version, nom: interne ? 'Note de choix interne' : 'Note de choix communicable', titre: interne ? 'Note de choix (document interne)' : 'Note de choix', blocs: b };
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

  const S = T.selonAcheteur, api = { noteDeChoix: S(noteDeChoix), courrierPressenti: S(courrierPressenti), courrierAccord: S(courrierAccord), courrierRefus: S(courrierRefus), demandeExplications: S(demandeExplications), demandePrecisions: S(demandePrecisions), valide, lettre };
  racine.AJ = Object.assign(racine.AJ || {}, { trace: api });
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);

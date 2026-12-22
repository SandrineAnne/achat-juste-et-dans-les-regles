/* Achat juste — « Que faire si… ? » (RG-45). Une situation = ce qui compte, quoi faire, quoi éviter, le courrier.
   Une étape avec « r » s'appuie sur un texte ou une décision de la base ; sans « r », c'est un conseil pratique, et l'écran le dit.
   « si » réserve une étape à un cas : travaux, services (= fournitures et services), devis, consultation, cahier-travaux, cahier-services, sans-cahier. */
(function (racine) {
  'use strict';
  const T = 'CCAG-Travaux, art. ', F = 'CCAG-Fournitures et services, art. ';
  const e = (t, r, si) => ({ t, r: r ? [].concat(r) : [], ...(si ? { si } : {}) });
  const MOMENTS = [['offres', 'Pendant la mise en concurrence'], ['choix', 'Au moment de choisir'], ['chantier', 'Pendant l’exécution'], ['facture', 'Au moment de payer'], ['apres', 'Après la fin']];

  const SITUATIONS = [
    { id: 'aucune-offre', quand: 'offres', titre: 'Aucune entreprise ne répond', mots: 'pas de réponse zéro offre infructueux désert', doc: 'solliciter', voir: ['une-offre', 'renoncer'],
      bref: 'L’achat reste possible, sans tout recommencer, si les conditions annoncées ne changent pas pour l’essentiel.',
      faire: [e('Vérifier que rien n’est arrivé dans les délais, sur toutes les adresses annoncées.'),
        e('S’adresser directement à une entreprise, aux conditions déjà annoncées. Une nouvelle mise en concurrence n’est pas obligatoire.', 'R. 2122-2', 'consultation'),
        e('S’adresser à d’autres entreprises. Sous le seuil, aucune mise en concurrence n’est obligatoire.', 'R. 2122-8', 'devis'),
        e('Demander par téléphone à deux ou trois entreprises ce qui les a freinées : délai trop court, prix, dossier trop lourd.'),
        e('Si le besoin doit vraiment changer, arrêter cette procédure puis en lancer une nouvelle.', ['R. 2185-1', 'R. 2185-2'], 'consultation')],
      eviter: [e('Changer le prix, les quantités ou les exigences principales, puis traiter sans concurrence.', 'R. 2122-2', 'consultation')] },
    { id: 'une-offre', quand: 'offres', titre: 'Une seule entreprise répond', mots: 'unique offre seule candidat concurrence', doc: '', voir: ['trop-cher', 'renoncer'],
      bref: 'Les textes contenus dans cet outil n’interdisent pas de retenir une offre unique, et n’obligent pas à recommencer. Elle s’étudie comme les autres.',
      faire: [e('Vérifier que le délai laissé était suffisant pour cet achat.', 'R. 2151-1', 'consultation'), e('Étudier l’offre avec les critères annoncés, sans les alléger.', 'R. 2152-11', 'consultation'),
        e('Comparer le prix à l’estimation et à des achats semblables : l’étape « L’achat » en montre.'), e('Écrire pourquoi cette offre répond bien au besoin. C’est la preuve d’un choix réfléchi.'),
        e('Si elle ne convient pas, renoncer et dire pourquoi.', ['R. 2185-1', 'R. 2185-2'], 'consultation')],
      eviter: [e('Dire à l’entreprise qu’elle est seule avant la fin des échanges sur le prix.')], aide: 'Montant élevé ou doute sur la publicité faite : un juriste ou un service des marchés.' },
    { id: 'trop-cher', quand: 'offres', titre: 'Les offres dépassent le budget', mots: 'cher devis trop élevé dépasse crédits inacceptable budget', doc: 'sans-suite', voir: ['renoncer', 'une-offre'],
      bref: 'Rien n’oblige à commander. Mais une offre ne s’écarte pas pour son prix si le budget n’était pas fixé avant de lancer.',
      faire: [e('Retrouver la preuve des crédits prévus avant le lancement : budget voté, décision, délibération.', 'L. 2152-3', 'consultation'),
        e('Négociation annoncée : négocier avec les entreprises, à égalité.', ['R. 2152-1', 'R. 2123-5'], 'consultation'), e('Pas de négociation annoncée : éliminer les offres au-dessus des crédits.', 'R. 2152-1', 'consultation'),
        e('Demander aux entreprises ce qui coûte le plus, puis revoir le besoin et le redemander à toutes.', 'L. 3', 'devis'),
        e('Vérifier la démarche avec le nouveau montant : au-dessus du seuil, il faut consulter.', 'R. 2122-8', 'devis'), e('Ou renoncer, et expliquer pourquoi aux entreprises.', ['R. 2185-1', 'R. 2185-2'], 'consultation')],
      eviter: [e('Couper l’achat en morceaux pour le faire entrer dans le budget ou sous un seuil.', 'R. 2121-4')] },
    { id: 'hors-delai', quand: 'offres', titre: 'Une offre arrive en retard', mots: 'hors délai après l’heure limite tardive', doc: 'hors-delai', voir: ['piece-manque'],
      bref: 'Dans une consultation, une offre reçue après l’heure limite est éliminée, même pour quelques minutes.',
      faire: [e('Garder la preuve de la date et de l’heure d’arrivée.'), e('Éliminer l’offre et prévenir l’entreprise sans délai.', ['R. 2151-5', 'R. 2181-1'], 'consultation'),
        e('Pour des devis, traiter toutes les entreprises de la même façon : accepter un retard pour l’une, c’est l’accepter pour toutes.', 'L. 3', 'devis')],
      eviter: [e('Lire l’offre avant de décider si elle est recevable.')], aide: 'Panne du profil d’acheteur le jour de la limite : demander un avis avant d’éliminer.' },
    { id: 'piece-manque', quand: 'offres', titre: 'Il manque une pièce', mots: 'dossier incomplet document absent attestation manquante irrégulière régulariser', doc: 'completer', voir: ['hors-delai', 'sans-attestation'],
      bref: 'Une pièce peut souvent être réclamée, à condition de traiter toutes les entreprises concernées de la même façon.',
      faire: [e('Regarder si la pièce était vraiment exigée. Une information seulement utile à la note ne rend pas l’offre irrégulière.', ['L. 2152-2', 'Conseil d’État, 3 juillet 2025, n° 501774'], 'consultation'),
        e('La pièce parle de l’entreprise : demander à toutes celles concernées de compléter, dans le même délai.', 'R. 2144-2', 'consultation'),
        e('La pièce fait partie de l’offre : autoriser toutes les entreprises concernées à régulariser, si leur prix n’est pas anormalement bas.', 'R. 2152-2', 'consultation'),
        e('Pour des devis, redemander simplement l’information, à toutes les entreprises concernées.', 'L. 3', 'devis')],
      eviter: [e('Laisser une entreprise changer son prix ou l’essentiel de son offre à cette occasion.', 'R. 2152-2', 'consultation')] },
    { id: 'erreur-dossier', quand: 'offres', titre: 'Une erreur s’est glissée dans les documents', mots: 'dossier de consultation faute correction modifier rectificatif', doc: 'corriger', voir: ['question', 'renoncer'],
      bref: 'L’erreur se corrige avant la date limite, en prévenant tout le monde en même temps.',
      faire: [e('Envoyer la correction à toutes les entreprises, par le même canal que les documents.', 'L. 3'), e('Prolonger le délai de réponse si le changement est important, selon le temps qu’il demande.', 'R. 2151-4', 'consultation'),
        e('Vérifier que les autres documents disent la même chose : des durées contradictoires ont fait annuler une procédure.', 'Conseil d’État, 5 août 2009, n° 307117')],
      eviter: [e('Corriger après la date limite. Il reste alors possible d’arrêter et de recommencer.', 'R. 2185-1', 'consultation')] },
    { id: 'question', quand: 'offres', titre: 'Une entreprise pose une question', mots: 'demande de précision renseignement visite', doc: 'repondre-tous', voir: ['erreur-dossier'],
      bref: 'Toute information utile donnée à une entreprise se donne à toutes.',
      faire: [e('Répondre par écrit à toutes les entreprises, sans nommer celle qui a posé la question.', 'L. 3'), e('Prolonger le délai si la réponse, demandée à temps, arrive trop tard.', 'R. 2151-4', 'consultation')],
      eviter: [e('Donner par téléphone un détail que les autres n’auront pas.', 'L. 3'), e('Révéler ce que proposent les autres.', 'L. 2132-1')] },
    { id: 'urgence', quand: 'offres', titre: 'Il faut acheter en urgence', mots: 'tempête toit arraché fuite danger impérieuse catastrophe panne chauffage', doc: '', voir: ['devis-signe'],
      bref: 'Une vraie urgence, venue de l’extérieur et imprévisible, permet d’acheter sans attendre. Mais seulement ce qui est strictement nécessaire.',
      faire: [e('Mettre les personnes en sécurité, puis garder des preuves : photos, dates, constats.'), e('Limiter la commande à ce qui répond à l’urgence.', 'R. 2122-1'), e('Écrire pourquoi l’événement n’était pas prévisible et pourquoi les délais habituels étaient impossibles.', 'R. 2122-1'),
        e('Regarder aussi le montant : sous le seuil, des devis suffisent, sans invoquer l’urgence.', 'R. 2122-8'), e('Préparer la réparation définitive comme un achat ordinaire.')],
      eviter: [e('Parler d’urgence pour un retard de préparation : l’acheteur ne devait pas pouvoir la prévoir.', 'R. 2122-1')], aide: 'Montant au-dessus du seuil : un juriste avant de commander, si la situation le permet.' },
    { id: 'renoncer', quand: 'offres', titre: 'L’achat n’a plus lieu d’être', mots: 'abandon sans suite annuler procédure arrêter recommencer', doc: 'sans-suite', voir: ['trop-cher', 'devis-signe'],
      bref: 'Tant que rien n’est signé, une procédure peut être arrêtée à tout moment. Il faut dire pourquoi.',
      faire: [e('Déclarer la procédure sans suite.', 'R. 2185-1', 'consultation'), e('Donner rapidement les raisons aux entreprises qui ont participé.', 'R. 2185-2', 'consultation'), e('Prévenir les entreprises qui ont remis un devis.', '', 'devis'), e('Garder une trace de la décision et de son motif.')],
      eviter: [e('Accepter un devis « en attendant » : un simple courriel suffit à créer le contrat.', 'Tribunal administratif de Toulouse, 27 novembre 2025, n° 2300884')] },

    { id: 'prix-bas', quand: 'choix', titre: 'Un prix paraît trop bas', mots: 'anormalement bas dumping sous-évalué écart', doc: 'explications', voir: ['trop-cher'],
      bref: 'On demande d’abord des explications. Un simple écart avec les autres prix ne suffit pas pour écarter.',
      faire: [e('Demander par écrit à l’entreprise de justifier son prix.', ['L. 2152-6', 'R. 2152-3']), e('Lire sa réponse : méthode, conditions favorables, respect des règles sociales.', 'R. 2152-3'), e('Rejeter seulement si le prix est vraiment sous-évalué et menace la bonne exécution.', ['L. 2152-5', 'L. 2152-6']), e('Garder la demande, la réponse et la conclusion.')],
      eviter: [e('Écarter sans avoir demandé.', 'Conseil d’État, 29 mai 2013, n° 366606')] },
    { id: 'connait', quand: 'choix', titre: 'Un élu ou un agent connaît une entreprise', mots: 'conflit d’intérêts famille ami lien cousin prise illégale', doc: 'retrait', voir: ['conteste'],
      bref: 'La personne concernée se retire de tout l’achat. L’entreprise, elle, n’est exclue qu’en dernier recours.',
      faire: [e('Écrire le lien, même ancien : famille, ancien emploi, association, affaires.'), e('Retirer la personne de la préparation, de l’analyse, du choix et de la signature.', ['L. 2141-10', '432-12']), e('Au conseil, l’élu concerné ne prend part ni au débat ni au vote. Sa présence seule ne suffit pas à l’y mêler, mais quitter la salle évite le doute.', 'L. 2131-11')],
      eviter: [e('Attendre la fin : un lien récent avec l’entreprise retenue suffit à faire douter de l’impartialité.', 'Conseil d’État, 14 octobre 2015, n° 390968'), e('Exclure l’entreprise alors qu’un retrait de la personne suffit.', 'L. 2141-10')], aide: 'Au moindre doute, un juriste : la prise illégale d’intérêts est un délit.' },
    { id: 'sans-attestation', quand: 'choix', titre: 'L’entreprise ne donne pas ses attestations', mots: 'urssaf vigilance kbis assurance décennale travail dissimulé documents', doc: 'attestations', voir: ['piece-manque', 'sous-traitant'],
      bref: 'Pas d’attestations, pas de début d’exécution. C’est une protection pour la collectivité.',
      faire: [e('Relancer par écrit avec une date précise.'), e('Vérifier l’attestation sociale auprès de l’organisme qui l’a délivrée : elle date de moins de six mois.', 'D. 8222-5'), e('Si l’entreprise retenue ne peut pas prouver sa situation dans le délai donné, l’éliminer et solliciter la suivante.', ['R. 2144-4', 'R. 2144-7'], 'consultation'), e('Recommencer tous les six mois jusqu’à la fin de l’exécution.', 'D. 8222-5')],
      eviter: [e('Réclamer ces preuves à toutes les entreprises dès le départ : seule celle qui est pressentie doit les fournir.', 'R. 2144-4', 'consultation')] },
    { id: 'conteste', quand: 'choix', titre: 'Une entreprise écartée conteste', mots: 'recours référé tribunal réclamation avocat motifs rejet litige', doc: 'motifs', voir: ['documents', 'connait'],
      bref: 'Répondre vite et clairement évite beaucoup de recours. Si le tribunal est saisi avant la signature, on ne signe plus.',
      faire: [e('Donner les raisons du rejet dans les quinze jours qui suivent sa demande, avec le nom de l’entreprise retenue et les avantages de son offre.', 'R. 2181-2', 'consultation'), e('Expliquer simplement le choix, par écrit.', '', 'devis'),
        e('Contrat non signé et tribunal saisi : suspendre la signature jusqu’à la décision.', ['L. 551-1', 'L. 551-4']), e('Contrat déjà signé : un recours reste possible, selon les cas dans les deux mois qui suivent la publicité du contrat, ou dans un délai propre au référé.', ['Conseil d’État, 4 avril 2014, n° 358994', 'L. 551-13', 'R. 551-7']), e('Rassembler tout de suite les pièces : documents envoyés, offres, note de choix, courriers.')],
      eviter: [e('Donner les prix unitaires ou les méthodes d’une autre entreprise.', ['L. 2132-1', 'L. 311-6']), e('Signer pendant le recours : une commune a payé 10 000 €.', 'Conseil d’État, 8 décembre 2026, n° 515874')], aide: 'Dès qu’un avocat ou un tribunal écrit : un avocat et l’assureur de la collectivité, le jour même.' },
    { id: 'documents', quand: 'choix', titre: 'Quelqu’un demande à voir les documents', mots: 'cada communication transparence habitant journaliste opposition copie offres concurrent', doc: 'communiquer', voir: ['conteste'],
      bref: 'Les documents d’un marché signé se communiquent en principe, après avoir masqué ce qui relève du secret des affaires.',
      faire: [e('Vérifier que le contrat est signé. Un document qui prépare une décision en cours ne se communique pas encore.', 'L. 311-2'), e('Masquer les secrets des affaires et ce qui touche à la vie privée.', 'L. 311-6'), e('Communiquer le prix global, mais pas le bordereau des prix unitaires.', 'Conseil d’État, 30 mars 2016, n° 375529'), e('Répondre dans le mois. Sans réponse, la demande est réputée refusée.', ['R. 311-13', 'R. 311-12'])],
      eviter: [e('Demander à la personne pourquoi elle veut ces documents.')], aide: 'Un doute sur ce qu’il faut masquer : la personne chargée de l’accès aux documents, ou un juriste.' },
    { id: 'devis-signe', quand: 'choix', titre: 'Un devis a été accepté trop vite', mots: 'annuler commande revenir en arrière rétracter signé erreur', doc: '', voir: ['renoncer', 'trop-cher'],
      bref: 'Un devis accepté est un contrat, même accepté par courriel. En sortir a un prix.',
      faire: [e('Appeler l’entreprise sans attendre : avant le début, un accord écrit est parfois possible.'), e('Chercher si une modification suffit : quantité, date, variante.', 'L. 2194-1'), e('À défaut, résilier pour un motif d’intérêt général. L’entreprise a droit à une indemnité.', ['L. 2195-3', 'L. 6'])],
      eviter: [e('Annuler sans rien dire : une commune a dû payer la marge perdue par l’entreprise.', 'Tribunal administratif de Clermont-Ferrand, 17 novembre 2026, n° 2301083')], aide: 'Avant toute résiliation : un juriste.' },

    { id: 'retard', quand: 'chantier', titre: 'Le chantier ou la livraison prend du retard', mots: 'délai pénalités dépassé traîne lent', doc: 'mise-en-demeure', voir: ['abandon', 'hausse'],
      bref: 'D’abord chercher la cause, par écrit. Une pénalité ne s’applique pas sans avoir laissé l’entreprise s’expliquer.',
      faire: [e('Comparer la date prévue au contrat et l’avancement réel. Dater, photographier.'),
        e('Si la cause vient de la collectivité, d’un imprévu du chantier ou d’une modification, prolonger le délai par un ordre écrit.', T + '18.2', 'cahier-travaux'),
        e('Si la cause vient de l’acheteur ou d’un cas de force majeure, prolonger le délai. L’entreprise doit l’avoir signalée dans les quinze jours ; la réponse est due sous quinze jours.', F + '13.3', 'cahier-services'),
        e('Sinon, inviter l’entreprise par écrit à présenter ses observations, avec au moins quinze jours pour répondre, puis appliquer les pénalités.', T + '19.2', 'cahier-travaux'), e('Sinon, inviter l’entreprise par écrit à présenter ses observations dans les quinze jours, puis appliquer les pénalités.', F + '14.1', 'cahier-services'),
        e('Relire le document signé. Sans date écrite, fixer par écrit une date raisonnable. Sans pénalité prévue, l’outil n’en calcule pas.', '', 'sans-cahier')],
      eviter: [e('Retirer une somme de la facture sans avoir écrit à l’entreprise.'), e('Une pénalité sans proportion : le juge peut réduire celle qui est manifestement excessive.', 'Conseil d’État, 19 juillet 2017, n° 392707')] },
    { id: 'en-plus', quand: 'chantier', titre: 'Il faut des travaux ou des prestations en plus', mots: 'supplémentaire avenant modification imprévu ajout ordre de service', doc: 'modification', outil: ['suivre', 1, 'Calculer la limite'], voir: ['hausse', 'retard'],
      bref: 'On écrit avant de faire. La voie la plus simple s’arrête avant 15 % de hausse cumulée pour des travaux, 10 % pour le reste.',
      faire: [e('Demander un devis des suppléments, avec leur raison.'), e('Additionner toutes les modifications depuis le début : moins de 15 % du montant de départ, la modification est possible, si la nature du marché ne change pas.', ['R. 2194-8', 'R. 2194-9'], 'travaux'), e('Additionner toutes les modifications depuis le début : moins de 10 % du montant de départ, la modification est possible, si la nature du marché ne change pas.', ['R. 2194-8', 'R. 2194-9'], 'services'),
        e('Au-delà, seuls quelques cas restent ouverts : modification déjà prévue au contrat, supplément devenu nécessaire qu’une autre entreprise ne peut pas faire, circonstances imprévisibles. Ces deux derniers cas ont une limite de 50 %.', ['R. 2194-1', 'R. 2194-2', 'R. 2194-3', 'R. 2194-5']),
        e('Vérifier que les crédits existent et que la personne qui signe en a le droit.', 'L. 2122-22'), e('Signer le document avant que le travail commence.')],
      eviter: [e('Laisser faire sans écrit : des travaux indispensables se paient quand même.', ['Tribunal administratif de Dijon, 29 juin 2023, n° 2002324', 'Cour administrative d’appel de Nancy, 16 juin 2020, n° 18NC02300']), e('Ajouter un besoin sans rapport : la nature du marché ne peut pas changer.', 'L. 2194-1')], aide: 'Au-delà de 10 ou 15 % : un juriste avant de signer.' },
    { id: 'hausse', quand: 'chantier', titre: 'L’entreprise veut augmenter son prix', mots: 'inflation matériaux révision actualisation imprévision renégocier surcoût', doc: 'hausse', voir: ['en-plus', 'abandon'],
      bref: 'Le prix signé s’applique. Il ne bouge que si le contrat le prévoit, ou dans des cas rares.',
      faire: [e('Relire la clause de prix : ferme, actualisable ou révisable.', ['R. 2112-10', 'R. 2112-11']), e('Demander des preuves chiffrées : prix d’achat au jour de l’offre et aujourd’hui, part dans le marché.'),
        e('Un événement extérieur et imprévisible qui bouleverse le contrat ouvre droit à une indemnité, si l’entreprise poursuit le travail.', 'L. 6'), e('Des surcoûts de 1,5 à 5,5 % du marché n’ont pas été jugés suffisants.', 'Cour administrative d’appel de Paris, 6 novembre 2026, n° 24PA02603')],
      eviter: [e('Accepter une hausse par courriel ou par téléphone : ce serait une modification du contrat.', ['L. 2194-1', 'R. 2194-7'])], aide: 'Demande d’indemnité ou menace d’arrêt : un juriste.' },
    { id: 'abandon', quand: 'chantier', titre: 'L’entreprise ne vient plus', mots: 'abandon chantier disparue injoignable résilier rupture faute', doc: 'mise-en-demeure', voir: ['faillite', 'retard'],
      bref: 'Avant de faire finir par une autre entreprise ou de résilier : une mise en demeure écrite, avec un délai pour réagir.',
      faire: [e('Constater sur place, avec date et photos. Vérifier si l’entreprise est en difficulté judiciaire.'),
        e('Mettre en demeure par écrit, avec quinze jours au moins pour réagir, sauf urgence.', T + '52.1', 'cahier-travaux'), e('Annoncer dans cette lettre la sanction envisagée et inviter l’entreprise à s’expliquer.', T + '50.3.2', 'cahier-travaux'),
        e('Mettre en demeure par écrit, avec un délai, en annonçant la sanction envisagée et en invitant l’entreprise à s’expliquer.', F + '41.2', 'cahier-services'), e('Mettre en demeure par écrit, avec un délai raisonnable, et inviter l’entreprise à s’expliquer.', '', 'sans-cahier'),
        e('Sans réaction : faire terminer par une autre entreprise, aux frais de la première, ou résilier.', [T + '52.1', 'L. 2195-3'], 'cahier-travaux'), e('Sans réaction : faire exécuter par une autre entreprise, aux frais de la première, ou résilier.', [F + '45.1', 'L. 2195-3'], 'cahier-services'), e('Sans réaction : une faute assez grave permet de résilier.', 'L. 2195-3', 'sans-cahier')],
      eviter: [e('Faire venir une autre entreprise sans avoir suivi ces étapes.'), e('Un délai trop court : une collectivité a gagné parce qu’elle avait laissé plus de quinze jours et relancé plusieurs fois.', 'Tribunal administratif d’Amiens, 27 septembre 2024, n° 2104246')], aide: 'Avant de résilier : un juriste, toujours.' },
    { id: 'faillite', quand: 'chantier', titre: 'L’entreprise est en difficulté judiciaire', mots: 'faillite redressement liquidation sauvegarde mandataire administrateur dépôt de bilan', doc: 'administrateur', voir: ['abandon'],
      bref: 'Le contrat continue. C’est l’administrateur ou le liquidateur qui dit s’il le poursuit.',
      faire: [e('Trouver le jugement et le nom de la personne désignée : les annonces officielles sont sur bodacc.fr.'), e('Mettre cette personne en demeure de dire si le contrat continue. Sans réponse après un mois, il est résilié de plein droit.', ['L. 622-13', 'L. 641-11-1']),
        e('Faire l’état du chantier : travaux faits, sommes payées, matériaux sur place.'), e('Prévenir tout de suite le comptable : les sommes dues à la collectivité doivent être déclarées dans un délai court.')],
      eviter: [e('Résilier au seul motif d’un redressement judiciaire.', 'L. 2195-4'), e('Payer sans vérifier à qui.')], aide: 'Un juriste dès la nouvelle : les délais sont courts et l’outil ne les couvre pas tous.' },
    { id: 'sous-traitant', quand: 'chantier', titre: 'Un sous-traitant inconnu travaille sur le chantier', mots: 'sous-traitance non déclaré autre entreprise acte spécial paiement direct', doc: 'sous-traitance', voir: ['sans-attestation'],
      bref: 'Un sous-traitant se déclare et s’accepte avant d’intervenir. La collectivité qui sait doit réagir.',
      faire: [e('Travaux : mettre l’entreprise ou le sous-traitant en demeure de régulariser.', 'Loi n° 75-1334, art. 14-1', 'travaux'), e('Demander l’acte spécial : travail confié, nom et adresse, montant maximum, conditions de paiement.', ['L. 2193-4', 'R. 2193-1', 'R. 2193-3']), e('Répondre avant vingt et un jours : passé ce délai, le silence vaut acceptation.', 'R. 2193-4'),
        e('Une fois accepté, le sous-traitant direct est payé directement par la collectivité à partir de 600 € TTC.', ['L. 2193-11', 'R. 2193-10']), e('Lui demander aussi ses assurances et ses attestations.')],
      eviter: [e('Faire comme si de rien n’était.', 'Loi n° 75-1334, art. 14-1', 'travaux')] },

    { id: 'mal-fait', quand: 'chantier', titre: 'Le travail est mal fait ou incomplet', mots: 'malfaçon réserve réception défaut non conforme refuser', doc: 'reception', outil: ['suivre', 2, 'Réceptionner'], voir: ['defaut', 'retard'],
      bref: 'Un défaut visible s’écrit le jour de la réception. Ensuite, il est souvent trop tard.',
      faire: [e('Visiter avec l’entreprise et noter chaque défaut : lieu, description, photo.', '1792-6', 'travaux'), e('Recevoir avec des réserves, ou refuser de recevoir si l’essentiel manque.', '1792-6', 'travaux'), e('Envoyer la décision dans les trente jours du procès-verbal, avec un délai pour corriger.', [T + '41.3', T + '41.6'], 'cahier-travaux'),
        e('Vérifier et répondre dans les quinze jours : sans réponse, la prestation est réputée acceptée.', F + '28.2', 'cahier-services'), e('Trois réponses possibles : faire corriger, accepter avec une baisse de prix, ou refuser. Toujours motivées.', [F + '30.2', F + '30.3'], 'cahier-services'), e('Signaler le défaut par écrit le jour même et fixer une date de correction.', '', 'sans-cahier')],
      eviter: [e('Signer « sans réserve » en comptant sur la suite : une commune y a perdu la garantie décennale.', 'Conseil d’État, 25 juin 2004, n° 221563', 'travaux'), e('Utiliser le bâtiment avant la réception.', T + '41.8', 'cahier-travaux')] },

    { id: 'facture-fausse', quand: 'facture', titre: 'La facture est fausse ou incomplète', mots: 'erreur facture montant tva pièce suspendre interrompre délai chorus', doc: 'interruption', outil: ['suivre', 3, 'Calculer la date limite'], voir: ['paiement-retard'],
      bref: 'Le délai de trente jours peut être interrompu une seule fois. Tout doit donc être dit en une lettre.',
      faire: [e('Lister toutes les erreurs et toutes les pièces manquantes.'), e('Prévenir l’entreprise par un moyen qui donne une date certaine, avec les raisons et les pièces attendues.', 'R. 2192-28'), e('Le faire avant l’ordonnancement de la dépense, et une seule fois.', 'R. 2192-27'), e('Quand tout est reçu, un nouveau délai commence : trente jours.', 'R. 2192-29')],
      eviter: [e('Laisser la facture en attente sans écrire : le délai continue de courir.', 'R. 2192-12')] },
    { id: 'facture-surprise', quand: 'facture', titre: 'Une facture arrive sans commande', mots: 'inattendue non commandé sans bon de commande régulariser', doc: 'contester-facture', voir: ['en-plus', 'facture-fausse'],
      bref: 'Avant de refuser, chercher un accord, même par courriel. Avant de payer, vérifier que le travail a été fait.',
      faire: [e('Chercher un devis signé, un courriel, un ordre donné sur place. Un simple courriel d’accord suffit à former le contrat.', 'Tribunal administratif de Toulouse, 27 novembre 2025, n° 2300884'), e('Vérifier avec le service concerné ce qui a été livré ou fait.'), e('Répondre vite par écrit : le délai de paiement court dès la réception d’une facture.', 'R. 2192-12')],
      eviter: [e('Fabriquer un bon de commande après coup.'), e('Jeter ou oublier la facture.')], aide: 'Travail fait sans aucun accord : l’outil n’a pas de texte pour trancher. Un juriste ou le comptable.' },
    { id: 'paiement-retard', quand: 'facture', titre: 'Un paiement est en retard', mots: 'intérêts moratoires délai trente jours quarante euros relance fournisseur', doc: 'excuse-retard', outil: ['suivre', 3, 'Calculer la date limite'], voir: ['facture-fausse'],
      bref: 'Les intérêts et les 40 € sont dus d’office, même si l’entreprise ne demande rien.',
      faire: [e('Payer sans attendre, puis verser les intérêts et l’indemnité de 40 €.', ['L. 2192-13', 'D. 2192-35']), e('Compter les intérêts du lendemain de la date limite jusqu’à la mise en paiement incluse.', 'R. 2192-32'), e('Prendre le taux de la Banque centrale européenne en vigueur au premier jour du semestre, plus huit points. Le comptable le connaît.', 'R. 2192-31')],
      eviter: [e('Demander à l’entreprise de renoncer aux intérêts.')] },

    { id: 'defaut', quand: 'apres', titre: 'Un défaut apparaît après les travaux', mots: 'fuite fissure garantie décennale parfait achèvement panne équipement', doc: 'signaler-defaut', outil: ['suivre', 4, 'Voir les garanties'], voir: ['mal-fait', 'retenue'],
      bref: 'Trois garanties se succèdent : un an, deux ans, dix ans. La date de réception les commande toutes.',
      faire: [e('Moins d’un an après la réception : écrire à l’entreprise, qui doit réparer tous les défauts signalés.', '1792-6', 'travaux'), e('Moins de deux ans : un équipement qui ne fonctionne plus est garanti deux ans au moins.', '1792-3', 'travaux'), e('Moins de dix ans : l’entreprise répond des dommages qui touchent la solidité ou empêchent l’usage.', ['1792', '1792-4-1'], 'travaux'),
        e('Moins d’un an après l’acceptation : l’entreprise répare ou remplace à ses frais.', F + '33', 'cahier-services'), e('Relire la garantie écrite dans le document signé.', '', 'sans-cahier'), e('Dater, photographier, et protéger ce qui peut l’être.')],
      eviter: [e('Réparer avant d’avoir fait constater, sauf danger.'), e('Se contenter d’un appel : pour la première année, le défaut se signale par écrit.', '1792-6', 'travaux')], aide: 'Dommage grave ou délai proche de sa fin : un juriste et l’assureur, sans attendre. Un simple courrier ne suffit pas toujours à préserver les droits.' },
    { id: 'retenue', quand: 'apres', titre: 'L’entreprise réclame la retenue de garantie', mots: 'cinq pour cent caution rembourser libérer', doc: '', outil: ['suivre', 4, 'Voir les garanties'], voir: ['defaut'],
      bref: 'Elle se rend trente jours après la fin de la garantie, ou trente jours après la correction des réserves.',
      faire: [e('Vérifier la fin du délai de garantie et l’état des réserves.', 'R. 2191-35'), e('Tout est corrigé : la rendre dans les trente jours.', 'R. 2191-35'), e('Avant cette date, l’entreprise peut la remplacer par une garantie à première demande, ou par une caution si la collectivité ne s’y oppose pas.', 'R. 2191-36')],
      eviter: [e('La garder pour un autre litige : elle ne couvre que les réserves.', 'R. 2191-32')] },
  ];

  /* Les étapes d'une situation selon le cas. Ce qui dépend d'une réponse encore inconnue n'est pas deviné : « attente » le signale. */
  function pour(s, { nature, cahier, demarche }) {
    const n = nature === 'travaux' ? 'travaux' : nature ? 'services' : '', cases = { travaux: n === '' ? null : n === 'travaux', services: n === '' ? null : n === 'services', devis: demarche ? demarche === 'devis' : null, consultation: demarche ? demarche !== 'devis' : null,
      'cahier-travaux': cahier === 'oui' ? (n === '' ? null : n === 'travaux') : cahier === 'non' ? false : null, 'cahier-services': cahier === 'oui' ? (n === '' ? null : n === 'services') : cahier === 'non' ? false : null, 'sans-cahier': cahier === 'oui' ? false : cahier === 'non' ? true : null };
    const etapes = [...s.faire, ...s.eviter].filter(x => x.si), attente = new Set();
    for (const x of etapes) if (cases[x.si] === null) { if (/cahier/.test(x.si)) { if (!cahier) attente.add('cahier'); if (!n && x.si !== 'sans-cahier') attente.add('nature'); } else attente.add(/devis|consultation/.test(x.si) ? 'demarche' : 'nature'); }
    const garder = l => l.filter(x => !x.si || cases[x.si] === true);
    return { faire: garder(s.faire), eviter: garder(s.eviter), attente: [...attente], depend: [...new Set(etapes.flatMap(x => (/cahier/.test(x.si) ? ['nature', 'cahier'] : /devis|consultation/.test(x.si) ? ['demarche'] : ['nature'])))] };
  }
  const plie = t => ' ' + String(t || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim() + ' ';
  const VIDES = new Set('le la les un une des de du d l et ou a au aux en on ne pas plus que qui quoi si est sont y il elle se ce c n mon ma mes pour par sur dans avec faire'.split(' '));
  function chercher(texte) {
    const mots = plie(texte).split(' ').filter(m => m.length > 1 && !VIDES.has(m)).map(m => (m.length > 4 ? m.replace(/(?:s|x|es|e)$/, '') : m)); if (!mots.length) return SITUATIONS;
    return SITUATIONS.map(s => { const t = plie(s.titre), k = plie(s.mots), b = plie(s.bref); return [mots.reduce((n, m) => n + (t.includes(' ' + m) ? 3 : k.includes(' ' + m) ? 2 : b.includes(' ' + m) ? 1 : 0), 0), s]; }).filter(x => x[0]).sort((x, y) => y[0] - x[0]).map(x => x[1]);
  }
  const parId = id => SITUATIONS.find(s => s.id === id) || null;
  const api = { MOMENTS, SITUATIONS, pour, chercher, parId };
  racine.AJ = Object.assign(racine.AJ || {}, { situations: api });
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);

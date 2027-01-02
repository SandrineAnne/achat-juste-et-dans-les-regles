# SPEC — Achat juste — v0.7
Statut : prototype à faire essayer par des communes volontaires
Source : échanges avec l'émettrice du besoin et réactions publiques à un post LinkedIn sur les outils gratuits

En cinq lignes : une commune sans acheteur décrit son achat ; l'outil dit quelle démarche suivre, texte officiel à l'appui, et rédige les documents. Quand les offres arrivent, elle les importe en lot, retrouve les passages utiles critère par critère, choisit et garde une trace. Tout reste sur le poste. L'outil calcule la note de prix avec la formule annoncée ; il ne donne ni note globale, ni classement, et n'écarte personne.

## 1. Le besoin en une phrase
Acheter dans les règles et savoir l'expliquer, sans service des marchés.

## 2. Utilisateurs, volumétrie et situation actuelle
- Profils : secrétaires de mairie, élus, agents techniques ; peu d'aisance informatique
- Ouverture : public (outil libre, version générique sans logo)
- Pourquoi un outil : les logiciels du marché visent les services achats ; les trames gratuites ne disent pas laquelle choisir
- Rustine : non
- Documents produits : demande de devis, lettre de consultation, contrat, description du besoin, tableau de prix, cadre de réponse, note de choix, courriers (mention de traçabilité en pied de page)
- Appels vers l'extérieur : aucun ; des liens vers des sites publics s'ouvrent seulement au clic ; version installée : RG-42
- Volume : 2 à 20 offres, jusqu'à 400 fichiers et 400 Mo décompressés par archive
- Situation actuelle chiffrée et gain visé : non mesurés, à relever avec les communes volontaires

## 3. Parcours principal
1. L'achat : acheteur, objet, montant entier, date → démarche et obligations
2. Le besoin, puis les règles du jeu (critères, environnement, contrat)
3. Les documents en Word ; ce qui manque est en jaune
4. Import des offres en lot, après déclaration des liens ; contrôle des pièces
5. Facultatif : masquage relu, dossier pour une IA autorisée
6. Comparaison critère par critère, chaque constat avec son passage
7. Choix, décision (délibération ou délégation), note, courriers
8. Suivi du contrat : lancer, modifier, recevoir, payer, garantir ; dates pour l'agenda
9. À tout moment : « Que faire si… ? », calendrier à l'envers, achats de l'année, parcours « première fois », « Dépenser moins »

## 4. Règles de gestion
- RG-01 — La démarche dépend de la nature, du montant et de la date ; chaque obligation renvoie à son texte.
- RG-02 — Chaque seuil a une période ; hors période, l'outil refuse de répondre.
- RG-03 — Une demande de devis ne mentionne jamais de procédure adaptée ni de règlement de consultation.
- RG-04 — Une information absente est marquée « À compléter » et listée avant tout téléchargement.
- RG-05 — Une consultation contient au moins une condition et un critère sur l'environnement.
- RG-06 — Chaque entreprise reçoit un code (A, B, C…) dans l'ordre de dépôt.
- RG-07 — Noms, numéros, adresses, téléphones, courriels, sites et coordonnées bancaires sont masqués ; les chantiers cités sont signalés, l'agent décide.
- RG-08 — Aucun dossier masqué ne sort si un document n'est pas relu ou si un nom ou un prix reste visible.
- RG-09 — Les prix ne sortent jamais dans le dossier masqué.
- RG-10 — L'outil ne donne ni note globale, ni classement, ni élimination.
- RG-11 — Un constat proposé par une IA est « à vérifier » tant que son passage n'est pas retrouvé et validé.
- RG-12 — Un document scanné ou illisible est signalé, jamais ignoré.
- RG-13 — Aucun appel Internet ; « Tout effacer » vide l'outil.
- RG-14 — Le montant retenu est celui de l'achat entier.
- RG-15 — Une marque sans « ou équivalent », ou une fiche de fabricant, est signalée.
- RG-16 — Une condition d'implantation locale est signalée.
- RG-17 — Seuls les critères annoncés apparaissent dans la comparaison.
- RG-18 — La note de prix suit la formule annoncée : (prix le plus bas ÷ prix) × points.
- RG-19 — Un prix inférieur d'au moins 30 % à la médiane des autres déclenche une demande d'explications, jamais une mise à l'écart.
- RG-20 — Les pièces exigées et les informations utiles sont distinguées.
- RG-21 — Des durées contradictoires entre documents sont signalées.
- RG-22 — Les vérifications avant accord (délégation, crédits, écrit, attestations, recours) sont rappelées et tracées.
- RG-23 — Les liens avec les entreprises sont déclarés avant l'import.
- RG-24 — Un constat ne se valide qu'avec un passage réellement présent dans l'offre.
- RG-25 — La note communicable ne contient ni prix unitaires ni détail technique. Si la formule de prix est connue, elle masque aussi le prix des entreprises non retenues : il donnerait leur note.
- RG-26 — Le courrier de rejet donne les raisons, l'entreprise retenue et le tribunal.
- RG-27 — L'acheteur se choisit dans la liste officielle ; ce que la source ne donne pas reste à compléter. Une saisie de l'agent n'est jamais remplacée.
- RG-28 — Une compétence confiée à un groupement est signalée, avec sa source ; l'outil ne conclut pas.
- RG-29 — Les documents nomment l'acheteur selon sa nature ; les textes de l'agent ne changent pas.
- RG-30 — Les codes européens et les index de prix viennent des listes officielles ; l'agent choisit.
- RG-31 — Les achats comparables sont montrés tels que publiés, avec date, distance et réserves ; accords-cadres exclus. Ils sont cherchés dans toute la France et triés d'abord par ressemblance (mots de l'objet, code d'achat, taille de la collectivité), ou par distance au choix. Le montant ne compte pas dans la ressemblance : l'estimation de l'agent se confirmerait elle-même.
- RG-32 — Les achats de la même famille publiés par l'acheteur depuis un an sont rappelés, sans être additionnés d'office.
- RG-33 — La fiche de données à publier suit la liste et les valeurs de l'arrêté du 22 décembre 2022 modifié.
- RG-34 — Un SIRET n'est repris d'une offre que si sa clé de contrôle est juste et s'il n'est pas celui de l'acheteur.
- RG-35 — Pour des travaux, les monuments protégés de la commune et l'existence d'un site patrimonial remarquable sont montrés, avec leur source ; l'agent dit si le lieu est concerné, l'outil ne conclut pas.
- RG-36 — Si l'agent répond oui, les documents rappellent l'autorisation préalable et la vérification est ajoutée avant l'accord.
- RG-37 — Pour un lieu qui accueille des élèves, les vacances de l'académie sont proposées telles que publiées ; rien n'est écrit sans un clic.
- RG-38 — Les avis publiés au BOAMP sont montrés avec leurs critères et leurs délais. Un poids de critère n'est repris que s'il est écrit clairement et si le total fait 100. Aucun contact n'est embarqué. Même tri que RG-31.
- RG-39 — La forme juridique, le capital, l'effectif, l'année de création et les numéros de certificat ou d'assurance sont masqués ; un nom isolé en signature est signalé, l'agent décide. L'équipe prévue pour le chantier reste lisible.
- RG-40 — La consigne pour une IA demande aussi les contradictions d'une offre et les questions à poser. Une contradiction n'est montrée comme retrouvée que si ses deux passages existent ; aucune question n'est envoyée par l'outil.
- RG-41 — La consigne pour décrire le besoin ne contient ni montant estimé, ni nom de la collectivité, ni offre ; l'agent la relit avant de la copier.
- RG-42 — La page n'appelle jamais Internet. Dans la version installée, seul le navigateur récupère la nouvelle version, depuis le site de l'outil ; elle est proposée, puis prise au prochain démarrage ou au clic, jamais pendant un travail en cours.
- RG-43 — Une liste épuisée se dit : quand le calendrier des vacances embarqué est terminé, l'outil l'écrit avec sa date de fin au lieu de faire disparaître le repère.

- RG-44 — L'accueil commence par une phrase libre (RG-73), puis suit la vie d'un achat : un besoin, des réponses, un contrat signé ; les problèmes et l'année ont leur entrée.
- RG-45 — Dans « Que faire si… ? », chaque étape cite un texte ou une décision de la base ; sinon elle est affichée comme conseil pratique et ne contient ni délai ni obligation. Ce qui dépend d'une réponse inconnue n'est pas deviné. Quand aucun texte n'est trouvé, l'outil le dit.
- RG-46 — Chaque courrier de situation garde ses zones vides visibles ; une mise en demeure invite toujours l'entreprise à présenter ses observations ; la déclaration de lien avec une entreprise se remplit à la main et n'est pas gardée.
- RG-47 — Chaque date du suivi affiche le texte qui la fixe. Le paiement est dû trente jours après la réception, ou après l'exécution si elle est plus tardive ; le délai ne s'interrompt qu'une fois.
- RG-48 — Les hausses se cumulent et se comparent au montant de départ (moins de 15 % en travaux, moins de 10 % sinon) ; au-delà, l'outil ne choisit pas le fondement. Une baisse n'est pas déduite.
- RG-49 — Un délai de CCAG n'est donné que si l'agent répond que le contrat y renvoie. L'outil distingue trois cahiers (travaux, fournitures et services, prestations intellectuelles) et demande lequel quand l'achat ne le dit pas ; sans réponse, aucun délai. Les passages viennent des versions consolidées.
- RG-50 — Le calendrier à l'envers calcule à partir du jour voulu. Une durée fixée par un texte est proposée avec ce texte ; les autres se demandent, jamais de valeur par défaut inventée.
- RG-51 — Les dates à tenir par la collectivité dans le calendrier tombent un jour ouvré (onze fêtes légales) ; un délai en jours francs ne compte ni le jour de l'envoi ni celui de la séance. Hors jours propres à l'Alsace et à la Moselle.
- RG-52 — La délibération prise avant l'achat fixe l'étendue du besoin et le montant prévisionnel ; prise après, elle indique l'objet, le montant exact et l'entreprise. Par délégation, une décision est écrite. Les mots et l'article changent avec l'acheteur.
- RG-53 — La page pour décider reprend ce qui est déjà saisi, en une page, avec les vérifications qui restent.
- RG-54 — Dans les achats de l'année, le regroupement appartient à l'agent ; l'outil additionne et compare au seuil de la date du dernier achat. Il ne qualifie pas une irrégularité. Pour des travaux, les années d'avant du même groupe s'ajoutent à part : c'est le total de l'opération qui se compare au seuil (R. 2121-5), si l'agent dit que c'est la même.
- RG-55 — L'export pour tableur neutralise les cellules qui commencent par un signe de calcul.
- RG-56 — Le parcours « première fois » pose une question par écran, avec un exemple inventé, et remplit le même achat que le parcours complet. Il saute ce que la phrase d'accueil a déjà donné (RG-75). « Je ne sais pas encore » laisse la zone à compléter.
- RG-57 — Le fichier de travail contient aussi le suivi, le calendrier et « Dépenser moins » ; à la lecture, seules les clés connues sont reprises, en texte ou en nombre.

Garde-fous contre l'invention :
- RG-58 — Toute phrase qui fixe une obligation, un délai, un montant ou une interdiction porte une preuve : la référence et le passage recopié, retrouvé mot à mot dans la base officielle. Chaque chiffre de la phrase figure dans le passage.
- RG-59 — Un délai, un seuil ou un taux fixé par un texte est écrit une seule fois, dans `src/coeur/regles.js`, avec son passage. Aucune durée légale n'est écrite ailleurs.
- RG-60 — Un programme recense les phrases normatives des écrans, des lettres et de l'aide. Une phrase nouvelle ou changée sans preuve bloque la publication.
- RG-61 — Chaque affirmation a un statut de relecture (IA, puis juriste), attaché à une empreinte de la phrase et de sa preuve. Si l'une change, la relecture est à refaire. L'outil affiche ce statut et n'écrit jamais « relu par un juriste » tant que ce n'est pas le cas.
- RG-62 — Un carnet de relecture sort de la même liste. Quand un texte officiel change, le signalement hebdomadaire donne les phrases de l'outil à relire.
- RG-63 — Une erreur de droit ou de calcul trouvée en relecture devient un essai (`tests/test_relecture.js`), les plus graves d'abord.

Dépenser moins :
- RG-64 — Huit autres solutions sont proposées avant l'achat neuf. L'agent conclut ; l'outil garde la trace.
- RG-65 — L'essai des points utilise la formule annoncée dans les documents, avec des offres inventées. Il se fait avant de publier et ne lit jamais les offres reçues.
- RG-66 — Le coût complet additionne achat, énergie, entretien et fin de vie. Aucune valeur n'est supposée ; durée, prix du kWh et hausse annuelle viennent de l'agent. Il ne sert à juger les offres que s'il est annoncé, avec les données et la méthode.
- RG-67 — Les parts de réemploi et de recyclé sont celles du décret n° 2024-134, au palier de l'année (2024, 2027, 2030). Le bilan est en euros dépensés dans l'année, par sorte de produits.
- RG-68 — Une question qui évite une faute vient avant le geste : durée totale du contrat avant le montant, subvention avant la démarche, amiante et réseaux avant l'envoi, preuves de l'entreprise avant la signature.

Exemples et bonnes pratiques :
- RG-69 — Chaque case à remplir montre un exemple inventé, propre au type d'achat. Il s'affiche en gris dans la case vide et n'entre jamais dans un document ni dans le fichier de travail. Quatre cases restent sans exemple, avec leur raison : le tribunal, l'indice, la formule de révision, la sanction de la laïcité.
- RG-70 — Le bouton « Bonnes pratiques » affiche les conseils sous la case en cours, sous celles déjà remplies et sous la prochaine. Il est éteint à l'ouverture.
- RG-71 — Un conseil vient d'un guide public, dit avec les mots de l'outil, avec le guide, sa date et la page. Il n'énonce aucune obligation : une règle de droit garde sa preuve (RG-58).
- RG-72 — Un constat (« 2 lignes se mesurent déjà ») décrit ce qui est écrit, sans noter ni bloquer. Un avis du BOAMP est montré comme un usage, jamais comme un modèle.

Ouverture :
- RG-73 — Une phrase libre suffit pour commencer. Elle est lue sur place, par des listes de mots, sans IA ni envoi. Elle mène à un achat, à une situation, à la comparaison ou au suivi.
- RG-74 — Ce qui est compris s'affiche morceau par morceau et se retire. Ce qui n'est pas écrit n'est jamais supposé : un prix toutes taxes comprises n'est pas converti, un montant annuel sans durée n'est pas multiplié. Une phrase non comprise le dit.
- RG-75 — Après la phrase, seules les questions utiles sont posées. Le montant et les achats liés se revoient toujours.
- RG-76 — La balance compare l'achat au seuil du jour, avec la même table que la démarche (RG-02). Si un seuil déjà publié change la réponse, la date est dite.
- RG-77 — Un effacement s'annule pendant une minute. Ensuite, plus rien n'existe.
- RG-78 — Si l'entreprise reçoit des données sur des personnes, le contrat contient un article à compléter et à faire relire par le délégué à la protection des données.

Comparer, masquer, remettre les noms :
- RG-79 — Les personnes sont reconnues par la civilité, le métier ou un prénom de l'Insee. Un nom appris sur une page est masqué dans toute l'offre. Dans le doute (prénom seul, nom qui est aussi un mot), l'agent décide. Ce que la collectivité a publié elle-même (lieu, objet, commune) reste lisible.
- RG-80 — Une seconde liste, indépendante, montre les mots à majuscule qui ne sont pas des mots ordinaires. Elle informe, elle ne bloque pas.
- RG-81 — Un mot se masque par sélection, au clavier ou d'un clic. L'outil dit à combien d'endroits il l'a masqué, ou qu'il n'y est pas.
- RG-82 — Un code donné ne change jamais de sens. Au retour, les codes abîmés sont reconnus, les codes inconnus sont signalés et laissés tels quels. Le passage affiché est celui de l'offre, lettre pour lettre.
- RG-83 — Une réponse abîmée ou coupée est reprise dans ce qu'elle a de lisible. Un nombre du résumé absent du passage est signalé. Une réponse portant la référence d'un autre dossier est refusée.
- RG-84 — Dans un tableur, un nombre d'une colonne de prix, ou d'une colonne sans titre clair, est masqué comme un prix.
- RG-85 — Un ZIP qui contient plusieurs dossiers fait poser la question : une entreprise par dossier ? La lettre d'une entreprise retirée n'est jamais redonnée. Un nom absent de l'offre est signalé.
- RG-86 — La comparaison s'enregistre dans un nouveau fichier, avec les offres et les codes. À la réouverture, un document reste « relu » seulement si son texte masqué est identique.
- RG-87 — Les comptes viennent de l'Observatoire des finances et de la gestion publique locales, budget principal, dernier exercice publié pour presque toutes les communes. Un compte absent n'est pas estimé. Les chiffres saisis par l'agent priment.
- RG-88 — L'étude d'impact est signalée au-delà du seuil de l'article D. 1611-35, selon la population. Les recettes publiées servent de repère ; celles du budget de l'année font foi, et l'outil le dit. Pour un syndicat mixte, la métropole de Lyon ou un CCAS, l'outil ne calcule pas de seuil.
- RG-89 — Qui paie : aides accordées, aides demandées, TVA rendue, emprunt, part de la collectivité. Une aide non accordée est toujours montrée à part, avec ce qui se passe si elle n'arrive pas. Le FCTVA est compté au taux le plus bas (11,404 %, loi n° 2026-1330, article 107) tant que l'arrêté qui fixe les dépenses gardées à 16,404 % n'est pas publié. Aucun taux d'emprunt n'est proposé.
- RG-90 — Chaque année ensuite : entretien, personnel, économies et échéance. Une case vide reste « à compléter » ; zéro est une réponse. Une dépense courante se compare au contrat qu'elle remplace.
- RG-91 — L'outil donne des ordres de grandeur. Il n'affiche ni note, ni feu, ni « oui » ou « non ». Le plan n'entre dans la délibération que si l'agent coche la case ; si le prix retenu diffère de l'estimation, il est à refaire.
- RG-92 — L'étape est proposée quand l'achat atteint un dixième de l'équipement d'une année ordinaire ou de l'épargne d'une année. C'est un choix de l'outil, pas une règle.
- RG-93 — « La trace du choix » reprend chaque conseil affiché (démarche, montant proche du seuil, prix bas, prix plus bas non retenu, prix au-dessus du seuil) et la suite donnée. Sans réponse de l'agent, la case reste « à compléter ». L'outil ne répond jamais à sa place.
- RG-94 — Ce qu'une IA a proposé reste dans la trace : constats, contradictions, questions, avec la suite donnée (repris, modifié, pas validé, écarté). Si la réponse d'une IA est reprise deux fois, la dernière compte.
- RG-95 — Les constats non validés et les vérifications non cochées le jour du choix sont listés, avec une raison demandée. L'écran prévient : un juge, le préfet ou toute personne qui le demande pourra lire ce document. Les réponses entrent dans le fichier de comparaison ; un fichier d'une version d'avant s'ouvre toujours.
- RG-96 — Un document ne dit jamais « sans IA » ni « sans note » par défaut : il dit si une IA a aidé, laquelle, et si la note de prix a été calculée.
- RG-97 — La trace rappelle deux durées de conservation, avec deux points de départ : offres et procédure (R. 2184-12), contrat et ses pièces (R. 2184-13). Ensuite, l'accord des archives est nécessaire (R. 212-14 du code du patrimoine).
- RG-98 — Contrôle technique d'une construction : l'outil dit que le cahier technique (CCTG) de 1999 est abrogé depuis le 23 décembre 2026 (décret n° 2026-1216) et signale un texte recopié qui y renvoie. Rien pour un véhicule, un ascenseur ou une vérification périodique, ni pour une consultation lancée avant cette date (article 2).
- RG-99 — Sous le montant, l'outil rappelle ce qui s'ajoute au total : options (R. 2121-1) ; pour des travaux, matériel fourni à l'entreprise (R. 2121-5) ; pour le reste, achats semblables des autres services, sauf service autonome (R. 2121-2). Il rappelle, il n'additionne pas à la place de l'agent.
- RG-100 — Fichier de l'année ouvert : sous « Achats liés », l'outil propose les totaux déjà notés, groupe par groupe ; un clic remplit la case, un second l'enlève et rend le montant saisi avant. Travaux : l'opération entière, toutes années (R. 2121-5). Le reste : l'année de la date de lancement, et un rappel de ce qui est encore prévu (R. 2121-6, R. 2121-7). L'agent dit si c'est le même besoin ; l'achat préparé ne se compte pas deux fois. Fichier fermé, ou rien de la même nature : rien ne s'affiche.

## 5. Données et logiciels en jeu
- Entrées : ZIP, PDF, Word (.docx), texte ; fichier de travail .json produit par l'outil
- Données embarquées : fichiers publics (Insee, DILA, DGCL, Union européenne, ministères de l'Économie, de la Culture et de l'Éducation nationale, Observatoire des finances et de la gestion publique locales), voir `docs/mise-a-jour.md`
- Sorties : Word (.docx), .json, .md, agenda (.ics), tableur (.csv)
- Stockage : aucun (rien n’est noté dans le navigateur, sauf l’affichage de l’aide)
- Sensibilité : offres couvertes par le secret des affaires ; noms d'interlocuteurs
- Logiciels en jeu : aucun

## 6. Format retenu et pourquoi
A — un seul fichier HTML : rien à installer, les offres ne quittent pas le poste.
- Navigateurs cibles : Edge, Chrome et Firefox récents (Chromium et Firefox essayés en v0.5)
- Aide intégrée : tutoriel + assistant « Une question ? » — utilisateurs nombreux et occasionnels
- Barèmes : seuils de la commande publique, valables jusqu'au 31/12/2027, mis à jour selon `docs/mise-a-jour.md`

## 7. Points de vigilance
L'aide par IA envoie des offres masquées hors de l'ordinateur, par la main de l'agent : l'accord du délégué à la protection des données et de la collectivité est nécessaire avant.

## 8. Critères d'acceptation
- CA-01 (RG-02) — Une toiture à 120 000 € HT donne « consultation » le 31/12/2026 et « devis » le 01/01/2027.
- CA-02 (RG-08) — Le dossier masqué est refusé tant qu'un document n'est pas relu.
- CA-03 (RG-24) — Un passage inventé ne peut pas être validé.
- CA-05 (RG-27) — « Châteauneuf-sur-Loire » choisi, l'adresse, le SIRET et le tribunal d'Orléans sont remplis.
- CA-06 (RG-35) — Travaux à Beaulieu-sur-Loire : le site patrimonial remarquable et l'église Saint-Étienne sont signalés.
- CA-07 (RG-37) — École à Châteauneuf-sur-Loire : les vacances d'été 2027 vont du 3 juillet au 2 septembre.
- CA-08 (RG-40) — Une contradiction dont un passage est inventé n'est pas présentée comme retrouvée.
- CA-09 (RG-47) — Une facture reçue le 1er juin 2027 se paie au plus tard le 1er juillet 2027.
- CA-10 (RG-48) — Pour 100 000 € de travaux, 14 999,99 € de modifications restent sous la limite, 15 000 € l'atteignent.
- CA-11 (RG-50) — Sans durée d'analyse indiquée, aucune date antérieure au choix n'est affichée.
- CA-12 (RG-51) — Pour une séance le 19 mars 2027, trois jours francs donnent un envoi au plus tard le 15 mars.
- CA-04 (RG-04) — Une zone vide est annoncée avant le téléchargement.
- CA-13 (RG-58) — Un mot changé dans un passage recopié fait échouer les essais.
- CA-14 (RG-68) — Un ménage à 28 000 € par an pendant trois ans donne « consultation ».
- CA-15 (RG-59) — Une école avec permis de construire : cinq mois d'instruction.
- CA-16 (RG-67) — En 2027, 20 000 € d'informatique dont 2 000 € reconditionnés : il manque 3 000 €.
- CA-17 (RG-65) — Prix sur 50 points : une offre 10 % plus chère perd 4,5 points.

- CA-18 (RG-49) — Une étude livrée le 1er février 2027, contrat citant le CCAG des prestations intellectuelles : réponse au plus tard le 1er avril. Le même contrat citant celui des services : le 16 février.
- CA-19 (RG-69) — Une case vide montre un exemple de cantine pour une cantine ; le document garde sa zone jaune.
- CA-21 (RG-73) — « L'entreprise ne vient plus » mène à la mise en demeure ; les titres des 36 situations sont tous reconnus.
- CA-22 (RG-74) — « Des chaises, 4 000 euros TTC » ne remplit aucun montant.
- CA-23 (RG-76) — Le 31 décembre 2026, 120 000 € de travaux donnent « consultation » et annoncent le changement du lendemain ; le 1er janvier 2027, « des devis suffisent ».
- CA-24 (RG-79) — « Paul Durand, gérant » page 1, « Durand » page 2 : aucun des deux ne sort.
- CA-25 (RG-82) — « [personne a 1] » et « [Personne A1] » rendent le même nom ; « [Personne A9] », inconnu, reste tel quel et il est signalé.
- CA-26 (RG-83) — Résumé « 6 semaines », passage « 8 semaines » : le 6 est signalé.
- CA-27 (RG-85) — Entreprises A, B, C ; B est retirée, une autre est ajoutée : elle reçoit D.
- CA-28 (RG-86) — Comparaison enregistrée puis rouverte : les codes rendent les mêmes noms.
- CA-20 (RG-72) — Prix à 61 points sur 100 : « À regarder ». À 60 : rien à signaler.

- CA-29 (RG-88) — Commune de 640 habitants, 610 000 € de recettes : 915 000 € de travaux ne demandent pas d'étude, 915 001 € en demandent une.
- CA-30 (RG-89) — 80 000 € d'aides pour 100 000 € HT : rien à signaler. 80 001 € : l'outil prévient.
- CA-31 (RG-87) — Les recettes 2025 d'Orléans affichées sont celles publiées, à l'euro près.
- CA-32 (RG-91) — Sans la case cochée, la délibération ne parle pas du plan de financement.
- CA-33 (RG-93) — Sans réponse à « Conseil suivi ? », la trace affiche « À COMPLÉTER » et le téléchargement prévient.
- CA-34 (RG-94) — Une proposition « 6 semaines » changée en « 8 semaines » se lit dans la trace avec les deux valeurs.
- CA-35 (RG-95) — Comparaison enregistrée puis rouverte : la trace est identique, au mot près.
- CA-36 (RG-96) — Aucune IA utilisée : la note de choix n'en parle pas, et la trace dit qu'aucune proposition n'a été reprise.
- CA-37 (RG-25) — Formule de prix annoncée : la note communicable masque le prix des entreprises non retenues. Sans points sur le prix, il reste visible.
- CA-38 (RG-98) — « Contrôle technique pour l'extension de l'école » : l'alerte s'affiche. « Contrôle technique du camion » : rien.
- CA-39 (RG-99) — Travaux : la phrase parle du matériel fourni, pas des autres services. Fournitures : l'inverse. Nature non choisie : pas de phrase.
- CA-40 (RG-100) — 40 000 € de mobilier : devis. Un clic sur « Mobilier, 25 000 € » : 65 000 €, consultation. Second clic : retour aux devis. L'achat ajouté à la liste rejoint le groupe « Mobilier », et le total proposé reste 25 000 €.

## 9. Hors périmètre
Procédures formalisées, maîtrise d'œuvre, documents propres aux achats innovants, aux petits lots dispensés et aux entités adjudicatrices (eau, énergie, transports : l'outil les signale), collectivités d'outre-mer ayant leurs propres règles d'achat, recherche d'une adresse de rue, publication des avis, signature électronique, calcul des intérêts de retard, révision des prix, accord-cadre, plusieurs lots dans un même travail, lecture optique des scans, notation automatique.

## 10. À faire préciser
- Qui relit les trames et valide les mises à jour (juriste ou acheteur) ?
- Quelles communes volontaires pour l'essai ?

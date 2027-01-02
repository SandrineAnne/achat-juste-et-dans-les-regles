/* Achat juste — base juridique recopiée par programme (build/extraire_sources.py). NE PAS MODIFIER À LA MAIN. */
(function (racine) {
  'use strict';
  const VERIFIE_LE = '2026-12-23'; // nodate : date de lecture des textes
  const TEXTES = [
 {
  "ref": "D. 2192-35",
  "code": "Code de la commande publique",
  "id": "LEGIARTI000037729645",
  "depuis": "2019-04-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000037729645/2019-04-01",
  "texte": "Le montant de l'indemnité forfaitaire pour frais de recouvrement est fixé à 40 euros.",
  "nota": ""
 },
 {
  "ref": "L. 2111-1",
  "code": "Code de la commande publique",
  "id": "LEGIARTI000052393960",
  "depuis": "2025-10-16",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000052393960/2025-10-16",
  "texte": "La nature et l'étendue des besoins à satisfaire sont déterminées avec précision avant le lancement de la consultation en prenant en compte des objectifs de développement durable dans leurs dimensions économique, sociale et environnementale.\nA ce titre, pour leurs marchés répondant à un besoin dont la valeur estimée hors taxe est égale ou supérieure aux seuils européens figurant dans un avis annexé au présent code, les acheteurs prennent en compte l'efficacité et la sobriété énergétiques.",
  "nota": "Conformément à l’article 10 de l’ordonnance n° 2025-979 (NOR : ECOR2517022R), ces dispositions, dans leur rédaction résultant de l’article 8 de ladite ordonnance, s'appliquent aux marchés et aux contrats de concession pour lesquels une consultation est engagée ou un avis de publicité est envoyé à la publication à compter de la date de son entrée en vigueur."
 },
 {
  "ref": "L. 2112-2",
  "code": "Code de la commande publique",
  "id": "LEGIARTI000043975069",
  "depuis": "2026-08-22",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000043975069/2026-08-22",
  "texte": "Les clauses du marché précisent les conditions d'exécution des prestations, qui doivent être liées à son objet.\nLes conditions d'exécution prennent en compte des considérations relatives à l'environnement. Elles peuvent également prendre en compte des considérations relatives à l'économie, à l'innovation, au domaine social, à l'emploi ou à la lutte contre les discriminations.",
  "nota": "Conformément au IV de l'article 35 de la loi n° 2021-1104 du 22 août 2021, ces dispositions entrent en vigueur à une date fixée par décret, et au plus tard cinq ans après la promulgation de la présente loi.\nElles s'appliquent aux marchés pour lesquels une consultation est engagée ou un avis d'appel à la concurrence est envoyé à la publication à compter de leur entrée en vigueur."
 },
 {
  "ref": "L. 2112-5",
  "code": "Code de la commande publique",
  "id": "LEGIARTI000037703476",
  "depuis": "2019-04-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000037703476/2019-04-01",
  "texte": "La durée du marché est définie en tenant compte de la nature des prestations et de la nécessité d'une remise en concurrence périodique, dans des conditions prévues par décret en Conseil d'Etat, sous réserve des dispositions du présent livre relatives à la durée maximale de certains marchés.",
  "nota": ""
 },
 {
  "ref": "L. 2113-10",
  "code": "Code de la commande publique",
  "id": "LEGIARTI000037703512",
  "depuis": "2019-04-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000037703512/2019-04-01",
  "texte": "Les marchés sont passés en lots séparés, sauf si leur objet ne permet pas l'identification de prestations distinctes.\nL'acheteur détermine le nombre, la taille et l'objet des lots.\nIl peut limiter le nombre de lots pour lesquels un même opérateur économique peut présenter une offre ou le nombre de lots qui peuvent être attribués à un même opérateur économique.",
  "nota": ""
 },
 {
  "ref": "L. 2113-11",
  "code": "Code de la commande publique",
  "id": "LEGIARTI000048246714",
  "depuis": "2023-10-25",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000048246714/2023-10-25",
  "texte": "L'acheteur peut décider de ne pas allotir un marché dans l'un des cas suivants :\n1° Il n'est pas en mesure d'assurer par lui-même les missions d'organisation, de pilotage et de coordination ;\n2° La dévolution en lots séparés est de nature à restreindre la concurrence ou risque de rendre techniquement difficile ou financièrement plus coûteuse l'exécution des prestations ;\n3° Pour les entités adjudicatrices, lorsque la dévolution en lots séparés risque de conduire à une procédure infructueuse.\nLorsqu'un acheteur décide de ne pas allotir le marché, il motive son choix en énonçant les considérations de droit et de fait qui constituent le fondement de sa décision.",
  "nota": ""
 },
 {
  "ref": "L. 2113-4",
  "code": "Code de la commande publique",
  "id": "LEGIARTI000037703494",
  "depuis": "2019-04-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000037703494/2019-04-01",
  "texte": "L'acheteur qui recourt à une centrale d'achat pour la réalisation de travaux ou l'acquisition de fournitures ou de services est considéré comme ayant respecté ses obligations de publicité et de mise en concurrence pour les seules opérations de passation et d'exécution qu'il lui a confiées.",
  "nota": ""
 },
 {
  "ref": "L. 2113-6",
  "code": "Code de la commande publique",
  "id": "LEGIARTI000037703500",
  "depuis": "2019-04-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000037703500/2019-04-01",
  "texte": "Des groupements de commandes peuvent être constitués entre des acheteurs afin de passer conjointement un ou plusieurs marchés.\nUn groupement de commandes peut également être constitué, aux mêmes fins, entre un ou plusieurs acheteurs et une ou plusieurs personnes morales de droit privé qui ne sont pas des acheteurs, à condition que chacun des membres du groupement applique, pour les achats réalisés dans le cadre du groupement, les règles prévues par la présente partie.",
  "nota": ""
 },
 {
  "ref": "L. 2125-1",
  "code": "Code de la commande publique",
  "id": "LEGIARTI000048246719",
  "depuis": "2023-10-25",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000048246719/2023-10-25",
  "texte": "L'acheteur peut, dans le respect des règles applicables aux procédures définies au présent titre, recourir à des techniques d'achat pour procéder à la présélection d'opérateurs économiques susceptibles de répondre à son besoin ou permettre la présentation des offres ou leur sélection, selon des modalités particulières.\nLes techniques d'achat sont les suivantes :\n1° L'accord-cadre, qui permet de présélectionner un ou plusieurs opérateurs économiques en vue de conclure un contrat établissant tout ou partie des règles relatives aux commandes à passer au cours d'une période donnée. La durée des accords-cadres ne peut dépasser quatre ans pour les pouvoirs adjudicateurs et huit ans pour les entités adjudicatrices, sauf dans des cas exceptionnels dûment justifiés, notamment par leur l'objet ou par le fait que leur exécution nécessite des investissements amortissables sur une durée supérieure ou par un risque important de restriction de concurrence ou de procédure infructueuse dans le cadre de la procédure de passation d'un accord-cadre engagée par une entité adjudicatrice ;\n2° Le concours, grâce auquel l'acheteur choisit, après mise en concurrence et avis d'un jury, un plan ou un projet ;\n3° Le système de qualification, réservé aux entités adjudicatrices, destiné à présélectionner tout au long de sa durée de validité des candidats aptes à réaliser des prestations déterminées ;\n4° Le système d'acquisition dynamique, qui permet de présélectionner un ou plusieurs opérateurs économiques, pour des achats d'usage courant, selon un processus ouvert et entièrement électronique ;\n5° Le catalogue électronique, qui permet la présentation d'offres ou d'un de leurs éléments de manière électronique et sous forme structurée ;\n6° Les enchères électroniques, qui ont pour but de sélectionner par voie électronique, pour un marché de fournitures d'un montant égal ou supérieur aux seuils de la procédure formalisée, des offres en permettant aux candidats de réviser leurs prix à la baisse ou de modifier la valeur de certains autres éléments quantifiables de leurs offres.",
  "nota": ""
 },
 {
  "ref": "L. 2132-1",
  "code": "Code de la commande publique",
  "id": "LEGIARTI000037703579",
  "depuis": "2019-04-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000037703579/2019-04-01",
  "texte": "L'acheteur ne peut communiquer les informations confidentielles dont il a eu connaissance lors de la procédure de passation, telles que celles dont la divulgation violerait le secret des affaires, ou celles dont la communication pourrait nuire à une concurrence loyale entre les opérateurs économiques, telle que la communication en cours de consultation du montant total ou du prix détaillé des offres.\nToutefois, l'acheteur peut demander aux opérateurs économiques de consentir à ce que certaines informations confidentielles qu'ils ont fournies, précisément désignées, puissent être divulguées.\nL'acheteur peut imposer aux opérateurs économiques des exigences visant à protéger la confidentialité des informations qu'il communique dans le cadre de la procédure de passation d'un marché.",
  "nota": ""
 },
 {
  "ref": "L. 2141-1",
  "code": "Code de la commande publique",
  "id": "LEGIARTI000047293161",
  "depuis": "2023-03-11",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000047293161/2023-03-11",
  "texte": "Sont exclues de la procédure de passation des marchés les personnes qui ont fait l'objet d'une condamnation définitive pour l'une des infractions prévues aux articles 222-34 à 222-40, 225-4-1, 225-4-7, 313-1, 313-3, 314-1, 324-1, 324-5, 324-6, 421-1 à 421-2-4, 421-5, 432-10, 432-11, 432-12 à 432-16, 433-1, 433-2, 434-9, 434-9-1, 435-3, 435-4, 435-9, 435-10, 441-1 à 441-7, 441-9, 445-1 à 445-2-1 ou 450-1 du code pénal, aux articles 1741 à 1743, 1746 ou 1747 du code général des impôts, ou pour recel de telles infractions, ainsi que pour les infractions équivalentes prévues par la législation d'un autre Etat membre de l'Union européenne.\nLa condamnation définitive pour l'une de ces infractions ou pour recel d'une de ces infractions d'un membre de l'organe de gestion, d'administration, de direction ou de surveillance ou d'une personne physique qui détient un pouvoir de représentation, de décision ou de contrôle d'une personne morale entraîne l'exclusion de la procédure de passation des marchés de cette personne morale, tant que cette personne physique exerce ces fonctions.\nSauf lorsque la peine d'exclusion des marchés a été prononcée pour une durée différente par une décision de justice définitive, l'exclusion de la procédure de passation des marchés au titre du présent article s'applique pour une durée de cinq ans à compter du prononcé de la condamnation.\nCette exclusion n'est pas applicable en cas d'obtention d'un sursis en application des articles 132-31 ou 132-32 du code pénal, d'un ajournement du prononcé de la peine en application des articles 132-58 à 132-62 du même code ou d'un relèvement de peine en application de l'article 132-21 dudit code ou des articles 702-1 ou 703 du code de procédure pénale.",
  "nota": ""
 },
 {
  "ref": "L. 2141-10",
  "code": "Code de la commande publique",
  "id": "LEGIARTI000037703611",
  "depuis": "2019-04-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000037703611/2019-04-01",
  "texte": "L'acheteur peut exclure de la procédure de passation du marché les personnes qui, par leur candidature, créent une situation de conflit d'intérêts, lorsqu'il ne peut y être remédié par d'autres moyens.\nConstitue une telle situation toute situation dans laquelle une personne qui participe au déroulement de la procédure de passation du marché ou est susceptible d'en influencer l'issue a, directement ou indirectement, un intérêt financier, économique ou tout autre intérêt personnel qui pourrait compromettre son impartialité ou son indépendance dans le cadre de la procédure de passation du marché.",
  "nota": ""
 },
 {
  "ref": "L. 2141-2",
  "code": "Code de la commande publique",
  "id": "LEGIARTI000037703593",
  "depuis": "2019-04-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000037703593/2019-04-01",
  "texte": "Sont exclues de la procédure de passation des marchés les personnes qui n'ont pas souscrit les déclarations leur incombant en matière fiscale ou sociale ou n'ont pas acquitté les impôts, taxes, contributions ou cotisations sociales exigibles. La liste de ces impôts, taxes, contributions ou cotisations sociales est fixée par un arrêté du ministre chargé de l'économie annexé au présent code.\nCette exclusion n'est pas applicable aux personnes qui, avant la date à laquelle l'acheteur se prononce sur la recevabilité de leur candidature, ont, en l'absence de toute mesure d'exécution du comptable ou de l'organisme chargé du recouvrement, acquitté lesdits impôts, taxes, contributions et cotisations ou constitué des garanties jugées suffisantes par le comptable ou l'organisme chargé du recouvrement, ou, à défaut, ont conclu et respectent un accord contraignant avec les organismes chargés du recouvrement en vue de payer les impôts, taxes, contributions ou cotisations, ainsi que les éventuels intérêts échus, pénalités ou amendes.",
  "nota": ""
 },
 {
  "ref": "L. 2151-2",
  "code": "Code de la commande publique",
  "id": "LEGIARTI000054136465",
  "depuis": "2026-05-28",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000054136465/2026-05-28",
  "texte": "Pour les marchés passés selon une procédure formalisée, la présentation des variantes est autorisée sauf mention contraire dans l'avis de marché ou dans l'invitation à confirmer l'intérêt. Pour les marchés passés selon une procédure adaptée, la présentation des variantes est autorisée sauf mention contraire dans les documents de la consultation.",
  "nota": ""
 },
 {
  "ref": "L. 2152-1",
  "code": "Code de la commande publique",
  "id": "LEGIARTI000037703647",
  "depuis": "2019-04-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000037703647/2019-04-01",
  "texte": "L'acheteur écarte les offres irrégulières, inacceptables ou inappropriées.",
  "nota": ""
 },
 {
  "ref": "L. 2152-2",
  "code": "Code de la commande publique",
  "id": "LEGIARTI000037703649",
  "depuis": "2019-04-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000037703649/2019-04-01",
  "texte": "Une offre irrégulière est une offre qui ne respecte pas les exigences formulées dans les documents de la consultation, en particulier parce qu'elle est incomplète, ou qui méconnaît la législation applicable notamment en matière sociale et environnementale.",
  "nota": ""
 },
 {
  "ref": "L. 2152-3",
  "code": "Code de la commande publique",
  "id": "LEGIARTI000037703651",
  "depuis": "2019-04-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000037703651/2019-04-01",
  "texte": "Une offre inacceptable est une offre dont le prix excède les crédits budgétaires alloués au marché, déterminés et établis avant le lancement de la procédure.",
  "nota": ""
 },
 {
  "ref": "L. 2152-4",
  "code": "Code de la commande publique",
  "id": "LEGIARTI000037703653",
  "depuis": "2019-04-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000037703653/2019-04-01",
  "texte": "Une offre inappropriée est une offre sans rapport avec le marché parce qu'elle n'est manifestement pas en mesure, sans modification substantielle, de répondre au besoin et aux exigences de l'acheteur qui sont formulés dans les documents de la consultation.",
  "nota": ""
 },
 {
  "ref": "L. 2152-5",
  "code": "Code de la commande publique",
  "id": "LEGIARTI000037703657",
  "depuis": "2019-04-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000037703657/2019-04-01",
  "texte": "Une offre anormalement basse est une offre dont le prix est manifestement sous-évalué et de nature à compromettre la bonne exécution du marché.",
  "nota": ""
 },
 {
  "ref": "L. 2152-6",
  "code": "Code de la commande publique",
  "id": "LEGIARTI000037703659",
  "depuis": "2019-04-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000037703659/2019-04-01",
  "texte": "L'acheteur met en œuvre tous moyens lui permettant de détecter les offres anormalement basses.\nLorsque une offre semble anormalement basse, l'acheteur exige que l'opérateur économique fournisse des précisions et justifications sur le montant de son offre.\nSi, après vérification des justifications fournies par l'opérateur économique, l'acheteur établit que l'offre est anormalement basse, il la rejette dans des conditions prévues par décret en Conseil d'Etat.",
  "nota": ""
 },
 {
  "ref": "L. 2152-7",
  "code": "Code de la commande publique",
  "id": "LEGIARTI000043975064",
  "depuis": "2026-08-22",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000043975064/2026-08-22",
  "texte": "Le marché est attribué au soumissionnaire ou, le cas échéant, aux soumissionnaires qui ont présenté l'offre économiquement la plus avantageuse sur la base d'un ou plusieurs critères objectifs, précis et liés à l'objet du marché ou à ses conditions d'exécution. Au moins un de ces critères prend en compte les caractéristiques environnementales de l'offre. Les modalités d'application du présent alinéa sont prévues par voie réglementaire.\nSans préjudice des dispositions spéciales applicables à certains acheteurs, le marché peut être attribué à une société constituée ou en cours de formation entre l'acheteur et le ou les soumissionnaires déclarés attributaires et, le cas échéant, un tiers investisseur, si les documents de la consultation le prévoient. Cette société est constituée pour une durée limitée en vue de la conclusion et de l'exécution de ce marché.\nLes offres sont appréciées lot par lot, sauf lorsque les entités adjudicatrices ont autorisé les opérateurs économiques à présenter des offres variables selon le nombre de lots susceptibles d'être obtenus en application du second alinéa de l'article L. 2151-1.\nLe lien avec l'objet du marché ou ses conditions d'exécution s'apprécie conformément aux articles L. 2112-2 à L. 2112-4.",
  "nota": "Conformément au IV de l'article 35 de la loi n° 2021-1104 du 22 août 2021, ces dispositions entrent en vigueur à une date fixée par décret, et au plus tard cinq ans après la promulgation de la présente loi.\nElles s'appliquent aux marchés pour lesquels une consultation est engagée ou un avis d'appel à la concurrence est envoyé à la publication à compter de leur entrée en vigueur."
 },
 {
  "ref": "L. 2172-3",
  "code": "Code de la commande publique",
  "id": "LEGIARTI000051559709",
  "depuis": "2025-05-03",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000051559709/2025-05-03",
  "texte": "Le partenariat d'innovation est un marché qui a pour objet la recherche et le développement de produits, services ou travaux innovants ainsi que l'acquisition ultérieure des produits, services ou travaux en résultant et qui répondent à un besoin ne pouvant être satisfait par l'acquisition de produits, services ou travaux déjà disponibles sur le marché.\nSont considérés comme innovants les travaux, fournitures ou services nouveaux ou sensiblement améliorés. Le caractère innovant peut consister dans la mise en œuvre de nouveaux procédés de production ou de construction, d'une nouvelle méthode de commercialisation ou d'une nouvelle méthode organisationnelle dans les pratiques, l'organisation du lieu de travail ou les relations extérieures de l'entreprise.",
  "nota": ""
 },
 {
  "ref": "L. 2191-4",
  "code": "Code de la commande publique",
  "id": "LEGIARTI000037703753",
  "depuis": "2019-04-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000037703753/2019-04-01",
  "texte": "Les marchés passés par les acheteurs mentionnés à l'article L. 2191-1 donnent lieu à des versements à titre d'acomptes dans les conditions prévues par voie réglementaire, dès lors que les prestations ont commencé à être exécutées.\nLe montant d'un acompte ne peut excéder la valeur des prestations auxquelles il se rapporte.",
  "nota": ""
 },
 {
  "ref": "L. 2191-7",
  "code": "Code de la commande publique",
  "id": "LEGIARTI000037703763",
  "depuis": "2019-04-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000037703763/2019-04-01",
  "texte": "Les marchés peuvent prévoir, à la charge du titulaire, une retenue de garantie, une garantie à première demande ou une caution personnelle et solidaire, dans les conditions et sous réserve des exceptions prévues par décret en Conseil d'Etat.",
  "nota": ""
 },
 {
  "ref": "L. 2192-1",
  "code": "Code de la commande publique",
  "id": "LEGIARTI000046195587",
  "depuis": "2024-07-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000046195587/2024-07-01",
  "texte": "Les titulaires de marchés conclus avec les personnes morales de droit public, ainsi que leurs sous-traitants admis au paiement direct, transmettent leurs factures sous forme électronique.",
  "nota": "Se reporter aux conditions d’applications prévues au A du III de l’article 26 de la loi n° 2022-1157 du 16 août 2022. Conformément au premier alinéa du III de l'article 91 de la loi n° 2023-1322 du 29 décembre 2023, ces dispositions s'appliquent aux factures émises à compter du 1er septembre 2026. Un décret peut fixer une date ultérieure, qui ne peut être postérieure au 1er décembre 2026."
 },
 {
  "ref": "L. 2192-13",
  "code": "Code de la commande publique",
  "id": "LEGIARTI000037703787",
  "depuis": "2019-04-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000037703787/2019-04-01",
  "texte": "Dès le lendemain de l'expiration du délai de paiement ou de l'échéance prévue par le marché, le retard de paiement fait courir, de plein droit et sans autre formalité, des intérêts moratoires dont le taux est fixé par voie réglementaire.\nIl ouvre droit, dans les conditions prévues à la présente sous-section, à des intérêts moratoires, à une indemnité forfaitaire et, le cas échéant, à une indemnisation complémentaire versés au créancier par le pouvoir adjudicateur.\nLe retard de paiement donne lieu, de plein droit et sans autre formalité, au versement d'une indemnité forfaitaire pour frais de recouvrement, dont le montant est fixé par voie réglementaire.\nLorsque les frais de recouvrement exposés sont supérieurs au montant de l'indemnité forfaitaire prévue à l'alinéa précédent, le créancier peut demander une indemnisation complémentaire, sur justification.",
  "nota": ""
 },
 {
  "ref": "L. 2192-14",
  "code": "Code de la commande publique",
  "id": "LEGIARTI000037703789",
  "depuis": "2019-04-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000037703789/2019-04-01",
  "texte": "Toute renonciation au paiement des intérêts moratoires est réputée non écrite.",
  "nota": ""
 },
 {
  "ref": "L. 2193-10",
  "code": "Code de la commande publique",
  "id": "LEGIARTI000037703823",
  "depuis": "2019-04-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000037703823/2019-04-01",
  "texte": "Le sous-traitant direct du titulaire du marché qui a été accepté et dont les conditions de paiement ont été agréées par l'acheteur est payé pour la part du marché dont il assure l'exécution :\n1° Dans les conditions prévues à la présente section lorsque le montant du contrat de sous-traitance est égal ou supérieur à un seuil fixé par voie réglementaire qui peut évoluer en fonction des variations des circonstances économiques ;\n2° Dans les conditions prévues au titre III de la loi n° 75-1334 du 31 décembre 1975 relative à la sous-traitance lorsque le montant du contrat de sous-traitance est inférieur au seuil fixé par voie réglementaire mentionné au 1° du présent article.\nEn ce qui concerne les marchés de travaux, de services et de fournitures comportant des services ou des travaux de pose ou d'installation passés par le ministère de la défense, un seuil différent peut être fixé par voie réglementaire.",
  "nota": ""
 },
 {
  "ref": "L. 2193-11",
  "code": "Code de la commande publique",
  "id": "LEGIARTI000037703827",
  "depuis": "2019-04-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000037703827/2019-04-01",
  "texte": "Le sous-traitant direct du titulaire du marché qui a été accepté et dont les conditions de paiement ont été agréées par l'acheteur est payé directement par lui pour la part du marché dont il assure l'exécution.\nToute renonciation au paiement direct est réputée non écrite.",
  "nota": ""
 },
 {
  "ref": "L. 2193-3",
  "code": "Code de la commande publique",
  "id": "LEGIARTI000037703801",
  "depuis": "2019-04-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000037703801/2019-04-01",
  "texte": "Le titulaire d'un marché peut, sous sa responsabilité, sous-traiter l'exécution d'une partie des prestations de son marché, dans les conditions fixées par le présent chapitre.\nToutefois, l'acheteur peut exiger que certaines tâches essentielles du marché soient effectuées directement par le titulaire.\nSont nuls et de nul effet, quelle qu'en soit la forme, les clauses, stipulations et arrangements qui auraient pour effet de faire échec aux dispositions du présent chapitre.",
  "nota": ""
 },
 {
  "ref": "L. 2193-4",
  "code": "Code de la commande publique",
  "id": "LEGIARTI000037703807",
  "depuis": "2019-04-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000037703807/2019-04-01",
  "texte": "L'opérateur économique peut recourir à la sous-traitance lors de la passation du marché et tout au long de son exécution à condition de l'avoir déclarée à l'acheteur et d'avoir obtenu l'acceptation du sous-traitant et l'agrément de ses conditions de paiement.",
  "nota": ""
 },
 {
  "ref": "L. 2194-1",
  "code": "Code de la commande publique",
  "id": "LEGIARTI000037703841",
  "depuis": "2019-04-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000037703841/2019-04-01",
  "texte": "Un marché peut être modifié sans nouvelle procédure de mise en concurrence dans les conditions prévues par voie réglementaire, lorsque :\n1° Les modifications ont été prévues dans les documents contractuels initiaux ;\n2° Des travaux, fournitures ou services supplémentaires sont devenus nécessaires ;\n3° Les modifications sont rendues nécessaires par des circonstances imprévues ;\n4° Un nouveau titulaire se substitue au titulaire initial du marché ;\n5° Les modifications ne sont pas substantielles ;\n6° Les modifications sont de faible montant.\nQu'elles soient apportées par voie conventionnelle ou, lorsqu'il s'agit d'un contrat administratif, par l'acheteur unilatéralement, de telles modifications ne peuvent changer la nature globale du marché.",
  "nota": ""
 },
 {
  "ref": "L. 2195-3",
  "code": "Code de la commande publique",
  "id": "LEGIARTI000037703851",
  "depuis": "2019-04-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000037703851/2019-04-01",
  "texte": "Lorsque le marché est un contrat administratif, l'acheteur peut le résilier :\n1° En cas de faute d'une gravité suffisante du cocontractant ;\n2° Pour un motif d'intérêt général, conformément aux dispositions du 5° de l'article L. 6.",
  "nota": ""
 },
 {
  "ref": "L. 2195-4",
  "code": "Code de la commande publique",
  "id": "LEGIARTI000042657215",
  "depuis": "2020-12-09",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000042657215/2020-12-09",
  "texte": "Lorsque le titulaire est, au cours de l'exécution du marché, placé dans l'un des cas d'exclusion mentionné aux articles L. 2141-1 à L. 2141-11, il informe sans délai l'acheteur de ce changement de situation.\nL'acheteur peut alors résilier le marché pour ce motif.\nToutefois, l'acheteur ne peut prononcer la résiliation du marché au seul motif que l'opérateur économique fait l'objet d'une procédure de redressement judiciaire en application de l'article L. 631-1 du code de commerce, sous réserve des hypothèses de résiliation de plein droit prévues au III de l'article L. 622-13 du même code.",
  "nota": "Conformément au III de l'article 131 de la loi n° 2020-1525 du 7 décembre 2020, ces dispositions s'appliquent aux marchés publics et aux concessions pour lesquels une consultation est engagée ou un avis d'appel à la concurrence est envoyé à la publication à compter de la publication de la présente loi."
 },
 {
  "ref": "L. 3",
  "code": "Code de la commande publique",
  "id": "LEGIARTI000037703236",
  "depuis": "2019-04-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000037703236/2019-04-01",
  "texte": "Les acheteurs et les autorités concédantes respectent le principe d'égalité de traitement des candidats à l'attribution d'un contrat de la commande publique. Ils mettent en œuvre les principes de liberté d'accès et de transparence des procédures, dans les conditions définies dans le présent code.\nCes principes permettent d'assurer l'efficacité de la commande publique et la bonne utilisation des deniers publics.",
  "nota": ""
 },
 {
  "ref": "L. 6",
  "code": "Code de la commande publique",
  "id": "LEGIARTI000037703242",
  "depuis": "2019-04-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000037703242/2019-04-01",
  "texte": "S'ils sont conclus par des personnes morales de droit public, les contrats relevant du présent code sont des contrats administratifs, sous réserve de ceux mentionnés au livre V de la deuxième partie et au livre II de la troisième partie. Les contrats mentionnés dans ces livres, conclus par des personnes morales de droit public, peuvent être des contrats administratifs en raison de leur objet ou de leurs clauses.\nA ce titre :\n1° L'autorité contractante exerce un pouvoir de contrôle sur l'exécution du contrat, selon les modalités fixées par le présent code, des dispositions particulières ou le contrat ;\n2° Les contrats qui ont pour objet l'exécution d'un service public respectent le principe de continuité du service public ;\n3° Lorsque survient un évènement extérieur aux parties, imprévisible et bouleversant temporairement l'équilibre du contrat, le cocontractant, qui en poursuit l'exécution, a droit à une indemnité ;\n4° L'autorité contractante peut modifier unilatéralement le contrat dans les conditions prévues par le présent code, sans en bouleverser l'équilibre. Le cocontractant a droit à une indemnisation, sous réserve des stipulations du contrat ;\n5° L'autorité contractante peut résilier unilatéralement le contrat dans les conditions prévues par le présent code. Lorsque la résiliation intervient pour un motif d'intérêt général, le cocontractant a droit à une indemnisation, sous réserve des stipulations du contrat.",
  "nota": ""
 },
 {
  "ref": "R. 2111-1",
  "code": "Code de la commande publique",
  "id": "LEGIARTI000037731045",
  "depuis": "2019-04-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000037731045/2019-04-01",
  "texte": "Afin de préparer la passation d'un marché, l'acheteur peut effectuer des consultations ou réaliser des études de marché, solliciter des avis ou informer les opérateurs économiques de son projet et de ses exigences.\nLes résultats des études et échanges préalables peuvent être utilisés par l'acheteur, à condition que leur utilisation n'ait pas pour effet de fausser la concurrence ou de méconnaître les principes mentionnés à l'article L. 3.",
  "nota": ""
 },
 {
  "ref": "R. 2111-7",
  "code": "Code de la commande publique",
  "id": "LEGIARTI000037731023",
  "depuis": "2019-04-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000037731023/2019-04-01",
  "texte": "Les spécifications techniques ne peuvent pas faire mention d'un mode ou procédé de fabrication particulier ou d'une provenance ou origine déterminée, ni faire référence à une marque, à un brevet ou à un type lorsqu'une telle mention ou référence est susceptible de favoriser ou d'éliminer certains opérateurs économiques ou certains produits.\nToutefois, une telle mention ou référence est possible si elle est justifiée par l'objet du marché ou, à titre exceptionnel, dans le cas où une description suffisamment précise et intelligible de l'objet du marché n'est pas possible sans elle et à la condition qu'elle soit accompagnée des termes \" ou équivalent \".",
  "nota": ""
 },
 {
  "ref": "R. 2112-1",
  "code": "Code de la commande publique",
  "id": "LEGIARTI000037730995",
  "depuis": "2019-04-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000037730995/2019-04-01",
  "texte": "Le seuil à compter duquel les marchés sont conclus par écrit est fixé à 25 000 euros hors taxes.",
  "nota": ""
 },
 {
  "ref": "R. 2112-10",
  "code": "Code de la commande publique",
  "id": "LEGIARTI000037730967",
  "depuis": "2019-04-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000037730967/2019-04-01",
  "texte": "Lorsqu'un marché est conclu à prix ferme pour des fournitures ou services autres que courants ou pour des travaux, ses clauses doivent prévoir les modalités d'actualisation de son prix.\nLorsqu'un marché est conclu à prix ferme pour des fournitures ou services courants, ses clauses peuvent prévoir que son prix pourra être actualisé.\nSont réputés être des fournitures ou services courants ceux pour lesquels l'acheteur n'impose pas des spécifications techniques propres au marché.",
  "nota": ""
 },
 {
  "ref": "R. 2112-11",
  "code": "Code de la commande publique",
  "id": "LEGIARTI000037730965",
  "depuis": "2019-04-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000037730965/2019-04-01",
  "texte": "Lorsqu'un marché est conclu à prix ferme en application de l'article R. 2112-10, ses clauses précisent :\n1° Que ce prix sera actualisé si un délai supérieur à trois mois s'écoule entre la date à laquelle le soumissionnaire a fixé son prix dans l'offre et la date de début d'exécution des prestations ;\n2° Que l'actualisation se fera aux conditions économiques correspondant à une date antérieure de trois mois à la date de début d'exécution des prestations.",
  "nota": ""
 },
 {
  "ref": "R. 2112-13",
  "code": "Code de la commande publique",
  "id": "LEGIARTI000037955789",
  "depuis": "2019-04-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000037955789/2019-04-01",
  "texte": "Un prix révisable est un prix qui peut être modifié, dans des conditions fixées au présent article, pour tenir compte des variations économiques.\nUn marché est conclu à prix révisable dans le cas où les parties sont exposées à des aléas majeurs du fait de l'évolution raisonnablement prévisible des conditions économiques pendant la période d'exécution des prestations. Tel est notamment le cas des marchés ayant pour objet l'achat de matières premières agricoles et alimentaires.\nLorsque le prix est révisable, les clauses du marché fixent la date d'établissement du prix initial, les modalités de calcul de la révision ainsi que la périodicité de sa mise en œuvre. Les modalités de calcul de la révision du prix sont fixées :\n1° Soit en fonction d'une référence à partir de laquelle on procède à l'ajustement du prix de la prestation ;\n2° Soit par application d'une formule représentative de l'évolution du coût de la prestation. Dans ce cas, la formule de révision ne prend en compte que les différents éléments du coût de la prestation et peut inclure un terme fixe ;\n3° Soit en combinant les modalités mentionnées aux 1° et 2°.",
  "nota": ""
 },
 {
  "ref": "R. 2112-14",
  "code": "Code de la commande publique",
  "id": "LEGIARTI000037730955",
  "depuis": "2019-04-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000037730955/2019-04-01",
  "texte": "Les marchés d'une durée d'exécution supérieure à trois mois qui nécessitent pour leur réalisation le recours à une part importante de fournitures, notamment de matières premières, dont le prix est directement affecté par les fluctuations de cours mondiaux comportent une clause de révision de prix incluant au moins une référence aux indices officiels de fixation de ces cours, conformément aux dispositions de l'article R. 2112-13.\nToutefois, les marchés de fourniture de gaz ou d'électricité peuvent être conclus à prix ferme conformément aux usages de la profession.",
  "nota": ""
 },
 {
  "ref": "R. 2112-2",
  "code": "Code de la commande publique",
  "id": "LEGIARTI000037730993",
  "depuis": "2019-04-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000037730993/2019-04-01",
  "texte": "Les clauses du marché peuvent être déterminées par référence à des documents généraux tels que :\n1° Les cahiers des clauses administratives générales, qui fixent les stipulations de nature administrative applicables à une catégorie de marchés ;\n2° Les cahiers des clauses techniques générales, qui fixent les stipulations de nature technique applicables à toutes les prestations d'une même nature.\nLes cahiers des clauses administratives générales et les cahiers des clauses techniques générales sont approuvés par arrêté du ministre chargé de l'économie et des ministres intéressés.",
  "nota": ""
 },
 {
  "ref": "R. 2112-4",
  "code": "Code de la commande publique",
  "id": "LEGIARTI000037730987",
  "depuis": "2019-04-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000037730987/2019-04-01",
  "texte": "Un marché peut prévoir une ou plusieurs reconductions à condition que ses caractéristiques restent inchangées et que la mise en concurrence ait été réalisée en prenant en compte sa durée totale.\nSauf stipulation contraire, la reconduction prévue dans le marché est tacite et le titulaire ne peut s'y opposer.",
  "nota": ""
 },
 {
  "ref": "R. 2112-6",
  "code": "Code de la commande publique",
  "id": "LEGIARTI000037730979",
  "depuis": "2019-04-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000037730979/2019-04-01",
  "texte": "Les prix des prestations faisant l'objet d'un marché sont :\n1° Soit des prix unitaires appliqués aux quantités réellement livrées ou exécutées ;\n2° Soit des prix forfaitaires appliqués à tout ou partie du marché, quelles que soient les quantités livrées ou exécutées.",
  "nota": ""
 },
 {
  "ref": "R. 2112-9",
  "code": "Code de la commande publique",
  "id": "LEGIARTI000037730969",
  "depuis": "2019-04-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000037730969/2019-04-01",
  "texte": "Un prix ferme est un prix invariable pendant la durée du marché.\nUn marché est conclu à prix ferme, lorsque cette forme de prix n'est pas de nature à exposer les parties à des aléas majeurs du fait de l'évolution raisonnablement prévisible des conditions économiques pendant la période d'exécution des prestations.\nLe prix ferme est actualisable dans les conditions définies au présent paragraphe. Le prix ainsi actualisé reste ferme pendant toute la période d'exécution des prestations et constitue le prix de règlement.",
  "nota": ""
 },
 {
  "ref": "R. 2121-1",
  "code": "Code de la commande publique",
  "id": "LEGIARTI000037730909",
  "depuis": "2019-04-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000037730909/2019-04-01",
  "texte": "L'acheteur procède au calcul de la valeur estimée du besoin sur la base du montant total hors taxes du ou des marchés envisagés.\nIl tient compte des options, des reconductions ainsi que de l'ensemble des lots et, le cas échéant, des primes prévues au profit des candidats ou soumissionnaires.",
  "nota": ""
 },
 {
  "ref": "R. 2121-2",
  "code": "Code de la commande publique",
  "id": "LEGIARTI000037730907",
  "depuis": "2019-04-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000037730907/2019-04-01",
  "texte": "Lorsqu'un acheteur est composé d'unités opérationnelles distinctes, la valeur totale estimée des marchés passés pour les besoins des différentes unités opérationnelles est prise en compte. Toutefois, lorsqu'une unité opérationnelle est responsable de manière autonome de ses marchés ou de certaines catégories d'entre eux, la valeur du besoin peut être estimée au niveau de l'unité en question.",
  "nota": ""
 },
 {
  "ref": "R. 2121-3",
  "code": "Code de la commande publique",
  "id": "LEGIARTI000037730905",
  "depuis": "2019-04-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000037730905/2019-04-01",
  "texte": "La valeur du besoin à prendre en compte est celle estimée au moment de l'envoi de l'avis d'appel à la concurrence ou, en l'absence d'un tel avis, au moment où l'acheteur lance la consultation.",
  "nota": ""
 },
 {
  "ref": "R. 2121-4",
  "code": "Code de la commande publique",
  "id": "LEGIARTI000037730903",
  "depuis": "2019-04-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000037730903/2019-04-01",
  "texte": "L'acheteur ne peut se soustraire à l'application du présent livre en scindant ses achats ou en utilisant des modalités de calcul de la valeur estimée du besoin autres que celles qui y sont prévues.",
  "nota": ""
 },
 {
  "ref": "R. 2121-5",
  "code": "Code de la commande publique",
  "id": "LEGIARTI000037730899",
  "depuis": "2019-04-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000037730899/2019-04-01",
  "texte": "Pour les marchés de travaux, la valeur estimée du besoin est déterminée, quels que soient le nombre d'opérateurs économiques auquel il est fait appel et le nombre de marchés à passer, en prenant en compte la valeur totale des travaux se rapportant à une opération ainsi que la valeur totale estimée des fournitures et des services mis à la disposition du titulaire par l'acheteur lorsqu'ils sont nécessaires à l'exécution des travaux.\nIl y a opération de travaux lorsque l'acheteur prend la décision de mettre en œuvre, dans une période de temps et un périmètre limité, un ensemble de travaux caractérisé par son unité fonctionnelle, technique ou économique.",
  "nota": ""
 },
 {
  "ref": "R. 2121-6",
  "code": "Code de la commande publique",
  "id": "LEGIARTI000037730897",
  "depuis": "2019-04-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000037730897/2019-04-01",
  "texte": "Pour les marchés de fourniture ou de services, la valeur estimée du besoin est déterminée, quels que soient le nombre d'opérateurs économiques auquel il est fait appel et le nombre de marchés à passer, en prenant en compte la valeur totale des fournitures ou des services qui peuvent être considérés comme homogènes soit en raison de leurs caractéristiques propres, soit parce qu'ils constituent une unité fonctionnelle.",
  "nota": ""
 },
 {
  "ref": "R. 2121-7",
  "code": "Code de la commande publique",
  "id": "LEGIARTI000037730895",
  "depuis": "2019-04-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000037730895/2019-04-01",
  "texte": "Pour les marchés de fournitures ou de services qui répondent à un besoin régulier, la valeur estimée du besoin est déterminée sur la base :\n1° Soit du montant hors taxes des prestations exécutées au cours des douze mois précédents ou de l'exercice budgétaire précédent, en tenant compte des évolutions du besoin susceptibles d'intervenir au cours des douze mois qui suivent la conclusion du marché ;\n2° Soit de la valeur estimée des prestations qui seront exécutées au cours des douze mois ou de l'exercice budgétaire qui suit la conclusion du marché.",
  "nota": ""
 },
 {
  "ref": "R. 2122-1",
  "code": "Code de la commande publique",
  "id": "LEGIARTI000052421653",
  "depuis": "2025-10-24",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000052421653/2025-10-24",
  "texte": "L'acheteur peut passer un marché sans publicité ni mise en concurrence préalables lorsqu'une urgence impérieuse résultant de circonstances extérieures et qu'il ne pouvait pas prévoir ne permet pas de respecter les délais minimaux exigés par les procédures formalisées.\nTel est notamment le cas des marchés rendus nécessaires pour l'exécution d'office, en urgence, des travaux mentionnés à l'article L. 1311-4 du code de la santé publique et aux articles L. 184-1, L. 511-11, L. 511-15, L. 511-16 et L. 511-19 à L. 511-21 du code de la construction et de l'habitation ainsi que des marchés passés pour faire face à des dangers sanitaires mentionnés au 3° du I, au 1° du II et au 1° du III de l'article L. 201-1 du code rural et de la pêche maritime.\nLe marché est limité aux prestations strictement nécessaires pour faire face à la situation d'urgence.",
  "nota": ""
 },
 {
  "ref": "R. 2122-2",
  "code": "Code de la commande publique",
  "id": "LEGIARTI000043316428",
  "depuis": "2021-04-02",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000043316428/2021-04-02",
  "texte": "L'acheteur peut passer un marché sans publicité ni mise en concurrence préalables lorsque, dans les cas définis ci-après, soit aucune candidature ou aucune offre n'a été déposée dans les délais prescrits, soit seules des candidatures irrecevables définies à l'article R. 2144-7 ou des offres inappropriées définies à l'article L. 2152-4 ont été présentées, et pour autant que les conditions initiales du marché ne soient pas substantiellement modifiées :\n1° Appel d'offres lancé par un pouvoir adjudicateur ;\n2° Procédure formalisée lancée par une entité adjudicatrice ;\n3° Marché répondant à un besoin dont la valeur estimée est inférieure aux seuils de procédure formalisée ;\n4° Marché relevant du 3° de l'article R. 2123-1.\nDans les cas mentionnés aux 1° et 2° du présent article et au 3° de l'article R. 2123-1 répondant à un besoin dont la valeur estimée est égale ou supérieure au seuil européen applicable à ces marchés figurant dans un avis annexé au présent code, un rapport est communiqué à la Commission européenne si elle le demande.",
  "nota": ""
 },
 {
  "ref": "R. 2122-8",
  "code": "Code de la commande publique",
  "id": "LEGIARTI000053222294",
  "depuis": "2026-04-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000053222294/2026-04-01",
  "texte": "L'acheteur peut passer un marché sans publicité ni mise en concurrence préalables pour répondre à un besoin dont la valeur estimée est inférieure à 60 000 euros hors taxes pour les marchés de fournitures ou de services ou à 100 000 euros hors taxes pour les marchés de travaux, ou pour les lots dont le montant est inférieur à ces montants et qui remplissent la condition prévue au b du 2° de l'article R. 2123-1.\nL'acheteur veille à choisir une offre pertinente, à faire une bonne utilisation des deniers publics et à ne pas contracter systématiquement avec un même opérateur économique lorsqu'il existe une pluralité d'offres susceptibles de répondre au besoin.",
  "nota": "Conformément à l'article 3 du décret n° 2025-1386 du 29 décembre 2025, ces dispositions, dans leur rédaction résultant du b du 1° de l'article 1er du décret précité, entrent en vigueur le 1er avril 2026. Conformément à l'article 4 du décret n° 2025-1386 du 29 décembre 2025, ces dispositions, dans leur rédaction résultant du décret précité, s'appliquent aux marchés publics pour lesquels une consultation est engagée ou un avis d'appel à la concurrence est envoyé à la publication à partir de la date de leur entrée en vigueur."
 },
 {
  "ref": "R. 2122-9",
  "code": "Code de la commande publique",
  "id": "LEGIARTI000037730867",
  "depuis": "2019-04-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000037730867/2019-04-01",
  "texte": "Les acheteurs mentionnés aux 1° et 2° de l'article 3 de la loi n° 81-766 du 10 août 1981 relative au prix du livre peuvent passer sans publicité ni mise en concurrence préalables un marché de fournitures de livres non scolaires pour leurs besoins propres ou pour l'enrichissement des collections des bibliothèques accueillant du public et répondant à un besoin dont la valeur estimée est inférieure à 90 000 euros hors taxes.\nLorsqu'il fait usage de cette faculté, l'acheteur se conforme aux obligations mentionnées à l'article R. 2122-8 et tient compte de l'impératif de maintien sur le territoire d'un réseau dense de détaillants qui garantit la diversité de la création éditoriale et l'accès du plus grand nombre à cette création.",
  "nota": ""
 },
 {
  "ref": "R. 2123-1",
  "code": "Code de la commande publique",
  "id": "LEGIARTI000043316424",
  "depuis": "2021-04-02",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000043316424/2021-04-02",
  "texte": "L'acheteur peut recourir à une procédure adaptée pour passer :\n1° Un marché dont la valeur estimée hors taxes du besoin est inférieure aux seuils européens mentionnés dans un avis qui figure en annexe du présent code ;\n2° Un lot d'un marché alloti dont le montant total est égal ou supérieur aux seuils de procédure formalisée et qui remplit les deux conditions suivantes :\na) La valeur estimée de chaque lot concerné est inférieure à 80 000 euros hors taxes pour des fournitures ou des services ou à 1 million d'euros hors taxes pour des travaux ;\nb) Le montant cumulé de ces lots n'excède pas 20 % de la valeur totale estimée de tous les lots ;\n3° Un marché ayant pour objet des services sociaux et autres services spécifiques, dont la liste figure dans un avis annexé au présent code, quelle que soit la valeur estimée du besoin;",
  "nota": ""
 },
 {
  "ref": "R. 2123-4",
  "code": "Code de la commande publique",
  "id": "LEGIARTI000037730847",
  "depuis": "2019-04-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000037730847/2019-04-01",
  "texte": "Lorsqu'il recourt à une procédure adaptée, l'acheteur en détermine les modalités en fonction de la nature et des caractéristiques du besoin à satisfaire, du nombre ou de la localisation des opérateurs économiques susceptibles d'y répondre ainsi que des circonstances de l'achat.",
  "nota": ""
 },
 {
  "ref": "R. 2123-5",
  "code": "Code de la commande publique",
  "id": "LEGIARTI000037730845",
  "depuis": "2019-04-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000037730845/2019-04-01",
  "texte": "Lorsque l'acheteur prévoit une négociation, il peut attribuer le marché sur la base des offres initiales sans négociation, à condition d'avoir indiqué qu'il se réserve cette possibilité dans les documents de la consultation.",
  "nota": ""
 },
 {
  "ref": "R. 2131-12",
  "code": "Code de la commande publique",
  "id": "LEGIARTI000037955801",
  "depuis": "2022-01-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000037955801/2022-01-01",
  "texte": "Les marchés passés selon une procédure adaptée par l'Etat, ses établissements publics autres qu'à caractère industriel et commercial, les collectivités territoriales, leurs établissements publics et leurs groupements, font l'objet d'une publicité dans les conditions suivantes :\n1° Lorsque la valeur estimée du besoin est inférieure à 90 000 euros hors taxes, les modalités de publicité sont librement adaptées en fonction des caractéristiques du marché, notamment de son montant et de la nature des travaux, des fournitures ou des services en cause ;\n2° Lorsque la valeur estimée du besoin est égale ou supérieure à 90 000 euros hors taxes et inférieure aux seuils de procédure formalisée, un avis de marché établi conformément au modèle fixé par un arrêté du ministre chargé de l'économie figurant en annexe du présent code est publié soit dans le Bulletin officiel des annonces des marchés publics soit dans un journal habilité à recevoir des annonces légales.\nL'acheteur apprécie si, compte tenu de la nature ou du montant des travaux, des fournitures ou des services en cause, une publication dans un journal spécialisé correspondant au secteur économique concerné ou au Journal officiel de l'Union européenne est en outre nécessaire pour garantir l'information des opérateurs économiques raisonnablement vigilants pouvant être intéressés par le marché.",
  "nota": ""
 },
 {
  "ref": "R. 2132-11",
  "code": "Code de la commande publique",
  "id": "LEGIARTI000046833353",
  "depuis": "2022-12-30",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000046833353/2022-12-30",
  "texte": "Les candidats ou soumissionnaires peuvent adresser à l'acheteur une copie de sauvegarde des documents transmis par voie électronique dans des conditions fixées par un arrêté du ministre chargé de l'économie annexé au présent code. Cette copie ne peut être prise en considération que si elle est parvenue à l'acheteur dans le délai prescrit pour le dépôt, selon le cas, des candidatures ou des offres.",
  "nota": "Conformément à l'article 8 du décret n° 2022-1683 du 28 décembre 2022, ces dispositions s'appliquent aux marchés publics et aux contrats de concession pour lesquels une consultation est engagée ou un avis d'appel à la concurrence est envoyé à la publication à compter du 1er janvier 2023."
 },
 {
  "ref": "R. 2132-12",
  "code": "Code de la commande publique",
  "id": "LEGIARTI000037730713",
  "depuis": "2019-04-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000037730713/2019-04-01",
  "texte": "L'acheteur n'est pas tenu d'utiliser des moyens de communication électronique dans les cas suivants :\n1° Pour les marchés mentionnés aux articles R. 2122-1 à R. 2122-11 et répondant à un besoin dont la valeur estimée est inférieure aux seuils de procédure formalisée ;\n2° Pour les marchés de services sociaux et autres services spécifiques mentionnés au 3° de l'article R. 2123-1 et à l'article R. 2123-2 ;\n3° Lorsque, en raison de la nature particulière du marché, l'utilisation de moyens de communication électroniques nécessiterait des outils, des dispositifs ou des formats de fichiers particuliers qui ne sont pas communément disponibles ou pris en charge par des applications communément disponibles ;\n4° Lorsque les applications prenant en charge les formats de fichier adaptés à la description des offres utilisent des formats de fichiers qui ne peuvent être traités par aucune autre application ouverte ou communément disponibles ou sont soumises à un régime de droit de propriété intellectuelle et ne peuvent être mises à disposition par téléchargement ou à distance par l'acheteur ;\n5° Lorsque l'utilisation de moyens de communication électroniques nécessiterait un équipement de bureau spécialisé dont les acheteurs ne disposent pas communément ;\n6° Lorsque les documents de la consultation exigent la présentation de maquettes, de modèles réduits, de prototypes ou d'échantillons qui ne peuvent être transmis par voie électronique ;\n7° Lorsque l'utilisation d'autres moyens de communication est nécessaire en raison soit d'une violation de la sécurité des moyens de communication électroniques, soit du caractère particulièrement sensible des informations qui exigent un degré de protection extrêmement élevé ne pouvant pas être assuré convenablement par l'utilisation de moyens de communication électroniques dont disposent communément les opérateurs économiques ou qui peuvent être mis à leur disposition par un des moyens d'accès mentionnés à l'article R. 2132-14.",
  "nota": ""
 },
 {
  "ref": "R. 2132-2",
  "code": "Code de la commande publique",
  "id": "LEGIARTI000053222317",
  "depuis": "2026-04-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000053222317/2026-04-01",
  "texte": "Les documents de la consultation sont gratuitement mis à disposition des opérateurs économiques. Pour les marchés qui répondent à un besoin dont la valeur estimée est égale ou supérieure à 60 000 euros hors taxes et dont la procédure donne lieu à la publication d'un avis d'appel à la concurrence, cette mise à disposition s'effectue sur un profil d'acheteur à compter de la publication de l'avis d'appel à la concurrence selon des modalités fixées par arrêté du ministre chargé de l'économie figurant en annexe du présent code.\nLorsque les spécifications techniques sont fondées sur des documents gratuitement disponibles par des moyens électroniques, l'indication de la référence de ces documents est considérée comme suffisante.\nL'avis d'appel à la concurrence, ou le cas échéant l'invitation à confirmer l'intérêt, mentionne l'adresse du profil d'acheteur sur lequel les documents de la consultation sont accessibles.",
  "nota": "Conformément à l'article 3 du décret n° 2025-1386 du 29 décembre 2025, ces dispositions, dans leur rédaction résultant du 2° de l'article 1er du décret précité, entrent en vigueur le 1 er avril 2026.\nConformément à l'article 4 du décret n° 2025-1386 du 29 décembre 2025, ces dispositions, dans leur rédaction résultant du décret précité, s'appliquent aux marchés publics pour lesquels une consultation est engagée ou un avis d'appel à la concurrence est envoyé à la publication à partir de la date de leur entrée en vigueur."
 },
 {
  "ref": "R. 2132-7",
  "code": "Code de la commande publique",
  "id": "LEGIARTI000037730723",
  "depuis": "2019-04-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000037730723/2019-04-01",
  "texte": "Sous réserve des dispositions des articles R. 2132-11 à R. 2132-13, les communications et les échanges d'informations lors de la passation d'un marché en application du présent livre ont lieu par voie électronique.\nUn moyen de communication électronique est un équipement électronique de traitement, y compris la compression numérique, et de stockage de données diffusées, acheminées et reçues par fils, par radio, par moyens optiques ou par d'autres moyens électromagnétiques.",
  "nota": ""
 },
 {
  "ref": "R. 2143-3",
  "code": "Code de la commande publique",
  "id": "LEGIARTI000037730619",
  "depuis": "2019-04-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000037730619/2019-04-01",
  "texte": "Le candidat produit à l'appui de sa candidature :\n1° Une déclaration sur l'honneur pour justifier qu'il n'entre dans aucun des cas mentionnés aux articles L. 2141-1 à L. 2141-5 et L. 2141-7 à L. 2141-11 notamment qu'il satisfait aux obligations concernant l'emploi des travailleurs handicapés définies aux articles L. 5212-1 à L. 5212-11 du code du travail ;\n2° Les renseignements demandés par l'acheteur aux fins de vérification de l'aptitude à exercer l'activité professionnelle, de la capacité économique et financière et des capacités techniques et professionnelles du candidat.",
  "nota": ""
 },
 {
  "ref": "R. 2143-7",
  "code": "Code de la commande publique",
  "id": "LEGIARTI000037730605",
  "depuis": "2019-04-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000037730605/2019-04-01",
  "texte": "L'acheteur accepte comme preuve suffisante attestant que le candidat ne se trouve pas dans un cas d'exclusion mentionné à l'article L. 2141-2, les certificats délivrés par les administrations et organismes compétents. La liste des impôts, taxes, contributions ou cotisations sociales devant donner lieu à délivrance d'un certificat ainsi que la liste des administrations et organismes compétents figurent dans un arrêté du ministre chargé de l'économie annexé au présent code.\nLe candidat établi à l'étranger produit un certificat établi par les administrations et organismes de son pays d'origine ou d'établissement.",
  "nota": ""
 },
 {
  "ref": "R. 2144-2",
  "code": "Code de la commande publique",
  "id": "LEGIARTI000037730571",
  "depuis": "2019-04-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000037730571/2019-04-01",
  "texte": "L'acheteur qui constate que des pièces ou informations dont la présentation était réclamée au titre de la candidature sont absentes ou incomplètes peut demander à tous les candidats concernés de compléter leur dossier de candidature dans un délai approprié et identique pour tous.\nLes dispositions du premier alinéa s'appliquent dans le cas où l'acheteur constate qu'une candidature a été présentée en méconnaissance de l'article R. 2132-7.",
  "nota": ""
 },
 {
  "ref": "R. 2144-4",
  "code": "Code de la commande publique",
  "id": "LEGIARTI000037730567",
  "depuis": "2019-04-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000037730567/2019-04-01",
  "texte": "L'acheteur ne peut exiger que du seul candidat auquel il est envisagé d'attribuer le marché qu'il justifie ne pas relever d'un motif d'exclusion de la procédure de passation du marché.",
  "nota": ""
 },
 {
  "ref": "R. 2144-7",
  "code": "Code de la commande publique",
  "id": "LEGIARTI000037730561",
  "depuis": "2019-04-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000037730561/2019-04-01",
  "texte": "Si un candidat ou un soumissionnaire se trouve dans un cas d'exclusion, ne satisfait pas aux conditions de participation fixées par l'acheteur, produit, à l'appui de sa candidature, de faux renseignements ou documents, ou ne peut produire dans le délai imparti les documents justificatifs, les moyens de preuve, les compléments ou explications requis par l'acheteur, sa candidature est déclarée irrecevable et le candidat est éliminé.\nDans ce cas, lorsque la vérification des candidatures intervient après la sélection des candidats ou le classement des offres, le candidat ou le soumissionnaire dont la candidature ou l'offre a été classée immédiatement après la sienne est sollicité pour produire les documents nécessaires. Si nécessaire, cette procédure peut être reproduite tant qu'il subsiste des candidatures recevables ou des offres qui n'ont pas été écartées au motif qu'elles sont inappropriées, irrégulières ou inacceptables.",
  "nota": ""
 },
 {
  "ref": "R. 2151-1",
  "code": "Code de la commande publique",
  "id": "LEGIARTI000037730545",
  "depuis": "2019-04-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000037730545/2019-04-01",
  "texte": "L'acheteur fixe les délais de réception des offres en tenant compte de la complexité du marché et du temps nécessaire aux opérateurs économiques pour préparer leur offre.",
  "nota": ""
 },
 {
  "ref": "R. 2151-4",
  "code": "Code de la commande publique",
  "id": "LEGIARTI000037730539",
  "depuis": "2019-04-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000037730539/2019-04-01",
  "texte": "Le délai de réception des offres est prolongé dans les cas suivants :\n1° Lorsqu'un complément d'informations, nécessaire à l'élaboration de l'offre, demandé en temps utile par l'opérateur économique, n'est pas fourni dans les délais prévus à l'article R. 2132-6 ;\n2° Lorsque des modifications importantes sont apportées aux documents de la consultation.\nLa durée de la prolongation est proportionnée à l'importance des informations demandées ou des modifications apportées.",
  "nota": ""
 },
 {
  "ref": "R. 2151-5",
  "code": "Code de la commande publique",
  "id": "LEGIARTI000037730537",
  "depuis": "2019-04-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000037730537/2019-04-01",
  "texte": "Les offres reçues hors délai sont éliminées.",
  "nota": ""
 },
 {
  "ref": "R. 2151-8",
  "code": "Code de la commande publique",
  "id": "LEGIARTI000037730527",
  "depuis": "2019-04-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000037730527/2019-04-01",
  "texte": "Les acheteurs peuvent autoriser la présentation de variantes dans les conditions suivantes :\n1° Pour les marchés passés selon une procédure formalisée :\na) Lorsque le marché est passé par un pouvoir adjudicateur, les variantes sont interdites sauf mention contraire dans l'avis de marché ou dans l'invitation à confirmer l'intérêt ;\nb) Lorsque le marché est passé par une entité adjudicatrice, les variantes sont autorisées sauf mention contraire dans l'avis de marché ou dans l'invitation à confirmer l'intérêt ;\n2° Pour les marchés passés selon une procédure adaptée, les variantes sont autorisées sauf mention contraire dans les documents de la consultation.",
  "nota": ""
 },
 {
  "ref": "R. 2152-1",
  "code": "Code de la commande publique",
  "id": "LEGIARTI000037730503",
  "depuis": "2019-04-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000037730503/2019-04-01",
  "texte": "Dans les procédures adaptées sans négociation et les procédures d'appel d'offres, les offres irrégulières, inappropriées ou inacceptables sont éliminées.\nDans les autres procédures, les offres inappropriées sont éliminées. Les offres irrégulières ou inacceptables peuvent devenir régulières ou acceptables au cours de la négociation ou du dialogue, à condition qu'elles ne soient pas anormalement basses. Lorsque la négociation ou le dialogue a pris fin, les offres qui demeurent irrégulières ou inacceptables sont éliminées.",
  "nota": ""
 },
 {
  "ref": "R. 2152-10",
  "code": "Code de la commande publique",
  "id": "LEGIARTI000037730477",
  "depuis": "2019-04-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000037730477/2019-04-01",
  "texte": "Lorsque l'acheteur évalue les coûts selon une approche fondée sur le cycle de vie, il indique dans les documents de la consultation les données que doivent fournir les soumissionnaires et la méthode qu'il utilisera pour déterminer le coût du cycle de vie sur la base de ces données.\nLa méthode utilisée pour évaluer les coûts imputés aux externalités environnementales respecte l'ensemble des conditions suivantes :\na) Elle se fonde sur des critères non-discriminatoires et vérifiables de façon objective ;\nb) Elle est accessible à toutes les parties intéressées ;\nc) Elle implique que les données requises puissent être fournies moyennant un effort raisonnable consenti par des opérateurs économiques normalement diligents.",
  "nota": ""
 },
 {
  "ref": "R. 2152-11",
  "code": "Code de la commande publique",
  "id": "LEGIARTI000037730473",
  "depuis": "2019-04-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000037730473/2019-04-01",
  "texte": "Les critères d'attribution ainsi que les modalités de leur mise en œuvre sont indiqués dans les documents de la consultation.",
  "nota": ""
 },
 {
  "ref": "R. 2152-2",
  "code": "Code de la commande publique",
  "id": "LEGIARTI000037730501",
  "depuis": "2019-04-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000037730501/2019-04-01",
  "texte": "Dans toutes les procédures, l'acheteur peut autoriser tous les soumissionnaires concernés à régulariser les offres irrégulières dans un délai approprié, à condition qu'elles ne soient pas anormalement basses.\nLa régularisation des offres irrégulières ne peut avoir pour effet d'en modifier des caractéristiques substantielles.",
  "nota": ""
 },
 {
  "ref": "R. 2152-3",
  "code": "Code de la commande publique",
  "id": "LEGIARTI000037730497",
  "depuis": "2019-04-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000037730497/2019-04-01",
  "texte": "L'acheteur exige que le soumissionnaire justifie le prix ou les coûts proposés dans son offre lorsque celle-ci semble anormalement basse eu égard aux travaux, fournitures ou services, y compris pour la part du marché qu'il envisage de sous-traiter.\nPeuvent être prises en considération des justifications tenant notamment aux aspects suivants :\n1° Le mode de fabrication des produits, les modalités de la prestation des services, le procédé de construction ;\n2° Les solutions techniques adoptées ou les conditions exceptionnellement favorables dont dispose le soumissionnaire pour fournir les produits ou les services ou pour exécuter les travaux ;\n3° L'originalité de l'offre ;\n4° La règlementation applicable en matière environnementale, sociale et du travail en vigueur sur le lieu d'exécution des prestations ;\n5° L'obtention éventuelle d'une aide d'Etat par le soumissionnaire.",
  "nota": ""
 },
 {
  "ref": "R. 2152-6",
  "code": "Code de la commande publique",
  "id": "LEGIARTI000037730487",
  "depuis": "2019-04-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000037730487/2019-04-01",
  "texte": "Les offres régulières, acceptables et appropriées, et qui n'ont pas été rejetées en application des articles R. 2152-3 à R. 2152-5 et R. 2153-3, sont classées par ordre décroissant en appliquant les critères d'attribution.",
  "nota": ""
 },
 {
  "ref": "R. 2152-7",
  "code": "Code de la commande publique",
  "id": "LEGIARTI000045739587",
  "depuis": "2026-08-21",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000045739587/2026-08-21",
  "texte": "Pour attribuer le marché au soumissionnaire ou, le cas échéant, aux soumissionnaires qui ont présenté l'offre économiquement la plus avantageuse, l'acheteur se fonde sur un ou plusieurs critères non discriminatoires et liés à l'objet du marché ou à ses conditions d'exécution qui peuvent être :\n1° Soit le critère unique du coût, déterminé selon une approche globale qui peut être fondée sur le coût du cycle de vie défini à l'article R. 2152-9 et qui prend en compte les caractéristiques environnementales de l'offre ;\n2° Soit une pluralité de critères parmi lesquels figurent le prix ou le coût. Au moins l'un d'entre eux prend en compte les caractéristiques environnementales de l'offre. Ces critères peuvent également comprendre des aspects qualitatifs ou sociaux.\nCes critères peuvent porter notamment sur les éléments suivants :\na) La qualité, y compris la valeur technique et les caractéristiques esthétiques ou fonctionnelles, l'accessibilité, l'apprentissage, la diversité, les conditions de production et de commercialisation, la garantie de la rémunération équitable des producteurs, le caractère innovant, les performances en matière de protection de l'environnement, de développement des approvisionnements directs de produits de l'agriculture, d'insertion professionnelle des publics en difficulté, la biodiversité, le bien-être animal ;\nb) Les délais d'exécution, les conditions de livraison, le service après-vente et l'assistance technique, la sécurité des approvisionnements, l'interopérabilité et les caractéristiques opérationnelles ;\nc) L'organisation, les qualifications et l'expérience du personnel assigné à l'exécution du marché lorsque la qualité du personnel assigné peut avoir une influence significative sur le niveau d'exécution du marché.\nD'autres critères peuvent être pris en compte s'ils sont justifiés par l'objet du marché ou ses conditions d'exécution.\nLes critères d'attribution retenus doivent pouvoir être appliqués tant aux variantes qu'aux offres de base.",
  "nota": "Conformément au troisième alinéa de l’article 11 du décret n° 2022-767 du 2 mai 2022, ces dispositions entrent en vigueur le 21 août 2026 et s'appliquent aux marchés et aux contrats de concession pour lesquels une consultation est engagée ou un avis d'appel à la concurrence est envoyé à la publication à compter de cette date."
 },
 {
  "ref": "R. 2152-9",
  "code": "Code de la commande publique",
  "id": "LEGIARTI000037730479",
  "depuis": "2019-04-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000037730479/2019-04-01",
  "texte": "Le coût du cycle de vie couvre, dans la mesure où ils sont pertinents, tout ou partie des coûts suivants du cycle de vie d'un produit, d'un service ou d'un ouvrage :\n1° Les coûts supportés par l'acheteur ou par d'autres utilisateurs, tels que :\na) Les coûts liés à l'acquisition ;\nb) Les coûts liés à l'utilisation comme la consommation d'énergie et d'autres ressources ;\nc) Les frais de maintenance ;\nd) Les coûts liés à la fin de vie comme les coûts de collecte et de recyclage ;\n2° Les coûts imputés aux externalités environnementales et liés au produit, au service ou à l'ouvrage pendant son cycle de vie, à condition que leur valeur monétaire puisse être déterminée et vérifiée. Ces coûts peuvent inclure le coût des émissions de gaz à effet de serre et d'autres émissions polluantes ainsi que d'autres coûts d'atténuation du changement climatique.",
  "nota": ""
 },
 {
  "ref": "R. 2162-13",
  "code": "Code de la commande publique",
  "id": "LEGIARTI000037730335",
  "depuis": "2019-04-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000037730335/2019-04-01",
  "texte": "Les bons de commande sont des documents écrits adressés aux titulaires de l'accord-cadre qui précisent celles des prestations, décrites dans l'accord-cadre, dont l'exécution est demandée et en déterminent la quantité.",
  "nota": ""
 },
 {
  "ref": "R. 2162-4",
  "code": "Code de la commande publique",
  "id": "LEGIARTI000043970202",
  "depuis": "2021-08-26",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000043970202/2021-08-26",
  "texte": "Les accords-cadres peuvent être conclus :\n1° Soit avec un minimum et un maximum en valeur ou en quantité ;\n2° Soit avec seulement un maximum en valeur ou en quantité.",
  "nota": ""
 },
 {
  "ref": "R. 2181-1",
  "code": "Code de la commande publique",
  "id": "LEGIARTI000037730011",
  "depuis": "2019-04-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000037730011/2019-04-01",
  "texte": "L'acheteur notifie sans délai à chaque candidat ou soumissionnaire concerné sa décision de rejeter sa candidature ou son offre.",
  "nota": ""
 },
 {
  "ref": "R. 2181-2",
  "code": "Code de la commande publique",
  "id": "LEGIARTI000037730007",
  "depuis": "2019-04-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000037730007/2019-04-01",
  "texte": "Tout candidat ou soumissionnaire dont la candidature ou l'offre a été rejetée peut obtenir les motifs de ce rejet dans un délai de quinze jours à compter de la réception de sa demande à l'acheteur.\nLorsque l'offre de ce soumissionnaire n'était ni inappropriée, ni irrégulière, ni inacceptable, l'acheteur lui communique en outre les caractéristiques et avantages de l'offre retenue ainsi que le nom de l'attributaire du marché.",
  "nota": ""
 },
 {
  "ref": "R. 2181-3",
  "code": "Code de la commande publique",
  "id": "LEGIARTI000038327414",
  "depuis": "2019-04-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000038327414/2019-04-01",
  "texte": "La notification prévue à l'article R. 2181-1 mentionne les motifs du rejet de la candidature ou de l'offre.\nLorsque la notification de rejet intervient après l'attribution du marché, l'acheteur communique en outre :\n1° Le nom de l'attributaire ainsi que les motifs qui ont conduit au choix de son offre ;\n2° La date à compter de laquelle il est susceptible de signer le marché dans le respect des dispositions de l'article R. 2182-1.",
  "nota": ""
 },
 {
  "ref": "R. 2182-1",
  "code": "Code de la commande publique",
  "id": "LEGIARTI000037729989",
  "depuis": "2019-04-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000037729989/2019-04-01",
  "texte": "Pour les marchés passés selon une procédure formalisée, un délai minimal de onze jours est respecté entre la date d'envoi de la notification prévue aux articles R. 2181-1 et R. 2181-3 et la date de signature du marché par l'acheteur.\nCe délai minimal est porté à seize jours lorsque cette notification n'a pas été transmise par voie électronique.",
  "nota": ""
 },
 {
  "ref": "R. 2182-4",
  "code": "Code de la commande publique",
  "id": "LEGIARTI000037729981",
  "depuis": "2019-04-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000037729981/2019-04-01",
  "texte": "L'acheteur notifie le marché au titulaire.\nLe marché prend effet à la date de réception de la notification.",
  "nota": ""
 },
 {
  "ref": "R. 2184-12",
  "code": "Code de la commande publique",
  "id": "LEGIARTI000037729923",
  "depuis": "2019-04-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000037729923/2019-04-01",
  "texte": "L'acheteur conserve les candidatures et les offres ainsi que les documents relatifs à la procédure de passation pendant une période minimale de cinq ans à compter de la date de signature du marché.",
  "nota": ""
 },
 {
  "ref": "R. 2184-13",
  "code": "Code de la commande publique",
  "id": "LEGIARTI000037729921",
  "depuis": "2019-04-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000037729921/2019-04-01",
  "texte": "L'acheteur conserve les pièces constitutives du marché pendant une durée minimale de cinq ans pour les marchés de fournitures ou de services et de dix ans pour les marchés de travaux, de maîtrise d'œuvre ou de contrôle technique à compter de la fin de l'exécution du marché.",
  "nota": ""
 },
 {
  "ref": "R. 2185-1",
  "code": "Code de la commande publique",
  "id": "LEGIARTI000037729917",
  "depuis": "2019-04-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000037729917/2019-04-01",
  "texte": "L'acheteur peut, à tout moment, déclarer une procédure sans suite.",
  "nota": ""
 },
 {
  "ref": "R. 2185-2",
  "code": "Code de la commande publique",
  "id": "LEGIARTI000037729915",
  "depuis": "2019-04-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000037729915/2019-04-01",
  "texte": "Lorsqu'il déclare une procédure sans suite, l'acheteur communique dans les plus brefs délais les motifs de sa décision de ne pas attribuer le marché ou de recommencer la procédure aux opérateurs économiques y ayant participé.",
  "nota": ""
 },
 {
  "ref": "R. 2191-11",
  "code": "Code de la commande publique",
  "id": "LEGIARTI000053218162",
  "depuis": "2026-01-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000053218162/2026-01-01",
  "texte": "Le remboursement de l'avance s'impute sur les sommes dues au titulaire, selon un rythme et des modalités fixées par les clauses du marché par précompte sur les sommes dues à titre d'acomptes, de règlement partiel définitif ou de solde.\nDans le silence du marché, le remboursement de l'avance est échelonné en tenant compte du montant de l'avance accordée et des sommes restant dues au titulaire. Ce remboursement s'impute par précompte sur les sommes dues au titulaire et débute :\n1° Pour les avances inférieures ou égales à 30 % du montant toutes taxes comprises du marché, quand le montant des prestations exécutées par le titulaire atteint 65 % du montant toutes taxes comprises de sa part du marché ;\n2° Pour les avances supérieures à 30 % du montant toutes taxes comprises du marché, à la première demande de paiement.",
  "nota": "Conformément à l'article 4 du décret n° 2025-1383 du 29 décembre 2025, ces dispositions, dans leur rédaction résultant du décret précité, entrent en vigueur le 1 er janvier 2026. Les dispositions du présent code dans leur rédaction résultant du décret précité s'appliquent aux marchés publics et aux contrats de concession pour lesquels une consultation est engagée ou un avis d'appel à la concurrence est envoyé à la publication à compter de la date d'entrée en vigueur dudit décret"
 },
 {
  "ref": "R. 2191-22",
  "code": "Code de la commande publique",
  "id": "LEGIARTI000037729847",
  "depuis": "2019-04-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000037729847/2019-04-01",
  "texte": "La périodicité du versement des acomptes est fixée au maximum à trois mois.\nLorsque le titulaire du marché est une petite ou moyenne entreprise ou un artisan au sens de l'article R. 2151-13, une société coopérative de production, un groupement de producteurs agricoles, une société coopérative d'artisans, une société coopérative d'artistes ou une entreprise adaptée, ce délai est ramené à un mois pour les marchés de travaux, et, sur demande du titulaire du marché, pour les marchés de fournitures et de services.",
  "nota": ""
 },
 {
  "ref": "R. 2191-3",
  "code": "Code de la commande publique",
  "id": "LEGIARTI000037729899",
  "depuis": "2019-04-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000037729899/2019-04-01",
  "texte": "L'acheteur accorde une avance au titulaire d'un marché lorsque le montant initial du marché est supérieur à 50 000 euros hors taxes et dans la mesure où le délai d'exécution est supérieur à deux mois.",
  "nota": ""
 },
 {
  "ref": "R. 2191-32",
  "code": "Code de la commande publique",
  "id": "LEGIARTI000037729813",
  "depuis": "2019-04-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000037729813/2019-04-01",
  "texte": "La retenue de garantie a pour seul objet de couvrir les réserves formulées à la réception des prestations du marché et, le cas échéant, celles formulées pendant le délai de garantie lorsque les malfaçons n'étaient pas apparentes ou que leurs conséquences n'étaient pas identifiables au moment de la réception.",
  "nota": ""
 },
 {
  "ref": "R. 2191-33",
  "code": "Code de la commande publique",
  "id": "LEGIARTI000050930241",
  "depuis": "2025-01-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000050930241/2025-01-01",
  "texte": "Le montant de la retenue de garantie ne peut être supérieur à 5 % du montant initial du marché augmenté, le cas échéant, du montant des modifications en cours d'exécution.\nLorsque le titulaire du marché public est une petite ou moyenne entreprise mentionnée à l'article R. 2151-13, ce taux ne peut être supérieur à 3 % pour les marchés publics passés par :\n1° L'Etat ;\n2° Les établissements publics administratifs de l'Etat, autres que les établissements publics de santé, dont les charges de fonctionnement constatées dans le compte financier au titre de l'avant-dernier exercice clos sont supérieures à 60 millions d'euros ;\n3° Les collectivités territoriales, leurs établissements publics et leurs groupements, dont les dépenses réelles de fonctionnement constatées dans le compte de gestion du budget principal au titre de l'avant-dernier exercice clos sont supérieures à 60 millions d'euros.",
  "nota": "Conformément au premier alinéa de l'article 7 du décret n° 2024-1251 du 30 décembre 2024, ces dispositions s'appliquent aux marchés publics et aux contrats de concession pour lesquels une consultation est engagée ou un avis d'appel à la concurrence est envoyé à la publication à compter du lendemain de la date de sa publication au Journal officiel de la République française.\nConformément au second alinéa de l'article 7 précité, les dispositions du premier alinéa du même article sont applicables aux marchés publics [et aux contrats de concession] conclus par l'Etat et ses établissements publics dans les îles Wallis et Futuna, en Polynésie française, en Nouvelle-Calédonie et dans les Terres australes et antarctiques françaises."
 },
 {
  "ref": "R. 2191-35",
  "code": "Code de la commande publique",
  "id": "LEGIARTI000037729807",
  "depuis": "2019-04-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000037729807/2019-04-01",
  "texte": "Lorsque le marché prévoit une retenue de garantie, celle-ci est remboursée dans un délai de trente jours à compter de la date d'expiration du délai de garantie.\nToutefois, si des réserves ont été notifiées au créancier pendant le délai de garantie et si elles n'ont pas été levées avant l'expiration de ce délai, la retenue de garantie est remboursée dans un délai de trente jours après la date de leur levée.",
  "nota": ""
 },
 {
  "ref": "R. 2191-36",
  "code": "Code de la commande publique",
  "id": "LEGIARTI000037729803",
  "depuis": "2019-04-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000037729803/2019-04-01",
  "texte": "Le titulaire du marché a la possibilité, pendant toute la durée du marché, de substituer à la retenue de garantie une garantie à première demande ou, si l'acheteur ne s'y oppose pas, une caution personnelle et solidaire.\nL'objet de cette garantie de substitution est identique à celui de la retenue de garantie qu'elle remplace.",
  "nota": ""
 },
 {
  "ref": "R. 2191-7",
  "code": "Code de la commande publique",
  "id": "LEGIARTI000050930246",
  "depuis": "2025-01-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000050930246/2025-01-01",
  "texte": "Lorsque la durée du marché est inférieure ou égale à douze mois, le montant de l'avance est fixé entre 5 % et 30 % du montant initial toutes taxes comprises du marché.\nLorsque la durée du marché est supérieure à douze mois, le montant de l'avance est fixé entre 5 % et 30 % d'une somme égale à douze fois le montant initial toutes taxes comprises du marché divisé par sa durée exprimée en mois.\nLorsque le titulaire du marché public ou son sous-traitant admis au paiement direct est une petite ou moyenne entreprise mentionnée à l'article R. 2151-13, le taux minimal de l'avance est porté à :\n1° 30 % pour les marchés publics passés par l'Etat ;\n2° 10 % pour les marchés publics passés par les établissements publics administratifs de l'Etat, autres que les établissements publics de santé, dont les charges de fonctionnement constatées dans le compte financier au titre de l'avant-dernier exercice clos sont supérieures à 60 millions d'euros ;\n3° 10 % pour les marchés publics passés par les collectivités territoriales, leurs établissements publics et leurs groupements, dont les dépenses réelles de fonctionnement constatées dans le compte de gestion du budget principal au titre de l'avant-dernier exercice clos sont supérieures à 60 millions d'euros.\nLes collectivités territoriales, leurs établissements publics et leurs groupements peuvent conditionner le versement de l'avance à la constitution d'une garantie à première demande. Cette garantie peut porter sur tout ou partie de l'avance. Les deux parties peuvent s'accorder pour substituer à cette garantie une caution personnelle et solidaire. La constitution de cette garantie ne peut toutefois être exigée des personnes publiques titulaires d'un marché.",
  "nota": "Conformément au premier alinéa de l'article 7 du décret n° 2024-1251 du 30 décembre 2024, ces dispositions s'appliquent aux marchés publics et aux contrats de concession pour lesquels une consultation est engagée ou un avis d'appel à la concurrence est envoyé à la publication à compter du lendemain de la date de sa publication au Journal officiel de la République française.\nConformément au second alinéa de l'article 7 précité, les dispositions du premier alinéa du même article sont applicables aux marchés publics [et aux contrats de concession] conclus par l'Etat et ses établissements publics dans les îles Wallis et Futuna, en Polynésie française, en Nouvelle-Calédonie et dans les Terres australes et antarctiques françaises."
 },
 {
  "ref": "R. 2192-10",
  "code": "Code de la commande publique",
  "id": "LEGIARTI000037729711",
  "depuis": "2019-04-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000037729711/2019-04-01",
  "texte": "Le délai de paiement prévu à l'article L. 2192-10 est fixé à trente jours pour les pouvoirs adjudicateurs, y compris lorsqu'ils agissent en tant qu'entité adjudicatrice.",
  "nota": ""
 },
 {
  "ref": "R. 2192-12",
  "code": "Code de la commande publique",
  "id": "LEGIARTI000037729703",
  "depuis": "2019-04-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000037729703/2019-04-01",
  "texte": "Sous réserve des dispositions prévues aux articles R. 2192-13, R. 2192-17 et R. 2192-18, le délai de paiement court à compter de la date de réception de la demande de paiement par le pouvoir adjudicateur ou, si le marché le prévoit, par le maître d'œuvre ou toute autre personne habilitée à cet effet.",
  "nota": ""
 },
 {
  "ref": "R. 2192-13",
  "code": "Code de la commande publique",
  "id": "LEGIARTI000037729701",
  "depuis": "2019-04-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000037729701/2019-04-01",
  "texte": "Lorsque la date de réception de la demande de paiement est incertaine ou antérieure à la date d'exécution des prestations, le délai de paiement court à compter de la date d'exécution des prestations.",
  "nota": ""
 },
 {
  "ref": "R. 2192-16",
  "code": "Code de la commande publique",
  "id": "LEGIARTI000050930236",
  "depuis": "2025-01-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000050930236/2025-01-01",
  "texte": "Pour le paiement du solde des marchés de travaux ou de maîtrise d'œuvre, le délai de paiement court à compter de la date de réception par le maître de l'ouvrage du décompte général et définitif établi dans les conditions fixées par le cahier des clauses administratives générales applicables aux marchés de travaux et aux marchés de maîtrise d'œuvre.",
  "nota": "Conformément au premier alinéa de l'article 7 du décret n° 2024-1251 du 30 décembre 2024, ces dispositions s'appliquent aux marchés publics et aux contrats de concession pour lesquels une consultation est engagée ou un avis d'appel à la concurrence est envoyé à la publication à compter du lendemain de la date de sa publication au Journal officiel de la République française.\nConformément au second alinéa de l'article 7 précité, les dispositions du premier alinéa du même article sont applicables aux marchés publics [et aux contrats de concession] conclus par l'Etat et ses établissements publics dans les îles Wallis et Futuna, en Polynésie française, en Nouvelle-Calédonie et dans les Terres australes et antarctiques françaises."
 },
 {
  "ref": "R. 2192-17",
  "code": "Code de la commande publique",
  "id": "LEGIARTI000037729691",
  "depuis": "2019-04-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000037729691/2019-04-01",
  "texte": "Lorsque le marché prévoit une procédure de vérification de la conformité des prestations, il peut prévoir que le délai de paiement court à compter de la date à laquelle cette conformité est constatée, si cette date est postérieure à la date de réception de la demande de paiement.\nLa durée de la procédure de vérification ne peut excéder trente jours. Toutefois, une durée plus longue peut être prévue par le marché, à condition que cela ne constitue pas un abus manifeste à l'égard du créancier, notamment au regard de l'usage ou des bonnes pratiques. A défaut de décision expresse dans ce délai, les prestations sont réputées conformes.",
  "nota": ""
 },
 {
  "ref": "R. 2192-18",
  "code": "Code de la commande publique",
  "id": "LEGIARTI000037729687",
  "depuis": "2019-04-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000037729687/2019-04-01",
  "texte": "Si le pouvoir adjudicateur recourt à un maître d'œuvre ou à tout autre prestataire dont l'intervention conditionne le paiement des sommes dues, l'intervention du maître d'œuvre ou du prestataire ne modifie pas le délai de paiement qui s'impose au pouvoir adjudicateur.",
  "nota": ""
 },
 {
  "ref": "R. 2192-27",
  "code": "Code de la commande publique",
  "id": "LEGIARTI000037729663",
  "depuis": "2019-04-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000037729663/2019-04-01",
  "texte": "Lorsque la demande de paiement ne comporte pas l'ensemble des pièces et des mentions prévues par la loi ou par le marché ou que celles-ci sont erronées ou incohérentes, le délai de paiement peut être interrompu une seule fois par le pouvoir adjudicateur.\nPour les pouvoirs adjudicateurs dotés d'un comptable public, cette interruption ne peut intervenir qu'avant l'ordonnancement de la dépense.",
  "nota": ""
 },
 {
  "ref": "R. 2192-28",
  "code": "Code de la commande publique",
  "id": "LEGIARTI000037729661",
  "depuis": "2019-04-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000037729661/2019-04-01",
  "texte": "L'interruption du délai de paiement mentionnée à l'article R. 2192-27 fait l'objet d'une notification au créancier par tout moyen permettant d'attester une date certaine de réception.\nCette notification précise les raisons imputables au créancier qui s'opposent au paiement, ainsi que les pièces à fournir ou à compléter.",
  "nota": ""
 },
 {
  "ref": "R. 2192-29",
  "code": "Code de la commande publique",
  "id": "LEGIARTI000037729659",
  "depuis": "2019-04-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000037729659/2019-04-01",
  "texte": "A compter de la réception de la totalité des pièces et mentions prévues à l'article R. 2192-27, un nouveau délai de paiement est ouvert. Ce délai est de trente jours ou égal au solde restant à courir à la date de réception de la notification de l'interruption si ce solde est supérieur à trente jours.",
  "nota": ""
 },
 {
  "ref": "R. 2192-31",
  "code": "Code de la commande publique",
  "id": "LEGIARTI000037729653",
  "depuis": "2019-04-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000037729653/2019-04-01",
  "texte": "Le taux des intérêts moratoires mentionnés à l'article L. 2192-13 est égal au taux d'intérêt appliqué par la Banque centrale européenne à ses opérations principales de refinancement les plus récentes, en vigueur au premier jour du semestre de l'année civile au cours duquel les intérêts moratoires ont commencé à courir, majoré de huit points de pourcentage.",
  "nota": ""
 },
 {
  "ref": "R. 2192-32",
  "code": "Code de la commande publique",
  "id": "LEGIARTI000038808532",
  "depuis": "2019-07-22",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000038808532/2019-07-22",
  "texte": "Les intérêts moratoires courent à compter du lendemain de l'expiration du délai de paiement ou de l'échéance prévue par le marché jusqu'à la date de mise en paiement du principal incluse.",
  "nota": ""
 },
 {
  "ref": "R. 2192-36",
  "code": "Code de la commande publique",
  "id": "LEGIARTI000037729643",
  "depuis": "2019-04-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000037729643/2019-04-01",
  "texte": "Les intérêts moratoires et l'indemnité forfaitaire pour frais de recouvrement sont payés dans un délai de quarante-cinq jours suivant la mise en paiement du principal.",
  "nota": ""
 },
 {
  "ref": "R. 2193-1",
  "code": "Code de la commande publique",
  "id": "LEGIARTI000038327396",
  "depuis": "2019-04-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000038327396/2019-04-01",
  "texte": "Lorsque la déclaration de sous-traitance intervient au moment du dépôt de l'offre, le soumissionnaire fournit à l'acheteur une déclaration mentionnant l'ensemble des informations suivantes :\n1° La nature des prestations sous-traitées ;\n2° Le nom, la raison ou la dénomination sociale et l'adresse du sous-traitant proposé ;\n3° Le montant maximum des sommes à verser au sous-traitant ;\n4° Les conditions de paiement prévues par le projet de contrat de sous-traitance et, le cas échéant, les modalités de variation des prix ;\n5° Le cas échéant, les capacités du sous-traitant sur lesquelles le candidat s'appuie.\nLe soumissionnaire remet également à l'acheteur une déclaration du sous-traitant indiquant qu'il n'est pas placé dans un cas d'exclusion mentionné par les dispositions législatives des sections 1\net 2 du chapitre Ier du titre IV.",
  "nota": ""
 },
 {
  "ref": "R. 2193-10",
  "code": "Code de la commande publique",
  "id": "LEGIARTI000037729603",
  "depuis": "2019-04-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000037729603/2019-04-01",
  "texte": "Le seuil prévu à l'article L. 2193-10 à partir duquel un sous-traitant qui a été accepté et dont les conditions de paiement ont été agréées est payé directement par l'acheteur est fixé à 600 euros toutes taxes comprises.\nEn ce qui concerne les marchés de services, de travaux ou de fournitures nécessitant des travaux de pose ou d'installation ou comportant des prestations de service, passés par les services de la défense, notamment des marchés de réalisation de prototypes, de fabrication, d'assemblage, d'essais, de réparations ou de maintien en condition et de prestations intellectuelles, ce seuil est fixé à 10 % du montant total du marché.",
  "nota": ""
 },
 {
  "ref": "R. 2193-12",
  "code": "Code de la commande publique",
  "id": "LEGIARTI000037729599",
  "depuis": "2019-04-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000037729599/2019-04-01",
  "texte": "Le titulaire dispose d'un délai de quinze jours à compter de la date de réception ou du récépissé mentionnés à l'article R. 2193-11 pour donner son accord ou notifier un refus, d'une part, au sous-traitant et, d'autre part, à l'acheteur.",
  "nota": ""
 },
 {
  "ref": "R. 2193-3",
  "code": "Code de la commande publique",
  "id": "LEGIARTI000037729623",
  "depuis": "2019-04-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000037729623/2019-04-01",
  "texte": "Lorsque la déclaration de sous-traitance intervient après la notification du marché, le titulaire remet à l'acheteur contre récépissé ou lui adresse par lettre recommandée avec demande d'avis de réception, un acte spécial de sous-traitance contenant les renseignements mentionnés à l'article R. 2193-1.\nLe titulaire établit en outre qu'aucune cession ni aucun nantissement de créances résultant du marché ne font obstacle au paiement direct du sous-traitant, en produisant, lorsque les dispositions du chapitre Ier du présent titre s'appliquent, soit l'exemplaire unique ou le certificat de cessibilité du marché qui lui a été délivré, soit une attestation ou une mainlevée du bénéficiaire de la cession ou du nantissement de créances.",
  "nota": ""
 },
 {
  "ref": "R. 2193-4",
  "code": "Code de la commande publique",
  "id": "LEGIARTI000037729621",
  "depuis": "2019-04-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000037729621/2019-04-01",
  "texte": "L'acceptation du sous-traitant et l'agrément des conditions de paiement sont constatés par la signature de l'acte spécial de sous-traitance. Le silence de l'acheteur gardé pendant vingt-et-un jours à compter de la réception des documents mentionnés à l'article R. 2193-3 vaut également acceptation du sous-traitant et agrément des conditions de paiement.",
  "nota": ""
 },
 {
  "ref": "R. 2194-1",
  "code": "Code de la commande publique",
  "id": "LEGIARTI000037729565",
  "depuis": "2019-04-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000037729565/2019-04-01",
  "texte": "Le marché peut être modifié lorsque les modifications, quel que soit leur montant, ont été prévues dans les documents contractuels initiaux sous la forme de clauses de réexamen, dont des clauses de variation du prix ou d'options claires, précises et sans équivoque.\nCes clauses indiquent le champ d'application et la nature des modifications ou options envisageables ainsi que les conditions dans lesquelles il peut en être fait usage.",
  "nota": ""
 },
 {
  "ref": "R. 2194-10",
  "code": "Code de la commande publique",
  "id": "LEGIARTI000037729535",
  "depuis": "2019-04-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000037729535/2019-04-01",
  "texte": "Dans les cas prévus aux articles R. 2194-2 et R. 2194-5, lorsque le marché a été passé selon une procédure formalisée, l'acheteur publie un avis de modification.\nCet avis est publié au Journal officiel de l'Union européenne dans les conditions fixées aux articles R. 2131-19 et R. 2131-20, conformément au modèle fixé par le règlement de la Commission européenne établissant les formulaires standards pour la publication d'avis dans le cadre de la passation de marchés.",
  "nota": ""
 },
 {
  "ref": "R. 2194-2",
  "code": "Code de la commande publique",
  "id": "LEGIARTI000037729561",
  "depuis": "2019-04-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000037729561/2019-04-01",
  "texte": "Le marché peut être modifié lorsque, sous réserve de la limite fixée à l'article R. 2194-3, des travaux, fournitures ou services supplémentaires, quel que soit leur montant, sont devenus nécessaires et ne figuraient pas dans le marché initial, à la condition qu'un changement de titulaire soit impossible pour des raisons économiques ou techniques tenant notamment à des exigences d'interchangeabilité ou d'interopérabilité avec les équipements, services ou installations existants achetés dans le cadre du marché initial.",
  "nota": ""
 },
 {
  "ref": "R. 2194-3",
  "code": "Code de la commande publique",
  "id": "LEGIARTI000037729559",
  "depuis": "2019-04-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000037729559/2019-04-01",
  "texte": "Lorsque le marché est conclu par un pouvoir adjudicateur, le montant de la modification prévue à l'article R. 2194-2 ne peut être supérieur à 50 % du montant du marché initial.\nLorsque plusieurs modifications successives sont effectuées, cette limite s'applique au montant de chaque modification.\nCes modifications successives ne doivent pas avoir pour objet de contourner les obligations de publicité et de mise en concurrence.",
  "nota": ""
 },
 {
  "ref": "R. 2194-4",
  "code": "Code de la commande publique",
  "id": "LEGIARTI000037729557",
  "depuis": "2019-04-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000037729557/2019-04-01",
  "texte": "Pour le calcul du montant de la modification mentionnée à l'article R. 2194-2, l'acheteur tient compte de la mise en œuvre de la clause de variation des prix.",
  "nota": ""
 },
 {
  "ref": "R. 2194-5",
  "code": "Code de la commande publique",
  "id": "LEGIARTI000037729553",
  "depuis": "2019-04-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000037729553/2019-04-01",
  "texte": "Le marché peut être modifié lorsque la modification est rendue nécessaire par des circonstances qu'un acheteur diligent ne pouvait pas prévoir.\nDans ce cas, les dispositions des articles R. 2194-3 et R. 2194-4 sont applicables.",
  "nota": ""
 },
 {
  "ref": "R. 2194-7",
  "code": "Code de la commande publique",
  "id": "LEGIARTI000037729545",
  "depuis": "2019-04-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000037729545/2019-04-01",
  "texte": "Le marché peut être modifié sans nouvelle procédure de mise en concurrence lorsque les modifications, quel que soit leur montant, ne sont pas substantielles.\nPour l'application de l'article L. 2194-1, une modification est substantielle, notamment, lorsque au moins une des conditions suivantes est remplie :\n1° Elle introduit des conditions qui, si elles avaient été incluses dans la procédure de passation initiale, auraient attiré davantage d'opérateurs économiques ou permis l'admission d'autres opérateurs économiques ou permis le choix d'une offre autre que celle retenue ;\n2° Elle modifie l'équilibre économique du marché en faveur du titulaire d'une manière qui n'était pas prévue dans le marché initial ;\n3° Elle modifie considérablement l'objet du marché ;\n4° Elle a pour effet de remplacer le titulaire initial par un nouveau titulaire en dehors des hypothèses prévues à l'article R. 2194-6.",
  "nota": ""
 },
 {
  "ref": "R. 2194-8",
  "code": "Code de la commande publique",
  "id": "LEGIARTI000037729541",
  "depuis": "2019-04-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000037729541/2019-04-01",
  "texte": "Le marché peut être modifié lorsque le montant de la modification est inférieur aux seuils européens qui figurent dans l'avis annexé au présent code et à 10 % du montant du marché initial pour les marchés de services et de fournitures ou à 15 % du montant du marché initial pour les marchés de travaux, sans qu'il soit nécessaire de vérifier si les conditions prévues à l'article R. 2194-7 sont remplies.\nLes dispositions de l'article R. 2194-4 sont applicables au cas de modification prévue au présent article.",
  "nota": ""
 },
 {
  "ref": "R. 2194-9",
  "code": "Code de la commande publique",
  "id": "LEGIARTI000037729539",
  "depuis": "2019-04-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000037729539/2019-04-01",
  "texte": "Lorsque plusieurs modifications successives relevant de l'article R. 2194-8 sont effectuées, l'acheteur prend en compte leur montant cumulé.",
  "nota": ""
 },
 {
  "ref": "R. 2196-1",
  "code": "Code de la commande publique",
  "id": "LEGIARTI000045739606",
  "depuis": "2024-01-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000045739606/2024-01-01",
  "texte": "L'acheteur publie sur le portail national de données ouvertes les données essentielles des marchés répondant à un besoin dont la valeur est égale ou supérieure à 40 000 euros hors taxes dans les deux mois suivant la notification du marché ou sa modification.\nCes données essentielles portent sur :\n1° La procédure de passation du marché ;\n2° Le contenu du contrat ;\n3° L'exécution du marché et, le cas échéant, sa modification.\nUn arrêté du ministre chargé de l'économie qui figure en annexe au présent code fixe la liste de ces données essentielles ainsi que les modalités de leur publication.\nLes dispositions du présent article sont également applicables aux marchés conclus en application de l'article R. 2122-8 dont la valeur est égale ou supérieure à 25 000 euros hors taxes. Toutefois, pour ces mêmes marchés, l'acheteur peut satisfaire à cette obligation d'information en publiant au cours du premier trimestre de chaque année, sur le support de son choix, la liste de ces marchés conclus l'année précédente. Cette liste mentionne l'objet, le montant hors taxes et la date de conclusion du marché ainsi que le nom de l'attributaire et son code postal s'il est établi en France, ou le pays de son principal établissement, s'il n'est pas établi en France.",
  "nota": "Conformément au deuxième alinéa de l’article 11 du décret n° 2022-767 du 2 mai 2022, ces dispositions entrent en vigueur à une date fixée par un arrêté du ministre chargé de l'économie et au plus tard le 1er janvier 2024 et s'appliquent aux marchés et aux contrats de concession pour lesquels une consultation est engagée ou un avis d'appel à la concurrence est envoyé à la publication à compter de cette date."
 },
 {
  "ref": "CCAG-Fournitures et services, art. 1.1",
  "code": "Cahiers des clauses administratives générales, version à jour",
  "id": "LEGIARTI000043315342#1.1",
  "depuis": "2021-04-01",
  "lien": "https://www.legifrance.gouv.fr/loda/article_lc/LEGIARTI000043315342",
  "texte": "1.1. Les stipulations du présent cahier des clauses administratives générales (CCAG) s'appliquent aux marchés qui s'y réfèrent expressément.",
  "nota": ""
 },
 {
  "ref": "CCAG-Fournitures et services, art. 1.2",
  "code": "Cahiers des clauses administratives générales, version à jour",
  "id": "LEGIARTI000043315342#1.2",
  "depuis": "2021-04-01",
  "lien": "https://www.legifrance.gouv.fr/loda/article_lc/LEGIARTI000043315342",
  "texte": "1.2. Ces marchés peuvent prévoir de déroger à certaines de ces stipulations.\nCes dérogations doivent figurer dans le cahier des clauses administratives particulières (CCAP), ou dans tout autre document qui en tient lieu, et préciser à quels articles du présent CCAG elles dérogent.\nLe dernier article du CCAP, ou de tout autre document qui en tient lieu, contient la liste récapitulative des articles du présent CCAG auxquels il est dérogé.",
  "nota": ""
 },
 {
  "ref": "CCAG-Fournitures et services, art. 10.1.1",
  "code": "Cahiers des clauses administratives générales, version à jour",
  "id": "LEGIARTI000043315356#10.1.1",
  "depuis": "2021-04-01",
  "lien": "https://www.legifrance.gouv.fr/loda/article_lc/LEGIARTI000043315356",
  "texte": "10.1.1. Les prix sont réputés fermes.",
  "nota": ""
 },
 {
  "ref": "CCAG-Fournitures et services, art. 13.3",
  "code": "Cahiers des clauses administratives générales, version à jour",
  "id": "LEGIARTI000043315359#13.3",
  "depuis": "2021-04-01",
  "lien": "https://www.legifrance.gouv.fr/loda/article_lc/LEGIARTI000043315359",
  "texte": "13.3. Prolongation du délai d'exécution :\n13.3.1. Lorsque le titulaire est dans l'impossibilité de respecter les délais d'exécution, du fait de l'acheteur ou du fait d'un évènement ayant le caractère de force majeure, l'acheteur prolonge le délai d'exécution. Le délai ainsi prolongé a les mêmes effets que le délai contractuel.\n13.3.2. Pour bénéficier de cette prolongation, le titulaire signale à l'acheteur les causes faisant obstacle à l'exécution du marché dans le délai contractuel. Il dispose, à cet effet, d'un délai de quinze jours à compter de la date à laquelle ces causes sont apparues ou d'un délai courant jusqu'à la fin du marché, dans le cas où le marché arrive à échéance dans un délai inférieur à quinze jours. Il indique, par la même demande, à l'acheteur la durée de la prolongation demandée.\n13.3.3. L'acheteur dispose d'un délai de quinze jours, à compter de la date de réception de la demande du titulaire pour lui notifier sa décision, sous réserve que le marché n'arrive pas à son terme avant la fin de ce délai.\nLa demande de prolongation ne peut être refusée lorsque le retard est dû à l'intervention du prestataire dans le cadre d'un ordre de réquisition.\nSous réserve que le marché n'ait pas lui-même pour objet de répondre à une situation d'urgence impérieuse résultant de circonstances imprévisibles, la demande de prolongation ne peut être refusée, lorsque le retard est dû à l'intervention du prestataire dans le cadre d'un autre marché passé en urgence impérieuse résultant de circonstances imprévisibles.\nLa durée d'exécution du marché est prolongée de la durée nécessaire à la réalisation des prestations réalisées sur réquisition ou pour les besoins du marché passé en urgence impérieuse.\n13.3.4. Aucune demande de prolongation du délai d'exécution ne peut être présentée après l'expiration du délai contractuel d'exécution de la prestation.",
  "nota": ""
 },
 {
  "ref": "CCAG-Fournitures et services, art. 14.1",
  "code": "Cahiers des clauses administratives générales, version à jour",
  "id": "LEGIARTI000043315360#14.1",
  "depuis": "2021-04-01",
  "lien": "https://www.legifrance.gouv.fr/loda/article_lc/LEGIARTI000043315360",
  "texte": "14.1. Pénalités pour retard :\n14.1.1. Sous réserve des stipulations des articles 13.3 et 21.5, en cas de retard dans l'exécution des prestations par le titulaire, l'acheteur applique des pénalités.\nLorsque l'acheteur envisage d'appliquer des pénalités de retard, il invite, par écrit, le titulaire à présenter ses observations dans un délai de quinze jours. Cette invitation précise le montant des pénalités susceptibles d'être appliquées, le ou les retards concernés ainsi que le délai imparti au titulaire pour présenter ses observations.\nA défaut de réponse du titulaire dans ce délai ou si l'acheteur considère que les observations formulées par le titulaire en application du premier alinéa ne permettent pas de démontrer que le retard n'est pas imputable à celui-ci ou à ses sous-traitants, les pénalités pour retard s'appliquent et sont calculées à compter du lendemain du jour où le délai contractuel d'exécution des prestations est expiré.\nCette pénalité est calculée par application de la formule suivante :\nP = V * R / 1 000\ndans laquelle :\nP = le montant de la pénalité ;\nV = la valeur des prestations sur laquelle est calculée la pénalité, cette valeur étant égale au montant en prix de base, hors variations de prix et hors du champ d'application de la TVA, de la partie des prestations en retard, ou de l'ensemble des prestations si le retard d'exécution d'une partie rend l'ensemble inutilisable ;\nR = le nombre de jours de retard.\n14.1.2. Le montant total des pénalités de retard ne peut excéder 10 % du montant total hors taxes du marché, de la tranche considérée ou du bon de commande.\n14.1.3 Le titulaire est exonéré des pénalités dont le montant total ne dépasse pas 1 000 € pour l'ensemble du marché.",
  "nota": ""
 },
 {
  "ref": "CCAG-Fournitures et services, art. 23.2",
  "code": "Cahiers des clauses administratives générales, version à jour",
  "id": "LEGIARTI000043315371#23.2",
  "depuis": "2021-04-01",
  "lien": "https://www.legifrance.gouv.fr/loda/article_lc/LEGIARTI000043315371",
  "texte": "23.2. Lorsque le marché n'a pas prévu de prix pour les prestations supplémentaires ou modificatives demandées par l'acheteur au titulaire, l'ordre de service mentionné à l'article 23.1 fixe provisoirement les prix nouveaux retenus pour le règlement des prestations supplémentaires ou modificatives.",
  "nota": ""
 },
 {
  "ref": "CCAG-Fournitures et services, art. 28.2",
  "code": "Cahiers des clauses administratives générales, version à jour",
  "id": "LEGIARTI000043315376#28.2",
  "depuis": "2021-04-01",
  "lien": "https://www.legifrance.gouv.fr/loda/article_lc/LEGIARTI000043315376",
  "texte": "28.2. Les opérations de vérification autres que celles qui sont mentionnées au 1 ci-dessus sont exécutées par l'acheteur, dans les conditions prévues à l'article 29.\nLe délai qui lui est imparti pour y procéder et notifier sa décision est de quinze jours. Passé ce délai, la décision d'admission des fournitures ou des services est réputée acquise.\nPour les vérifications effectuées dans les locaux de l'acheteur ou dans tout autre lieu désigné par lui, le point de départ du délai est la date de la livraison ou de mise en service, le cas échéant, en ce lieu.\nPour les vérifications qui, aux termes du marché, sont effectuées dans les locaux du titulaire ou dans tout autre lieu désigné par lui, le point de départ du délai est la date à laquelle le titulaire signale que, sous réserve des stipulations du 3 ci-dessous, la totalité des fournitures ou des services est prête à être vérifiée.",
  "nota": ""
 },
 {
  "ref": "CCAG-Fournitures et services, art. 3.1.1",
  "code": "Cahiers des clauses administratives générales, version à jour",
  "id": "LEGIARTI000044172875#3.1.1",
  "depuis": "2021-10-08",
  "lien": "https://www.legifrance.gouv.fr/loda/article_lc/LEGIARTI000044172875",
  "texte": "3.1.1. La notification des décisions, observations, ou informations qui font courir un délai est faite par tout moyen matériel ou dématérialisé permettant de déterminer de façon certaine la date et, le cas échéant, l'heure de sa réception.\nCette notification peut être faite par le biais du profil d'acheteur ou à l'adresse postale ou électronique des parties mentionnée dans les documents particuliers du marché ou, à défaut, à leur siège social, sauf si ces documents leur font obligation de domicile en un autre lieu.\nEn cas de groupement, la notification se fait au mandataire pour l'ensemble du groupement.",
  "nota": ""
 },
 {
  "ref": "CCAG-Fournitures et services, art. 30.1",
  "code": "Cahiers des clauses administratives générales, version à jour",
  "id": "LEGIARTI000043315377#30.1",
  "depuis": "2021-04-01",
  "lien": "https://www.legifrance.gouv.fr/loda/article_lc/LEGIARTI000043315377",
  "texte": "30.1. Admission :\nL'acheteur prononce l'admission des prestations, sous réserve des vices cachés, si elles répondent aux stipulations du marché. L'admission prend effet à la date de notification au titulaire de la décision d'admission ou en l'absence de décision, dans un délai de quinze jours à dater de la livraison ou de l'achèvement de l'exécution du service.",
  "nota": ""
 },
 {
  "ref": "CCAG-Fournitures et services, art. 30.2",
  "code": "Cahiers des clauses administratives générales, version à jour",
  "id": "LEGIARTI000043315377#30.2",
  "depuis": "2021-04-01",
  "lien": "https://www.legifrance.gouv.fr/loda/article_lc/LEGIARTI000043315377",
  "texte": "30.2. Ajournement :\n30.2.1. Lorsque l'acheteur estime que des prestations ne peuvent être admises que moyennant certaines mises au point, il peut décider d'ajourner l'admission des prestations par une décision motivée. Cette décision invite le titulaire à présenter à nouveau à l'acheteur les prestations mises au point, dans un délai de quinze jours.\nLe titulaire doit faire connaître son acceptation dans un délai de dix jours à compter de la notification de la décision d'ajournement. En cas de refus du titulaire ou de silence gardé par lui durant ce délai, l'acheteur a le choix d'admettre les prestations avec réfaction ou de les rejeter, dans les conditions fixées aux 3 et 4 du présent article, dans un délai de quinze jours courant de la notification du refus du titulaire ou de l'expiration du délai de dix jours ci-dessus mentionné.\nLe silence gardé par l'acheteur au-delà de ce délai de quinze jours vaut décision de rejet des prestations.\n30.2.2. Si le titulaire présente à nouveau les prestations mises au point, après la décision d'ajournement des prestations, l'acheteur dispose à nouveau de la totalité du délai prévu pour procéder aux vérifications des prestations, à compter de leur nouvelle présentation par le titulaire.\n30.2.3. Dans le cas où les opérations de vérification ont été effectuées dans les locaux de l'acheteur, le titulaire dispose d'un délai de quinze jours, à compter de la notification de la décision d'ajournement, pour enlever les biens ayant fait l'objet de la décision d'ajournement.\nPassé ce délai, les biens vérifiés peuvent être évacués ou détruits par l'acheteur, aux frais du titulaire.\nLes prestations ajournées, dont la garde dans les locaux de l'acheteur présente un danger ou une gêne insupportable, peuvent être immédiatement évacuées ou détruites, aux frais du titulaire, après que celui-ci en a été informé.",
  "nota": ""
 },
 {
  "ref": "CCAG-Fournitures et services, art. 30.3",
  "code": "Cahiers des clauses administratives générales, version à jour",
  "id": "LEGIARTI000043315377#30.3",
  "depuis": "2021-04-01",
  "lien": "https://www.legifrance.gouv.fr/loda/article_lc/LEGIARTI000043315377",
  "texte": "30.3. Réfaction :\nLorsque l'acheteur estime que des prestations, sans être entièrement conformes aux stipulations du marché, peuvent néanmoins être admises en l'état, il peut les admettre avec réfaction de prix proportionnelle à l'importance des imperfections constatées. Cette décision doit être motivée. Elle ne peut être notifiée au titulaire qu'après qu'il a été mis à même de présenter ses observations.\nSi le titulaire ne présente pas d'observations dans les quinze jours suivant la décision d'admission avec réfaction, il est réputé l'avoir acceptée. Si le titulaire formule des observations dans ce délai, l'acheteur dispose ensuite de quinze jours pour lui notifier une nouvelle décision.\nA défaut d'une telle notification, l'acheteur est réputé avoir accepté les observations du titulaire et l'admission est réputée sans réfaction.",
  "nota": ""
 },
 {
  "ref": "CCAG-Fournitures et services, art. 30.4.1",
  "code": "Cahiers des clauses administratives générales, version à jour",
  "id": "LEGIARTI000043315377#30.4.1",
  "depuis": "2021-04-01",
  "lien": "https://www.legifrance.gouv.fr/loda/article_lc/LEGIARTI000043315377",
  "texte": "30.4.1. Lorsque l'acheteur estime que les prestations ne peuvent être admises en l'état, il en prononce le rejet partiel ou total.\nLa décision de rejet doit être motivée. Elle ne peut être prise qu'après que le titulaire a été mis à même de présenter ses observations.",
  "nota": ""
 },
 {
  "ref": "CCAG-Fournitures et services, art. 33",
  "code": "Cahiers des clauses administratives générales, version à jour",
  "id": "LEGIARTI000043315381#33",
  "depuis": "2021-04-01",
  "lien": "https://www.legifrance.gouv.fr/loda/article_lc/LEGIARTI000043315381",
  "texte": "Garantie\n33.1. Les prestations font l'objet d'une garantie minimale d'un an. Le point de départ du délai de garantie est la date de notification de la décision d'admission.\n33.2. Au titre de cette garantie, le titulaire s'oblige à remettre en état ou à remplacer à ses frais la partie de la prestation qui serait reconnue défectueuse, exception faite du cas où la défectuosité serait imputable à l'acheteur.\nCette garantie couvre également les frais de déplacement de personnel, de conditionnement, d'emballage et de transport de matériel nécessités par la remise en état ou le remplacement, qu'il soit procédé à ces opérations au lieu d'utilisation de la prestation ou que le titulaire ait obtenu que la fourniture soit renvoyée à cette fin dans ses locaux.\nLorsque, pendant la remise en état, la privation de jouissance entraîne pour l'acheteur un préjudice, celui-ci peut exiger un matériel de remplacement équivalent.\n33.3. Le délai dont dispose le titulaire pour effectuer une mise au point ou une réparation qui lui est demandée est fixé par les documents particuliers du marché ou, à défaut, par décision de l'acheteur après consultation du titulaire.\n33.4. Pendant le délai de garantie, le titulaire doit exécuter les réparations qui lui sont prescrites par l'acheteur. Il peut en demander le règlement s'il justifie que la mise en jeu de la garantie n'est pas fondée.\n33.5. Si, à l'expiration du délai de garantie, le titulaire n'a pas procédé aux remises en état prescrites, ce délai est prolongé jusqu'à l'exécution complète des remises en état.",
  "nota": ""
 },
 {
  "ref": "CCAG-Fournitures et services, art. 39.2",
  "code": "Cahiers des clauses administratives générales, version à jour",
  "id": "LEGIARTI000043315391#39.2",
  "depuis": "2021-04-01",
  "lien": "https://www.legifrance.gouv.fr/loda/article_lc/LEGIARTI000043315391",
  "texte": "39.2. Sauvegarde, redressement judiciaire ou liquidation judiciaire :\nEn cas de sauvegarde ou de redressement judiciaire, le marché est résilié, si après mise en demeure de l'administrateur judiciaire, dans les conditions prévues à l'article L. 622-13 du code de commerce, ce dernier indique ne pas reprendre les obligations du titulaire.\nEn cas de liquidation judiciaire du titulaire, le marché est résilié, si, après mise en demeure du liquidateur, dans les conditions prévues à l'article L. 641-11-1 du code de commerce, ce dernier indique ne pas reprendre les obligations du titulaire.\nLa résiliation, si elle est prononcée, prend effet à la date de l'évènement. Elle n'ouvre droit, pour le titulaire, à aucune indemnité.",
  "nota": ""
 },
 {
  "ref": "CCAG-Fournitures et services, art. 4.1",
  "code": "Cahiers des clauses administratives générales, version à jour",
  "id": "LEGIARTI000043315345#4.1",
  "depuis": "2021-04-01",
  "lien": "https://www.legifrance.gouv.fr/loda/article_lc/LEGIARTI000043315345",
  "texte": "4.1. Ordre de priorité :\nEn cas de contradiction entre les stipulations des pièces contractuelles du marché, elles prévalent dans l'ordre de priorité suivant :\n- l'acte d'engagement et ses éventuelles annexes financières ;\n- le cahier des clauses administratives particulières (CCAP) ou tout autre document qui en tient lieu et ses éventuelles annexes ;\n- le cahier des clauses techniques particulières (CCTP) ou tout autre document qui en tient lieu et ses éventuelles annexes ;\n- le présent cahier des clauses administratives générales (CCAG) ;\n- le cahier des clauses techniques générales (CCTG) applicable aux prestations objet du marché, si celui-ci s'y réfère ;\n- l'offre technique du titulaire ;\n- les actes spéciaux de sous-traitance et leurs éventuels actes modificatifs, postérieurs à la notification du marché.",
  "nota": ""
 },
 {
  "ref": "CCAG-Fournitures et services, art. 41.2",
  "code": "Cahiers des clauses administratives générales, version à jour",
  "id": "LEGIARTI000043315394#41.2",
  "depuis": "2021-04-01",
  "lien": "https://www.legifrance.gouv.fr/loda/article_lc/LEGIARTI000043315394",
  "texte": "41.2. Sauf dans les cas prévus aux g, i, m et n du 41.1 ci-dessus, une mise en demeure, assortie d'un délai d'exécution, doit avoir été préalablement notifiée au titulaire et être restée infructueuse.\nDans le cadre de la mise en demeure, l'acheteur informe le titulaire de la sanction envisagée et l'invite à présenter ses observations.",
  "nota": ""
 },
 {
  "ref": "CCAG-Fournitures et services, art. 45.1",
  "code": "Cahiers des clauses administratives générales, version à jour",
  "id": "LEGIARTI000043315400#45.1",
  "depuis": "2021-04-01",
  "lien": "https://www.legifrance.gouv.fr/loda/article_lc/LEGIARTI000043315400",
  "texte": "45.1. L'acheteur peut faire procéder par un tiers à l'exécution de tout ou partie des prestations prévues par le marché, aux frais et risques du titulaire :\n- soit lorsque le titulaire n'a pas déféré à une mise en demeure de se conformer aux stipulations du marché ou aux ordres de service, ou en cas d'inexécution par ce dernier d'une prestation qui, par sa nature, ne peut souffrir aucun retard. La décision de faire exécuter les prestations par un tiers, en lieu et place du titulaire, est notifiée au titulaire par l'acheteur. Sous réserve qu'elles ne soient pas entièrement exécutées, le titulaire peut être autorisé par ordre de service à reprendre l'exécution des prestations s'il justifie des moyens nécessaires à cette fin dans le délai prévu par les documents particuliers du marché ou, à défaut, dans le délai de trois mois suivant la notification de la décision d'exécution aux frais et risques. S'il n'a pas été autorisé à reprendre l'exécution du marché dans ce délai, le marché est résilié pour faute du titulaire ;\n- soit en cas de résiliation du marché pour faute du titulaire, à la condition que la décision de résiliation le mentionne expressément.",
  "nota": ""
 },
 {
  "ref": "CCAG-Fournitures et services, art. 9",
  "code": "Cahiers des clauses administratives générales, version à jour",
  "id": "LEGIARTI000043315355#9",
  "depuis": "2021-04-01",
  "lien": "https://www.legifrance.gouv.fr/loda/article_lc/LEGIARTI000043315355",
  "texte": "Assurances\n9.1. Le titulaire doit contracter les assurances permettant de garantir sa responsabilité à l'égard de l'acheteur et des tiers, victimes d'accidents ou de dommages causés par l'exécution des prestations.\n9.2. Il doit justifier, dans un délai de quinze jours à compter de la notification du marché et avant tout début d'exécution de celui-ci, qu'il est titulaire de ces contrats d'assurances, au moyen d'une attestation établissant l'étendue de la responsabilité garantie.\nA tout moment durant l'exécution du marché, le titulaire doit être en mesure de produire cette attestation, sur demande de l'acheteur et dans un délai de quinze jours à compter de la réception de la demande.",
  "nota": ""
 },
 {
  "ref": "CCAG-Prestations intellectuelles, art. 1.1",
  "code": "Cahiers des clauses administratives générales, version à jour",
  "id": "LEGIARTI000043319742#1.1",
  "depuis": "2021-04-01",
  "lien": "https://www.legifrance.gouv.fr/loda/article_lc/LEGIARTI000043319742",
  "texte": "1.1. Les stipulations du présent cahier des clauses administratives générales (CCAG) s'appliquent aux marchés qui s'y réfèrent expressément.",
  "nota": ""
 },
 {
  "ref": "CCAG-Prestations intellectuelles, art. 1.2",
  "code": "Cahiers des clauses administratives générales, version à jour",
  "id": "LEGIARTI000043319742#1.2",
  "depuis": "2021-04-01",
  "lien": "https://www.legifrance.gouv.fr/loda/article_lc/LEGIARTI000043319742",
  "texte": "1.2. Ces marchés peuvent prévoir de déroger à certaines de ces stipulations.\nCes dérogations doivent figurer dans le cahier des clauses administratives particulières (CCAP), ou dans tout autre document qui en tient lieu, et préciser à quels articles du présent CCAG elles dérogent.\nLe dernier article du CCAP, ou de tout autre document qui en tient lieu, contient la liste récapitulative des articles du présent CCAG auxquels il est dérogé.",
  "nota": ""
 },
 {
  "ref": "CCAG-Prestations intellectuelles, art. 13.3",
  "code": "Cahiers des clauses administratives générales, version à jour",
  "id": "LEGIARTI000043319758#13.3",
  "depuis": "2021-04-01",
  "lien": "https://www.legifrance.gouv.fr/loda/article_lc/LEGIARTI000043319758",
  "texte": "13.3. Prolongation du délai d'exécution :\n13.3.1. Lorsque le titulaire est dans l'impossibilité de respecter les délais d'exécution, du fait de l'acheteur ou du fait d'un évènement ayant le caractère de force majeure, l'acheteur prolonge le délai d'exécution. Le délai ainsi prolongé a les mêmes effets que le délai contractuel.\n13.3.2. Pour bénéficier de cette prolongation, le titulaire signale à l'acheteur les causes faisant obstacle à l'exécution du marché dans le délai contractuel. Il dispose, à cet effet, d'un délai de quinze jours à compter de la date à laquelle ces causes sont apparues ou d'un délai courant jusqu'à la fin du marché, dans le cas où le marché arrive à échéance dans un délai inférieur à quinze jours. Il indique, par la même demande, à l'acheteur la durée de la prolongation demandée.\n13.3.3. L'acheteur dispose d'un délai de quinze jours, à compter de la date de réception de la demande du titulaire pour lui notifier sa décision, sous réserve que le marché n'arrive pas à son terme avant la fin de ce délai.\nLa demande de prolongation ne peut être refusée lorsque le retard est dû à l'intervention du prestataire dans le cadre d'un ordre de réquisition.\nSous réserve que le marché n'ait pas lui-même pour objet de répondre à une situation d'urgence impérieuse résultant de circonstances imprévisibles, la demande de prolongation ne peut être refusée, lorsque le retard est dû à l'intervention du prestataire dans le cadre d'un autre marché passé en urgence impérieuse résultant de circonstances imprévisibles.\nLa durée d'exécution du marché est prolongée de la durée nécessaire à la réalisation des prestations réalisées sur réquisition ou pour les besoins du marché passé en urgence impérieuse.\n13.3.4. Aucune demande de prolongation du délai d'exécution ne peut être présentée après l'expiration du délai contractuel d'exécution de la prestation.",
  "nota": ""
 },
 {
  "ref": "CCAG-Prestations intellectuelles, art. 14.1",
  "code": "Cahiers des clauses administratives générales, version à jour",
  "id": "LEGIARTI000044172891#14.1",
  "depuis": "2021-10-08",
  "lien": "https://www.legifrance.gouv.fr/loda/article_lc/LEGIARTI000044172891",
  "texte": "14.1. Pénalités pour retard :\n14.1.1. Sous réserve des stipulations des articles 13.3 et 21.5, en cas de retard dans l'exécution des prestations par le titulaire, l'acheteur applique des pénalités.\nLorsque l'acheteur envisage d'appliquer des pénalités de retard, il invite, par écrit, le titulaire à présenter ses observations dans un délai de quinze jours. Cette invitation précise le montant des pénalités susceptibles d'être appliquées, le ou les retards concernés ainsi que le délai imparti au titulaire pour présenter ses observations.\nA défaut de réponse du titulaire dans ce délai ou si l'acheteur considère que les observations formulées par le titulaire en application du premier alinéa ne permettent pas de démontrer que le retard n'est pas imputable à celui-ci ou à ses sous-traitants, les pénalités pour retard s'appliquent et sont calculées à compter du lendemain du jour où le délai contractuel d'exécution des prestations est expiré.\nCette pénalité est calculée par application de la formule suivante :\nP = V * R / 3 000\ndans laquelle :\nP = le montant de la pénalité ;\nV = la valeur des prestations sur laquelle est calculée la pénalité, cette valeur étant égale au montant en prix de base, hors variations de prix et hors du champ d'application de la TVA, de la partie des prestations en retard ou de l'ensemble des prestations, si le retard d'exécution d'une partie rend l'ensemble inutilisable ;\nR = le nombre de jours de retard.\n14.1.2. Le montant total des pénalités de retard ne peut excéder 10% du montant total hors taxes du marché, de la tranche considérée ou du bon de commande.\n14.1.3 Le titulaire est exonéré des pénalités dont le montant total ne dépasse pas 1 000 € pour l'ensemble du marché.",
  "nota": ""
 },
 {
  "ref": "CCAG-Prestations intellectuelles, art. 27",
  "code": "Cahiers des clauses administratives générales, version à jour",
  "id": "LEGIARTI000043319774#27",
  "depuis": "2021-04-01",
  "lien": "https://www.legifrance.gouv.fr/loda/article_lc/LEGIARTI000043319774",
  "texte": "Exécution de la prestation aux frais et risques du titulaire\n27.1. L'acheteur peut faire procéder par un tiers à l'exécution de tout ou partie des prestations prévues par le marché, aux frais et risques du titulaire :\n- soit lorsque le titulaire n'a pas déféré à une mise en demeure de se conformer aux stipulations du marché ou aux ordres de service, ou en cas d'inexécution par ce dernier d'une prestation qui, par sa nature, ne peut souffrir aucun retard. La décision de faire exécuter les prestations par un tiers, en lieu et place du titulaire, est notifiée au titulaire par l'acheteur. Sous réserve qu'elles ne soient pas entièrement exécutées, le titulaire peut être autorisé par ordre de service à reprendre l'exécution des prestations s'il justifie des moyens nécessaires à cette fin dans le délai prévu par les documents particuliers du marché ou, à défaut, dans le délai de trois mois suivant la notification de la décision d'exécution aux frais et risques. S'il n'a pas été autorisé à reprendre l'exécution du marché dans ce délai, le marché est résilié pour faute du titulaire ;\n- soit en cas de résiliation du marché pour faute du titulaire, à la condition que la décision de résiliation le mentionne expressément.\n27.2. S'il n'est pas possible à l'acheteur de se procurer, dans des conditions acceptables, des prestations exactement conformes à celles dont l'exécution est prévue dans les documents particuliers du marché, il peut y substituer des prestations équivalentes.\n27.3. Le titulaire du marché résilié n'est pas admis à prendre part, ni directement ni indirectement, à l'exécution des prestations effectuées à ses frais et risques. Il doit cependant fournir toutes les informations recueillies et tous les moyens mis en œuvre dans le cadre de l'exécution du marché initial et qui seraient nécessaires à l'exécution du marché de substitution. Ce marché de substitution est transmis pour information au titulaire défaillant.\n27.4. L'augmentation des dépenses, par rapport aux prix du marché, résultant de l'exécution des prestations aux frais et risques du titulaire est à la charge du titulaire. La diminution des dépenses ne lui profite pas.",
  "nota": ""
 },
 {
  "ref": "CCAG-Prestations intellectuelles, art. 28.2",
  "code": "Cahiers des clauses administratives générales, version à jour",
  "id": "LEGIARTI000043319775#28.2",
  "depuis": "2021-04-01",
  "lien": "https://www.legifrance.gouv.fr/loda/article_lc/LEGIARTI000043319775",
  "texte": "28.2. Délai de vérification :\nL'acheteur dispose d'un délai de deux mois pour procéder aux vérifications et notifier sa décision d'admission, d'ajournement, d'admission avec réfaction ou de rejet.",
  "nota": ""
 },
 {
  "ref": "CCAG-Prestations intellectuelles, art. 29",
  "code": "Cahiers des clauses administratives générales, version à jour",
  "id": "LEGIARTI000043319776#29",
  "depuis": "2021-04-01",
  "lien": "https://www.legifrance.gouv.fr/loda/article_lc/LEGIARTI000043319776",
  "texte": "Admission, ajournement, réfaction et rejet\nA l'issue des opérations de vérification, l'acheteur prend, dans le délai prévu à l'article 28.2, une décision d'admission, d'ajournement, de réfaction ou de rejet.\nSi l'acheteur ne notifie pas sa décision dans le délai mentionné à l'article 28.2, les prestations sont considérées comme admises, avec effet à compter de l'expiration du délai.\nDans le cas d'un marché comportant des prestations distinctes à exécuter, chaque prestation fait l'objet de vérifications et de décisions distinctes.",
  "nota": ""
 },
 {
  "ref": "CCAG-Prestations intellectuelles, art. 29.2",
  "code": "Cahiers des clauses administratives générales, version à jour",
  "id": "LEGIARTI000043319776#29.2",
  "depuis": "2021-04-01",
  "lien": "https://www.legifrance.gouv.fr/loda/article_lc/LEGIARTI000043319776",
  "texte": "29.2. Ajournement :\n29.2.1. Lorsque l'acheteur estime que des prestations ne peuvent être admises que moyennant certaines mises au point, il peut décider d'ajourner l'admission des prestations par une décision motivée. Cette décision invite le titulaire à présenter à nouveau à l'acheteur, les prestations mises au point, dans un délai de quinze jours.\nLe titulaire doit faire connaître son acceptation dans un délai de dix jours, à compter de la notification de la décision d'ajournement. En cas de refus du titulaire ou de silence gardé par lui durant ce délai, l'acheteur a le choix de prononcer l'admission des prestations avec réfaction ou de les rejeter, dans les conditions fixées aux 3 et 4 du présent article, dans un délai de quinze jours courant de la notification du refus du titulaire ou de l'expiration du délai de dix jours ci-dessus mentionné.\nLe silence gardé par l'acheteur au-delà de ce délai de quinze jours vaut décision de rejet des prestations.\n29.2.2. Si le titulaire présente à nouveau les prestations mises au point, après la décision d'ajournement des prestations, l'acheteur dispose à nouveau de la totalité du délai prévu pour procéder aux vérifications des prestations, à compter de leur nouvelle présentation par le titulaire.\n29.2.3. Dans le cas où les opérations de vérification ont été effectuées dans les locaux de l'acheteur, le titulaire dispose d'un délai de quinze jours, à compter de la notification de la décision d'ajournement, pour enlever les biens ayant fait l'objet de la décision d'ajournement.\nPassé ce délai, les biens vérifiés peuvent être évacués ou détruits par l'acheteur, aux frais du titulaire.",
  "nota": ""
 },
 {
  "ref": "CCAG-Prestations intellectuelles, art. 29.3",
  "code": "Cahiers des clauses administratives générales, version à jour",
  "id": "LEGIARTI000043319776#29.3",
  "depuis": "2021-04-01",
  "lien": "https://www.legifrance.gouv.fr/loda/article_lc/LEGIARTI000043319776",
  "texte": "29.3. Réfaction :\nLorsque l'acheteur estime que des prestations, sans être entièrement conformes aux stipulations du marché, peuvent néanmoins être admises en l'état, il peut les admettre avec réfaction de prix proportionnelle à l'importance des imperfections constatées. Cette décision doit être motivée. Elle ne peut être notifiée au titulaire qu'après qu'il a été mis à même de présenter ses observations.\nSi le titulaire ne présente pas d'observations dans les quinze jours suivant la décision d'admission avec réfaction, il est réputé l'avoir acceptée. Si le titulaire formule des observations dans ce délai, l'acheteur dispose ensuite de quinze jours pour lui notifier une nouvelle décision.\nA défaut d'une telle notification, l'acheteur est réputé avoir accepté les observations du titulaire et l'admission est réputée sans réfaction.",
  "nota": ""
 },
 {
  "ref": "CCAG-Prestations intellectuelles, art. 29.4.1",
  "code": "Cahiers des clauses administratives générales, version à jour",
  "id": "LEGIARTI000043319776#29.4.1",
  "depuis": "2021-04-01",
  "lien": "https://www.legifrance.gouv.fr/loda/article_lc/LEGIARTI000043319776",
  "texte": "29.4.1. Lorsque l'acheteur estime que les prestations ne peuvent être admises en l'état, il en prononce le rejet partiel ou total.\nLa décision de rejet doit être motivée. Elle ne peut être prise qu'après que le titulaire a été mis à même de présenter ses observations.",
  "nota": ""
 },
 {
  "ref": "CCAG-Prestations intellectuelles, art. 3.1.1",
  "code": "Cahiers des clauses administratives générales, version à jour",
  "id": "LEGIARTI000044172900#3.1.1",
  "depuis": "2021-10-08",
  "lien": "https://www.legifrance.gouv.fr/loda/article_lc/LEGIARTI000044172900",
  "texte": "3.1.1. La notification des décisions, observations ou informations qui font courir un délai est faite par tout moyen matériel ou dématérialisé permettant de déterminer de façon certaine la date et, le cas échéant, l'heure de sa réception.\nCette notification peut être faite par le biais du profil d'acheteur ou à l'adresse postale ou électronique des parties mentionnée dans les documents particuliers du marché ou, à défaut, à leur siège social, sauf si ces documents leur font obligation de domicile en un autre lieu.\nEn cas de groupement, la notification se fait au mandataire pour l'ensemble du groupement.",
  "nota": ""
 },
 {
  "ref": "CCAG-Prestations intellectuelles, art. 30",
  "code": "Cahiers des clauses administratives générales, version à jour",
  "id": "LEGIARTI000044172889#30",
  "depuis": "2021-10-08",
  "lien": "https://www.legifrance.gouv.fr/loda/article_lc/LEGIARTI000044172889",
  "texte": "Garantie technique\nLes prestations font l'objet d'une garantie minimale d'un an. Le point de départ du délai de garantie est la date de notification de la décision d'admission.\nLes stipulations qui précèdent ne font pas obstacle à ce que les documents particuliers du marché définissent, pour certaines catégories de prestations, des garanties particulières. Dans ce cas, le marché fixe les conditions, modalités et les effets de ces garanties sur les obligations respectives des parties.\nEn matière de contrôle technique, la garantie évoquée n'est pas la garantie légale de parfait achèvement.",
  "nota": ""
 },
 {
  "ref": "CCAG-Prestations intellectuelles, art. 39.2",
  "code": "Cahiers des clauses administratives générales, version à jour",
  "id": "LEGIARTI000043319793#39.2",
  "depuis": "2021-04-01",
  "lien": "https://www.legifrance.gouv.fr/loda/article_lc/LEGIARTI000043319793",
  "texte": "39.2. Sauf dans les cas prévus aux h, j, m, et n du 39.1 ci-dessus, une mise en demeure, assortie d'un délai d'exécution, doit avoir été préalablement notifiée au titulaire et être restée infructueuse.\nDans le cadre de la mise en demeure, l'acheteur informe le titulaire de la sanction envisagée et l'invite à présenter ses observations.",
  "nota": ""
 },
 {
  "ref": "CCAG-Prestations intellectuelles, art. 4.1",
  "code": "Cahiers des clauses administratives générales, version à jour",
  "id": "LEGIARTI000043319745#4.1",
  "depuis": "2021-04-01",
  "lien": "https://www.legifrance.gouv.fr/loda/article_lc/LEGIARTI000043319745",
  "texte": "4.1. Ordre de priorité :\nEn cas de contradiction entre les stipulations des pièces contractuelles du marché, elles prévalent dans l'ordre de priorité suivant :\n- l'acte d'engagement et ses éventuelles annexes financières ;\n- le cahier des clauses administratives particulières (CCAP) ou tout autre document qui en tient lieu et ses éventuelles annexes ;\n- le cahier des clauses techniques particulières (CCTP) ou tout autre document qui en tient lieu et ses éventuelles annexes ;\n- le présent cahier des clauses administratives générales (CCAG) ;\n- le cahier des clauses techniques générales (CCTG) applicable aux prestations, objet du marché, si celui-ci s'y réfère ;\n- l'offre technique du titulaire ;\n- les actes spéciaux de sous-traitance et leurs éventuels actes modificatifs, postérieurs à la notification du marché ;",
  "nota": ""
 },
 {
  "ref": "CCAG-Prestations intellectuelles, art. 9",
  "code": "Cahiers des clauses administratives générales, version à jour",
  "id": "LEGIARTI000043319754#9",
  "depuis": "2021-04-01",
  "lien": "https://www.legifrance.gouv.fr/loda/article_lc/LEGIARTI000043319754",
  "texte": "Assurances\n9.1. Le titulaire doit contracter les assurances permettant de garantir sa responsabilité à l'égard de l'acheteur et des tiers, victimes d'accidents ou de dommages causés par l'exécution des prestations\n9.2. Le titulaire doit justifier, dans un délai de quinze jours à compter de la notification du marché et avant tout début d'exécution de celui-ci, qu'il est titulaire de ces contrats d'assurances, au moyen d'une attestation établissant l'étendue de la responsabilité garantie.\nA tout moment durant l'exécution du marché, le titulaire doit être en mesure de produire cette attestation, sur demande de l'acheteur et dans un délai de quinze jours à compter de la réception de la demande.",
  "nota": ""
 },
 {
  "ref": "CCAG-Travaux, art. 1.1",
  "code": "Cahiers des clauses administratives générales, version à jour",
  "id": "LEGIARTI000043315663#1.1",
  "depuis": "2021-04-01",
  "lien": "https://www.legifrance.gouv.fr/loda/article_lc/LEGIARTI000043315663",
  "texte": "1.1. Les stipulations du présent cahier des clauses administratives générales (CCAG) s'appliquent aux marchés qui s'y réfèrent expressément.",
  "nota": ""
 },
 {
  "ref": "CCAG-Travaux, art. 1.2",
  "code": "Cahiers des clauses administratives générales, version à jour",
  "id": "LEGIARTI000043315663#1.2",
  "depuis": "2021-04-01",
  "lien": "https://www.legifrance.gouv.fr/loda/article_lc/LEGIARTI000043315663",
  "texte": "1.2. Ces marchés peuvent prévoir de déroger à certaines de ces stipulations.\nCes dérogations doivent figurer dans le cahier des clauses administratives particulières (CCAP), ou dans tout autre document qui en tient lieu, et préciser à quels articles du présent CCAG elles dérogent.\nLe dernier article du CCAP, ou de tout autre document qui en tient lieu, contient la liste récapitulative des articles du présent CCAG auxquels il est dérogé.",
  "nota": ""
 },
 {
  "ref": "CCAG-Travaux, art. 12.3.2",
  "code": "Cahiers des clauses administratives générales, version à jour",
  "id": "LEGIARTI000044172845#12.3.2",
  "depuis": "2021-10-08",
  "lien": "https://www.legifrance.gouv.fr/loda/article_lc/LEGIARTI000044172845",
  "texte": "12.3.2. Le titulaire notifie son projet de décompte final, simultanément au maître d'œuvre et au maître d'ouvrage, dans un délai de trente jours à compter de la date de notification de la décision de réception des travaux telle qu'elle est prévue à l'article 41.3 ou, en l'absence d'une telle notification, à la fin de l'un des délais de trente jours fixés aux articles 41.1.3 et 41.3.\nToutefois, s'il est fait application des stipulations de l'article 41.5, la date du procès-verbal constatant l'exécution des travaux visés à cet article est substituée à la date de notification de la décision de réception des travaux comme point de départ des délais ci-dessus.\nS'il est fait application des stipulations de l'article 41.6, la date de notification de la décision de réception des travaux est la date retenue comme point de départ des délais ci-dessus.",
  "nota": ""
 },
 {
  "ref": "CCAG-Travaux, art. 12.4.2",
  "code": "Cahiers des clauses administratives générales, version à jour",
  "id": "LEGIARTI000044172845#12.4.2",
  "depuis": "2021-10-08",
  "lien": "https://www.legifrance.gouv.fr/loda/article_lc/LEGIARTI000044172845",
  "texte": "12.4.2. Le maître d'ouvrage valide, le cas échéant rectifie, et signe le projet de décompte général. Celui-ci devient alors le décompte général.\nSi des réserves émises à la réception des travaux ne sont pas levées ou si le maître d'ouvrage a connaissance d'un litige ou d'une réclamation susceptible de concerner le titulaire au moment de la signature du décompte général, celui-ci est assorti d'une mention indiquant expressément l'objet des réserves, du litige ou de la réclamation. Cette mention n'est pas nécessairement chiffrée et est sans incidence sur les éléments composant le décompte général. A défaut, lorsque le décompte général sera devenu définitif, le maître d'ouvrage ne pourra réclamer au titulaire les sommes nécessaires à la levée des réserves ni appeler ce dernier à le garantir des condamnations qui pourraient être prononcées à son encontre dans le cadre d'une procédure contentieuse au titre des litiges ou réclamations dont il avait connaissance au moment de l'établissement du décompte.\nLe maître d'ouvrage notifie au titulaire le décompte général à la plus tardive des deux dates ci-après :\n- trente jours à compter de la réception par le maître d'œuvre de la demande de paiement finale transmise par le titulaire ;\n- trente jours à compter de la réception par le maître d'ouvrage de la demande de paiement finale transmise par le titulaire.\nSi, lors de l'établissement du décompte général, les valeurs finales des indices ou index ne sont pas connues, le maître d'ouvrage mentionne la dernière valeur connue et notifie au titulaire la révision de prix afférente au solde dans les dix jours qui suivent leur publication. La date de cette notification constitue le point de départ du délai de paiement des sommes restant dues après révision définitive des prix.",
  "nota": ""
 },
 {
  "ref": "CCAG-Travaux, art. 12.4.3",
  "code": "Cahiers des clauses administratives générales, version à jour",
  "id": "LEGIARTI000044172845#12.4.3",
  "depuis": "2021-10-08",
  "lien": "https://www.legifrance.gouv.fr/loda/article_lc/LEGIARTI000044172845",
  "texte": "12.4.3. Dans un délai de trente jours à compter de la date à laquelle ce décompte général lui a été notifié, le titulaire envoie au maître d'ouvrage, avec copie au maître d'œuvre, ce décompte revêtu de sa signature, avec ou sans réserves, ou fait connaître les motifs pour lesquels il refuse de le signer.\nSi la signature du décompte général est donnée sans réserve par le titulaire, il devient le décompte général et définitif du marché. La date de sa notification au maître d'ouvrage constitue le départ du délai de paiement.\nCe décompte lie définitivement les parties, sauf en ce qui concerne la mention prévue à l'article 12.4.2, les montants des révisions de prix et des intérêts moratoires afférents au solde.\nEn cas de contestation sur le montant des sommes dues, le maître d'ouvrage règle, dans un délai de trente jours à compter de la date de réception de la notification du décompte général assorti des réserves émises par le titulaire ou de la date de réception des motifs pour lesquels le titulaire refuse de signer, les sommes admises dans le décompte final. Après résolution du désaccord, il procède, le cas échéant, au paiement d'un complément, majoré, s'il y a lieu, des intérêts moratoires.\nCe désaccord est réglé dans les conditions mentionnées à l'article 55 du présent CCAG\nSi les réserves sont partielles, le titulaire est lié par son acceptation implicite des éléments du décompte général sur lesquels ses réserves ne portent pas.",
  "nota": ""
 },
 {
  "ref": "CCAG-Travaux, art. 12.4.4",
  "code": "Cahiers des clauses administratives générales, version à jour",
  "id": "LEGIARTI000044172845#12.4.4",
  "depuis": "2021-10-08",
  "lien": "https://www.legifrance.gouv.fr/loda/article_lc/LEGIARTI000044172845",
  "texte": "12.4.4. Si le maître d'ouvrage ne notifie pas au titulaire le décompte général dans les délais stipulés à l'article 12.4.2, le titulaire notifie au maître d'ouvrage, avec copie au maître d'œuvre, un projet de décompte général signé, composé :\n- du projet de décompte final tel que transmis en application de l'article 12.3.1 ;\n- du projet d'état du solde hors révision de prix définitive, établi à partir du projet de décompte final et du dernier projet de décompte mensuel, faisant ressortir les éléments définis à l'article 12.2.1 pour les acomptes mensuels ;\n- du projet de récapitulation des acomptes mensuels et du solde hors révision de prix définitive.\nDans un délai de dix jours à compter de la réception de ces documents, le maître d'ouvrage notifie le décompte général au titulaire. Le décompte général et définitif est alors établi dans les conditions fixées à l'article 12.4.3.\nSi, dans ce délai de dix jours, le maître d'ouvrage n'a pas notifié au titulaire le décompte général, le projet de décompte général transmis par le titulaire devient le décompte général et définitif. Le délai de paiement du solde, hors révisions de prix définitives, court à compter du lendemain de l'expiration de ce délai.\nCe décompte lie définitivement les parties, sauf en ce qui concerne les montants des révisions de prix et des intérêts moratoires afférents au solde. Le cas échéant, les révisions de prix sont calculées dans les conditions prévues à l'article 12.4.2.\nLe maître d'ouvrage notifie au titulaire le montant des révisions de prix au plus tard dix jours après la publication de l'index de référence permettant la révision du solde. La date de cette notification constitue le point de départ du délai de paiement de ce montant.",
  "nota": ""
 },
 {
  "ref": "CCAG-Travaux, art. 13.4",
  "code": "Cahiers des clauses administratives générales, version à jour",
  "id": "LEGIARTI000043315690#13.4",
  "depuis": "2021-04-01",
  "lien": "https://www.legifrance.gouv.fr/loda/article_lc/LEGIARTI000043315690",
  "texte": "13.4. L'ordre de service mentionné à l'article 13.1 fixe provisoirement les prix nouveaux retenus pour le règlement des travaux supplémentaires ou modificatifs.\nCes prix provisoires, permettant une juste rémunération du titulaire, sont arrêtés par le maître d'œuvre avec l'accord du maître d'ouvrage, après consultation du titulaire. Ils sont obligatoirement assortis d'un sous-détail, s'il s'agit de prix unitaires, ou d'une décomposition, s'il s'agit de prix forfaitaires, cette décomposition ne comprenant aucun prix d'unité nouveau dans le cas d'un prix forfaitaire pour lequel les changements présents ne portent que sur les quantités de natures d'ouvrage ou d'éléments d'ouvrage.",
  "nota": ""
 },
 {
  "ref": "CCAG-Travaux, art. 18.2",
  "code": "Cahiers des clauses administratives générales, version à jour",
  "id": "LEGIARTI000046887618#18.2",
  "depuis": "2023-01-01",
  "lien": "https://www.legifrance.gouv.fr/loda/article_lc/LEGIARTI000046887618",
  "texte": "18.2. Prolongation des délais d'exécution :\n18.2.1. En dehors des cas prévus aux articles 18.2.2 et 18.2.3, la prolongation du délai d'exécution ne peut résulter que d'un avenant.\n18.2.2. Une prolongation du délai de réalisation de l'ensemble des travaux ou d'une ou plusieurs tranches de travaux ou le report du début des travaux peut être justifié par :\n- un changement du montant des travaux ou une modification de l'importance de certaines natures d'ouvrages ;\n- une substitution d'ouvrages différents aux ouvrages initialement prévus ;\n- la survenance de difficultés ou de circonstances imprévues au cours du chantier ;\n- un ajournement de travaux décidé par le maître d'ouvrage ;\n- un retard dans l'exécution d'opérations préliminaires, y compris en ce qui concerne les autorisations administratives liées à l'exécution du marché, qui sont à la charge du maître d'ouvrage, ou de travaux préalables qui font l'objet d'un autre marché.\nL'importance de la prolongation ou du report est décidée par le maître d'ouvrage, sur proposition du maître d'œuvre, après consultation du titulaire. Un ordre de service notifie au titulaire la durée de la prolongation.",
  "nota": ""
 },
 {
  "ref": "CCAG-Travaux, art. 19.2",
  "code": "Cahiers des clauses administratives générales, version à jour",
  "id": "LEGIARTI000043315697#19.2",
  "depuis": "2021-04-01",
  "lien": "https://www.legifrance.gouv.fr/loda/article_lc/LEGIARTI000043315697",
  "texte": "19.2. Pénalités de retard et retenues\n19.2.1. Le titulaire est exonéré des pénalités dont le montant total ne dépasse pas 1 000 euros pour l'ensemble du marché.\n19.2.2 Le montant total des pénalités de retard appliquées au titulaire ne peut excéder 10 % du montant total hors taxes du marché, de la tranche considérée ou du bon de commande.\nLe montant hors taxes de l'ensemble du marché, de la tranche considérée ou du bon de commande est celui qui résulte des prévisions du marché ou de l'accord cadre, c'est-à-dire du marché ou de l'accord cadre initial éventuellement modifié. Il est évalué à partir des prix initiaux du marché ou de l'accord cadre hors taxes définis à l'article 12.1.1.\n19.2.3 En cas de retard imputable au titulaire dans l'exécution des travaux, qu'il s'agisse de l'ensemble du marché, d'une tranche ou d'un bon de commande pour lequel un délai d'exécution partiel ou une date limite a été fixé, il est appliqué une pénalité journalière de 1/3 000 du montant hors taxes de l'ensemble du marché, de la tranche considérée ou du bon de commande.\n19.2.4. Lorsque le maître d'ouvrage envisage d'appliquer les pénalités de retard, constatées par le maître d'œuvre, il invite, par écrit, le titulaire à présenter ses observations dans un délai qui ne peut être inférieur à quinze jours. Le maître d'ouvrage précise le montant des pénalités susceptibles d'être appliquées, le ou les retards concernés ainsi que le délai imparti au titulaire pour présenter ses observations. A défaut de réponse du titulaire, le maître d'ouvrage applique les pénalités de retard.\nSi le maître d'ouvrage considère que les observations formulées par le titulaire en application du premier alinéa ne permettent pas de démontrer que le retard n'est pas imputable à celui-ci, les pénalités pour retard s'appliquent et sont calculées à compter du lendemain du jour où le délai contractuel d'exécution des prestations est expiré.\n19.2.5. Les stipulations du présent article sont applicables aux pénalités éventuellement prévues par les documents particuliers du marché pour le cas de retard dans la réalisation de certains ouvrages, parties d'ouvrages ou ensembles de prestations faisant l'objet de délais partiels ou particuliers ou de dates limites fixés dans le marché.\nEn cas de retard sur un délai partiel prévu au marché, si le délai global est respecté, le maître d'ouvrage rembourse au titulaire les pénalités provisoires appliquées, à la condition que le retard partiel n'ait pas eu d'impact sur les autres travaux de l'ouvrage.",
  "nota": ""
 },
 {
  "ref": "CCAG-Travaux, art. 28.1",
  "code": "Cahiers des clauses administratives générales, version à jour",
  "id": "LEGIARTI000043315636#28.1",
  "depuis": "2021-04-01",
  "lien": "https://www.legifrance.gouv.fr/loda/article_lc/LEGIARTI000043315636",
  "texte": "28.1. Période de préparation :\nLa période de préparation est la période durant laquelle, avant l'exécution des travaux, certaines dispositions préparatoires doivent être prises et certains documents nécessaires à la réalisation des ouvrages doivent être établis. Cette période est incluse dans le délai d'exécution du marché. Elle est, sauf stipulation contraire dans les documents particuliers du marché, fixée à une durée de deux mois.\nLes documents particuliers du marché précisent les tâches à réaliser par le titulaire pendant la période de préparation.\nLe démarrage des travaux mentionné dans l'ordre de service prévu à l'alinéa 2 de l'article 18.1.1 ne peut intervenir que lorsque les tâches préparatoires sont achevées.\nLa durée de la période de préparation peut être prolongée par ordre de service, sauf si la raison du retard éventuel est imputable au titulaire ; l'ordre de service prolonge le délai d'exécution du marché de la même durée.",
  "nota": ""
 },
 {
  "ref": "CCAG-Travaux, art. 3.1.1",
  "code": "Cahiers des clauses administratives générales, version à jour",
  "id": "LEGIARTI000044172852#3.1.1",
  "depuis": "2021-10-08",
  "lien": "https://www.legifrance.gouv.fr/loda/article_lc/LEGIARTI000044172852",
  "texte": "3.1.1. La notification des décisions, observations, ou informations qui font courir un délai est faite par tout moyen matériel ou dématérialisé permettant de déterminer de façon certaine la date et, le cas échéant, l'heure de sa réception.\nCette notification peut être faite par le biais du profil d'acheteur ou à l'adresse postale ou électronique des parties mentionnée dans les documents particuliers du marché ou, à défaut, à leur siège social, sauf si ces documents leur font obligation de domicile en un autre lieu.\nEn cas de groupement, la notification se fait au mandataire pour l'ensemble du groupement.",
  "nota": ""
 },
 {
  "ref": "CCAG-Travaux, art. 4.1",
  "code": "Cahiers des clauses administratives générales, version à jour",
  "id": "LEGIARTI000043315667#4.1",
  "depuis": "2021-04-01",
  "lien": "https://www.legifrance.gouv.fr/loda/article_lc/LEGIARTI000043315667",
  "texte": "4.1. Ordre de priorité :\nEn cas de contradiction entre les stipulations des pièces contractuelles du marché, elles prévalent dans l'ordre de priorité suivant :\n- l'acte d'engagement (AE) et ses éventuelles annexes financières ;\n- le cahier des clauses administratives particulières (CCAP) ou tout autre document qui en tient lieu et ses éventuelles annexes ;\n- le programme ou le calendrier détaillé d'exécution des travaux établi conformément aux stipulations de l'article 28.2 et comportant les dates de début et de fin des travaux ;\n- le cahier des clauses techniques particulières (CCTP) ou tout autre document qui en tient lieu et ses éventuelles annexes ;\n- le présent cahier des clauses administratives générales (CCAG) ;\n- le cahier des clauses techniques générales (CCTG) applicable aux prestations, objet du marché, si celui-ci s'y réfère ;\n- l'offre technique du titulaire;\n- les actes spéciaux de sous-traitance et leurs éventuels actes modificatifs, postérieurs à la notification du marché ;\n- les éléments de décomposition de l'offre financière du titulaire;\n- le cas échéant, si l'opération fait l'objet d'une démarche BIM, le cahier des charges BIM du maître d'ouvrage ;\n- le cas échéant, si l'opération fait l'objet d'une démarche BIM, la convention BIM et ses évolutions successives.",
  "nota": ""
 },
 {
  "ref": "CCAG-Travaux, art. 41.1",
  "code": "Cahiers des clauses administratives générales, version à jour",
  "id": "LEGIARTI000043315671#41.1",
  "depuis": "2021-04-01",
  "lien": "https://www.legifrance.gouv.fr/loda/article_lc/LEGIARTI000043315671",
  "texte": "41.1. Le titulaire avise, à la fois, le maître d'ouvrage et le maître d'œuvre, par écrit, de la date à laquelle il estime que les travaux ont été achevés ou le seront.\nLe maître d'œuvre procède, le titulaire ayant été convoqué, aux opérations préalables à la réception des ouvrages dans un délai qui est de vingt jours à compter de la date de réception de l'avis mentionné ci-dessus ou de la date indiquée dans cet avis pour l'achèvement des travaux, si cette dernière date est postérieure.\n41.1.1. Le maître d'ouvrage, avisé par le maître d'œuvre de la date de ces opérations, peut y assister ou s'y faire représenter. Le procès-verbal prévu à l'article 41.2 mentionne soit la présence du maître d'ouvrage, soit, en son absence, le fait que le maître d'œuvre l'avait avisé.\nEn cas d'absence du titulaire à ces opérations, il en est fait mention au procès-verbal qui lui est notifié.\n41.1.2. Dans le cas où le maître d'œuvre n'a pas arrêté la date de ces opérations dans le délai fixé, le titulaire notifie cette information au maître d'ouvrage. Celui-ci fixe la date des opérations préalables à la réception, au plus tard, dans les trente jours qui suivent la réception de cette information, et la notifie au titulaire et au maître d'œuvre. Il les informe également qu'il sera présent ou représenté à la date des constatations et assisté, s'il le juge utile, d'un expert, afin que puissent être mises en application les stipulations particulières suivantes :\n- si le maître d'œuvre dûment convoqué n'est pas présent ou représenté à la date fixée, cette absence est constatée et les opérations préalables à la réception sont effectuées par le maître d'ouvrage et son assistant éventuel ;\n- il en est de même si le maître d'œuvre présent ou représenté refuse de procéder à ces opérations.\n41.1.3. A défaut de la fixation de cette date par le maître d'ouvrage, la réception des travaux est réputée acquise à l'expiration du délai de trente jours mentionné à l'article 41.1.2.",
  "nota": ""
 },
 {
  "ref": "CCAG-Travaux, art. 41.1.2",
  "code": "Cahiers des clauses administratives générales, version à jour",
  "id": "LEGIARTI000043315671#41.1.2",
  "depuis": "2021-04-01",
  "lien": "https://www.legifrance.gouv.fr/loda/article_lc/LEGIARTI000043315671",
  "texte": "41.1.2. Dans le cas où le maître d'œuvre n'a pas arrêté la date de ces opérations dans le délai fixé, le titulaire notifie cette information au maître d'ouvrage. Celui-ci fixe la date des opérations préalables à la réception, au plus tard, dans les trente jours qui suivent la réception de cette information, et la notifie au titulaire et au maître d'œuvre. Il les informe également qu'il sera présent ou représenté à la date des constatations et assisté, s'il le juge utile, d'un expert, afin que puissent être mises en application les stipulations particulières suivantes :\n- si le maître d'œuvre dûment convoqué n'est pas présent ou représenté à la date fixée, cette absence est constatée et les opérations préalables à la réception sont effectuées par le maître d'ouvrage et son assistant éventuel ;\n- il en est de même si le maître d'œuvre présent ou représenté refuse de procéder à ces opérations.",
  "nota": ""
 },
 {
  "ref": "CCAG-Travaux, art. 41.1.3",
  "code": "Cahiers des clauses administratives générales, version à jour",
  "id": "LEGIARTI000043315671#41.1.3",
  "depuis": "2021-04-01",
  "lien": "https://www.legifrance.gouv.fr/loda/article_lc/LEGIARTI000043315671",
  "texte": "41.1.3. A défaut de la fixation de cette date par le maître d'ouvrage, la réception des travaux est réputée acquise à l'expiration du délai de trente jours mentionné à l'article 41.1.2.",
  "nota": ""
 },
 {
  "ref": "CCAG-Travaux, art. 41.2",
  "code": "Cahiers des clauses administratives générales, version à jour",
  "id": "LEGIARTI000043315671#41.2",
  "depuis": "2021-04-01",
  "lien": "https://www.legifrance.gouv.fr/loda/article_lc/LEGIARTI000043315671",
  "texte": "41.2. Les opérations préalables à la décision de réception comportent, en tant que de besoin:\n- la reconnaissance des ouvrages exécutés ;\n- les épreuves éventuellement prévues par le marché ;\n- la constatation éventuelle de l'inexécution des prestations prévues au marché ;\n- la vérification de la conformité des conditions de pose des équipements aux spécifications des fournisseurs conditionnant leur garantie ;\n- la constatation éventuelle d'imperfections ou malfaçons ;\n- la constatation du repliement des installations de chantier et de la remise en état des terrains et des lieux ;\n- les constatations relatives à l'achèvement des travaux.\nCes opérations font l'objet d'un procès-verbal dressé sur-le-champ par le maître d'œuvre et signé par lui et par le titulaire. Si le titulaire refuse de signer le procès-verbal, il en est fait mention. Un exemplaire est remis au titulaire.\nDans le délai de cinq jours suivant la date du procès-verbal, le maître d'œuvre fait connaître au titulaire s'il a ou non proposé au maître d'ouvrage de prononcer la réception des ouvrages et, dans l'affirmative, la date d'achèvement des travaux qu'il a proposé de retenir, ainsi que les réserves dont il a éventuellement proposé d'assortir la réception.\nDans le cas où le maître d'œuvre ne respecte pas le délai de cinq jours mentionné à l'alinéa précédent, le titulaire peut transmettre un exemplaire du procès-verbal au maître d'ouvrage, afin de lui permettre de prononcer la réception des travaux, le cas échéant.\nEn cas d'application de l'article 41.1.2, le procès-verbal est établi et signé par le maître d'ouvrage qui le notifie au maître d'œuvre. Un exemplaire est remis au titulaire.",
  "nota": ""
 },
 {
  "ref": "CCAG-Travaux, art. 41.3",
  "code": "Cahiers des clauses administratives générales, version à jour",
  "id": "LEGIARTI000043315671#41.3",
  "depuis": "2021-04-01",
  "lien": "https://www.legifrance.gouv.fr/loda/article_lc/LEGIARTI000043315671",
  "texte": "41.3. Au vu du procès-verbal des opérations préalables à la réception et des propositions du maître d'œuvre, le maître d'ouvrage décide si la réception est ou non prononcée ou si elle est prononcée avec réserves. S'il prononce la réception, il fixe la date qu'il retient pour l'achèvement des travaux. La décision ainsi prise est notifiée au titulaire dans les trente jours suivant la date du procès-verbal.\nLa réception prend effet à la date fixée pour l'achèvement des travaux.\nSauf le cas prévu à l'article 41.1.3, à défaut de décision du maître d'ouvrage notifiée dans le délai précisé ci-dessus, les propositions du maître d'œuvre s'imposent au maître d'ouvrage et au titulaire.",
  "nota": ""
 },
 {
  "ref": "CCAG-Travaux, art. 41.6",
  "code": "Cahiers des clauses administratives générales, version à jour",
  "id": "LEGIARTI000043315671#41.6",
  "depuis": "2021-04-01",
  "lien": "https://www.legifrance.gouv.fr/loda/article_lc/LEGIARTI000043315671",
  "texte": "41.6. Lorsque la réception est assortie de réserves, le titulaire doit remédier aux imperfections et malfaçons correspondantes dans le délai fixé par le maître d'ouvrage dans la décision de réception ou, en l'absence d'un tel délai, trois mois avant l'expiration du délai de garantie défini à l'article 44.1.\nAu cas où ces travaux ne seraient pas faits dans le délai prescrit, le maître d'ouvrage peut les faire exécuter aux frais et risques du titulaire, après mise en demeure restée sans effet.",
  "nota": ""
 },
 {
  "ref": "CCAG-Travaux, art. 41.8",
  "code": "Cahiers des clauses administratives générales, version à jour",
  "id": "LEGIARTI000043315671#41.8",
  "depuis": "2021-04-01",
  "lien": "https://www.legifrance.gouv.fr/loda/article_lc/LEGIARTI000043315671",
  "texte": "41.8. Toute prise de possession des ouvrages par le maître d'ouvrage doit être précédée de leur réception.\nToutefois, s'il y a urgence, la prise de possession peut intervenir antérieurement à la réception, sous réserve de l'établissement préalable d'un état des lieux contradictoire.",
  "nota": ""
 },
 {
  "ref": "CCAG-Travaux, art. 44.1",
  "code": "Cahiers des clauses administratives générales, version à jour",
  "id": "LEGIARTI000043315702#44.1",
  "depuis": "2021-04-01",
  "lien": "https://www.legifrance.gouv.fr/loda/article_lc/LEGIARTI000043315702",
  "texte": "44.1. Délai de garantie :\nLe délai de garantie est, sauf prolongation décidée conformément à l'article 44.2, d'un an à compter de la date d'effet de la réception.\nPendant le délai de garantie, outre les obligations qui peuvent résulter pour lui de l'application de l'article 41.4, le titulaire est tenu à une obligation appelée obligation de parfait achèvement, au titre de laquelle il doit :\na) Exécuter les travaux ou prestations éventuels de finition ou de reprise prévus aux articles 41.5 et 41.6 ;\nb) Remédier à tous les désordres signalés par le maître d'ouvrage ou le maître d'œuvre, de telle sorte que l'ouvrage soit conforme à l'état où il était lors de la réception ou après correction des imperfections constatées lors de celle-ci ;\nc) Procéder, le cas échéant, aux travaux confortatifs ou modificatifs, dont la nécessité serait apparue à l'issue des épreuves effectuées conformément aux stipulations prévues par les documents particuliers du marché ;\nLes dépenses correspondant aux travaux complémentaires prescrits par le maître d'ouvrage ou le maître d'œuvre ayant pour objet de remédier aux déficiences énoncées aux b et c ci-dessus ne sont à la charge du titulaire que si la cause de ces déficiences lui est imputable.\nL'obligation de parfait achèvement ne s'étend pas aux travaux nécessaires pour remédier aux effets de l'usage ou de l'usure normale.\nA l'expiration du délai de garantie, le titulaire est dégagé de ses obligations contractuelles, à l'exception des garanties particulières éventuellement prévues par les documents particuliers du marché.\nLes sûretés éventuellement constituées sont libérées dans les conditions réglementaires.\nSi le maître d'ouvrage fait obstacle à la libération des sûretés, il en informe, en même temps, le titulaire par tout moyen permettant de donner une date certaine.",
  "nota": ""
 },
 {
  "ref": "CCAG-Travaux, art. 44.2",
  "code": "Cahiers des clauses administratives générales, version à jour",
  "id": "LEGIARTI000043315702#44.2",
  "depuis": "2021-04-01",
  "lien": "https://www.legifrance.gouv.fr/loda/article_lc/LEGIARTI000043315702",
  "texte": "44.2. Prolongation du délai de garantie :\nSi, à l'expiration du délai de garantie, le titulaire n'a pas procédé à l'exécution des travaux et prestations énoncés à l'article 44.1 ainsi qu'à l'exécution de ceux qui sont exigés, le cas échéant, en application de l'article 39, le délai de garantie peut être prolongé par décision du maître d'ouvrage jusqu'à l'exécution complète des travaux et prestations, que celle-ci soit assurée par le titulaire ou qu'elle le soit d'office conformément aux stipulations de l'article 41.6.",
  "nota": ""
 },
 {
  "ref": "CCAG-Travaux, art. 50.1.2",
  "code": "Cahiers des clauses administratives générales, version à jour",
  "id": "LEGIARTI000046887620#50.1.2",
  "depuis": "2023-01-01",
  "lien": "https://www.legifrance.gouv.fr/loda/article_lc/LEGIARTI000046887620",
  "texte": "50.1.2. Sauvegarde, redressement judiciaire ou liquidation judiciaire :\nEn cas de sauvegarde ou de redressement judiciaire, le marché est résilié, si après mise en demeure de l'administrateur judiciaire, dans les conditions prévues à l'article L. 622-13 du code de commerce, ce dernier indique ne pas reprendre les obligations du titulaire.\nEn cas de liquidation judiciaire du titulaire, le marché est résilié si, après mise en demeure du liquidateur, dans les conditions prévues à l'article L. 641-11-1 du code de commerce, ce dernier indique ne pas reprendre les obligations du titulaire.\nLa résiliation, si elle est prononcée, prend effet à la date de l'événement. Elle n'ouvre droit, pour le titulaire, à aucune indemnité.",
  "nota": ""
 },
 {
  "ref": "CCAG-Travaux, art. 50.3.2",
  "code": "Cahiers des clauses administratives générales, version à jour",
  "id": "LEGIARTI000046887620#50.3.2",
  "depuis": "2023-01-01",
  "lien": "https://www.legifrance.gouv.fr/loda/article_lc/LEGIARTI000046887620",
  "texte": "50.3.2. Sauf dans les cas prévus aux g, i, k et l de l'article 50.3.1, une mise en demeure, assortie d'un délai d'exécution, doit avoir été préalablement notifiée au titulaire et être restée sans effet.\nDans le cadre de la mise en demeure, le maître d'ouvrage informe le titulaire de la sanction envisagée et l'invite à présenter ses observations",
  "nota": ""
 },
 {
  "ref": "CCAG-Travaux, art. 52.1",
  "code": "Cahiers des clauses administratives générales, version à jour",
  "id": "LEGIARTI000043315719#52.1",
  "depuis": "2021-04-01",
  "lien": "https://www.legifrance.gouv.fr/loda/article_lc/LEGIARTI000043315719",
  "texte": "52.1. A l'exception des cas prévus aux articles 13.6, 14.2.2, 14.4 et 50.2.1, lorsque le titulaire ne se conforme pas aux stipulations du marché ou aux ordres de service, le maître d'ouvrage le met en demeure d'y satisfaire, dans un délai déterminé, par une décision qui lui est notifiée par écrit.\nCe délai, sauf pour les marchés intéressant la défense ou en cas d'urgence, n'est pas inférieur à quinze jours à compter de la date de notification de la mise en demeure.",
  "nota": ""
 },
 {
  "ref": "CCAG-Travaux, art. 52.2",
  "code": "Cahiers des clauses administratives générales, version à jour",
  "id": "LEGIARTI000043315719#52.2",
  "depuis": "2021-04-01",
  "lien": "https://www.legifrance.gouv.fr/loda/article_lc/LEGIARTI000043315719",
  "texte": "52.2. Si le titulaire n'a pas déféré à la mise en demeure, la poursuite des travaux par un tiers peut être ordonnée, aux frais et risques du titulaire, ou la résiliation du marché peut être décidée. La décision de poursuite des travaux par un tiers, en lieu et place du titulaire, est notifiée au titulaire par le maître d'ouvrage.",
  "nota": ""
 },
 {
  "ref": "CCAG-Travaux, art. 8.1.3",
  "code": "Cahiers des clauses administratives générales, version à jour",
  "id": "LEGIARTI000043315678#8.1.3",
  "depuis": "2021-04-01",
  "lien": "https://www.legifrance.gouv.fr/loda/article_lc/LEGIARTI000043315678",
  "texte": "8.1.3. Attestations d'assurance :\nLe titulaire doit justifier dans un délai de quinze jours à compter de la notification du marché et avant tout début d'exécution de celui-ci qu'il est titulaire de ces contrats d'assurances au moyen d'une attestation établissant l'étendue de la responsabilité garantie. Celle-ci précise la nature des risques couverts et les montants de garantie.\nA tout moment durant l'exécution du marché, le titulaire doit être en mesure de produire cette attestation, sur demande du maître d'ouvrage et dans un délai de quinze jours à compter de la réception de la demande.\nEn cas d'assurance de responsabilité décennale obligatoire au titre de la garantie décennale, le titulaire doit justifier qu'il satisfait à cette obligation, dans les conditions prévues par les articles L. 241-1 et L. 243-2 du code des assurances, par la remise d'une attestation conforme aux dispositions des articles A.243-2 et suivants du code des assurances. L'attestation doit être valable à la date de l'ouverture du chantier sur lequel le titulaire intervient et pour les activités objets de son marché.",
  "nota": ""
 },
 {
  "ref": "1792",
  "code": "Code civil",
  "id": "LEGIARTI000006443502",
  "depuis": "1979-01-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000006443502/1979-01-01",
  "texte": "Tout constructeur d'un ouvrage est responsable de plein droit, envers le maître ou l'acquéreur de l'ouvrage, des dommages, même résultant d'un vice du sol, qui compromettent la solidité de l'ouvrage ou qui, l'affectant dans l'un de ses éléments constitutifs ou l'un de ses éléments d'équipement, le rendent impropre à sa destination.\nUne telle responsabilité n'a point lieu si le constructeur prouve que les dommages proviennent d'une cause étrangère.",
  "nota": "Conformément à l'article 14 de la loi n° 78-12 du 4 janvier 1978, ces dispositions entrent en vigueur le 1er janvier 1979 et s’appliquent aux contrats relatifs aux chantiers dont la déclaration réglementaire d’ouverture a été établie postérieurement à cette date."
 },
 {
  "ref": "1792-3",
  "code": "Code civil",
  "id": "LEGIARTI000006443534",
  "depuis": "2005-06-09",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000006443534/2005-06-09",
  "texte": "Les autres éléments d'équipement de l'ouvrage font l'objet d'une garantie de bon fonctionnement d'une durée minimale de deux ans à compter de sa réception.",
  "nota": ""
 },
 {
  "ref": "1792-4-1",
  "code": "Code civil",
  "id": "LEGIARTI000019017055",
  "depuis": "2008-06-19",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000019017055/2008-06-19",
  "texte": "Toute personne physique ou morale dont la responsabilité peut être engagée en vertu des articles 1792 à 1792-4 du présent code est déchargée des responsabilités et garanties pesant sur elle, en application des articles 1792 à 1792-2, après dix ans à compter de la réception des travaux ou, en application de l'article 1792-3, à l'expiration du délai visé à cet article.",
  "nota": ""
 },
 {
  "ref": "1792-6",
  "code": "Code civil",
  "id": "LEGIARTI000006443552",
  "depuis": "1979-01-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000006443552/1979-01-01",
  "texte": "La réception est l'acte par lequel le maître de l'ouvrage déclare accepter l'ouvrage avec ou sans réserves. Elle intervient à la demande de la partie la plus diligente, soit à l'amiable, soit à défaut judiciairement. Elle est, en tout état de cause, prononcée contradictoirement.\nLa garantie de parfait achèvement, à laquelle l'entrepreneur est tenu pendant un délai d'un an, à compter de la réception, s'étend à la réparation de tous les désordres signalés par le maître de l'ouvrage, soit au moyen de réserves mentionnées au procès-verbal de réception, soit par voie de notification écrite pour ceux révélés postérieurement à la réception.\nLes délais nécessaires à l'exécution des travaux de réparation sont fixés d'un commun accord par le maître de l'ouvrage et l'entrepreneur concerné.\nEn l'absence d'un tel accord ou en cas d'inexécution dans le délai fixé, les travaux peuvent, après mise en demeure restée infructueuse, être exécutés aux frais et risques de l'entrepreneur défaillant.\nL'exécution des travaux exigés au titre de la garantie de parfait achèvement est constatée d'un commun accord, ou, à défaut, judiciairement.\nLa garantie ne s'étend pas aux travaux nécessaires pour remédier aux effets de l'usure normale ou de l'usage.",
  "nota": ""
 },
 {
  "ref": "2241",
  "code": "Code civil",
  "id": "LEGIARTI000019017098",
  "depuis": "2008-06-19",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000019017098/2008-06-19",
  "texte": "La demande en justice, même en référé, interrompt le délai de prescription ainsi que le délai de forclusion.\nIl en est de même lorsqu'elle est portée devant une juridiction incompétente ou lorsque l'acte de saisine de la juridiction est annulé par l'effet d'un vice de procédure.",
  "nota": ""
 },
 {
  "ref": "L. 622-13",
  "code": "Code de commerce",
  "id": "LEGIARTI000028723946",
  "depuis": "2014-07-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000028723946/2014-07-01",
  "texte": "I. - Nonobstant toute disposition légale ou toute clause contractuelle, aucune indivisibilité, résiliation ou résolution d'un contrat en cours ne peut résulter du seul fait de l'ouverture d'une procédure de sauvegarde.\nLe cocontractant doit remplir ses obligations malgré le défaut d'exécution par le débiteur d'engagements antérieurs au jugement d'ouverture. Le défaut d'exécution de ces engagements n'ouvre droit au profit des créanciers qu'à déclaration au passif.\nII. - L'administrateur a seul la faculté d'exiger l'exécution des contrats en cours en fournissant la prestation promise au cocontractant du débiteur.\nAu vu des documents prévisionnels dont il dispose, l'administrateur s'assure, au moment où il demande l'exécution du contrat, qu'il disposera des fonds nécessaires pour assurer le paiement en résultant. S'il s'agit d'un contrat à exécution ou paiement échelonnés dans le temps, l'administrateur y met fin s'il lui apparaît qu'il ne disposera pas des fonds nécessaires pour remplir les obligations du terme suivant.\nIII. - Le contrat en cours est résilié de plein droit :\n1° Après une mise en demeure de prendre parti sur la poursuite du contrat adressée par le cocontractant à l'administrateur et restée plus d'un mois sans réponse. Avant l'expiration de ce délai, le juge-commissaire peut impartir à l'administrateur un délai plus court ou lui accorder une prolongation, qui ne peut excéder deux mois, pour se prononcer ;\n2° A défaut de paiement dans les conditions définies au II et d'accord du cocontractant pour poursuivre les relations contractuelles. En ce cas, le ministère public, l'administrateur, le mandataire judiciaire ou un contrôleur peut saisir le tribunal aux fins de mettre fin à la période d'observation.\nIV. - A la demande de l'administrateur, la résiliation est prononcée par le juge-commissaire si elle est nécessaire à la sauvegarde du débiteur et ne porte pas une atteinte excessive aux intérêts du cocontractant.\nV. - Si l'administrateur n'use pas de la faculté de poursuivre le contrat ou y met fin dans les conditions du II ou encore si la résiliation est prononcée en application du IV, l'inexécution peut donner lieu à des dommages et intérêts au profit du cocontractant, dont le montant doit être déclaré au passif. Le cocontractant peut néanmoins différer la restitution des sommes versées en excédent par le débiteur en exécution du contrat jusqu'à ce qu'il ait été statué sur les dommages et intérêts.\nVI. - Les dispositions du présent article ne concernent pas les contrats de travail. Elles ne concernent pas non plus le contrat de fiducie, à l'exception de la convention en exécution de laquelle le débiteur conserve l'usage ou la jouissance de biens ou droits transférés dans un patrimoine fiduciaire.",
  "nota": ""
 },
 {
  "ref": "L. 627-2",
  "code": "Code de commerce",
  "id": "LEGIARTI000019984150",
  "depuis": "2009-02-15",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000019984150/2009-02-15",
  "texte": "Le débiteur exerce, après avis conforme du mandataire judiciaire, la faculté ouverte à l'administrateur de poursuivre des contrats en cours et de demander la résiliation du bail en application des articles L. 622-13 et L. 622-14. En cas de désaccord, le juge-commissaire est saisi par tout intéressé.",
  "nota": ""
 },
 {
  "ref": "L. 631-14",
  "code": "Code de commerce",
  "id": "LEGIARTI000044052869",
  "depuis": "2021-10-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000044052869/2021-10-01",
  "texte": "Les articles L. 622-3 à L. 622-9, à l'exception de l'article L. 622-6-1, et L. 622-13 à L. 622-33 sont applicables à la procédure de redressement judiciaire, sous réserve des dispositions qui suivent.\nIl est réalisé une prisée des actifs du débiteur concomitamment à l'inventaire prévu à l'article L. 622-6.\nLorsque l'administrateur a une mission de représentation, il exerce les prérogatives conférées au débiteur par le II de l'article L. 622-7 et par le troisième alinéa de l'article L. 622-8. En cas de mission d'assistance, il les exerce concurremment avec le débiteur.\nLorsqu'est exercée la faculté prévue par le II de l'article L. 622-13 et que la prestation porte sur le paiement d'une somme d'argent, celui-ci doit se faire au comptant, sauf pour l'administrateur à obtenir l'acceptation de délais de paiement par le cocontractant du débiteur. Au vu des documents prévisionnels dont il dispose, l'administrateur s'assure, au moment où il demande l'exécution, qu'il disposera des fonds nécessaires à cet effet.\nLorsque la procédure de redressement judiciaire a été ouverte en application du troisième alinéa de l'article L. 626-27 et que le débiteur a transféré des biens ou droits dans un patrimoine fiduciaire avant l'ouverture de la procédure de sauvegarde ayant donné lieu au plan résolu, la convention en exécution de laquelle celui-ci conserve l'usage ou la jouissance de ces biens ou droits n'est pas soumise aux dispositions de l'article L. 622-13 et les dispositions de l'article L. 622-23-1 ne sont pas applicables.\nPour l'application de l'article L. 622-23, l'administrateur doit également être mis en cause lorsqu'il a une mission de représentation.",
  "nota": "Conformément au I de l'article 73 de l'ordonnance n° 2021-1193 du 15 septembre 2021, ces dispositions entrent en vigueur le 1er octobre 2021. Elles ne sont pas applicables aux procédures en cours au jour de l'entrée en vigueur de ladite ordonnance."
 },
 {
  "ref": "L. 631-21",
  "code": "Code de commerce",
  "id": "LEGIARTI000006238342",
  "depuis": "2006-01-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000006238342/2006-01-01",
  "texte": "Les dispositions du chapitre VII du titre II sont applicables au plan de redressement.\nPendant la période d'observation, l'activité est poursuivie par le débiteur qui exerce les prérogatives dévolues à l'administrateur par l'article L. 631-17 et procède aux notifications prévues au second alinéa du II de l'article L. 631-19.\nLe mandataire judiciaire exerce les fonctions dévolues à l'administrateur par les deuxième et troisième alinéas de l'article L. 631-10.",
  "nota": ""
 },
 {
  "ref": "L. 641-11-1",
  "code": "Code de commerce",
  "id": "LEGIARTI000019984326",
  "depuis": "2009-02-15",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000019984326/2009-02-15",
  "texte": "I. - Nonobstant toute disposition légale ou toute clause contractuelle, aucune indivisibilité, résiliation ou résolution d'un contrat en cours ne peut résulter du seul fait de l'ouverture ou du prononcé d'une liquidation judiciaire.\nLe cocontractant doit remplir ses obligations malgré le défaut d'exécution par le débiteur d'engagements antérieurs au jugement d'ouverture. Le défaut d'exécution de ces engagements n'ouvre droit au profit des créanciers qu'à déclaration au passif.\nII. - Le liquidateur a seul la faculté d'exiger l'exécution des contrats en cours en fournissant la prestation promise au cocontractant du débiteur.\nLorsque la prestation porte sur le paiement d'une somme d'argent, celui-ci doit se faire au comptant, sauf pour le liquidateur à obtenir l'acceptation, par le cocontractant du débiteur, de délais de paiement. Au vu des documents prévisionnels dont il dispose, le liquidateur s'assure, au moment où il demande l'exécution, qu'il disposera des fonds nécessaires à cet effet.S'il s'agit d'un contrat à exécution ou paiement échelonnés dans le temps, le liquidateur y met fin s'il lui apparaît qu'il ne disposera pas des fonds nécessaires pour remplir les obligations du terme suivant.\nIII. - Le contrat en cours est résilié de plein droit :\n1° Après une mise en demeure de prendre parti sur la poursuite du contrat adressée par le cocontractant au liquidateur et restée plus d'un mois sans réponse. Avant l'expiration de ce délai, le juge-commissaire peut impartir au liquidateur un délai plus court ou lui accorder une prolongation, qui ne peut excéder deux mois, pour se prononcer ;\n2° A défaut de paiement dans les conditions définies au II et d'accord du cocontractant pour poursuivre les relations contractuelles ;\n3° Lorsque la prestation du débiteur porte sur le paiement d'une somme d'argent, au jour où le cocontractant est informé de la décision du liquidateur de ne pas poursuivre le contrat.\nIV. - A la demande du liquidateur, lorsque la prestation du débiteur ne porte pas sur le paiement d'une somme d'argent, la résiliation est prononcée par le juge-commissaire si elle est nécessaire aux opérations de liquidation et ne porte pas une atteinte excessive aux intérêts du cocontractant.\nV. - Si le liquidateur n'use pas de la faculté de poursuivre le contrat ou y met fin dans les conditions du II ou encore si la résiliation du contrat est prononcée en application du IV, l'inexécution peut donner lieu à des dommages et intérêts au profit du cocontractant, dont le montant doit être déclaré au passif. Le cocontractant peut néanmoins différer la restitution des sommes versées en excédent par le débiteur en exécution du contrat jusqu'à ce qu'il ait été statué sur les dommages et intérêts.\nVI. - Les dispositions du présent article ne concernent pas les contrats de travail. Elles sont également inapplicables au contrat de fiducie et à la convention en exécution de laquelle le débiteur constituant conserve l'usage ou la jouissance de biens ou droits transférés dans un patrimoine fiduciaire.",
  "nota": ""
 },
 {
  "ref": "R. 622-24",
  "code": "Code de commerce",
  "id": "LEGIARTI000029175247",
  "depuis": "2014-07-02",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000029175247/2014-07-02",
  "texte": "Le délai de déclaration fixé en application de l'article L. 622-26 est de deux mois à compter de la publication du jugement d'ouverture au Bulletin officiel des annonces civiles et commerciales. Le même délai est applicable à l'information prévue par le troisième alinéa de l'article L. 622-24.\nLorsque la procédure est ouverte par une juridiction qui a son siège sur le territoire de la France métropolitaine, le délai de déclaration est augmenté de deux mois pour les créanciers qui ne demeurent pas sur ce territoire.\nLorsque la procédure est ouverte par une juridiction qui a son siège dans un département ou une collectivité d'outre-mer, le délai de déclaration est augmenté de deux mois pour les créanciers qui ne demeurent pas dans ce département ou cette collectivité.",
  "nota": ""
 },
 {
  "ref": "L. 551-1",
  "code": "Code de justice administrative",
  "id": "LEGIARTI000054355491",
  "depuis": "2026-09-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000054355491/2026-09-01",
  "texte": "Le président du tribunal administratif, ou le magistrat qu'il délègue, peut être saisi en cas de manquement aux obligations de publicité et de mise en concurrence auxquelles est soumise la passation par les pouvoirs adjudicateurs de contrats administratifs ayant pour objet l'exécution de travaux, la livraison de fournitures ou la prestation de services, avec une contrepartie économique constituée par un prix ou un droit d'exploitation, la délégation d'un service public ou la sélection d'un actionnaire opérateur économique d'une société d'économie mixte à opération unique.\nLe juge est saisi avant la conclusion du contrat.",
  "nota": "Conformément au I de l’article 21 de la loi n° 2026-554 du 29 juin 2026, ces dispositions, dans leur rédaction résultant de ladite loi, entrent en vigueur à une date fixée par décret, et au plus tard le 1 er septembre 2026."
 },
 {
  "ref": "L. 551-13",
  "code": "Code de justice administrative",
  "id": "LEGIARTI000020602079",
  "depuis": "2009-05-09",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000020602079/2009-05-09",
  "texte": "Le président du tribunal administratif, ou le magistrat qu'il délègue, peut être saisi, une fois conclu l'un des contrats mentionnés aux articles L. 551-1 et L. 551-5, d'un recours régi par la présente section.",
  "nota": ""
 },
 {
  "ref": "L. 551-4",
  "code": "Code de justice administrative",
  "id": "LEGIARTI000020602109",
  "depuis": "2009-05-09",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000020602109/2009-05-09",
  "texte": "Le contrat ne peut être signé à compter de la saisine du tribunal administratif et jusqu'à la notification au pouvoir adjudicateur de la décision juridictionnelle.",
  "nota": ""
 },
 {
  "ref": "R. 221-3",
  "code": "Code de justice administrative",
  "id": "LEGIARTI000031459523",
  "depuis": "2015-11-09",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000031459523/2015-11-09",
  "texte": "Le siège et le ressort des tribunaux administratifs sont fixés comme suit :\nAmiens : Aisne, Oise, Somme ;\nBastia : Corse-du-Sud, Haute-Corse ;\nBesançon : Doubs, Jura, Haute-Saône, Territoire de Belfort ;\nBordeaux : Dordogne, Gironde, Lot-et-Garonne ;\nCaen : Calvados, Manche, Orne ;\nCergy-Pontoise : Hauts-de-Seine, Val-d'Oise ;\nChâlons-en-Champagne : Ardennes, Aube, Marne, Haute-Marne ;\nClermont-Ferrand : Allier, Cantal, Haute-Loire, Puy-de-Dôme ;\nDijon : Côte-d'Or, Nièvre, Saône-et-Loire, Yonne ;\nGrenoble : Drôme, Isère, Savoie, Haute-Savoie ;\nLille : Nord - Pas-de-Calais ;\nLimoges : Corrèze, Creuse, Indre, Haute-Vienne ;\nLyon : Ain, Ardèche, Loire, Rhône ;\nMarseille : Alpes-de-Haute-Provence, Hautes-Alpes, Bouches-du-Rhône ;\nMelun : Seine-et-Marne, Val-de-Marne ;\nMontpellier : Aude, Hérault, Pyrénées-Orientales ;\nMontreuil : Seine-Saint-Denis ;\nNancy : Meurthe-et-Moselle, Meuse, Vosges ;\nNantes : Loire-Atlantique, Maine-et-Loire, Mayenne, Sarthe, Vendée ;\nNice : Alpes-Maritimes ;\nNîmes : Gard, Lozère, Vaucluse ;\nOrléans : Cher, Eure-et-Loir, Indre-et-Loire, Loir-et-Cher, Loiret ;\nParis : ville de Paris ;\nPau : Gers, Landes, Pyrénées-Atlantiques, Hautes-Pyrénées ;\nPoitiers : Charente, Charente-Maritime, Deux-Sèvres, Vienne ;\nRennes : Côtes-d'Armor, Finistère, Ille-et-Vilaine, Morbihan ;\nRouen : Eure, Seine-Maritime ;\nStrasbourg : Moselle, Bas-Rhin, Haut-Rhin ;\nToulon : Var ;\nToulouse : Ariège, Aveyron, Haute-Garonne, Lot, Tarn, Tarn-et-Garonne ;\nVersailles : Essonne, Yvelines ;\nBasse-Terre : Guadeloupe ;\nCayenne : Guyane ;\nMamoudzou : Mayotte ;\nMata-Utu : îles Wallis et Futuna ;\nNouméa : Nouvelle-Calédonie ;\nPapeete : Polynésie française, Clipperton ;\nSaint-Denis : Réunion, Terres australes et antarctiques françaises ;\nSaint-Barthélemy : Saint-Barthélemy ;\nSaint-Martin : Saint-Martin ;\nSaint-Pierre : Saint-Pierre-et-Miquelon ;\nSchœlcher : Martinique.\nToutefois, le ressort du tribunal administratif de Melun comprend l'intégralité de l'emprise de l'aérodrome de Paris-Orly et celui du tribunal administratif de Montreuil l'intégralité de l'emprise de l'aérodrome de Paris - Charles-de-Gaulle.\nLe siège des tribunaux administratifs de Saint-Barthélemy et de Saint-Martin est fixé à Basse-Terre.",
  "nota": ""
 },
 {
  "ref": "R. 312-11",
  "code": "Code de justice administrative",
  "id": "LEGIARTI000034386087",
  "depuis": "2017-04-08",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000034386087/2017-04-08",
  "texte": "En matière précontractuelle, contractuelle et quasi contractuelle le tribunal administratif compétent est celui dans le ressort duquel se trouve le lieu prévu pour l'exécution du contrat. Si son exécution s'étend au-delà du ressort d'un seul tribunal administratif ou si le lieu de cette exécution n'est pas désigné dans le contrat ou quasi-contrat, le tribunal administratif compétent est celui dans le ressort duquel l'autorité publique compétente pour signer le contrat ou la première des autorités publiques dénommées dans le contrat a son siège, sans que, dans ce cas, il y ait à tenir compte d'une approbation par l'autorité supérieure, si cette approbation est nécessaire.\nToutefois, si l'intérêt public ne s'y oppose pas, les parties peuvent, soit dans le contrat primitif, soit dans un avenant antérieur à la naissance du litige, convenir que leurs différends seront soumis à un tribunal administratif autre que celui qui serait compétent en vertu des dispositions de l'alinéa précédent.",
  "nota": ""
 },
 {
  "ref": "R. 421-1",
  "code": "Code de justice administrative",
  "id": "LEGIARTI000039807005",
  "depuis": "2020-01-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000039807005/2020-01-01",
  "texte": "La juridiction ne peut être saisie que par voie de recours formé contre une décision, et ce, dans les deux mois à partir de la notification ou de la publication de la décision attaquée.\nLorsque la requête tend au paiement d'une somme d'argent, elle n'est recevable qu'après l'intervention de la décision prise par l'administration sur une demande préalablement formée devant elle.\nLe délai prévu au premier alinéa n'est pas applicable à la contestation des mesures prises pour l'exécution d'un contrat.",
  "nota": ""
 },
 {
  "ref": "R. 551-7",
  "code": "Code de justice administrative",
  "id": "LEGIARTI000032308765",
  "depuis": "2016-04-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000032308765/2016-04-01",
  "texte": "La juridiction peut être saisie au plus tard le trente et unième jour suivant la publication au Journal officiel de l'Union européenne d'un avis d'attribution du contrat, établi conformément au modèle fixé par le règlement de la Commission européenne établissant les formulaires standard pour la publication d'avis en matière de marchés publics et de contrats de concession, ou, pour les marchés fondés sur un accord-cadre ou un système d'acquisition dynamique, suivant la notification de la conclusion du contrat. Le délai ne court que si cette notification mentionne le nom du titulaire et les motifs ayant conduit au choix de son offre.\nEn l'absence de la publication d'avis ou de la notification mentionnées à l'alinéa qui précède, la juridiction peut être saisie jusqu'à l'expiration d'un délai de six mois à compter du lendemain du jour de la conclusion du contrat.",
  "nota": ""
 },
 {
  "ref": "R. 811-2",
  "code": "Code de justice administrative",
  "id": "LEGIARTI000026829556",
  "depuis": "2013-12-31",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000026829556/2013-12-31",
  "texte": "Sauf disposition contraire, le délai d'appel est de deux mois. Il court contre toute partie à l'instance à compter du jour où la notification a été faite à cette partie dans les conditions prévues aux articles R. 751-3 à R. 751-4-1.\nSi le jugement a été signifié par huissier de justice, le délai court à dater de cette signification à la fois contre la partie qui l'a faite et contre celle qui l'a reçue.",
  "nota": "Décret n° 2012-1437 du 21 décembre 2012 article 6 : Le présent décret entrera en vigueur aux dates fixées, selon les juridictions, par arrêté du garde des sceaux, ministre de la justice, et, au plus tard, le 31 décembre 2013 pour les juridictions de métropole et le 31 décembre 2015 pour les juridictions d'outre-mer, y compris le tribunal administratif de Mata-Utu.\nDans les limites du champ défini par les arrêtés pris pour son application en vigueur à la date de publication du présent décret, l'expérimentation prévue par le décret du 10 mars 2005 susvisé est prorogée jusqu'à la date à laquelle les dispositions du présent décret seront applicables aux juridictions concernées.\nL'arrêté du 12 mars 2013, article 1er, a fixé au 2 avril 2013 la date prévue par les dispositions de l'article 6 du décret n° 2012-1437 pour le Conseil d'Etat.\nL'arrêté du 14 octobre 2015, article 1er, a fixé au 8 décembre 2015 pour les tribunaux administratifs de la Martinique, de la Guadeloupe et de la Guyane la date prévue par les dispositions de l'article 6 du décret n° 2012-1437 pour le Conseil d'Etat."
 },
 {
  "ref": "R. 123-21",
  "code": "Code de l'action sociale et des familles",
  "id": "LEGIARTI000055142867",
  "depuis": "2026-11-26",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000055142867/2026-11-26",
  "texte": "Le conseil d'administration peut donner délégation de pouvoirs à son président, à son vice-président ou à son vice-président délégué dans les matières suivantes :\n1° Attribution des prestations dans des conditions définies par le conseil d'administration ;\n2° Préparation, passation, exécution et règlement des marchés et des accords-cadres ainsi que toutes décisions concernant leurs modifications lorsque les crédits sont inscrits au budget ;\n3° Conclusion et révision des contrats de louage de choses pour une durée n'excédant pas douze ans ;\n4° Conclusion de contrats d'assurance ;\n5° Création des régies comptables nécessaires au fonctionnement du centre d'action sociale et des services qu'il gère ;\n6° Fixation des rémunérations et règlement des frais et honoraires des avocats, notaires, avoués, huissiers de justice et experts ;\n7° Exercice au nom du centre d'action sociale des actions en justice ou défense du centre dans les actions intentées contre lui, dans les cas définis par le conseil d'administration ;\n8° Délivrance, refus de délivrance et résiliation des élections de domicile mentionnées à l'article L. 264-2.",
  "nota": ""
 },
 {
  "ref": "L. 541-2",
  "code": "Code de l'environnement",
  "id": "LEGIARTI000023268608",
  "depuis": "2010-12-19",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000023268608/2010-12-19",
  "texte": "Tout producteur ou détenteur de déchets est tenu d'en assurer ou d'en faire assurer la gestion, conformément aux dispositions du présent chapitre.\nTout producteur ou détenteur de déchets est responsable de la gestion de ces déchets jusqu'à leur élimination ou valorisation finale, même lorsque le déchet est transféré à des fins de traitement à un tiers.\nTout producteur ou détenteur de déchets s'assure que la personne à qui il les remet est autorisée à les prendre en charge.",
  "nota": ""
 },
 {
  "ref": "R. 554-21",
  "code": "Code de l'environnement",
  "id": "LEGIARTI000050497674",
  "depuis": "2025-01-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000050497674/2025-01-01",
  "texte": "I. – Le responsable du projet adresse une déclaration de projet de travaux à chacun des exploitants d'ouvrages en service mentionnés à l'article précédent, et dont la zone d'implantation est touchée par l'emprise des travaux, à l'exception des suivants :\n1° Les exploitants de réseaux souterrains :\n– si les travaux sont sans impact sur les réseaux souterrains ;\n– ou s'il s'agit de travaux de réfection des voiries routières dans lesquelles des tranchées ont été ouvertes, lorsque ces travaux sont effectués en application de l'article L. 141-11 du code de la voirie routière, ou de travaux de contrôle de la qualité du compactage des remblais de tranchées, à condition qu'ils n'agrandissent pas les tranchées concernées, et que le responsable de projet de ces travaux dispose des informations relatives à la localisation de chacun des ouvrages présents dans ces tranchées et entrant dans le champ du présent chapitre soit par le biais des déclarations au titre de l'ouverture des tranchées prévues au I de l'article R. 554-22 et à l'article R. 554-26 et du relevé topographique prévu à l'article R. 554-34, soit par le biais d'une déclaration du responsable du projet relatif à l'ouverture des tranchées mentionnant la profondeur minimale des réseaux neufs et existants dans ces tranchées à la date du remblaiement provisoire ;\n– ou s'il s'agit de travaux non soumis à permis de construire sur un terrain privé sous la direction du propriétaire de ce terrain, à condition que celui-ci ait passé une convention sur la sécurité des travaux avec ces exploitants, et en prescrive l'application à l'exécutant des travaux ;\n2° Les exploitants de réseaux aériens si les travaux sont suffisamment éloignés de ces réseaux au sens de l'article R. 554-1 ;\n3° Les exploitants de réseaux enterrés longeant les voiries et ceux de réseaux aériens, dans le cas de travaux d'intervention sur d'autres réseaux ou de travaux d'entretien tels que l'élagage, le débroussaillage, la peinture, la réparation, le remplacement de matériel ou le curage de fossés sans modification de leur profil ni de leur tracé, sous réserve que l'exploitant et le responsable de projet aient signé une convention portant sur la sécurité et sur les éventuelles conditions d'information préalable aux travaux, que la couverture géographique de cette convention comprenne la zone des travaux et que le responsable de projet intègre dans le dossier de consultation des entreprises puis dans le marché de travaux les mesures de sécurité et d'information prévues par cette convention ;\n4° Les exploitants des branchements ou antennes de réseaux de distribution qui desservent ou sont issus exclusivement des bâtiments ou équipements situés sur un terrain appartenant au responsable du projet, sous réserve que ce dernier fournisse à l'exécutant des travaux les informations dont il dispose sur l'identification et la localisation de ces branchements ou antennes et mette en œuvre les autres dispositions de l'article R. 554-23 en cas d'incertitude sur leur localisation ;\n5° Le responsable du projet s'il est lui-même exploitant du réseau.\nCes exceptions ne dispensent pas de l'application des dispositions prévues à l'article R. 554-20 et aux sous-sections suivantes.\nII. – Dans sa déclaration, il décrit le plus précisément possible cette emprise ainsi que la nature des opérations susceptibles d'avoir un impact sur les ouvrages situés dans ou à proximité de cette emprise. A cette occasion, il précise, lorsqu'il en a connaissance, si des éléments fixes de la voirie et de l'espace public, tels que trottoirs, bordurettes, clôtures, murs, façades et affleurants de réseau, sont susceptibles d'être modifiés durablement du fait de la réalisation du projet.\nIII. – Un arrêté du ministre chargé de la sécurité des réseaux de transport et de distribution fixe le modèle du formulaire de la déclaration de projet de travaux ainsi que sa notice d'emploi, les règles relatives, le cas échéant, à la dématérialisation des échanges entre le responsable de projet et les exploitants et les règles relatives à la précision minimale des informations accompagnant la déclaration. Il peut prévoir d'autres exceptions que celles mentionnées au I du présent article, lorsque les travaux qui en bénéficient sont sans incidence sur les réseaux à proximité desquels ils sont effectués.",
  "nota": "Conformément à l’article 7 du décret n° 2024-1022 du 13 novembre 2024 (NOR : TECP2409386D), ces dispositions entrent en vigueur le 1er janvier 2025."
 },
 {
  "ref": "R. 554-22",
  "code": "Code de l'environnement",
  "id": "LEGIARTI000050497683",
  "depuis": "2025-01-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000050497683/2025-01-01",
  "texte": "I. – Les exploitants sont tenus de répondre, sous leur responsabilité, dans le délai de neuf jours, jours fériés non compris, après la date de réception de la déclaration de projet de travaux dûment remplie. Ce délai est porté à quinze jours, jours fériés non compris, lorsque la déclaration est adressée sous forme non dématérialisée. La réponse, sous forme d'un récépissé, est adressée au déclarant. Elle lui apporte toutes informations utiles pour que les travaux soient exécutés dans les meilleures conditions de sécurité, notamment celles relatives à la localisation des ouvrages existants considérés et celles relatives aux précautions spécifiques à prendre selon la nature des opérations prévues et selon la nature, les caractéristiques et la configuration de ces ouvrages. Elle signale le cas échéant les dispositifs importants pour la sécurité qui sont situés dans l'emprise des travaux.\nLorsque la déclaration concerne un ouvrage mentionné au II de l'article R. 554-2, l'exploitant peut signaler dans le récépissé que cet ouvrage présente une criticité particulière, en raison de la probabilité d'occurrence de dommages susceptibles d'affecter l'ouvrage et de la gravité des conséquences que pourraient engendrer de tels dommages, justifiant que cet ouvrage soit assimilé à un réseau sensible pour la sécurité pour l'application du présent chapitre. La criticité peut être liée aux missions de service public que l'ouvrage permet de remplir. Les dispositions particulières aux réseaux sensibles pour la sécurité au sens de l'article R. 554-2 prévues au I de l'article R. 554-7 et à l'article R. 554-30 s'appliquent alors à cet ouvrage dans le cadre du projet de travaux concerné.\nL'exploitant d'un ouvrage empruntant un fourreau hébergeant des ouvrages de même catégorie, au sens de l'article R. 554-2, peut indiquer, dans sa réponse, que les données sur la localisation de son ouvrage figurent dans le récépissé transmis par l'exploitant propriétaire du fourreau, ou désigné par son propriétaire pour en assurer la gestion, à condition qu'une convention ait été préalablement signée entre les deux exploitants. Cette convention définit les conditions dans lesquelles l'exploitant propriétaire du fourreau, ou désigné par son propriétaire pour en assurer la gestion, se substitue à l'exploitant de l'ouvrage pour la transmission des données de localisation.\nPour l'application des dispositions du présent chapitre, la réponse fournie par l'exploitant propriétaire du fourreau ou désigné par son propriétaire pour en assurer la gestion est réputée avoir été transmise par l'exploitant de l'ouvrage et satisfaire aux obligations de transmission des données cartographiques de localisation de l'exploitant de l'ouvrage empruntant le fourreau.\nSi les informations contenues dans la déclaration ne permettent pas à l'exploitant de l'ouvrage d'apporter une réponse satisfaisante, celui-ci indique au déclarant dans le délai maximal indiqué au I du présent article les compléments qui doivent être fournis. Cette demande de complément peut notamment porter sur la délimitation de la zone d'emprise des travaux affectant le sol.\nSi l'exploitant effectue des mesures de localisation de ses ouvrages afin de respecter les règles relatives à la précision minimale mentionnées au VI, celui-ci dispose d'un délai complémentaire de quinze jours, jours fériés non compris, pour la fourniture au déclarant des éléments relatifs à la localisation de l'ouvrage conformes à ces critères. Il en informe le déclarant dans le délai maximal indiqué au premier alinéa du présent article.\nII. – L'exploitant peut, à son initiative ou en application de l'arrêté prévu au VI du présent article, apporter tout ou partie des informations nécessaires, notamment celles relatives à la localisation de l'ouvrage, dans le cadre d'une réunion sur site. Dans ce cas, il prend contact pour la prise de rendez-vous avec le déclarant dans le délai maximal indiqué au I du présent article. Si le déclarant ne souhaite pas un rendez-vous à brève échéance, il prend l'initiative d'un nouveau contact avec l'exploitant pour la prise de rendez-vous. L'exploitant peut profiter de la réunion sur site pour effectuer sous sa responsabilité des mesures de localisation de la partie de son ouvrage située dans l'emprise du projet qui soient de nature à lever toute incertitude de localisation au sens du II de l'article R. 554-23. Il dispose alors d'un délai complémentaire de quinze jours, jours fériés non compris, pour la fourniture au déclarant des éléments relatifs à la localisation de l'ouvrage.\nIII. – L'exploitant indique en outre si une modification ou une extension de son ouvrage est envisagée dans un délai inférieur à trois mois. En cas de modification de son ouvrage non prévisible dans ce délai, il prévient le déclarant préalablement à l'exécution de la modification par un envoi complémentaire au récépissé.\nIV. – Les exploitants d'ouvrages aériens ne sont pas tenus de joindre au récépissé de déclaration les éléments relatifs à la localisation de l'ouvrage, lorsque le déclarant n'a pas demandé ces éléments dans sa déclaration.\nV. – Si le marché de travaux ou la commande des travaux n'est pas signé dans les trois mois suivant la date de la consultation du guichet unique prévue à l'article R. 554-20, le responsable du projet renouvelle sa déclaration sauf si le marché de travaux prévoit des mesures techniques et financières permettant de prendre en compte d'éventuels ouvrages supplémentaires ou modifications d'ouvrages, et si les éléments nouveaux dont le responsable de projet a connaissance ne remettent pas en cause le projet.\nVI. – Un arrêté du ministre chargé de la sécurité des réseaux de transport et de distribution fixe le modèle du formulaire du récépissé de la déclaration de projet de travaux ainsi que sa notice d'emploi, les règles relatives, le cas échéant, à la dématérialisation de l'envoi du récépissé, les règles relatives à la précision minimale des informations accompagnant le récépissé et les cas où un rendez-vous sur site à la demande de l'exploitant pour préciser la localisation de son ouvrage est obligatoire. En outre, il fixe les modalités de traitement des déclarations incomplètes et encadre les mesures financières relatives à la prise en compte des ouvrages supplémentaires ou des modifications d'ouvrages.",
  "nota": "Conformément à l’article 7 du décret n° 2024-1022 du 13 novembre 2024 (NOR : TECP2409386D), ces dispositions entrent en vigueur le 1er janvier 2025."
 },
 {
  "ref": "R. 554-23",
  "code": "Code de l'environnement",
  "id": "LEGIARTI000037522525",
  "depuis": "2020-01-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000037522525/2020-01-01",
  "texte": "I. – Le responsable du projet annexe au dossier de consultation des entreprises copie de l'ensemble des déclarations de projet de travaux qu'il a effectuées et des réponses reçues des exploitants d'ouvrages en service, ainsi que, le cas échéant, les résultats de ses propres investigations et le tracé des ouvrages concernés par l'emprise des travaux dont il est lui-même exploitant, ou situés sur un terrain dont il est propriétaire et qui seraient dispensés de la déclaration prévue à l'article R. 554-21.\nSi, à titre exceptionnel, certains des éléments prévus à l'alinéa précédent ne sont pas disponibles à la date de la consultation des entreprises, ils sont directement annexés au marché de travaux. Cette possibilité n'est tolérée que si les éléments concernés ne sont pas susceptibles de remettre en cause le projet de travaux.\nII. – Lorsque les plans fournis par un exploitant en réponse aux déclarations de projet de travaux ne respectent pas les critères de précision fixés par arrêté du ministre chargé de la sécurité des réseaux de transport et de distribution, le responsable du projet effectue des investigations complémentaires sur demande et à la charge de cet exploitant pour ce qui concerne la localisation des ouvrages ou tronçons d'ouvrages qu'il exploite. L'arrêté précité fixe en outre les échéances d'entrée en vigueur de ces dispositions et les cas de dispense de réalisation des investigations complémentaires.\nLes investigations complémentaires sont confiées à un prestataire certifié ou ayant recours à un prestataire certifié. Elles sont prévues dans un lot séparé du marché de travaux ou dans un marché séparé. Les investigations complémentaires précèdent la réalisation des travaux. Si elles nécessitent des travaux, elles sont précédées d'une déclaration conforme à l'article R. 554-25. Le résultat des investigations est ajouté aux réponses des exploitants d'ouvrages, selon le cas dans le dossier de consultation des entreprises ou dans le marché de travaux. Il est également porté, par le responsable du projet, à la connaissance des exploitants des ouvrages concernés dans le délai de quinze jours, jours fériés non compris, après la date de disponibilité du résultat des investigations.\nLorsque pour des raisons techniques les investigations complémentaires ne permettent pas d'obtenir le niveau de précision requis pour l'ensemble des ouvrages ou tronçons concernés par l'emprise des travaux, le marché de travaux en tient compte et prévoit les mesures techniques et financières permettant, lors des travaux, d'une part, soit de procéder à des opérations de localisation au démarrage des travaux, soit d'appliquer les précautions nécessaires à l'intervention à proximité des ouvrages ou tronçons d'ouvrages dans l'ensemble des zones d'incertitude situées à une distance maximale de leur localisation théorique fixée par arrêté du ministre chargé de la sécurité des réseaux de transport et de distribution, et d'autre part de prendre en compte une localisation réelle des ouvrages qui serait susceptible de remettre en cause le projet.\nIII. – Lorsque des investigations complémentaires n'ont pas à être réalisées en application du II du présent article, le responsable du projet procède à des opérations de localisation à sa propre charge lorsqu'il l'estime nécessaire. C'est notamment le cas lorsque l'incertitude sur la localisation d'un ouvrage ou tronçon d'ouvrage souterrain en service est susceptible de remettre en cause le projet de travaux ou la sécurité. Les opérations de localisation font, le cas échéant, l'objet de clauses financières spécifiques dans le marché de travaux ou sont prévues dans un lot séparé du marché de travaux ou dans un marché séparé. Si des opérations de localisation sont effectuées, leur résultat est ajouté aux réponses des exploitants d'ouvrages dans le dossier de consultation des entreprises ou dans le marché de travaux. Dans le cas contraire, l'exécutant des travaux intervient en tenant compte des conditions techniques et financières particulières prévues dans le marché permettant d'appliquer les précautions nécessaires dans les zones d'incertitude mentionnées au II du présent article. Le résultat des opérations de localisation éventuelles est transmis aux exploitants des ouvrages concernés sous réserve que ces opérations aient été effectuées dans les mêmes conditions que les investigations complémentaires prévues au II du présent article.\nIV. – L'exploitant de tout ouvrage dont un ou plusieurs tronçons souterrains présentent une précision de localisation insuffisante engage une démarche en vue d'améliorer cette précision. Dans ce cadre, il prévoit prioritairement le traitement des tronçons, y compris leurs branchements éventuels, dont l'incertitude de localisation est supérieure à 1,5 mètre.\nL'exécutant des travaux applique les précautions particulières définies par le guide technique prévu à l'article R. 554-29 aux travaux à proximité de branchements non localisés mais dotés d'un affleurant visible depuis le domaine public.\nV. – Un arrêté du ministre chargé de la sécurité des réseaux de transport et de distribution définit les critères de précision applicables aux ouvrages, les critères selon lesquels les investigations complémentaires sont effectuées, notamment dans le cas particulier des branchements, les modalités de prise en charge financière des coûts correspondants par l'exploitant concerné, les modalités de la certification, et le cas échéant d'exemption de certification ou de reconnaissance d'équivalence à cette certification, des prestataires auxquels il est fait appel pour la réalisation de ces investigations, et les modalités de prise en compte de leur résultat, par le responsable du projet, d'une part, et par l'exploitant concerné, d'autre part. Il fixe les conditions particulières d'exécution des travaux à proximité des ouvrages ou tronçons d'ouvrages dont la localisation est incertaine.",
  "nota": ""
 },
 {
  "ref": "R. 554-25",
  "code": "Code de l'environnement",
  "id": "LEGIARTI000037522519",
  "depuis": "2020-01-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000037522519/2020-01-01",
  "texte": "I. – L'exécutant des travaux adresse une déclaration d'intention de commencement de travaux à chacun des exploitants d'ouvrages en service mentionnés à l'article précédent et dont la zone d'implantation est touchée par l'emprise des travaux, à l'exception des suivants :\n– les exploitants de réseaux mentionnés au I de l'article R. 554-21 ;\n– les exploitants ayant indiqué dans leur récépissé de déclaration de projet de travaux relatif au même projet qu'ils ne sont pas concernés, à condition que ce récépissé date de moins de trois mois, et qu'aucune indication contraire n'ait été donnée dans un envoi complémentaire délivré au responsable du projet en application du III de l'article R. 554-22.\nCes exceptions ne dispensent pas de l'application des dispositions prévues à l'article R. 554-24 et aux sous-sections suivantes.\nII. – La déclaration d'intention de commencement de travaux reprend, dans le volet relatif à la déclaration de projet de travaux, exactement les mêmes informations que celles portées dans la déclaration de projet de travaux à laquelle elle se rapporte. Elle comporte l'indication aussi précise que possible de la localisation et du périmètre de l'emprise des travaux et de la nature des travaux et techniques opératoires prévus.\nIII. – Un arrêté du ministre chargé de la sécurité des réseaux de transport et de distribution fixe le modèle de la déclaration d'intention de commencement de travaux ainsi que sa notice d'emploi, les règles relatives, le cas échéant, à la dématérialisation de l'envoi de la déclaration et les règles relatives à la précision minimale des informations accompagnant la déclaration. Il prévoit, le cas échéant, les mêmes autres exceptions que celles mentionnées au III de l'article R. 554-21.\nIV. – Sous réserve du respect des dispositions de l'article R. 554-23 en cas d'incertitude sur la localisation géographique d'au moins un des ouvrages souterrains et lorsqu'il n'est matériellement pas possible d'attendre la réponse à la déclaration de projet de travaux pour émettre l'ordre d'engagement des travaux auprès de l'exécutant, la déclaration de projet de travaux et la déclaration d'intention de commencement de travaux relatives à un même projet peuvent être effectuées conjointement par le responsable de projet et l'exécutant des travaux, et à partir d'un document unique. C'est notamment le cas lorsque le responsable du projet est également exécutant des travaux ou pour les opérations unitaires dont l'emprise géographique est très limitée et dont le temps de réalisation est très court, définies par arrêté du ministre chargé de la sécurité des réseaux de transport et de distribution.",
  "nota": ""
 },
 {
  "ref": "L. 122-3",
  "code": "Code de la construction et de l’habitation",
  "id": "LEGIARTI000054142549",
  "depuis": "2026-05-28",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000054142549/2026-05-28",
  "texte": "Les travaux qui conduisent à la création, l'aménagement ou la modification d'un établissement recevant du public ne peuvent être exécutés qu'après autorisation délivrée par l'autorité administrative, qui vérifie leur conformité aux règles d'accessibilité prévues à l'article L. 161-1 et, lorsque l'effectif du public et la nature de l'établissement le justifient, leur conformité aux règles de sécurité contre l'incendie prévues aux articles L. 141-2 et L. 143-2.\nPar dérogation au premier alinéa du présent article, l'autorisation de travaux est remplacée par une déclaration de conformité des travaux aux règles d'accessibilité et de sécurité contre l'incendie qui y sont mentionnées pour les établissements de moins de 300 mètres carrés disposant d'un système d'extinction adapté au risque d'incendie ou situés dans une gare, lorsqu'ils conservent la même activité. Cette déclaration, certifiée par un tiers présentant des garanties de compétence et d'indépendance, est adressée avant le début des travaux à l'autorité administrative, qui peut s'y opposer. Les conditions d'application du présent alinéa sont précisées par décret en Conseil d'Etat.\nLa vérification de la conformité aux règles prévues à l'article L. 161-1 n'est pas exigée lorsque les travaux n'ont pas d'incidence sur l'accessibilité du cadre bâti. Il en va de même pour la vérification de la conformité aux règles prévues aux articles L. 141-2 et L. 143-2 lorsque les travaux n'ont pas d'incidence sur le niveau de sécurité contre l'incendie.\nLorsque ces travaux sont soumis à permis de construire, celui-ci tient lieu de cette autorisation dès lors que sa délivrance a fait l'objet d'un accord de la même autorité administrative. Toutefois, lorsque l'aménagement intérieur d'un établissement recevant du public ou d'une partie de celui-ci n'est pas connu lors du dépôt de la demande de permis de construire, le permis de construire indique qu'une autorisation complémentaire doit être obtenue en ce qui concerne l'aménagement intérieur du bâtiment ou de la partie de bâtiment concernée avant son ouverture au public.\nLes dispositions du présent article ne sont pas applicables lorsque les travaux font perdre la qualité d'établissement recevant du public à la totalité de l'immeuble, sauf lorsque celui-ci est situé dans un quartier prioritaire de la politique de la ville au sens de l'article 5 de la loi n° 2014-173 du 21 février 2014 de programmation pour la ville et la cohésion urbaine.",
  "nota": ""
 },
 {
  "ref": "R. 122-16",
  "code": "Code de la construction et de l’habitation",
  "id": "LEGIARTI000043818451",
  "depuis": "2021-07-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000043818451/2021-07-01",
  "texte": "Le délai d'instruction de la demande d'autorisation est de quatre mois à compter du dépôt du dossier.\nSi les dossiers joints à la demande sont incomplets, l'autorité compétente, dans le délai d'un mois à compter de la réception ou du dépôt de la demande à la mairie, adresse au demandeur une lettre recommandée avec demande d'avis de réception ou, dans le cas prévu par l'article R. 423-48 du code de l'urbanisme, un courrier électronique, indiquant, de façon exhaustive, les pièces manquantes. Si les pièces manquantes n'ont pas été transmises dans le délai fixé par l'autorité administrative ou, à défaut dans un délai d'un mois à compter de la date à laquelle la demande en a été faite au pétitionnaire, la demande d'autorisation est rejetée. Le délai d'instruction de quatre mois ne commence à courir qu'à compter de la réception de ces pièces.\nLorsque le projet fait l'objet d'une demande de permis de construire, les dispositions des articles R. 423-39 à R. 423-41 du code de l'urbanisme sont applicables. Le délai d'instruction du permis de construire ne commence à courir qu'à compter de la plus tardive des dates de réception des pièces mentionnées à l'alinéa précédent ou des pièces manquantes au dossier de demande de permis de construire, lorsque l'autorité compétente a notifié au demandeur, dans les conditions définies par l'article R. 423-38 du même code, une liste de ces pièces.\nLorsque le permis doit être délivré par un établissement public de coopération intercommunale, l'autorité compétente pour délivrer l'autorisation prévue à l'article L. 122-3 du présent code adresse au président de cet établissement copie de la lettre mentionnée au deuxième alinéa ci-dessus.",
  "nota": ""
 },
 {
  "ref": "R. 1334-14",
  "code": "Code de la santé publique",
  "id": "LEGIARTI000024140895",
  "depuis": "2012-02-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000024140895/2012-02-01",
  "texte": "I.-Les articles de la présente section s'appliquent, sauf disposition contraire, aux immeubles bâtis dont le permis de construire a été délivré avant le 1er juillet 1997, qu'ils appartiennent à des personnes privées ou publiques.\nII.-Dans cette section, on entend par les termes le propriétaire :\n1° Pour les immeubles mentionnés à l'article R. 1334-15, le ou les propriétaires de l'immeuble bâti ;\n2° Pour les parties privatives d'immeubles mentionnées à l'article R. 1334-16, le ou les propriétaires de la partie privative ;\n3° Pour les immeubles mentionnés à l'article R. 1334-17, le ou les propriétaires de l'immeuble, ou, en cas de copropriété, le syndicat des copropriétaires ;\n4° Pour les immeubles mentionnés à l'article R. 1334-18, le ou les propriétaires de l'immeuble, ou le syndicat des copropriétaires en cas de copropriété.\nIII.-A défaut que le ou les propriétaires mentionnés au 4° du II du présent article aient pu être identifiés, les obligations leur incombant en application des dispositions de la présente section sont à la charge du ou des exploitants de l'immeuble.\nIV.-Les listes A, B et C de matériaux et produits susceptibles de contenir de l'amiante, mentionnées dans la présente section, sont détaillées à l'annexe 13-9 du présent code.",
  "nota": ""
 },
 {
  "ref": "R. 421-17",
  "code": "Code de l’urbanisme",
  "id": "LEGIARTI000053561259",
  "depuis": "2026-02-22",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000053561259/2026-02-22",
  "texte": "Doivent être précédés d'une déclaration préalable lorsqu'ils ne sont pas soumis à permis de construire en application des articles R*421-14 à *R. 421-16 les travaux exécutés sur des constructions existantes, à l'exception des travaux d'entretien ou de réparations ordinaires, et les changements de destination des constructions existantes suivants :\na) Les travaux ayant pour effet de modifier l'aspect extérieur d'un bâtiment existant, à l'exception des travaux de ravalement et des travaux mentionnés aux quatrième, sixième et septième alinéas de l'article R*. 421-13 ;\nb) Les changements de destination d'un bâtiment existant entre les différentes destinations définies à l'article R. 151-27; pour l'application du présent alinéa, les locaux accessoires d'un bâtiment sont réputés avoir la même destination que le local principal et le contrôle des changements de destination ne porte pas sur les changements entre sous-destinations d'une même destination prévues à l'article R. 151-28 ;\nc) Les travaux susceptibles de modifier l'état des éléments d'architecture et de décoration, immeubles par nature ou effets mobiliers attachés à perpétuelle demeure, au sens des articles 524 et 525 du code civil, lorsque ces éléments, situés à l'extérieur ou à l'intérieur d'un immeuble, sont protégés par un plan de sauvegarde et de mise en valeur et, pendant la phase de mise à l'étude de ce plan, les travaux susceptibles de modifier l'état des parties intérieures du bâti situé à l'intérieur du périmètre d'étude de ce plan ;\nd) Les travaux exécutés sur des constructions existantes ayant pour effet de modifier ou de supprimer un élément que le plan local d'urbanisme ou un document d'urbanisme en tenant lieu a identifié, en application de l'article L. 151-19 ou de l'article L. 151-23, comme présentant un intérêt d'ordre culturel, historique, architectural ou écologique ;\ne) Les travaux exécutés sur des constructions existantes ayant pour effet, lorsque ces constructions sont situées sur un territoire non couvert par un plan local d'urbanisme ou par un document d'urbanisme en tenant lieu, de modifier ou de supprimer un élément identifié comme présentant un intérêt patrimonial, paysager ou écologique, en application de l'article L. 111-22, par une délibération du conseil municipal, prise après l'accomplissement de l'enquête publique prévue à ce même article ;\nf) Les travaux qui ont pour effet la création soit d'une emprise au sol, soit d'une surface de plancher supérieure à cinq mètres carrés et qui répondent aux critères cumulatifs suivants :\n– une emprise au sol créée inférieure ou égale à vingt mètres carrés ;\n– une surface de plancher créée inférieure ou égale à vingt mètres carrés.\nCes seuils sont portés à quarante mètres carrés pour les projets situés en zone urbaine d'un plan local d'urbanisme ou d'un document d'urbanisme en tenant lieu, à l'exclusion de ceux impliquant la création d'au moins vingt mètres carrés et d'au plus quarante mètres carrés de surface de plancher ou d'emprise au sol lorsque cette création conduit au dépassement de l'un des seuils fixés à l'article R*431-2 du présent code.\ng) La transformation de plus de cinq mètres carrés de surface close et couverte non comprise dans la surface de plancher de la construction en un local constituant de la surface de plancher.",
  "nota": "Conformément au 3° de l'article 16 du décret n° 2026-117 du 20 février 2026, ces dispositions, dans leur rédaction issue du 2° de l'article 16 du décret précité, s'appliquent aux travaux engagés à compter du mois suivant la date de publication dudit décret, à savoir mars 2026."
 },
 {
  "ref": "R. 423-23",
  "code": "Code de l’urbanisme",
  "id": "LEGIARTI000006819920",
  "depuis": "2007-10-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000006819920/2007-10-01",
  "texte": "Le délai d'instruction de droit commun est de :\na) Un mois pour les déclarations préalables ;\nb) Deux mois pour les demandes de permis de démolir et pour les demandes de permis de construire portant sur une maison individuelle, au sens du titre III du livre II du code de la construction et de l'habitation, ou ses annexes ;\nc) Trois mois pour les autres demandes de permis de construire et pour les demandes de permis d'aménager.",
  "nota": ""
 },
 {
  "ref": "R. 423-24",
  "code": "Code de l’urbanisme",
  "id": "LEGIARTI000055251185",
  "depuis": "2026-12-14",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000055251185/2026-12-14",
  "texte": "Le délai d'instruction de droit commun prévu par l'article R. 423-23 est majoré d'un mois :\na) Lorsque le projet est soumis, dans les conditions mentionnées au chapitre V, à un régime d'autorisation ou à des prescriptions prévus par d'autres législations ou réglementations que le code de l'urbanisme ;\nb) Lorsque la décision nécessite une dérogation en application des 1° et 3° des articles L. 152-4, L. 152-5-1, L. 152-5-2, L. 152-6, L. 152-6-1, L. 152-6-2, L. 152-6-4, L. 152-6-5, L. 152-6-7, L. 152-6-8 et L. 152-6-9 ;\nc) Lorsque le projet est situé dans le périmètre d'un site patrimonial remarquable ou dans les abords des monuments historiques ;\nd) Lorsque le projet doit être soumis à l'avis de la commission départementale de la préservation des espaces naturels, agricoles et forestiers prévu par l'article L. 112-1-1 du code rural et de la pêche maritime ;\ne) Lorsque le projet est soumis à participation du public hors procédures particulières en application de l'article L. 123-19-2 du code de l'environnement ;\nf) Lorsque le projet est soumis à participation du public en application de l'article R. 423-58-1 ;\ng) Lorsque le projet porte sur une construction soumise à l'obligation de démolition et de remise en état dans les conditions prévues au I de l'article L. 121-22-5.",
  "nota": "Conformément à l'article 16 du décret n° 2026-1171 du 11 décembre 2026, ces dispositions, dans leur rédaction issue du décret précité, s'appliquent aux demandes d'autorisation d'urbanisme déposées à compter du premier jour du deuxième mois suivant la publication dudit décret, à savoir le 1er février 2027."
 },
 {
  "ref": "R. 423-28",
  "code": "Code de l’urbanisme",
  "id": "LEGIARTI000043841115",
  "depuis": "2021-07-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000043841115/2021-07-01",
  "texte": "Le délai d'instruction prévu par le b et le c de l'article R. * 423-23 est porté à :\na) Cinq mois lorsqu'un permis porte sur un immeuble inscrit au titre des monuments historiques et, le cas échéant, lorsqu'il y a lieu d'instruire une dérogation en application du 2° de l'article L. 152-4 du code de l'urbanisme ;\nb) Cinq mois lorsqu'un permis de construire porte sur des travaux relatifs à un établissement recevant du public et soumis à l'autorisation prévue à l'article L. 122-3 du code de la construction et de l'habitation ou sur des travaux relatifs à un immeuble de grande hauteur et soumis à l'autorisation prévue à l'article L. 122-1 du même code.",
  "nota": ""
 },
 {
  "ref": "L. 241-1",
  "code": "Code des assurances",
  "id": "LEGIARTI000031010281",
  "depuis": "2015-08-08",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000031010281/2015-08-08",
  "texte": "Toute personne physique ou morale, dont la responsabilité décennale peut être engagée sur le fondement de la présomption établie par les articles 1792 et suivants du code civil, doit être couverte par une assurance.\nA l'ouverture de tout chantier, elle doit justifier qu'elle a souscrit un contrat d'assurance la couvrant pour cette responsabilité. Tout candidat à l'obtention d'un marché public doit être en mesure de justifier qu'il a souscrit un contrat d'assurance le couvrant pour cette responsabilité.\nTout contrat d'assurance souscrit en vertu du présent article est, nonobstant toute stipulation contraire, réputé comporter une clause assurant le maintien de la garantie pour la durée de la responsabilité décennale pesant sur la personne assujettie à l'obligation d'assurance.",
  "nota": ""
 },
 {
  "ref": "L. 242-1",
  "code": "Code des assurances",
  "id": "LEGIARTI000019265425",
  "depuis": "2008-07-30",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000019265425/2008-07-30",
  "texte": "Toute personne physique ou morale qui, agissant en qualité de propriétaire de l'ouvrage, de vendeur ou de mandataire du propriétaire de l'ouvrage, fait réaliser des travaux de construction, doit souscrire avant l'ouverture du chantier, pour son compte ou pour celui des propriétaires successifs, une assurance garantissant, en dehors de toute recherche des responsabilités, le paiement de la totalité des travaux de réparation des dommages de la nature de ceux dont sont responsables les constructeurs au sens de l'article 1792-1, les fabricants et importateurs ou le contrôleur technique sur le fondement de l'article 1792 du code civil.\nToutefois, l'obligation prévue au premier alinéa ci-dessus ne s'applique ni aux personnes morales de droit public, ni aux personnes morales assurant la maîtrise d'ouvrage dans le cadre d'un contrat de partenariat conclu en application de l'article 1er de l'ordonnance n° 2004-559 du 17 juin 2004 sur les contrats de partenariat, ni aux personnes morales exerçant une activité dont l'importance dépasse les seuils mentionnés au dernier alinéa de l'article L. 111-6, lorsque ces personnes font réaliser pour leur compte des travaux de construction pour un usage autre que l'habitation.\nL'assureur a un délai maximal de soixante jours, courant à compter de la réception de la déclaration du sinistre, pour notifier à l'assuré sa décision quant au principe de la mise en jeu des garanties prévues au contrat.\nLorsqu'il accepte la mise en jeu des garanties prévues au contrat, l'assureur présente, dans un délai maximal de quatre-vingt-dix jours, courant à compter de la réception de la déclaration du sinistre, une offre d'indemnité, revêtant le cas échéant un caractère provisionnel et destinée au paiement des travaux de réparation des dommages. En cas d'acceptation, par l'assuré, de l'offre qui lui a été faite, le règlement de l'indemnité par l'assureur intervient dans un délai de quinze jours.\nLorsque l'assureur ne respecte pas l'un des délais prévus aux deux alinéas ci-dessus ou propose une offre d'indemnité manifestement insuffisante, l'assuré peut, après l'avoir notifié à l'assureur, engager les dépenses nécessaires à la réparation des dommages.L'indemnité versée par l'assureur est alors majorée de plein droit d'un intérêt égal au double du taux de l'intérêt légal.\nDans les cas de difficultés exceptionnelles dues à la nature ou à l'importance du sinistre, l'assureur peut, en même temps qu'il notifie son accord sur le principe de la mise en jeu de la garantie, proposer à l'assuré la fixation d'un délai supplémentaire pour l'établissement de son offre d'indemnité. La proposition doit se fonder exclusivement sur des considérations d'ordre technique et être motivée.\nLe délai supplémentaire prévu à l'alinéa qui précède est subordonné à l'acceptation expresse de l'assuré et ne peut excéder cent trente-cinq jours.\nL'assurance mentionnée au premier alinéa du présent article prend effet après l'expiration du délai de garantie de parfait achèvement visé à l'article 1792-6 du code civil. Toutefois, elle garantit le paiement des réparations nécessaires lorsque :\nAvant la réception, après mise en demeure restée infructueuse, le contrat de louage d'ouvrage conclu avec l'entrepreneur est résilié pour inexécution, par celui-ci, de ses obligations ;\nAprès la réception, après mise en demeure restée infructueuse, l'entrepreneur n'a pas exécuté ses obligations.\nToute entreprise d'assurance agréée dans les conditions fixées par l'article L. 321-1, même si elle ne gère pas les risques régis par les articles L. 241-1 et L. 241-2 ci-dessus, est habilitée à prendre en charge les risques prévus au présent article.",
  "nota": ""
 },
 {
  "ref": "L. 311-1",
  "code": "Code des relations entre le public et l’administration",
  "id": "LEGIARTI000033218946",
  "depuis": "2016-10-09",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000033218946/2016-10-09",
  "texte": "Sous réserve des dispositions des articles L. 311-5 et L. 311-6, les administrations mentionnées à l'article L. 300-2 sont tenues de publier en ligne ou de communiquer les documents administratifs qu'elles détiennent aux personnes qui en font la demande, dans les conditions prévues par le présent livre.",
  "nota": ""
 },
 {
  "ref": "L. 311-2",
  "code": "Code des relations entre le public et l’administration",
  "id": "LEGIARTI000031367700",
  "depuis": "2016-01-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000031367700/2016-01-01",
  "texte": "Le droit à communication ne s'applique qu'à des documents achevés.\nLe droit à communication ne concerne pas les documents préparatoires à une décision administrative tant qu'elle est en cours d'élaboration. Cependant, les avis, prévus par les textes législatifs ou réglementaires, au vu desquels est prise une décision rendue sur une demande tendant à bénéficier d'une décision individuelle créatrice de droits, sont communicables à l'auteur de cette demande dès leur envoi à l'autorité compétente pour statuer sur la demande. Lorsque les motifs de l'avis n'y figurent pas, ceux-ci doivent être également communiqués au demandeur en cas d'avis défavorable.\nPar dérogation aux dispositions de l'alinéa précédent, les avis qui se prononcent sur les mérites comparés de deux ou plusieurs demandes dont l'administration a été saisie ne sont pas communicables tant que la décision administrative qu'ils préparent n'a pas été prise.\nLe droit à communication ne s'exerce plus lorsque les documents font l'objet d'une diffusion publique.\nLe dépôt aux archives publiques des documents administratifs communicables aux termes du présent chapitre ne fait pas obstacle au droit à communication à tout moment desdits documents.\nLorsqu'une administration mentionnée à l'article L. 300-2 est saisie d'une demande de communication portant sur un document administratif qu'elle ne détient pas mais qui est détenu par une autre administration mentionnée au même article, elle la transmet à cette dernière et en avise l'intéressé.\nLorsqu'une administration mentionnée à l'article L. 300-2, ou la Commission d'accès aux documents administratifs, est saisie d'une demande de communication d'un document administratif susceptible de relever de plusieurs des régimes d'accès mentionnés aux articles L. 342-1 et L. 342-2, il lui appartient de l'examiner d'office au regard de l'ensemble de ces régimes, à l'exception du régime organisé par l'article L. 213-3 du code du patrimoine.\nL'administration n'est pas tenue de donner suite aux demandes abusives, en particulier par leur nombre ou leur caractère répétitif ou systématique.",
  "nota": ""
 },
 {
  "ref": "L. 311-6",
  "code": "Code des relations entre le public et l’administration",
  "id": "LEGIARTI000037269056",
  "depuis": "2018-08-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000037269056/2018-08-01",
  "texte": "Ne sont communicables qu'à l'intéressé les documents administratifs :\n1° Dont la communication porterait atteinte à la protection de la vie privée, au secret médical et au secret des affaires, lequel comprend le secret des procédés, des informations économiques et financières et des stratégies commerciales ou industrielles et est apprécié en tenant compte, le cas échéant, du fait que la mission de service public de l'administration mentionnée au premier alinéa de l'article L. 300-2 est soumise à la concurrence ;\n2° Portant une appréciation ou un jugement de valeur sur une personne physique, nommément désignée ou facilement identifiable ;\n3° Faisant apparaître le comportement d'une personne, dès lors que la divulgation de ce comportement pourrait lui porter préjudice.\nLes informations à caractère médical sont communiquées à l'intéressé, selon son choix, directement ou par l'intermédiaire d'un médecin qu'il désigne à cet effet, dans le respect des dispositions de l'article L. 1111-7 du code de la santé publique.",
  "nota": ""
 },
 {
  "ref": "L. 342-1",
  "code": "Code des relations entre le public et l’administration",
  "id": "LEGIARTI000045213381",
  "depuis": "2022-02-23",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000045213381/2022-02-23",
  "texte": "La Commission d'accès aux documents administratifs émet des avis lorsqu'elle est saisie par une personne à qui est opposé un refus de communication ou un refus de publication d'un document administratif en application du titre Ier, un refus de consultation ou de communication des documents d'archives publiques, à l'exception des documents mentionnés au c de l'article L. 211-4 du code du patrimoine et des actes et documents produits ou reçus par les assemblées parlementaires, ou une décision défavorable en matière de réutilisation d'informations publiques.\nPar dérogation au premier alinéa du présent article, lorsqu'une saisine relève d'une série de demandes ayant le même objet, adressées par le même demandeur à différentes administrations mentionnées au premier alinéa de l'article L. 300-2, la commission ne peut être saisie que d'un refus de communication opposé au demandeur et n'émet qu'un avis.\nIl appartient au demandeur d'identifier auprès de la commission au moment de la saisine l'ensemble des demandes relevant d'une même série et d'informer les administrations concernées par la série de demandes de la saisine de la commission.\nUn décret en Conseil d'Etat définit les conditions de mise en œuvre des deuxième et troisième alinéas du présent article.\nLa saisine pour avis de la commission est un préalable obligatoire à l'exercice d'un recours contentieux.",
  "nota": ""
 },
 {
  "ref": "R. 311-12",
  "code": "Code des relations entre le public et l’administration",
  "id": "LEGIARTI000031370407",
  "depuis": "2016-01-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000031370407/2016-01-01",
  "texte": "Le silence gardé par l'administration, saisie d'une demande de communication de documents en application de l'article L. 311-1, vaut décision de refus.",
  "nota": ""
 },
 {
  "ref": "R. 311-13",
  "code": "Code des relations entre le public et l’administration",
  "id": "LEGIARTI000031370409",
  "depuis": "2016-01-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000031370409/2016-01-01",
  "texte": "Le délai au terme duquel intervient la décision mentionnée à l'article R. * 311-12 est d'un mois à compter de la réception de la demande par l'administration compétente.",
  "nota": ""
 },
 {
  "ref": "R. 343-1",
  "code": "Code des relations entre le public et l’administration",
  "id": "LEGIARTI000031370507",
  "depuis": "2016-01-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000031370507/2016-01-01",
  "texte": "L'intéressé dispose d'un délai de deux mois à compter de la notification du refus ou de l'expiration du délai prévu à l'article R. 311-13 pour saisir la Commission d'accès aux documents administratifs.\nLa commission est saisie par lettre, télécopie ou voie électronique. La saisine précise son objet et, le cas échéant, les dispositions sur lesquelles elle se fonde. Elle indique, lorsque le demandeur est une personne physique, ses nom, prénoms et domicile et, lorsqu'il s'agit d'une personne morale, sa forme, sa dénomination, son siège social et les nom et prénoms de la personne ayant qualité pour la représenter. Elle est accompagnée d'une copie, selon le cas, de la décision de refus ou de la demande restée sans réponse. La commission enregistre la demande lorsque celle-ci comporte l'ensemble de ces éléments après avoir, le cas échéant, invité le demandeur à la compléter. Elle en accuse alors réception sans délai.\nLa commission transmet les demandes d'avis à l'administration mise en cause.",
  "nota": ""
 },
 {
  "ref": "L. 621-27",
  "code": "Code du patrimoine",
  "id": "LEGIARTI000032860400",
  "depuis": "2016-07-09",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000032860400/2016-07-09",
  "texte": "L'inscription au titre des monuments historiques est notifiée aux propriétaires et entraînera pour eux l'obligation de ne procéder à aucune modification de l'immeuble ou partie de l'immeuble inscrit, sans avoir, quatre mois auparavant, avisé l'autorité administrative de leur intention et indiqué les travaux qu'ils se proposent de réaliser.\nLorsque les constructions ou les travaux envisagés sur les immeubles inscrits au titre des monuments historiques sont soumis à permis de construire, à permis de démolir, à permis d'aménager ou à déclaration préalable, la décision accordant le permis ou la décision de non-opposition ne peut intervenir sans l'accord de l'autorité administrative chargée des monuments historiques.\nLes effets mobiliers attachés à perpétuelle demeure, au sens des articles 524 et 525 du code civil, à un immeuble inscrit ou à une partie d'immeuble inscrite au titre des monuments historiques ne peuvent en être détachés sans autorisation de l'autorité administrative.\nLes autres travaux envisagés sur les immeubles inscrits au titre des monuments historiques ne peuvent être entrepris sans la déclaration prévue au premier alinéa. L'autorité administrative ne peut s'opposer à ces travaux qu'en engageant la procédure de classement au titre des monuments historiques prévue par le présent titre.\nLes travaux sur les immeubles inscrits sont exécutés sous le contrôle scientifique et technique des services de l'Etat chargés des monuments historiques.",
  "nota": "L'article 41 de l'ordonnance n° 2005-1527 énonce : \" La présente ordonnance entrera en vigueur à des dates fixées par décret en Conseil d'Etat et au plus tard le 1er juillet 2007. \"\nLe décret n° 2007-18 du 5 janvier 2007, en son article 26 fixe cette date au 1er juillet 2007, sous les réserves énoncées dans ce même article 26.\nEn dernier lieu, l'article 72 de la loi n° 2007-209 du 19 février 2007 reporte la date limite d'entrée en vigueur de l'ordonnance au 1er octobre 2007."
 },
 {
  "ref": "L. 621-30",
  "code": "Code du patrimoine",
  "id": "LEGIARTI000032860394",
  "depuis": "2016-07-09",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000032860394/2016-07-09",
  "texte": "I. – Les immeubles ou ensembles d'immeubles qui forment avec un monument historique un ensemble cohérent ou qui sont susceptibles de contribuer à sa conservation ou à sa mise en valeur sont protégés au titre des abords.\nLa protection au titre des abords a le caractère de servitude d'utilité publique affectant l'utilisation des sols dans un but de protection, de conservation et de mise en valeur du patrimoine culturel.\nII. – La protection au titre des abords s'applique à tout immeuble, bâti ou non bâti, situé dans un périmètre délimité par l'autorité administrative dans les conditions fixées à l'article L. 621-31. Ce périmètre peut être commun à plusieurs monuments historiques.\nEn l'absence de périmètre délimité, la protection au titre des abords s'applique à tout immeuble, bâti ou non bâti, visible du monument historique ou visible en même temps que lui et situé à moins de cinq cents mètres de celui-ci.\nLa protection au titre des abords s'applique à toute partie non protégée au titre des monuments historiques d'un immeuble partiellement protégé.\nLa protection au titre des abords n'est pas applicable aux immeubles ou parties d'immeubles protégés au titre des monuments historiques ou situés dans le périmètre d'un site patrimonial remarquable classé en application des articles L. 631-1 et L. 631-2.\nLes servitudes d'utilité publique instituées en application de l'article L. 341-1 du code de l'environnement ne sont pas applicables aux immeubles protégés au titre des abords.",
  "nota": ""
 },
 {
  "ref": "L. 621-32",
  "code": "Code du patrimoine",
  "id": "LEGIARTI000037667575",
  "depuis": "2018-11-25",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000037667575/2018-11-25",
  "texte": "Les travaux susceptibles de modifier l'aspect extérieur d'un immeuble, bâti ou non bâti, protégé au titre des abords sont soumis à une autorisation préalable.\nL'autorisation peut être refusée ou assortie de prescriptions lorsque les travaux sont susceptibles de porter atteinte à la conservation ou à la mise en valeur d'un monument historique ou des abords.\nLorsqu'elle porte sur des travaux soumis à formalité au titre du code de l'urbanisme ou au titre du code de l'environnement, l'autorisation prévue au présent article est délivrée dans les conditions et selon les modalités de recours prévues aux articles L. 632-2 et L. 632-2-1.",
  "nota": "Conformément au VI de l’article 56 de la loi n°2018-1021 du 23 novembre 2018, les dispositions s'appliquent aux demandes d'autorisation prévues aux articles L. 621-32, L. 632-1 et L. 632-2 du code du patrimoine ainsi qu'aux demandes pour lesquelles cette autorisation est requise qui sont déposées à compter du lendemain de la publication de la présente loi."
 },
 {
  "ref": "L. 621-9",
  "code": "Code du patrimoine",
  "id": "LEGIARTI000032860407",
  "depuis": "2016-07-09",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000032860407/2016-07-09",
  "texte": "L'immeuble classé au titre des monuments historiques ne peut être détruit ou déplacé, même en partie, ni être l'objet d'un travail de restauration, de réparation ou de modification quelconque, sans autorisation de l'autorité administrative.\nLes effets mobiliers attachés à perpétuelle demeure, au sens des articles 524 et 525 du code civil, à un immeuble classé ou à une partie d'immeuble classée au titre des monuments historiques ne peuvent en être détachés sans autorisation de l'autorité administrative.\nLes travaux autorisés en application du premier alinéa s'exécutent sous le contrôle scientifique et technique des services de l'Etat chargés des monuments historiques.\nUn décret en Conseil d'Etat précise les catégories de professionnels auxquels le propriétaire ou l'affectataire d'un immeuble classé au titre des monuments historiques est tenu de confier la maîtrise d'œuvre des travaux.",
  "nota": ""
 },
 {
  "ref": "L. 632-1",
  "code": "Code du patrimoine",
  "id": "LEGIARTI000032858258",
  "depuis": "2016-07-09",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000032858258/2016-07-09",
  "texte": "Dans le périmètre d'un site patrimonial remarquable, sont soumis à une autorisation préalable les travaux susceptibles de modifier l'état des parties extérieures des immeubles bâtis, y compris du second œuvre, ou des immeubles non bâtis.\nSont également soumis à une autorisation préalable les travaux susceptibles de modifier l'état des éléments d'architecture et de décoration, immeubles par nature ou effets mobiliers attachés à perpétuelle demeure, au sens des articles 524 et 525 du code civil, lorsque ces éléments, situés à l'extérieur ou à l'intérieur d'un immeuble, sont protégés par le plan de sauvegarde et de mise en valeur. Pendant la phase de mise à l'étude du plan de sauvegarde et de mise en valeur, sont soumis à une autorisation préalable les travaux susceptibles de modifier l'état des parties intérieures du bâti.\nL'autorisation peut être refusée ou assortie de prescriptions lorsque les travaux sont susceptibles de porter atteinte à la conservation ou à la mise en valeur du site patrimonial remarquable.",
  "nota": ""
 },
 {
  "ref": "L. 632-2",
  "code": "Code du patrimoine",
  "id": "LEGIARTI000047303113",
  "depuis": "2023-03-12",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000047303113/2023-03-12",
  "texte": "I. – L'autorisation prévue à l'article L. 632-1 est, sous réserve de l'article L. 632-2-1, subordonnée à l'accord de l'architecte des Bâtiments de France, le cas échéant assorti de prescriptions motivées. A ce titre, ce dernier s'assure du respect de l'intérêt public attaché au patrimoine, à l'architecture, au paysage naturel ou urbain, à la qualité des constructions et à leur insertion harmonieuse dans le milieu environnant. Il s'assure, le cas échéant, du respect des règles du plan de sauvegarde et de mise en valeur ou du plan de valorisation de l'architecture et du patrimoine. Il tient compte des objectifs nationaux de développement de l'exploitation des énergies renouvelables et de rénovation énergétique des bâtiments définis à l'article L. 100-4 du code de l'énergie. Tout avis défavorable de l'architecte des Bâtiments de France rendu dans le cadre de la procédure prévue au présent alinéa comporte une mention informative sur les possibilités de recours à son encontre et sur les modalités de ce recours.\nLe permis de construire, le permis de démolir, le permis d'aménager, l'absence d'opposition à déclaration préalable, l'autorisation environnementale prévue à l'article L. 181-1 du code de l'environnement ou l'autorisation prévue au titre des sites classés en application de l'article L. 341-10 du même code tient lieu de l'autorisation prévue à l'article L. 632-1 du présent code si l'architecte des Bâtiments de France a donné son accord, dans les conditions prévues au premier alinéa du présent I.\nEn cas de silence de l'architecte des Bâtiments de France, cet accord est réputé donné.\nL'autorité compétente pour délivrer l'autorisation peut proposer un projet de décision à l'architecte des Bâtiments de France. Celui-ci émet un avis consultatif sur le projet de décision et peut proposer des modifications, le cas échéant après étude conjointe du dossier.\nL'autorisation délivrée énonce, le cas échéant, les prescriptions motivées auxquelles le demandeur doit se conformer.\nII. – En cas de désaccord avec l'architecte des Bâtiments de France, l'autorité compétente pour délivrer l'autorisation transmet le dossier accompagné de son projet de décision à l'autorité administrative, qui statue après avis de la commission régionale du patrimoine et de l'architecture. En cas de silence, l'autorité administrative est réputée avoir approuvé ce projet de décision. La décision explicite de l'autorité administrative est mise à la disposition du public. En cas de décision tacite, l'autorisation délivrée par l'autorité compétente en fait mention.\nIII. – Un recours peut être exercé par le demandeur à l'occasion du refus d'autorisation de travaux. Il est alors adressé à l'autorité administrative, qui statue. Dans le cadre de ce recours, le demandeur peut faire appel à un médiateur désigné par le président de la commission régionale du patrimoine et de l'architecture parmi les membres de cette commission titulaires d'un mandat électif. Dans ce cas, l'autorité administrative statue après avis de ce médiateur. En cas de silence, l'autorité administrative est réputée avoir confirmé la décision de l'autorité compétente pour délivrer l'autorisation.\nIV. – Un décret en Conseil d'Etat détermine les conditions d'application du présent article.",
  "nota": ""
 },
 {
  "ref": "R. 212-14",
  "code": "Code du patrimoine",
  "id": "LEGIARTI000042982389",
  "depuis": "2021-01-02",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000042982389/2021-01-02",
  "texte": "La sélection des documents incombe à la personne chargée du contrôle scientifique et technique de l'Etat sur les archives ; toutefois, pour des catégories de documents limitativement définies, des autorisations de sélection et d'élimination peuvent être accordées par celle-ci aux services, établissements et organismes dont proviennent les documents.\nLa personne chargée du contrôle scientifique et technique de l'Etat sur les archives établit les listes des documents dont elle propose l'élimination et les soumet au visa de l'administration d'origine. Toute élimination est interdite sans ce visa.\nLes services, établissements et organismes ne peuvent s'opposer à l'élimination d'archives versées par eux dans les dépôts relevant de la personne chargée du contrôle scientifique et technique de l'Etat sur les archives qu'en raison de nécessités juridiques.\nLorsqu'il n'existe pas de nécessités juridiques justifiant le refus d'élimination, les services, établissements et organismes peuvent reprendre les archives dont l'élimination est proposée.\nCette faculté peut s'exercer dans un délai de trois mois, à l'expiration duquel la personne chargée du contrôle scientifique et technique de l'Etat sur les archives est habilitée à procéder à l'élimination.\nLorsque les services, établissements et organismes désirent éliminer les documents qu'ils jugent inutiles, ils en soumettent la liste au visa de la personne chargée du contrôle scientifique et technique de l'Etat sur les archives. Toute élimination est interdite sans ce visa.\nDans tous les cas, les documents à éliminer sont détruits sous le contrôle technique du service interministériel des archives de France de la direction générale des patrimoines et de l'architecture.",
  "nota": ""
 },
 {
  "ref": "R. 212-4",
  "code": "Code du patrimoine",
  "id": "LEGIARTI000042982422",
  "depuis": "2021-01-02",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000042982422/2021-01-02",
  "texte": "Le contrôle scientifique et technique mentionné à l'article R. 212-3 est exercé sur pièces ou sur place par :\n1° Le service interministériel des archives de France de la direction générale des patrimoines et de l'architecture dans son champ de compétences ;\n2° Les membres du service de l'inspection des patrimoines pour l'ensemble des services et organismes ;\n3° Les chefs des missions des archives et les autres personnels scientifiques et de documentation mis à disposition des services centraux de l'Etat ou des établissements publics nationaux, dans leur ressort ;\n4° Les directeurs des services départementaux d'archives et agents de l'Etat mis à disposition des collectivités territoriales dans la limite de leurs circonscriptions géographiques, sauf en ce qui concerne les services d'archives dont ils ont la direction. En cas de vacance temporaire des fonctions de directeur d'un service départemental d'archives, le contrôle scientifique et technique dans sa circonscription géographique peut être exercé par un agent de l'Etat mis à disposition d'un autre département, désigné par le ministre chargé de la culture.",
  "nota": ""
 },
 {
  "ref": "D. 8222-5",
  "code": "Code du travail",
  "id": "LEGIARTI000046078939",
  "depuis": "2023-01-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000046078939/2023-01-01",
  "texte": "La personne qui contracte, lorsqu'elle n'est pas un particulier répondant aux conditions fixées par l'article D. 8222-4, est considérée comme ayant procédé aux vérifications imposées par l'article L. 8222-1 si elle se fait remettre par son cocontractant, lors de la conclusion et tous les six mois jusqu'à la fin de son exécution :\n1° Une attestation de fourniture des déclarations sociales et de paiement des cotisations et contributions de sécurité sociale prévue à l'article L. 243-15 émanant de l'organisme de protection sociale chargé du recouvrement des cotisations et des contributions datant de moins de six mois dont elle s'assure de l'authenticité auprès de l'organisme de recouvrement des cotisations de sécurité sociale.\n2° Lorsque l'immatriculation du cocontractant au registre du commerce et des sociétés ou au Registre national des entreprises en tant qu'entreprise du secteur des métiers et de l'artisanat est obligatoire ou lorsqu'il s'agit d'une profession réglementée, l'un des documents suivants :\na) Un extrait de l'inscription au registre du commerce et des sociétés (K ou K bis) ;\nb) Un extrait d'immatriculation au Registre national des entreprises en tant qu'entreprise du secteur des métiers et de l'artisanat ;\nc) Un devis, un document publicitaire ou une correspondance professionnelle, à condition qu'y soient mentionnés le nom ou la dénomination sociale, l'adresse complète et le numéro d'immatriculation au registre du commerce et des sociétés ou au Registre national des entreprises en tant qu'entreprise du secteur des métiers et de l'artisanat ou à une liste ou un tableau d'un ordre professionnel, ou la référence de l'agrément délivré par l'autorité compétente ;\nd) L'accusé de réception électronique mentionné à l'article R. 123-6 du code de commerce, émanant du greffier du tribunal de commerce compétent ou de la chambre des métiers et de l'artisanat compétente.",
  "nota": "Conformément à l’article 18 du décret n° 2022-1015 du 19 juillet 2022, ces dispositions entrent en vigueur à compter du 1er janvier 2023."
 },
 {
  "ref": "L. 3133-1",
  "code": "Code du travail",
  "id": "LEGIARTI000033020901",
  "depuis": "2016-08-10",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000033020901/2016-08-10",
  "texte": "Les fêtes légales ci-après désignées sont des jours fériés :\n1° Le 1er janvier ;\n2° Le lundi de Pâques ;\n3° Le 1er mai ;\n4° Le 8 mai ;\n5° L'Ascension ;\n6° Le lundi de Pentecôte ;\n7° Le 14 juillet ;\n8° L'Assomption ;\n9° La Toussaint ;\n10° Le 11 novembre ;\n11° Le jour de Noël.",
  "nota": ""
 },
 {
  "ref": "L. 4412-2",
  "code": "Code du travail",
  "id": "LEGIARTI000033013763",
  "depuis": "2016-08-10",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000033013763/2016-08-10",
  "texte": "En vue de renforcer le rôle de surveillance dévolu aux agents de contrôle de l'inspection du travail, le donneur d'ordre, le maître d'ouvrage ou le propriétaire d'immeubles par nature ou par destination, d'équipements, de matériels ou d'articles y font rechercher la présence d'amiante préalablement à toute opération comportant des risques d'exposition des travailleurs à l'amiante. Cette recherche donne lieu à un document mentionnant, le cas échéant, la présence, la nature et la localisation de matériaux ou de produits contenant de l'amiante. Ce document est joint aux documents de la consultation remis aux entreprises candidates ou transmis aux entreprises envisageant de réaliser l'opération.\nLes conditions d'application ou d'exemption, selon la nature de l'opération envisagée, du présent article sont déterminées par décret en Conseil d'Etat.",
  "nota": ""
 },
 {
  "ref": "L. 4532-2",
  "code": "Code du travail",
  "id": "LEGIARTI000006903263",
  "depuis": "2008-05-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000006903263/2008-05-01",
  "texte": "Une coordination en matière de sécurité et de santé des travailleurs est organisée pour tout chantier de bâtiment ou de génie civil où sont appelés à intervenir plusieurs travailleurs indépendants ou entreprises, entreprises sous-traitantes incluses, afin de prévenir les risques résultant de leurs interventions simultanées ou successives et de prévoir, lorsqu'elle s'impose, l'utilisation des moyens communs tels que les infrastructures, les moyens logistiques et les protections collectives.",
  "nota": ""
 },
 {
  "ref": "L. 8222-1",
  "code": "Code du travail",
  "id": "LEGIARTI000024197683",
  "depuis": "2011-06-18",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000024197683/2011-06-18",
  "texte": "Toute personne vérifie lors de la conclusion d'un contrat dont l'objet porte sur une obligation d'un montant minimum en vue de l'exécution d'un travail, de la fourniture d'une prestation de services ou de l'accomplissement d'un acte de commerce, et périodiquement jusqu'à la fin de l'exécution du contrat, que son cocontractant s'acquitte :\n1° des formalités mentionnées aux articles L. 8221-3 et L. 8221-5 ;\n2° de l'une seulement des formalités mentionnées au 1°, dans le cas d'un contrat conclu par un particulier pour son usage personnel, celui de son conjoint, partenaire lié par un pacte civil de solidarité, concubin, de ses ascendants ou descendants.\nLes modalités selon lesquelles sont opérées les vérifications imposées par le présent article sont précisées par décret.",
  "nota": ""
 },
 {
  "ref": "L. 8222-1-1",
  "code": "Code du travail",
  "id": "LEGIARTI000054335512",
  "depuis": "2026-12-26",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000054335512/2026-12-26",
  "texte": "Le maître de l'ouvrage vérifie périodiquement, jusqu'à la fin de l'exécution du contrat de sous-traitance d'un montant minimal, que le sous-traitant qu'il accepte en application de l'article 3 de la loi n° 75-1334 du 31 décembre 1975 relative à la sous-traitance ou de l'article L. 2193-4 du code de la commande publique s'acquitte des formalités mentionnées aux articles L. 8221-3 et L. 8221-5 du présent code.\nLe maître de l'ouvrage est réputé avoir procédé aux vérifications mentionnées au premier alinéa du présent article lorsqu'il se fait remettre les documents dont la liste et les conditions de remise sont déterminées par décret et qu'il s'assure de leur authenticité.\nLe présent article ne s'applique pas au particulier qui contracte pour son usage personnel ou pour celui de son conjoint, du partenaire auquel il est lié par un pacte civil de solidarité, de son concubin, de ses ascendants ou de ses descendants.",
  "nota": "Conformément au III de l'article 95 de la 2026-534 du 25 juin 2026, ces dispositions, dans leur rédaction résultant du I de l'article précité, entrent en vigueur à une date fixée par décret, et au plus tard six mois après la promulgation de ladite loi."
 },
 {
  "ref": "L. 8222-2",
  "code": "Code du travail",
  "id": "LEGIARTI000054335516",
  "depuis": "2026-12-26",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000054335516/2026-12-26",
  "texte": "Toute personne qui méconnaît les dispositions de l'article L. 8222-1 ou de l'article L. 8222-1-1, ainsi que toute personne condamnée pour avoir recouru directement ou par personne interposée aux services de celui qui exerce un travail dissimulé, est tenue solidairement avec celui qui a fait l'objet d'un procès-verbal pour délit de travail dissimulé :\n1° Au paiement des impôts, taxes et cotisations obligatoires ainsi que des pénalités et majorations dus par celui-ci au Trésor ou aux organismes de protection sociale ;\n2° Le cas échéant, au remboursement des sommes correspondant au montant des aides publiques dont il a bénéficié ;\n3° Au paiement des rémunérations, indemnités et charges dues par lui à raison de l'emploi de salariés n'ayant pas fait l'objet de l'une des formalités prévues aux articles L. 1221-10, relatif à la déclaration préalable à l'embauche et L. 3243-2, relatif à la délivrance du bulletin de paie.",
  "nota": "Conformément au III de l'article 95 de la 2026-534 du 25 juin 2026, ces dispositions, dans leur rédaction résultant du I de l'article précité, entrent en vigueur à une date fixée par décret, et au plus tard six mois après la promulgation de ladite loi."
 },
 {
  "ref": "R. 4412-97",
  "code": "Code du travail",
  "id": "LEGIARTI000038322515",
  "depuis": "2019-03-31",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000038322515/2019-03-31",
  "texte": "I. - Le donneur d'ordre, le maître d'ouvrage ou le propriétaire d'immeubles par nature ou par destination, d'équipements, de matériels ou d'articles qui décide d'une opération comportant des risques d'exposition des travailleurs à l'amiante fait réaliser la recherche d'amiante mentionnée à l'article L. 4412-2 dans les conditions prévues par le présent paragraphe.\nCes risques, appréciés par la personne mentionnée à l'alinéa précédent, peuvent notamment résulter du fait que l'opération porte sur des immeubles, équipements, matériels ou articles construits ou fabriqués avant l'entrée en vigueur des dispositions du décret n° 96-1133 du 24 décembre 1996 relatif à l'interdiction de l'amiante, pris en application du code du travail et du code de la consommation ou auxquels l'interdiction prévue par ce décret n'est pas applicable.\nII. - La recherche d'amiante est assurée par un repérage préalable à l'opération, adapté à sa nature, à son périmètre et au niveau de risque qu'elle présente.\nLes conditions dans lesquelles la mission de repérage est conduite, notamment s'agissant de ses modalités techniques et des méthodes d'analyse des matériaux susceptibles de contenir de l'amiante, sont précisées par arrêtés du ministre chargé du travail et, chacun en ce qui le concerne, des ministres chargés de la santé, de la construction, des transports et de la mer, pour les domaines d'activité suivants :\n1° Immeubles bâtis ;\n2° Autres immeubles tels que terrains, ouvrages de génie civil et infrastructures de transport ;\n3° Matériels roulants ferroviaires et autres matériels roulants de transports ;\n4° Navires, bateaux, engins flottants et autres constructions flottantes ;\n5° Aéronefs ;\n6° Installations, structures ou équipements concourant à la réalisation ou la mise en œuvre d'une activité.\nIII. - Les arrêtés mentionnés au II précisent à quelles conditions les documents de traçabilité et de cartographie disponibles ou les recherches d'amiantes effectuées en application des lois et règlements ou à l'initiative des intéressés sont regardés comme satisfaisant à l'obligation de repérage.\nIV. - Dès lors qu'un repérage a été réalisé dans les conditions prévues au présent article, les opérations réalisées ultérieurement dans le même périmètre ne donnent pas lieu à un nouveau repérage sauf lorsque des circonstances de fait apparues postérieurement à celui-ci en font apparaître la nécessité ou lorsque la réglementation entrée en vigueur après sa réalisation le prescrit.",
  "nota": ""
 },
 {
  "ref": "R. 4512-7",
  "code": "Code du travail",
  "id": "LEGIARTI000018529783",
  "depuis": "2008-05-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000018529783/2008-05-01",
  "texte": "Le plan de prévention est établi par écrit et arrêté avant le commencement des travaux dans les deux cas suivants :\n1° Dès lors que l'opération à réaliser par les entreprises extérieures, y compris les entreprises sous-traitantes auxquelles elles peuvent faire appel, représente un nombre total d'heures de travail prévisible égal au moins à 400 heures sur une période inférieure ou égale à douze mois, que les travaux soient continus ou discontinus. Il en est de même dès lors qu'il apparaît, en cours d'exécution des travaux, que le nombre d'heures de travail doit atteindre 400 heures ;\n2° Quelle que soit la durée prévisible de l'opération, lorsque les travaux à accomplir sont au nombre des travaux dangereux figurant sur une liste fixée, respectivement, par arrêté du ministre chargé du travail et par arrêté du ministre chargé de l'agriculture.",
  "nota": ""
 },
 {
  "ref": "R. 8222-1",
  "code": "Code du travail",
  "id": "LEGIARTI000030422273",
  "depuis": "2015-05-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000030422273/2015-05-01",
  "texte": "Les vérifications à la charge de la personne qui conclut un contrat, prévues à l'article L. 8222-1, sont obligatoires pour toute opération d'un montant au moins égal à 5 000 euros hors taxes.",
  "nota": ""
 },
 {
  "ref": "D. 1611-35",
  "code": "Code général des collectivités territoriales",
  "id": "LEGIARTI000032820868",
  "depuis": "2016-07-02",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000032820868/2016-07-02",
  "texte": "En application de l'article L. 1611-9, l'étude d'impact pluriannuel sur les dépenses de fonctionnement est établie pour tout projet d'opération exceptionnelle d'investissement. Cette étude est jointe à la présentation du projet d'opération exceptionnelle d'investissement à l'assemblée délibérante, qui peut intervenir à l'occasion du débat d'orientation budgétaire ou du vote d'une décision budgétaire ou lors d'une demande de financement.\nL'étude d'impact pluriannuel sur les dépenses de fonctionnement est obligatoire pour tout projet d'opération d'investissement dont le montant prévisionnel total des dépenses est supérieur aux seuils suivants :\n1° Pour les communes et les établissements de coopération intercommunale dont la population est inférieure à 5 000 habitants, le seuil est fixé à 150 % des recettes réelles de fonctionnement ;\n2° Pour les communes et les établissements de coopération intercommunale dont la population est comprise entre 5 000 et 14 999 habitants, le seuil est fixé à 100 % des recettes réelles de fonctionnement ;\n3° Pour les communes et les établissements de coopération intercommunale dont la population est comprise entre 15 000 et 49 999 habitants, le seuil est fixé à 75 % des recettes réelles de fonctionnement ;\n4° Pour les communes et les établissements de coopération intercommunale dont la population est comprise entre 50 000 et 400 000 habitants, le seuil est fixé à 50 % des recettes réelles de fonctionnement ou à 50 millions d'euros ;\n5° Pour les communes et les établissements de coopération intercommunale dont la population est supérieure à 400 000 habitants, le seuil est fixé à 25 % des recettes réelles de fonctionnement ou à 100 millions d'euros ;\n6° Pour les départements, le seuil est fixé à 25 % des recettes réelles de fonctionnement ou à 100 millions d'euros ;\n7° Pour les régions, la collectivité territoriale de Guyane, la collectivité territoriale de Martinique et les collectivités locales à statut particulier au sens de l'article 72 de la Constitution, le seuil est fixé à 25 % des recettes réelles de fonctionnement ou à 200 millions d'euros.\nLes établissements publics définis aux livres IV, V, VI et VII de la cinquième partie appliquent les dispositions correspondant au seuil de la collectivité membre de l'établissement public ayant la population la plus importante.\nLa population à prendre en compte pour l'application du présent article est la population légale, telle qu'issue du dernier recensement effectué par l'Institut national de la statistique et des études économiques.\nLes recettes réelles de fonctionnement prises en compte pour le calcul du seuil s'entendent de celles de l'exercice budgétaire.",
  "nota": ""
 },
 {
  "ref": "D. 2131-5-1",
  "code": "Code général des collectivités territoriales",
  "id": "LEGIARTI000039633616",
  "depuis": "2020-01-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000039633616/2020-01-01",
  "texte": "Le seuil mentionné au 4° de l'article L. 2131-2, au 4° de l'article L. 3131-2 et au 3° de l'article L. 4141-2 est celui qui s'applique aux marchés publics de fournitures et de services passés par les pouvoirs adjudicateurs autres que les autorités publiques centrales selon l'une des procédures formalisées au sens de l'article L. 2124-1 du code de la commande publique.",
  "nota": "Conformément à l'article 2 du décret n° 2019-1375 du 17 décembre 2019, les dispositions de l'article D. 2131-5-1 du code général des collectivités territoriales qui en résultent sont applicables aux marchés pour lesquels une consultation est engagée ou un avis d'appel à la concurrence envoyé à la publication, postérieurement à la date d'entrée en vigueur du décret précité."
 },
 {
  "ref": "L. 1111-10",
  "code": "Code général des collectivités territoriales",
  "id": "LEGIARTI000049357374",
  "depuis": "2024-03-31",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000049357374/2024-03-31",
  "texte": "I.-Le département peut, à leur demande, contribuer au financement des projets dont la maîtrise d'ouvrage est assurée par les communes, leurs groupements, les établissements publics qui leur sont rattachés ou les sociétés dont ils détiennent une part du capital.\nIl peut, pour des raisons de solidarité territoriale et lorsque l'initiative privée est défaillante ou absente, contribuer au financement des opérations d'investissement en faveur des entreprises de services marchands nécessaires aux besoins de la population en milieu rural, dont la maîtrise d'ouvrage est assurée par des communes ou des établissements publics de coopération intercommunale à fiscalité propre. Il peut aussi contribuer au financement des opérations d'investissement en faveur de l'entretien et de l'aménagement de l'espace rural réalisées par les associations syndicales autorisées ou constituées d'office ou par leurs unions.\nII.-La région peut contribuer au financement des projets mentionnés aux 1°, 2°, 5° et 8° du I de l'article L. 211-7 du code de l'environnement, présentant un intérêt régional, dont la maîtrise d'ouvrage est assurée par une commune mentionnée au V de l'article L. 5210-1-1 du présent code, un établissement public de coopération intercommunale ou un syndicat mixte constitué en application de l'article L. 5711-1.\nIII.-A l'exception des collectivités territoriales et groupements de collectivités territoriales de Guadeloupe, Guyane, La Réunion, Martinique, Mayotte, Saint-Barthélemy, Saint-Martin et Saint-Pierre-et-Miquelon, toute collectivité territoriale ou tout groupement de collectivités territoriales, maître d'ouvrage d'une opération d'investissement, assure une participation minimale au financement de ce projet.\nSans préjudice de l'application de l'article 9 de la loi n° 2003-710 du 1er août 2003 d'orientation et de programmation pour la ville et la rénovation urbaine, cette participation minimale du maître d'ouvrage est de 20 % du montant total des financements apportés par des personnes publiques à ce projet.\nPour les projets d'investissement en matière de rénovation des monuments protégés au titre du code du patrimoine, cette participation minimale du maître d'ouvrage est de 20 % du montant total des financements apportés par des personnes publiques, sauf dérogation accordée par le représentant de l'Etat dans le département. Le représentant de l'Etat dans le département peut également accorder cette dérogation pour les opérations concernant le patrimoine non protégé, lorsqu'il l'estime justifié par l'urgence ou par la nécessité publique, ou lorsqu'il estime que la participation minimale est disproportionnée au vu de la capacité financière du maître d'ouvrage. Pour les projets d'investissement concernant les ponts et ouvrages d'art ainsi que ceux concernant les équipements pastoraux, pour ceux en matière de défense extérieure contre l'incendie et pour ceux concourant à la construction, à la reconstruction, à l'extension et aux réparations des centres de santé mentionnés à l'article L. 6323-1 du code de la santé publique, cette participation minimale du maître d'ouvrage peut faire l'objet de dérogations accordées par le représentant de l'Etat dans le département si son importance est disproportionnée par rapport à la capacité financière du maître d'ouvrage.\nPour les projets d'investissement destinés à réparer les dégâts causés par des calamités publiques, cette participation minimale du maître d'ouvrage peut faire l'objet de dérogations accordées par le représentant de l'Etat dans le département, au vu de l'importance des dégâts et de la capacité financière des collectivités territoriales ou groupements de collectivités territoriales intéressés.\nPour les projets d'investissement en matière d'eau potable et d'assainissement, d'élimination des déchets, de protection contre les incendies de forêts et de voirie communale qui sont réalisés par les établissements publics de coopération intercommunale à fiscalité propre de Corse ou par les communes membres d'un tel établissement lorsque les projets n'entrent pas dans le champ de compétence communautaire, cette participation minimale du maître de l'ouvrage est de 10 % du montant total des financements apportés par des personnes publiques.\nPour les projets d'investissement destinés à restaurer la biodiversité au sein d'un site Natura 2000 exclusivement terrestre, cette participation minimale du maître d'ouvrage peut faire l'objet de dérogations accordées par le représentant de l'Etat dans le département, au vu de l'importance de la dégradation des habitats et des espèces et des orientations fixées dans le document d'objectifs mentionné à l'article L. 414-2 du code de l'environnement, lorsque le représentant de l'Etat estime que la participation minimale est disproportionnée au vu de la capacité financière du maître d'ouvrage. Cette dérogation est applicable aux projets d'investissement qui sont entièrement compris sur le territoire d'une commune de moins de 3 500 habitants ou d'un groupement de collectivités territoriales de moins de 40 000 habitants qui en assure la maîtrise d'ouvrage.\nPour les opérations d'investissement financées par le fonds européen de développement régional dans le cadre d'un programme de coopération territoriale européenne, la participation minimale du maître d'ouvrage est de 15 % du montant total des financements apportés par des personnes publiques.\nPour les projets d'investissement dont la maîtrise d'ouvrage est assurée par un syndicat mixte mentionné aux articles L. 5711-1 ou L. 5721-8 du présent code, par un pôle métropolitain ou par un pôle d'équilibre territorial et rural, les concours financiers au budget du groupement versés par ses membres, y compris les contributions exceptionnelles, sont considérés, pour l'application du présent III, comme des participations du maître d'ouvrage au financement de ces projets.\nPour les projets d'investissement ayant pour objet la rénovation énergétique des bâtiments scolaires, la participation minimale du maître d'ouvrage peut être fixée par le représentant de l'Etat dans le département à 10 % du montant total des financements apportés par des personnes publiques, lorsque ce dernier estime que la participation minimale prévue au deuxième alinéa du présent III est disproportionnée au vu de la capacité financière du maître d'ouvrage.\nIV.-Par dérogation aux dispositions du présent article, les collectivités territoriales peuvent financer toute opération figurant dans les contrats de projet Etat-région ou dans les contrats de convergence et toute opération dont la maîtrise d'ouvrage relève de l'Etat, de ses établissements publics, de la société SNCF Réseau mentionnée à l'article L. 2111-9 du code des transports ou de sa filiale mentionnée au 5° du même article L. 2111-9.\nV.-Un décret en Conseil d'Etat fixe les modalités d'application du présent article.",
  "nota": ""
 },
 {
  "ref": "L. 1414-2",
  "code": "Code général des collectivités territoriales",
  "id": "LEGIARTI000037739193",
  "depuis": "2019-04-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000037739193/2019-04-01",
  "texte": "Pour les marchés publics passés selon une procédure formalisée dont la valeur estimée hors taxe prise individuellement est égale ou supérieure aux seuils européens qui figurent en annexe du code de la commande publique, à l'exception des marchés publics passés par les établissements publics sociaux ou médico-sociaux, le titulaire est choisi par une commission d'appel d'offres composée conformément aux dispositions de l'article L. 1411-5. Toutefois, pour les marchés publics passés par les offices publics de l'habitat, la commission d'appel d'offres est régie par les dispositions du code de la construction et de l'habitation applicables aux commissions d'appel d'offres des organismes privés d'habitations à loyer modéré.\nEn cas d'urgence impérieuse, le marché public peut être attribué sans réunion préalable de la commission d'appel d'offres.\nLes délibérations de la commission d'appel d'offres peuvent être organisées à distance dans les conditions de l'ordonnance n° 2014-1329 du 6 novembre 2014 relative aux délibérations à distance des instances administratives à caractère collégial.",
  "nota": "Conformément à l'article 69, IV de la loi n° 2018-1021 du 23 novembre 2018 : Le c du 1° du III est applicable aux marchés publics passés par les offices publics de l'habitat pour lesquels une consultation est engagée ou un avis d'appel à la concurrence est envoyé à la publication postérieurement à la publication de la présente loi."
 },
 {
  "ref": "L. 1611-9",
  "code": "Code général des collectivités territoriales",
  "id": "LEGIARTI000031022130",
  "depuis": "2015-08-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000031022130/2015-08-01",
  "texte": "Pour toute opération exceptionnelle d'investissement dont le montant est supérieur à un seuil fixé par décret en fonction de la catégorie et de la population de la collectivité ou de l'établissement, l'exécutif d'une collectivité territoriale ou d'un groupement de collectivités territoriales présente à son assemblée délibérante une étude relative à l'impact pluriannuel de cette opération sur les dépenses de fonctionnement.\nLa délibération du département ou de la région tendant à attribuer une subvention d'investissement à une opération décidée ou subventionnée par une collectivité territoriale ou un groupement de collectivités territoriales s'accompagne de l'étude mentionnée au premier alinéa.",
  "nota": ""
 },
 {
  "ref": "L. 1612-1",
  "code": "Code général des collectivités territoriales",
  "id": "LEGIARTI000051731740",
  "depuis": "2026-01-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000051731740/2026-01-01",
  "texte": "Dans le cas où le budget d'une collectivité territoriale n'a pas été adopté avant le 1er janvier de l'exercice auquel il s'applique, l'exécutif de la collectivité territoriale est en droit, jusqu'à l'adoption de ce budget, de mettre en recouvrement les recettes et d'engager, de liquider et de mandater les dépenses de la section de fonctionnement dans la limite de celles inscrites au budget de l'année précédente.\nIl est en droit de mandater les dépenses afférentes au remboursement en capital des annuités de la dette venant à échéance avant le vote du budget.\nEn outre, jusqu'à l'adoption du budget ou jusqu'au 15 avril, en l'absence d'adoption du budget avant cette date, l'exécutif de la collectivité territoriale peut, sur autorisation de l'organe délibérant, engager, liquider et mandater les dépenses d'investissement, dans la limite du quart des crédits ouverts au budget de l'exercice précédent, non compris les crédits afférents au remboursement de la dette.\nL'autorisation mentionnée à l'alinéa ci-dessus précise le montant et l'affectation des crédits.\nLorsque la section d'investissement ou la section de fonctionnement du budget comporte soit des autorisations de programme et des crédits de paiement, soit des autorisations d'engagement et des crédits de paiement, le maire ou le président de l'assemblée délibérante peut, jusqu'à l'adoption du budget ou jusqu'à son règlement s'il n'est pas adopté, liquider et mandater les dépenses d'investissement et les dépenses de fonctionnement correspondant aux autorisations ouvertes au cours des exercices antérieurs, dans la limite d'un montant de crédits de paiement par chapitre égal au tiers des autorisations ouvertes au cours de l'exercice précédent.\nLes crédits correspondants, visés aux alinéas ci-dessus, sont inscrits au budget lors de son adoption. Le comptable est en droit de payer les mandats et recouvrer les titres de recettes émis dans les conditions ci-dessus.",
  "nota": "Conformément à l'article 12 de l'ordonnance n° 2025-526 du 12 juin 2025, les dispositions de ladite ordonnance s'appliquent à compter de l'exercice budgétaire 2026."
 },
 {
  "ref": "L. 1615-1",
  "code": "Code général des collectivités territoriales",
  "id": "LEGIARTI000053547396",
  "depuis": "2026-02-21",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000053547396/2026-02-21",
  "texte": "I.-Les attributions ouvertes chaque année par la loi à partir des ressources du Fonds de compensation pour la taxe sur la valeur ajoutée des collectivités territoriales visent à compenser la taxe sur la valeur ajoutée acquittée par les collectivités territoriales et leurs groupements sur leurs dépenses d'investissement ainsi que sur leurs dépenses pour :\n1° L'entretien des bâtiments publics et de la voirie ;\n2° L'entretien des réseaux payés à compter du 1er janvier 2020 ;\n3° La fourniture de prestations de solutions relevant de l'informatique en nuage déterminées par un arrêté conjoint des ministres chargés des finances, des relations avec les collectivités territoriales et du numérique payées par les collectivités à compter du 1er janvier 2021.\nII.-Les attributions du Fonds de compensation pour la taxe sur la valeur ajoutée sont déterminées dans le cadre d'une procédure de traitement automatisé des données budgétaires et comptables. Cette procédure automatisée s'applique aux dépenses payées par les collectivités à partir du 1er janvier 2021 selon les différents régimes de versement applicables aux bénéficiaires tels que définis à l'article L. 1615-6.\nToutefois, cette procédure de traitement automatisé ne s'applique ni aux dépenses d'investissement mentionnées aux quatrième, neuvième et dixième alinéas de l'article L. 1615-2, ni aux subventions mentionnées au avant-dernier alinéa du même article L. 1615-2, ni aux redevances mentionnées au dernier alinéa dudit article L. 1615-2, ni aux dépenses mentionnées au III de l'article L. 1615-6, ni aux financements mentionnés à l'article L. 1615-11, ni aux dépenses mentionnées à l'article L. 211-7 du code de l'éducation. Pour ces dépenses, les attributions du fonds résultent d'une procédure déclarative.\nLes modalités de mise en œuvre des procédures mentionnées au présent II sont définies par décret.",
  "nota": ""
 },
 {
  "ref": "L. 1615-6",
  "code": "Code général des collectivités territoriales",
  "id": "LEGIARTI000053547367",
  "depuis": "2026-02-21",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000053547367/2026-02-21",
  "texte": "I.-Jusqu'au 31 décembre 2001, les attributions du Fonds de compensation pour la taxe sur la valeur ajoutée sont déterminées en appliquant aux dépenses réelles d'investissement, définies par décret en Conseil d'Etat, un taux de compensation forfaitaire de 16,176 %. En 2002, le taux de compensation forfaitaire est fixé à 15,656 %. A compter de 2003, ce taux est fixé à 15,482 %.\nLe taux de compensation forfaitaire de 15,482 % est applicable aux dépenses d'investissement éligibles réalisées à compter du 1er avril 2000 par les communautés de communes, les communautés de villes et les communautés d'agglomération.\nLe taux de compensation forfaitaire est fixé à 15,761 % pour les dépenses éligibles réalisées à compter du 1er janvier 2014.\nLe taux de compensation forfaitaire est fixé à 16,404 % pour les dépenses éligibles réalisées à compter du 1er janvier 2015.\nPar dérogation aux dispositions prévues au présent I, le taux de compensation forfaitaire des dépenses mentionnées au 3° du I de l'article L. 1615-1 est fixé à 5,6 %.\nII.-Pour les bénéficiaires du Fonds de compensation pour la taxe sur la valeur ajoutée mentionnés à l'article L. 1615-2, autres que ceux mentionnés aux deuxième, troisième, quatrième, septième, dixième, onzième, treizième, quatorzième, quinzième, seizième et dix-septième alinéas du présent II, les dépenses réelles d'investissement à prendre en considération pour la détermination des attributions du fonds de compensation pour la taxe sur la valeur ajoutée au titre d'une année déterminée sont celles afférentes à la pénultième année.\nPour les communes nouvelles mentionnées à l'article L. 2113-1, les dépenses éligibles en application de l'article L. 1615-1 à prendre en considération sont celles afférentes à l'exercice en cours. Les communes nouvelles mentionnées au même article L. 2113-1 sont subrogées dans les droits des communes auxquelles elles se substituent pour les attributions du fonds de compensation pour la taxe sur la valeur ajoutée au titre de leurs dépenses éligibles en application de l'article L. 1615-1.\nPour les communautés de communes et les communautés d'agglomération instituées respectivement aux articles L. 5214-1 et L. 5216-1 ainsi que pour les établissements publics territoriaux institués à l'article L. 5219-2, les dépenses éligibles à prendre en considération sont celles afférentes à l'exercice précédent. Les établissements publics territoriaux sont subrogés dans les droits des établissements publics de coopération intercommunale auxquels ils se substituent pour les attributions du fonds de compensation pour la taxe sur la valeur ajoutée à percevoir au titre des dépenses éligibles relevant des compétences transférées.\nPour les bénéficiaires du fonds qui s'engagent, avant le 15 mai 2009 et, après autorisation de leur assemblée délibérante, par convention avec le représentant de l'Etat dans le département, sur une progression de leurs dépenses réelles d'équipement en 2009 par rapport à la moyenne de leurs dépenses réelles d'équipement de 2004,2005,2006 et 2007, les dépenses à prendre en considération sont, à compter de 2009, celles afférentes à l'exercice précédent. En 2009, pour ces bénéficiaires, les dépenses réelles d'investissement éligibles de 2007 s'ajoutent à celles afférentes à l'exercice 2008 pour le calcul des attributions du Fonds de compensation pour la taxe sur la valeur ajoutée.\nSi les dépenses réelles d'équipement constatées au titre de l'exercice 2009, établies par l'ordonnateur de la collectivité bénéficiaire avant le 15 février 2010 et visées par le comptable local, sont inférieures à la moyenne de celles inscrites dans les comptes administratifs 2004,2005,2006 et 2007, cette collectivité est à nouveau soumise, dès 2010, aux dispositions du premier alinéa du présent II ; elle ne perçoit alors aucune attribution au titre du Fonds de compensation pour la taxe sur la valeur ajoutée en 2010 au titre des dépenses réelles d'investissement de 2008 ayant déjà donné lieu à attribution.\nToutefois, restent soumis aux dispositions du troisième alinéa du présent II les bénéficiaires du fonds visés au troisième alinéa du même II dont les dépenses réelles d'équipement constatées conformément au quatrième alinéa, ajoutées aux restes à réaliser de dépenses d'équipement résultant d'un engagement du bénéficiaire intervenu entre le 1er janvier et le 31 décembre 2009, atteignent la moyenne de référence inscrite dans la convention signée avec le représentant de l'Etat. La sincérité des restes à réaliser est contrôlée au vu d'un état déclaratif transmis par l'ordonnateur accompagné des pièces justifiant le rattachement à l'année 2009 des restes à réaliser.\nPour les bénéficiaires du fonds, à l'exclusion de ceux mentionnés au troisième alinéa du présent II, qui s'engagent, entre le 1er janvier et le 15 mai 2010 et, après autorisation de leur assemblée délibérante, par convention avec le représentant de l'Etat dans le département, sur une progression de leurs dépenses réelles d'équipement en 2010 par rapport à la moyenne de leurs dépenses réelles d'équipement de 2005,2006,2007 et 2008, les dépenses à prendre en considération sont, à compter de 2010, celles afférentes à l'exercice précédent. En 2010, pour ces bénéficiaires, les dépenses réelles d'investissement éligibles de 2008 s'ajoutent à celles afférentes à l'exercice 2009 pour le calcul des attributions du Fonds de compensation pour la taxe sur la valeur ajoutée.\nSi les dépenses réelles d'équipement constatées au titre de l'exercice 2010, établies par l'ordonnateur de la collectivité bénéficiaire avant le 15 février 2011 et visées par le comptable local, sont inférieures à la moyenne de celles inscrites dans les comptes administratifs 2005,2006,2007 et 2008, cette collectivité est à nouveau soumise, dès 2011, aux dispositions du premier alinéa du présent II ; elle ne perçoit alors aucune attribution au titre du Fonds de compensation pour la taxe sur la valeur ajoutée en 2011 au titre des dépenses réelles d'investissement de 2009 ayant déjà donné lieu à attribution.\nUne même dépense éligible en application de l'article L. 1615-1 ne peut donner lieu à plus d'une attribution du Fonds de compensation pour la taxe sur la valeur ajoutée.\nPour les métropoles et les communautés urbaines qui se substituent à des communautés d'agglomération, les dépenses éligibles en application de l'article L. 1615-1 à prendre en considération sont celles afférentes à l'exercice précédent.\nPour les métropoles autres que celles visées à l'alinéa précédent, qui se substituent à des communautés urbaines relevant des troisième ou sixième alinéas du présent II, les dépenses éligibles en application de l'article L. 1615-1 à prendre en considération sont celles afférentes à l'exercice précédent.\nToutefois restent soumis aux dispositions du sixième alinéa du présent II les bénéficiaires du fonds visés au même sixième alinéa dont les dépenses réelles d'équipement constatées conformément au septième alinéa, ajoutées aux restes à réaliser de dépenses d'équipement résultant d'un engagement du bénéficiaire intervenu entre le 1er janvier et le 31 décembre 2010, atteignent la moyenne de référence inscrite dans la convention signée avec le représentant de l'Etat. La sincérité des restes à réaliser est contrôlée au vu d'un état déclaratif transmis par l'ordonnateur accompagné des pièces justifiant le rattachement à l'année 2010 des restes à réaliser.\nPour la métropole de Lyon mentionnée à l'article L. 3611-1 et la collectivité de Corse mentionnée à l'article L. 4421-1, les dépenses éligibles en application de l'article L. 1615-1 à prendre en considération sont celles afférentes à l'exercice précédent.\nPour la métropole mentionnée à l'article L. 5219-1, les dépenses éligibles à prendre en considération sont celles afférentes à l'exercice précédent.\nPour les communes membres d'établissements publics de coopération intercommunale qui appliquent le régime prévu à l'article L. 5211-28-2, les dépenses éligibles en application de l'article L. 1615-1 à prendre en considération sont celles afférentes à l'exercice précédent. La première année d'application de ce régime, pour les communes membres qui ne relevaient pas des régimes prévus aux troisième ou sixième alinéas du présent II, les dépenses éligibles de la pénultième année s'ajoutent à celles afférentes à l'exercice précédent pour le calcul des attributions du Fonds de compensation pour la taxe sur la valeur ajoutée.\nPour les collectivités territoriales de Guyane et de Martinique mentionnées respectivement aux articles L. 7111-1 et L. 7211-1, les dépenses éligibles en application de l'article L. 1615-1 à prendre en considération sont celles afférentes à l'exercice précédent. Ces collectivités sont subrogées dans les droits du département et de la région auxquels elles succèdent pour les attributions du fonds de compensation pour la taxe sur la valeur ajoutée au titre de leurs dépenses éligibles en application de l'article L. 1615-1.\nPour les régions issues d'un regroupement, les dépenses éligibles en application de l'article L. 1615-1 à prendre en considération sont celles afférentes à l'exercice précédent.\nIII.-Les dépenses éligibles en application de l'article L. 1615-1 réalisées par les bénéficiaires du Fonds de compensation pour la taxe sur la valeur ajoutée et visant à réparer les dommages directement causés par des intempéries exceptionnelles, et situés dans des communes ayant fait l'objet d'une constatation de l'état de catastrophe naturelle, ouvrent droit à des attributions du fonds l'année au cours de laquelle le règlement des travaux est intervenu.",
  "nota": ""
 },
 {
  "ref": "L. 2121-10",
  "code": "Code général des collectivités territoriales",
  "id": "LEGIARTI000041410274",
  "depuis": "2019-12-29",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000041410274/2019-12-29",
  "texte": "Toute convocation est faite par le maire. Elle indique les questions portées à l'ordre du jour. Elle est mentionnée au registre des délibérations, affichée ou publiée. Elle est transmise de manière dématérialisée ou, si les conseillers municipaux en font la demande, adressée par écrit à leur domicile ou à une autre adresse.",
  "nota": ""
 },
 {
  "ref": "L. 2121-11",
  "code": "Code général des collectivités territoriales",
  "id": "LEGIARTI000006389867",
  "depuis": "1996-02-24",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000006389867/1996-02-24",
  "texte": "Dans les communes de moins de 3 500 habitants, la convocation est adressée trois jours francs au moins avant celui de la réunion.\nEn cas d'urgence, le délai peut être abrégé par le maire, sans pouvoir être toutefois inférieur à un jour franc. Le maire en rend compte dès l'ouverture de la séance au conseil municipal qui se prononce sur l'urgence et peut décider le renvoi de la discussion, pour tout ou partie, à l'ordre du jour d'une séance ultérieure.",
  "nota": ""
 },
 {
  "ref": "L. 2121-12",
  "code": "Code général des collectivités territoriales",
  "id": "LEGIARTI000031069083",
  "depuis": "2015-08-19",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000031069083/2015-08-19",
  "texte": "Dans les communes de 3 500 habitants et plus, une note explicative de synthèse sur les affaires soumises à délibération doit être adressée avec la convocation aux membres du conseil municipal.\nSi la délibération concerne un contrat de service public, le projet de contrat ou de marché accompagné de l'ensemble des pièces peut, à sa demande, être consulté à la mairie par tout conseiller municipal dans les conditions fixées par le règlement intérieur.\nLe délai de convocation est fixé à cinq jours francs. En cas d'urgence, le délai peut être abrégé par le maire sans pouvoir être toutefois inférieur à un jour franc.\nLe maire en rend compte dès l'ouverture de la séance au conseil municipal qui se prononce sur l'urgence et peut décider le renvoi de la discussion, pour tout ou partie, à l'ordre du jour d'une séance ultérieure.\nLe présent article est également applicable aux communes de moins de 3 500 habitants lorsqu'une délibération porte sur une installation mentionnée à l' article L. 511-1 du code de l'environnement .",
  "nota": ""
 },
 {
  "ref": "L. 2121-29",
  "code": "Code général des collectivités territoriales",
  "id": "LEGIARTI000006389895",
  "depuis": "1996-02-24",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000006389895/1996-02-24",
  "texte": "Le conseil municipal règle par ses délibérations les affaires de la commune.\nIl donne son avis toutes les fois que cet avis est requis par les lois et règlements, ou qu'il est demandé par le représentant de l'Etat dans le département.\nLorsque le conseil municipal, à ce régulièrement requis et convoqué, refuse ou néglige de donner avis, il peut être passé outre.\nLe conseil municipal émet des voeux sur tous les objets d'intérêt local.",
  "nota": ""
 },
 {
  "ref": "L. 2122-21",
  "code": "Code général des collectivités territoriales",
  "id": "LEGIARTI000033035595",
  "depuis": "2016-08-10",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000033035595/2016-08-10",
  "texte": "Sous le contrôle du conseil municipal et sous le contrôle administratif du représentant de l'Etat dans le département, le maire est chargé, d'une manière générale, d'exécuter les décisions du conseil municipal et, en particulier :\n1° De conserver et d'administrer les propriétés de la commune et de faire, en conséquence, tous actes conservatoires de ses droits ;\n2° De gérer les revenus, de surveiller les établissements communaux et la comptabilité communale ;\n3° De préparer et proposer le budget et ordonnancer les dépenses, de les imputer en section d'investissement conformément à chacune des délibérations expresses de l'assemblée pour les dépenses d'équipement afférentes à des biens meubles ne figurant pas sur les listes et d'une valeur inférieure à un seuil fixé par arrêté des ministres en charge des finances et des collectivités locales ;\n4° De diriger les travaux communaux ;\n5° De pourvoir aux mesures relatives à la voirie communale ;\n6° De souscrire les marchés, de passer les baux des biens et les adjudications des travaux communaux dans les formes établies par les lois et règlements ;\n7° De passer dans les mêmes formes les actes de vente, échange, partage, acceptation de dons ou legs, acquisition, transaction, lorsque ces actes ont été autorisés conformément aux dispositions du présent code ;\n8° De représenter la commune soit en demandant, soit en défendant ;\n9° De prendre, à défaut des propriétaires ou des détenteurs du droit de chasse, à ce dûment invités, toutes les mesures nécessaires à la destruction des animaux d'espèces non domestiques pour l'un au moins des motifs mentionnés aux 1° à 5° de l'article L. 427-6 du code de l'environnement et de requérir, dans les conditions fixées à l'article L. 427-5 du même code, les habitants avec armes et chiens propres à la chasse de ces animaux, à l'effet de détruire ces derniers, de surveiller et d'assurer l'exécution de ces mesures, qui peuvent inclure le piégeage de ces animaux, et d'en dresser procès-verbal ;\n10° De procéder aux enquêtes de recensement.",
  "nota": ""
 },
 {
  "ref": "L. 2122-21-1",
  "code": "Code général des collectivités territoriales",
  "id": "LEGIARTI000031039401",
  "depuis": "2015-08-09",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000031039401/2015-08-09",
  "texte": "Lorsqu'il n'est pas fait application du 4° de l'article L. 2122-22, la délibération du conseil municipal chargeant le maire de souscrire un marché ou un accord-cadre déterminé peut être prise avant l'engagement de la procédure de passation de ce marché ou de cet accord-cadre. Elle comporte alors obligatoirement la définition de l'étendue du besoin à satisfaire et le montant prévisionnel du marché ou de l'accord-cadre.",
  "nota": ""
 },
 {
  "ref": "L. 2122-22",
  "code": "Code général des collectivités territoriales",
  "id": "LEGIARTI000045212383",
  "depuis": "2022-02-23",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000045212383/2022-02-23",
  "texte": "Le maire peut, en outre, par délégation du conseil municipal, être chargé, en tout ou partie, et pour la durée de son mandat :\n1° D'arrêter et modifier l'affectation des propriétés communales utilisées par les services publics municipaux et de procéder à tous les actes de délimitation des propriétés communales ;\n2° De fixer, dans les limites déterminées par le conseil municipal, les tarifs des droits de voirie, de stationnement, de dépôt temporaire sur les voies et autres lieux publics et, d'une manière générale, des droits prévus au profit de la commune qui n'ont pas un caractère fiscal, ces droits et tarifs pouvant, le cas échéant, faire l'objet de modulations résultant de l'utilisation de procédures dématérialisées ;\n3° De procéder, dans les limites fixées par le conseil municipal, à la réalisation des emprunts destinés au financement des investissements prévus par le budget, et aux opérations financières utiles à la gestion des emprunts, y compris les opérations de couvertures des risques de taux et de change ainsi que de prendre les décisions mentionnées au III de l'article L. 1618-2 et au a de l'article L. 2221-5-1, sous réserve des dispositions du c de ce même article, et de passer à cet effet les actes nécessaires ;\n4° De prendre toute décision concernant la préparation, la passation, l'exécution et le règlement des marchés et des accords-cadres ainsi que toute décision concernant leurs avenants, lorsque les crédits sont inscrits au budget ;\n5° De décider de la conclusion et de la révision du louage de choses pour une durée n'excédant pas douze ans ;\n6° De passer les contrats d'assurance ainsi que d'accepter les indemnités de sinistre y afférentes ;\n7° De créer, modifier ou supprimer les régies comptables nécessaires au fonctionnement des services municipaux ;\n8° De prononcer la délivrance et la reprise des concessions dans les cimetières ;\n9° D'accepter les dons et legs qui ne sont grevés ni de conditions ni de charges ;\n10° De décider l'aliénation de gré à gré de biens mobiliers jusqu'à 4 600 euros ;\n11° De fixer les rémunérations et de régler les frais et honoraires des avocats, notaires, huissiers de justice et experts ;\n12° De fixer, dans les limites de l'estimation des services fiscaux (domaines), le montant des offres de la commune à notifier aux expropriés et de répondre à leurs demandes ;\n13° De décider de la création de classes dans les établissements d'enseignement ;\n14° De fixer les reprises d'alignement en application d'un document d'urbanisme ;\n15° D'exercer, au nom de la commune, les droits de préemption définis par le code de l'urbanisme, que la commune en soit titulaire ou délégataire, de déléguer l'exercice de ces droits à l'occasion de l'aliénation d'un bien selon les dispositions prévues aux articles L. 211-2 à L. 211-2-3 ou au premier alinéa de l'article L. 213-3 de ce même code dans les conditions que fixe le conseil municipal ;\n16° D'intenter au nom de la commune les actions en justice ou de défendre la commune dans les actions intentées contre elle, dans les cas définis par le conseil municipal, et de transiger avec les tiers dans la limite de 1 000 € pour les communes de moins de 50 000 habitants et de 5 000 € pour les communes de 50 000 habitants et plus ;\n17° De régler les conséquences dommageables des accidents dans lesquels sont impliqués des véhicules municipaux dans la limite fixée par le conseil municipal ;\n18° De donner, en application de l'article L. 324-1 du code de l'urbanisme, l'avis de la commune préalablement aux opérations menées par un établissement public foncier local ;\n19° De signer la convention prévue par l'avant-dernier alinéa de l'article L. 311-4 du code de l'urbanisme précisant les conditions dans lesquelles un constructeur participe au coût d'équipement d'une zone d'aménagement concerté et de signer la convention prévue par le troisième alinéa de l'article L. 332-11-2 du même code, dans sa rédaction antérieure à la loi n° 2014-1655 du 29 décembre 2014 de finances rectificative pour 2014, précisant les conditions dans lesquelles un propriétaire peut verser la participation pour voirie et réseaux ;\n20° De réaliser les lignes de trésorerie sur la base d'un montant maximum autorisé par le conseil municipal ;\n21° D'exercer ou de déléguer, en application de l'article L. 214-1-1 du code de l'urbanisme, au nom de la commune et dans les conditions fixées par le conseil municipal, le droit de préemption défini par l'article L. 214-1 du même code ;\n22° D'exercer au nom de la commune le droit de priorité défini aux articles L. 240-1 à L. 240-3 du code de l'urbanisme ou de déléguer l'exercice de ce droit en application des mêmes articles, dans les conditions fixées par le conseil municipal ;\n23° De prendre les décisions mentionnées aux articles L. 523-4 et L. 523-5 du code du patrimoine relatives à la réalisation de diagnostics d'archéologie préventive prescrits pour les opérations d'aménagement ou de travaux sur le territoire de la commune et de conclure la convention prévue à l'article L. 523-7 du même code ;\n24° D'autoriser, au nom de la commune, le renouvellement de l'adhésion aux associations dont elle est membre ;\n25° D'exercer, au nom de la commune, le droit d'expropriation pour cause d'utilité publique prévu au troisième alinéa de l'article L. 151-37 du code rural et de la pêche maritime en vue de l'exécution des travaux nécessaires à la constitution d'aires intermédiaires de stockage de bois dans les zones de montagne ;\n26° De demander à tout organisme financeur, dans les conditions fixées par le conseil municipal, l'attribution de subventions ;\n27° De procéder, dans les limites fixées par le conseil municipal, au dépôt des demandes d'autorisations d'urbanisme relatives à la démolition, à la transformation ou à l'édification des biens municipaux ;\n28° D'exercer, au nom de la commune, le droit prévu au I de l'article 10 de la loi n° 75-1351 du 31 décembre 1975 relative à la protection des occupants de locaux à usage d'habitation ;\n29° D'ouvrir et d'organiser la participation du public par voie électronique prévue au I de l'article L. 123-19 du code de l'environnement ;\n30° D'admettre en non-valeur les titres de recettes, ou certaines catégories d'entre eux, présentés par le comptable public, chacun de ces titres correspondant à une créance irrécouvrable d'un montant inférieur à un seuil fixé par délibération du conseil municipal, qui ne peut être supérieur à un seuil fixé par décret. Ce même décret précise les modalités suivant lesquelles le maire rend compte au conseil municipal de l'exercice de cette délégation ;\n31° D'autoriser les mandats spéciaux que les membres du conseil municipal peuvent être amenés à exercer dans le cadre de leurs fonctions, ainsi que le remboursement des frais afférents prévus à l'article L. 2123-18 du présent code.\nLes délégations consenties en application du 3° du présent article prennent fin dès l'ouverture de la campagne électorale pour le renouvellement du conseil municipal.",
  "nota": ""
 },
 {
  "ref": "L. 2122-23",
  "code": "Code général des collectivités territoriales",
  "id": "LEGIARTI000006389965",
  "depuis": "2004-08-17",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000006389965/2004-08-17",
  "texte": "Les décisions prises par le maire en vertu de l'article L. 2122-22 sont soumises aux mêmes règles que celles qui sont applicables aux délibérations des conseils municipaux portant sur les mêmes objets.\nSauf disposition contraire dans la délibération portant délégation, les décisions prises en application de celle-ci peuvent être signées par un adjoint ou un conseiller municipal agissant par délégation du maire dans les conditions fixées à l'article L. 2122-18. Sauf disposition contraire dans la délibération, les décisions relatives aux matières ayant fait l'objet de la délégation sont prises, en cas d'empêchement du maire, par le conseil municipal.\nLe maire doit rendre compte à chacune des réunions obligatoires du conseil municipal.\nLe conseil municipal peut toujours mettre fin à la délégation.",
  "nota": ""
 },
 {
  "ref": "L. 2122-26",
  "code": "Code général des collectivités territoriales",
  "id": "LEGIARTI000006389969",
  "depuis": "1996-02-24",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000006389969/1996-02-24",
  "texte": "Dans le cas où les intérêts du maire se trouvent en opposition avec ceux de la commune, le conseil municipal désigne un autre de ses membres pour représenter la commune, soit en justice, soit dans les contrats.",
  "nota": ""
 },
 {
  "ref": "L. 2131-1",
  "code": "Code général des collectivités territoriales",
  "id": "LEGIARTI000044190563",
  "depuis": "2022-07-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000044190563/2022-07-01",
  "texte": "I.-Les actes pris par les autorités communales sont exécutoires de plein droit dès qu'ils ont été portés à la connaissance des intéressés dans les conditions prévues au présent article et, pour les actes mentionnés à l'article L. 2131-2, qu'il a été procédé à la transmission au représentant de l'Etat dans le département ou à son délégué dans l'arrondissement prévue par cet article.\nLe maire peut, sous sa responsabilité, certifier le caractère exécutoire d'un acte.\nII.-Les décisions individuelles prises par les autorités communales sont notifiées aux personnes qui en font l'objet.\nIII.-Les actes réglementaires et les décisions ne présentant ni un caractère réglementaire, ni un caractère individuel font l'objet d'une publication sous forme électronique, dans des conditions fixées par décret en Conseil d'Etat, de nature à garantir leur authenticité et à assurer leur mise à disposition du public de manière permanente et gratuite.\nIV.-Par dérogation aux dispositions du III, dans les communes de moins de 3 500 habitants, les actes réglementaires et les décisions ni réglementaires, ni individuelles sont rendus publics :\n1° Soit par affichage ;\n2° Soit par publication sur papier, dans des conditions fixées par décret en Conseil d'Etat ;\n3° Soit par publication sous forme électronique, dans les conditions prévues au III.\nLe conseil municipal choisit le mode de publicité applicable dans la commune. Il peut modifier ce choix à tout moment. A défaut de délibération sur ce point, les dispositions du III sont applicables.\nEn cas de création d'une commune de 3 500 habitants ou plus par fusion de communes dont aucune ne dépassait ce seuil, le conseil municipal de la commune nouvelle dispose de la faculté de choix prévue au présent IV pendant une période de six mois à compter de la publication de l'arrêté préfectoral portant création de la commune nouvelle. Au terme de ce délai, les dispositions du III s'appliquent.\nV.-En cas d'urgence, un acte devant, en vertu des dispositions du III ou du IV, faire l'objet d'une publication par voie électronique ou sur papier entre en vigueur dès qu'il a été procédé à son affichage et, s'il est soumis aux dispositions de l'article L. 2131-2, à sa transmission au représentant de l'Etat dans le département ou à son délégué dans l'arrondissement.\nIl est néanmoins procédé dans les meilleurs délais à la publication normalement requise, qui peut seule faire courir le délai de recours contentieux.\nVI.-Lorsqu'une personne demande à obtenir sur papier un acte publié sous forme électronique, le maire le lui communique. Il n'est pas tenu de donner suite aux demandes abusives, en particulier par leur nombre ou par leur caractère répétitif ou systématique.",
  "nota": "Conformément à l'article 40 de l'ordonnance n° 2021-1310 du 7 octobre 2021, ces dispositions entrent en vigueur le 1er juillet 2022."
 },
 {
  "ref": "L. 2131-11",
  "code": "Code général des collectivités territoriales",
  "id": "LEGIARTI000053153029",
  "depuis": "2025-12-24",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000053153029/2025-12-24",
  "texte": "Sont illégales les délibérations auxquelles a pris part un membre du conseil intéressé à l'affaire qui en fait l'objet, soit en son nom personnel, soit comme mandataire. Un membre du conseil ne peut être considéré comme ayant pris part à la délibération du seul fait de sa présence à la réunion de l'organe délibérant. Lorsqu'il est fait application du II de l'article L. 1111-6, les représentants des collectivités territoriales ou des groupements de collectivités territoriales mentionnés au I du même article L. 1111-6 ne sont pas considérés, pour le calcul du quorum, comme des membres en exercice du conseil municipal.",
  "nota": ""
 },
 {
  "ref": "L. 2131-2",
  "code": "Code général des collectivités territoriales",
  "id": "LEGIARTI000044190560",
  "depuis": "2022-07-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000044190560/2022-07-01",
  "texte": "I.-Sont transmis au représentant de l'Etat dans le département ou à son délégué dans l'arrondissement, dans les conditions prévues au II :\n1° Les délibérations du conseil municipal ou les décisions prises par délégation du conseil municipal en application de l'article L. 2122-22 à l'exception :\na) Des délibérations relatives aux tarifs des droits de voirie et de stationnement, au classement, au déclassement, à l'établissement des plans d'alignement et de nivellement, à l'ouverture, au redressement et à l'élargissement des voies communales ;\nb) Des délibérations relatives aux taux de promotion pour l'avancement de grade des fonctionnaires, à l'affiliation ou à la désaffiliation aux centres de gestion ainsi qu'aux conventions portant sur les missions supplémentaires à caractère facultatif confiées aux centres de gestion.\n2° Les décisions réglementaires et individuelles prises par le maire dans l'exercice de son pouvoir de police. En sont toutefois exclues :\n-celles relatives à la circulation et au stationnement, à l'exception des sanctions prises en application de l'article L. 2212-2-1 ;\n-celles relatives à l'exploitation, par les associations, de débits de boissons pour la durée des manifestations publiques qu'elles organisent ;\n3° Les actes à caractère réglementaire pris par les autorités communales dans tous les autres domaines qui relèvent de leur compétence en application de la loi ;\n4° Les conventions relatives aux emprunts, les marchés et les accords-cadres d'un montant au moins égal à un seuil défini par décret, les marchés de partenariat ainsi que les contrats de concession, dont les délégations de service public, et les concessions d'aménagement ;\n5° Les décisions individuelles relatives à la nomination, au recrutement, y compris le contrat d'engagement, et au licenciement des agents non titulaires, à l'exception de celles prises pour faire face à un besoin lié à un accroissement temporaire ou saisonnier d'activité, en application de l'article L. 332-23 du code général de la fonction publique ;\n6° Le permis de construire et les autres autorisations d'utilisation du sol et le certificat d'urbanisme délivrés par le maire ou le président de l'établissement public de coopération intercommunale, lorsqu'il a reçu compétence dans les conditions prévues aux articles L. 422-1 et L. 422-3 du code de l'urbanisme ;\n7° Les ordres de réquisition du comptable pris par le maire ;\n8° Les décisions relevant de l'exercice de prérogatives de puissance publique, prises par les sociétés d'économie mixte locales pour le compte d'une commune ou d'un établissement public de coopération intercommunale.\nII.-La transmission prévue au I peut s'effectuer par voie électronique, selon des modalités fixées par décret en Conseil d'Etat. Pour les communes de plus de 50 000 habitants, cette transmission est réalisée selon ces modalités. La transmission des décisions individuelles intervient dans un délai de quinze jours à compter de leur signature.\nLa preuve de la réception des actes par le représentant de l'Etat dans le département ou son délégué dans l'arrondissement peut être apportée par tout moyen. L'accusé de réception, qui est immédiatement délivré, peut être utilisé à cet effet mais n'est pas une condition du caractère exécutoire des actes.",
  "nota": "Conformément à l'article 40 de l'ordonnance n° 2021-1310 du 7 octobre 2021, ces dispositions entrent en vigueur le 1er juillet 2022."
 },
 {
  "ref": "L. 2131-3",
  "code": "Code général des collectivités territoriales",
  "id": "LEGIARTI000044190556",
  "depuis": "2022-07-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000044190556/2022-07-01",
  "texte": "Le représentant de l'Etat peut, à tout moment, demander communication des actes pris au nom de la commune qui ne sont pas mentionnés à l'article L. 2131-2.\nIl ne peut les déférer au tribunal administratif, dans un délai de deux mois à compter de leur communication, que si sa demande a été présentée dans le délai de deux mois à compter de la date à laquelle les actes sont devenus exécutoires.",
  "nota": "Conformément à l'article 40 de l'ordonnance n° 2021-1310 du 7 octobre 2021, ces dispositions entrent en vigueur le 1er juillet 2022."
 },
 {
  "ref": "L. 5211-1",
  "code": "Code général des collectivités territoriales",
  "id": "LEGIARTI000045214375",
  "depuis": "2022-02-23",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000045214375/2022-02-23",
  "texte": "Les dispositions du chapitre Ier du titre II du livre Ier de la deuxième partie relatives au fonctionnement du conseil municipal sont applicables au fonctionnement de l'organe délibérant des établissements publics de coopération intercommunale, en tant qu'elles ne sont pas contraires aux dispositions du présent titre.\nPour l'application des dispositions des articles L. 2121-8, L. 2121-9, L. 2121-19 et L. 2121-22 et L2121-27-1, ces établissements sont soumis aux règles applicables aux communes de 1 000 habitants et plus.\nPour l'application des articles L. 2121-11 et L. 2121-12, ces établissements sont soumis aux règles applicables aux communes de 3 500 habitants et plus.\nL'article L. 2121-22-1 s'applique aux établissements publics de coopération intercommunale regroupant une population de 20 000 habitants ou plus.\nPour l'application de l'article L. 2121-4, la démission d'un membre de l'organe délibérant des établissements publics de coopération intercommunale est adressée au président. La démission est définitive dès sa réception par le président, qui en informe immédiatement le maire de la commune dont le membre démissionnaire est issu.",
  "nota": "Ces dispositions s'appliquent à compter du prochain renouvellement général des conseils municipaux suivant la publication de la loi n° 2015-991 du 7 août 2015."
 },
 {
  "ref": "L. 5211-10",
  "code": "Code général des collectivités territoriales",
  "id": "LEGIARTI000051732245",
  "depuis": "2026-01-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000051732245/2026-01-01",
  "texte": "Le bureau de l'établissement public de coopération intercommunale est composé du président, d'un ou plusieurs vice-présidents et, éventuellement, d'un ou de plusieurs autres membres. Les membres du bureau sont élus selon les modalités prévues à l'article L. 2122-7\nLe nombre de vice-présidents est déterminé par l'organe délibérant, sans que ce nombre puisse être supérieur à 20 %, arrondi à l'entier supérieur, de l'effectif total de l'organe délibérant ni qu'il puisse excéder quinze vice-présidents. Pour les métropoles, le nombre de vice-présidents est fixé à vingt.\nToutefois, si l'application de la règle définie à l'alinéa précédent conduit à fixer à moins de quatre le nombre des vice-présidents, ce nombre peut être porté à quatre.\nL'organe délibérant peut, à la majorité des deux tiers, fixer un nombre de vice-présidents supérieur à celui qui résulte de l'application des deuxième et troisième alinéas, sans pouvoir dépasser 30 % de son propre effectif et le nombre de quinze ou, s'il s'agit d'une métropole, de vingt. Dans ce cas, les quatrième et cinquième alinéas de l'article L. 5211-12 sont applicables.\nLe mandat des membres du bureau prend fin en même temps que celui des membres de l'organe délibérant.\nLe président, les vice-présidents ayant reçu délégation ou le bureau dans son ensemble peuvent recevoir délégation d'une partie des attributions de l'organe délibérant à l'exception :\n1° Du vote du budget, de l'institution et de la fixation des taux ou tarifs des taxes ou redevances ;\n2° De l'approbation du compte financier unique ;\n3° Des dispositions à caractère budgétaire prises par un établissement public de coopération intercommunale à la suite d'une mise en demeure intervenue en application de l'article L. 1612-15 ;\n4° Des décisions relatives aux modifications des conditions initiales de composition, de fonctionnement et de durée de l'établissement public de coopération intercommunale ;\n5° De l'adhésion de l'établissement à un établissement public ;\n6° De la délégation de la gestion d'un service public ;\n7° Des dispositions portant orientation en matière d'aménagement de l'espace communautaire, d'équilibre social de l'habitat sur le territoire communautaire et de politique de la ville.\nLors de chaque réunion de l'organe délibérant, le président rend compte des travaux du bureau et des attributions exercées par délégation de l'organe délibérant.\nLes délégations relatives à la réalisation des emprunts destinés au financement des investissements prévus par le budget et aux opérations financières utiles à la gestion des emprunts, y compris les opérations de couverture des risques de taux et de change, consenties en application du présent article prennent fin dès l'ouverture de la campagne électorale pour le renouvellement général des conseils municipaux.",
  "nota": "Conformément à l'article 12 de l'ordonnance n° 2025-526 du 12 juin 2025, les dispositions de ladite ordonnance s'appliquent à compter de l'exercice budgétaire 2026."
 },
 {
  "ref": "L. 5211-17",
  "code": "Code général des collectivités territoriales",
  "id": "LEGIARTI000023245931",
  "depuis": "2010-12-18",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000023245931/2010-12-18",
  "texte": "Les communes membres d'un établissement public de coopération intercommunale peuvent à tout moment transférer, en tout ou partie, à ce dernier, certaines de leurs compétences dont le transfert n'est pas prévu par la loi ou par la décision institutive ainsi que les biens, équipements ou services publics nécessaires à leur exercice.\nCes transferts sont décidés par délibérations concordantes de l'organe délibérant et des conseils municipaux se prononçant dans les conditions de majorité requise pour la création de l'établissement public de coopération intercommunale. Le conseil municipal de chaque commune membre dispose d'un délai de trois mois, à compter de la notification au maire de la commune de la délibération de l'organe délibérant de l'établissement public de coopération intercommunale, pour se prononcer sur les transferts proposés. A défaut de délibération dans ce délai, sa décision est réputée favorable.\nPour les établissements publics de coopération intercommunale à fiscalité propre additionnelle, la délibération de l'organe délibérant de l'établissement public de coopération intercommunale visée à l'alinéa précédent définit, le coût des dépenses liées aux compétences transférées ainsi que les taux représentatifs de ce coût pour l'établissement public de coopération intercommunale et chacune de ses communes membres dans les conditions prévues au 3 du 3° du B du III de l'article 85 de la loi n° 2005-1719 du 30 décembre 2005 de finances pour 2006 (1).\nLe transfert de compétences est prononcé par arrêté du ou des représentants de l'Etat dans le ou les départements intéressés.\nIl entraîne de plein droit l'application à l'ensemble des biens, équipements et services publics nécessaires à leur exercice, ainsi qu'à l'ensemble des droits et obligations qui leur sont attachés à la date du transfert, des dispositions des trois premiers alinéas de l'article L. 1321-1, des deux premiers alinéas de l'article L. 1321-2 et des articles L. 1321-3, L. 1321-4 et L. 1321-5.\nToutefois, lorsque l'établissement public de coopération intercommunale est compétent en matière de zones d'activité économique, les biens immeubles des communes membres peuvent lui être transférés en pleine propriété, dans la mesure où ils sont nécessaires à l'exercice de cette compétence. Les conditions financières et patrimoniales du transfert des biens immobiliers sont décidées par délibérations concordantes de l'organe délibérant et des conseils municipaux des communes membres se prononçant dans les conditions de majorité qualifiée requise pour la création de l'établissement, au plus tard un an après le transfert de compétences. Dans les cas où l'exercice de la compétence est subordonné à la définition de l'intérêt communautaire, ce délai court à compter de sa définition. Il en va de même lorsque l'établissement public est compétent en matière de zones d'aménagement concerté.\nL'établissement public de coopération intercommunale est substitué de plein droit, à la date du transfert de compétences, aux communes qui le composent dans toutes leurs délibérations et tous leurs actes.\nLes contrats sont exécutés dans les conditions antérieures jusqu'à leur échéance, sauf accord contraire des parties. La substitution de personne morale aux contrats conclus par les communes n'entraîne aucun droit à résiliation ou à indemnisation pour le cocontractant. La commune qui transfère la compétence informe les cocontractants de cette substitution.",
  "nota": "(1) : Dispositions applicables à compter des impositions établies au titre de l'année 2007."
 },
 {
  "ref": "L. 5211-2",
  "code": "Code général des collectivités territoriales",
  "id": "LEGIARTI000024040229",
  "depuis": "2011-05-19",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000024040229/2011-05-19",
  "texte": "A l'exception de celles des deuxième à quatrième alinéas de l'article L. 2122-4, les dispositions du chapitre II du titre II du livre Ier de la deuxième partie relatives au maire et aux adjoints sont applicables au président et aux membres du bureau des établissements publics de coopération intercommunale, en tant qu'elles ne sont pas contraires aux dispositions du présent titre.",
  "nota": ""
 },
 {
  "ref": "L. 5211-5",
  "code": "Code général des collectivités territoriales",
  "id": "LEGIARTI000028537937",
  "depuis": "2014-01-29",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000028537937/2014-01-29",
  "texte": "I. – Sans préjudice des dispositions de l'article L. 5212-2, le périmètre de l'établissement public de coopération intercommunale peut être fixé par arrêté du représentant de l'Etat dans le département lorsque les communes font partie du même département ou par arrêté conjoint des représentants de l'Etat dans les départements concernés dans le cas contraire :\n1° Soit, dans un délai de deux mois à compter de la première délibération transmise, à l'initiative d'un ou de plusieurs conseils municipaux demandant la création d'un établissement public de coopération intercommunale ;\n2° Soit à l'initiative du ou des représentants de l'Etat, après avis de la ou des commissions départementales de la coopération intercommunale concernées. Cet avis est réputé négatif s'il n'a pas été rendu à l'issue d'un délai de deux mois.\nCet arrêté dresse la liste des communes intéressées.\nA compter de la notification de cet arrêté, le conseil municipal de chaque commune concernée dispose d'un délai de trois mois pour se prononcer sur le projet de périmètre et sur les statuts du nouvel établissement public de coopération intercommunale. A défaut de délibération dans ce délai, celle-ci est réputée favorable.\nLe périmètre de l'établissement public de coopération intercommunale à fiscalité propre ne peut être identique à celui d'un département.\nII. – Sans préjudice des dispositions de l'article L. 5217-1, la création de l'établissement public de coopération intercommunale peut être décidée par arrêté du ou des représentants de l'Etat dans le ou les départements concernés après accord des conseils municipaux des communes intéressées sur l'arrêté dressant la liste des communes. Cet accord doit être exprimé par deux tiers au moins des conseils municipaux des communes intéressées représentant plus de la moitié de la population totale de celles-ci, ou par la moitié au moins des conseils municipaux des communes représentant les deux tiers de la population.\nCette majorité doit nécessairement comprendre :\n1° Pour la création d'un syndicat, les conseils municipaux des communes dont la population est supérieure au quart de la population totale concernée ;\n2° Pour la création d'un établissement public de coopération intercommunale à fiscalité propre, le conseil municipal de la commune dont la population est la plus nombreuse, lorsque celle-ci est supérieure au quart de la population totale concernée.\nIII. – Le transfert des compétences entraîne de plein droit l'application à l'ensemble des biens, équipements et services publics nécessaires à leur exercice, ainsi qu'à l'ensemble des droits et obligations qui leur sont attachés à la date du transfert, des dispositions des trois premiers alinéas de l'article L. 1321-1, des deux premiers alinéas de l'article L. 1321-2 et des articles L. 1321-3, L. 1321-4 et L. 1321-5.\nToutefois, lorsque l'établissement public de coopération intercommunale est compétent en matière de zones d'activité économique, les biens immeubles des communes membres peuvent lui être transférés en pleine propriété, dans la mesure où ils sont nécessaires à l'exercice de cette compétence. Les conditions financières et patrimoniales du transfert des biens immobiliers sont décidées par délibérations concordantes de l'organe délibérant et des conseils municipaux des communes membres se prononçant dans les conditions de majorité qualifiée requise pour la création de l'établissement, au plus tard un an après le transfert de compétences. Dans les cas où l'exercice de la compétence est subordonné à la définition de l'intérêt communautaire, ce délai court à compter de sa définition. Il en va de même lorsque l'établissement public est compétent en matière de zones d'aménagement concerté.\nL'établissement public de coopération intercommunale est substitué de plein droit, à la date du transfert des compétences, aux communes qui le créent dans toutes leurs délibérations et tous leurs actes.\nLes contrats sont exécutés dans les conditions antérieures jusqu'à leur échéance, sauf accord contraire des parties. La substitution de personne morale aux contrats conclus par les communes n'entraîne aucun droit à résiliation ou à indemnisation pour le cocontractant. La commune qui transfère la compétence informe les cocontractants de cette substitution.\nIV. – Sans préjudice des dispositions de l'article L. 5212-4, l'arrêté de création détermine le siège de l'établissement public de coopération intercommunale.",
  "nota": "LOI n° 2010-1563 du 16 décembre 2010 art 83 III : l'article L. 5211-5 du code général des collectivités territoriales, dans sa rédaction antérieure à la présente loi, demeure applicable aux projets en cours qui ont fait l'objet d'un arrêté de périmètre par le ou les représentants de l'Etat dans le ou les départements avant la promulgation de la présente loi."
 },
 {
  "ref": "L. 5212-16",
  "code": "Code général des collectivités territoriales",
  "id": "LEGIARTI000051732280",
  "depuis": "2026-01-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000051732280/2026-01-01",
  "texte": "Une commune peut adhérer à un syndicat pour une partie seulement des compétences exercées par celui-ci.\nLa décision d'institution ou une décision modificative détermine en ce cas la liste des communes membres du syndicat, la liste des compétences que le syndicat peut exercer et les conditions dans lesquelles chaque commune membre transfère au syndicat tout ou partie des compétences que celui-ci est habilité à exercer. Le syndicat exerce chacune de ses compétences dans les limites du territoire des communes lui ayant délégué cette compétence.\nChaque commune supporte obligatoirement, dans les conditions fixées par la décision d'institution, les dépenses correspondant aux compétences qu'elle a transférées au syndicat ainsi qu'une part des dépenses d'administration générale.\nPar dérogation aux dispositions du premier alinéa de l'article L. 5211-1, s'appliquent les règles suivantes :\n1° Tous les délégués prennent part au vote pour les affaires présentant un intérêt commun à toutes les communes et notamment pour l'élection du président et des membres du bureau, le vote du budget, l'approbation du compte financier unique et les décisions relatives aux modifications des conditions initiales de composition, de fonctionnement et de durée du syndicat ; dans le cas contraire, ne prennent part au vote que les délégués représentant les communes concernées par l'affaire mise en délibération ;\n2° Le président prend part à tous les votes sauf en cas d'application des articles L. 2121-14 et L. 2131-11 ;\n3° Pour tenir compte des compétences transférées par chaque commune au syndicat, la décision d'institution peut fixer des règles particulières de représentation de chaque commune.\nLe comité du syndicat peut former pour l'exercice d'une ou plusieurs compétences des commissions chargées d'étudier et de préparer ses décisions.",
  "nota": "Conformément à l'article 12 de l'ordonnance n° 2025-526 du 12 juin 2025, les dispositions de ladite ordonnance s'appliquent à compter de l'exercice budgétaire 2026."
 },
 {
  "ref": "L. 5711-1",
  "code": "Code général des collectivités territoriales",
  "id": "LEGIARTI000044190730",
  "depuis": "2022-07-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000044190730/2022-07-01",
  "texte": "Les syndicats mixtes constitués exclusivement de communes et d'établissements publics de coopération intercommunale et ceux composés uniquement d'établissements publics de coopération intercommunale sont soumis aux dispositions des chapitres Ier et II du titre Ier du livre II de la présente partie.\nPour l'application du second alinéa de l'article L. 5211-3, ils sont soumis aux dispositions applicables aux syndicats de communes.\nPour l'élection des délégués des communes au comité du syndicat mixte, le choix de l'organe délibérant peut porter uniquement sur l'un de ses membres.\nPour l'élection des délégués des établissements publics de coopération intercommunale avec ou sans fiscalité propre au comité du syndicat mixte, le choix de l'organe délibérant peut porter sur l'un de ses membres ou sur tout conseiller municipal d'une commune membre.\nLe conseil municipal et l'organe délibérant d'un établissement public de coopération intercommunale peuvent décider, à l'unanimité, de ne pas procéder par scrutin secret aux nominations de leurs délégués au sein d'un syndicat mixte.\nLa dernière phrase du deuxième alinéa de l'article L. 5211-17 n'est pas applicable.",
  "nota": "Conformément à l'article 40 de l'ordonnance n° 2021-1310 du 7 octobre 2021, ces dispositions entrent en vigueur le 1er juillet 2022."
 },
 {
  "ref": "R. 2131-1",
  "code": "Code général des collectivités territoriales",
  "id": "LEGIARTI000049906655",
  "depuis": "2024-07-08",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000049906655/2024-07-08",
  "texte": "I. ‒ Les actes publiés sous forme électronique sont mis à la disposition du public sur le site internet de la commune dans leur intégralité, sous un format non modifiable et dans des conditions propres à en assurer la conservation, à en garantir l'intégrité et à en effectuer le téléchargement.\nLa version électronique de ces actes comporte la mention, en caractères lisibles, du prénom, du nom et de la qualité de leur auteur ainsi que la date de mise en ligne de l'acte sur le site internet de la commune. La durée de publicité de l'acte ne peut pas être inférieure à deux mois.\nII. ‒ Lorsque le conseil municipal d'une commune de moins de 3 500 habitants a opté, en application du 2° du IV de l'article L. 2131-1, pour la publication sur papier des actes des autorités communales, ces actes sont tenus à la disposition du public en mairie de manière permanente et gratuite.\nII bis. − Si une commune de moins de 3 500 habitants ne dispose pas d'un site internet, la délibération par laquelle elle choisit un des modes de publicité prévus au 1° ou au 2° du IV de l'article L. 2131-1 est publiée sur le site de l'établissement public de coopération intercommunale à fiscalité propre dont elle est membre. La commune informe le public, par tout moyen, de l'adresse du site internet sur lequel est publiée cette délibération.\nIII. ‒ La délivrance des actes mentionnés au VI de l'article L. 2131-1 se fait selon les modalités fixées par l'article R. 311-11 du code des relations entre le public et l'administration.",
  "nota": ""
 },
 {
  "ref": "R. 2334-24",
  "code": "Code général des collectivités territoriales",
  "id": "LEGIARTI000037109693",
  "depuis": "2018-10-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000037109693/2018-10-01",
  "texte": "I. - Aucune subvention ne peut être accordée si l'opération a connu un commencement d'exécution avant la date de réception de la demande de subvention à l'autorité compétente. Le commencement d'exécution de l'opération est constitué par le premier acte juridique passé pour la réalisation de l'opération ou, dans le cas de travaux effectués en régie, par la constitution d'approvisionnements ou le début d'exécution des travaux. Les études ou l'acquisition de terrains, nécessaires à la réalisation de l'opération et réalisées préalablement, ne constituent pas un commencement d'exécution. Elles peuvent être prises en compte dans l'assiette de la subvention.\nII. - Par dérogation aux dispositions du I, le préfet peut notifier à la collectivité que le commencement d'exécution de l'opération avant la date de réception de la demande de subvention n'entraîne pas un rejet d'office de la demande de subvention.\nIII. - Le demandeur informe le préfet du commencement d'exécution de l'opération.",
  "nota": ""
 },
 {
  "ref": "R. 2334-30",
  "code": "Code général des collectivités territoriales",
  "id": "LEGIARTI000044166971",
  "depuis": "2021-10-06",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000044166971/2021-10-06",
  "texte": "I. - Le montant définitif de la subvention est calculé par application du taux de subvention figurant dans l'arrêté attributif au montant hors taxe de la dépense réelle, plafonné au montant prévisionnel hors taxe de la dépense subventionnable. Ce taux ainsi que la nature de la dépense subventionnable ne peuvent être modifiés par rapport à l'arrêté attributif initial.\nPar dérogation aux dispositions de l'alinéa précédent, le taux de subvention peut s'appliquer au montant hors taxe de la dépense réelle non plafonné lorsque des sujétions imprévisibles par le bénéficiaire et tenant à la nature du sol ou résultant de calamités conduisent à une profonde remise en cause du devis. Le complément de subvention fait l'objet d'un nouvel arrêté.\nII. - Une avance représentant 30 % du montant prévisionnel de la subvention peut être versée au vu du document informant le préfet du commencement d'exécution de l'opération ou, dans le cas d'une autorisation de commencement anticipé, lors de la notification de l'arrêté attributif.\nIII. - Des acomptes, n'excédant pas au total 80 % du montant prévisionnel de la subvention, peuvent être versés en fonction de l'avancement de l'opération au vu des pièces justificatives des paiements effectués par le bénéficiaire de la subvention.\nIV. - Le solde de la subvention est versé après transmission des pièces justificatives des paiements effectués par le bénéficiaire de la subvention qui doivent être accompagnées d'un certificat signé par le maire ou le président de l'établissement public de coopération intercommunale ou, en cas d'application du pénultième alinéa de l'article L. 2334-33 ou de la seconde phrase du premier alinéa du C de l'article L. 2334-42, le bénéficiaire de la subvention attestant de l'achèvement de l'opération ainsi que de la conformité de ses caractéristiques par rapport à l'arrêté attributif et mentionnant le coût final de l'opération ainsi que ses modalités définitives de financement.",
  "nota": ""
 },
 {
  "ref": "432-12",
  "code": "Code pénal",
  "id": "LEGIARTI000053152943",
  "depuis": "2025-12-24",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000053152943/2025-12-24",
  "texte": "Le fait, par une personne dépositaire de l'autorité publique ou chargée d'une mission de service public ou par une personne investie d'un mandat électif public, de prendre, recevoir ou conserver, en connaissance de cause, directement ou indirectement, un intérêt altérant son impartialité, son indépendance ou son objectivité dans une entreprise ou dans une opération dont elle a, au moment de l'acte, en tout ou partie, la charge d'assurer la surveillance, l'administration, la liquidation ou le paiement, est puni de cinq ans d'emprisonnement et d'une amende de 500 000 €, dont le montant peut être porté au double du produit tiré de l'infraction.\nNe peut constituer un intérêt, au sens du présent article, un intérêt public ou tout intérêt dont la prise en compte est exclue par la loi.\nL'infraction définie au présent article n'est pas constituée lorsque la personne mentionnée au premier alinéa ne pouvait agir autrement en vue de répondre à un motif impérieux d'intérêt général.\nToutefois, dans les communes comptant 3 500 habitants au plus, les maires, adjoints ou conseillers municipaux délégués ou agissant en remplacement du maire peuvent chacun traiter avec la commune dont ils sont élus pour le transfert de biens mobiliers ou immobiliers ou la fourniture de services dans la limite d'un montant annuel fixé à 16 000 euros.\nEn outre, dans ces communes, les maires, adjoints ou conseillers municipaux délégués ou agissant en remplacement du maire peuvent acquérir une parcelle d'un lotissement communal pour y édifier leur habitation personnelle ou conclure des baux d'habitation avec la commune pour leur propre logement. Ces actes doivent être autorisés, après estimation des biens concernés par le service des domaines, par une délibération motivée du conseil municipal.\nDans les mêmes communes, les mêmes élus peuvent acquérir un bien appartenant à la commune pour la création ou le développement de leur activité professionnelle. Le prix ne peut être inférieur à l'évaluation du service des domaines. L'acte doit être autorisé, quelle que soit la valeur des biens concernés, par une délibération motivée du conseil municipal.\nPour l'application des trois alinéas qui précèdent, la commune est représentée dans les conditions prévues par l'article L. 2122-26 du code général des collectivités territoriales et le maire, l'adjoint ou le conseiller municipal intéressé doit s'abstenir de participer à la délibération du conseil municipal relative à la conclusion ou à l'approbation du contrat. En outre, par dérogation au deuxième alinéa de l'article L. 2121-18 du code général des collectivités territoriales, le conseil municipal ne peut décider de se réunir à huis clos.",
  "nota": ""
 },
 {
  "ref": "432-14",
  "code": "Code pénal",
  "id": "LEGIARTI000033611461",
  "depuis": "2016-12-11",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000033611461/2016-12-11",
  "texte": "Est puni de deux ans d'emprisonnement et d'une amende de 200 000 €, dont le montant peut être porté au double du produit tiré de l'infraction, le fait par une personne dépositaire de l'autorité publique ou chargée d'une mission de service public ou investie d'un mandat électif public ou exerçant les fonctions de représentant, administrateur ou agent de l'Etat, des collectivités territoriales, des établissements publics, des sociétés d'économie mixte d'intérêt national chargées d'une mission de service public et des sociétés d'économie mixte locales ou par toute personne agissant pour le compte de l'une de celles susmentionnées de procurer ou de tenter de procurer à autrui un avantage injustifié par un acte contraire aux dispositions législatives ou réglementaires ayant pour objet de garantir la liberté d'accès et l'égalité des candidats dans les marchés publics et les contrats de concession.",
  "nota": ""
 },
 {
  "ref": "L. 230-5-1",
  "code": "Code rural et de la pêche maritime",
  "id": "LEGIARTI000054715617",
  "depuis": "2026-08-20",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000054715617/2026-08-20",
  "texte": "I. - Les repas servis dans les restaurants collectifs dont les personnes morales de droit public et les personnes morales de droit privé ont la charge comprennent une part au moins égale, en valeur, à 50 % de produits répondant à l'une des conditions suivantes, les produits mentionnés au 2° du présent I devant représenter une part au moins égale, en valeur, à 20 % et les produits mentionnés aux 2° à 3° bis devant représenter une part au moins égale, en valeur, à 30 % :\n1° Produits acquis selon des modalités prenant en compte les coûts imputés aux externalités environnementales liées au produit pendant son cycle de vie ;\n1° bis Produits dont l'acquisition a été fondée, principalement, sur les performances en matière de protection de l'environnement et de développement des approvisionnements directs de produits de l'agriculture, dans le respect des règles du code de la commande publique ;\n2° Ou issus de l'agriculture biologique au sens du règlement (CE) n° 834/2007 du Conseil du 28 juin 2007 relatif à la production biologique et à l'étiquetage des produits biologiques et abrogeant le règlement (CEE) n° 2092/91, y compris les produits en conversion au sens de l'article 62 du règlement n° 889/2008 de la Commission du 5 septembre 2008 portant modalités d'application du règlement (CE) n° 834/2007 du Conseil relatif à la production biologique et à l'étiquetage des produits biologiques en ce qui concerne la production biologique, l'étiquetage et les contrôles ;\n3° Ou bénéficiant d'autres signes ou mentions prévus à l'article L. 640-2 dont l'utilisation est subordonnée au respect de règles destinées à favoriser la qualité des produits ou la préservation de l'environnement ;\n3° bis Ou produits non transformés composés de produits agricoles remplissant la condition prévue au 3° du présent I ou denrées alimentaires issues de la première transformation d'un ou de plusieurs produits agricoles et composées à 95 % au moins de produits remplissant cette condition ;\n3° ter Ou issus du commerce équitable défini à l'article 60 de la loi n° 2005-882 du 2 août 2005 en faveur des petites et moyennes entreprises ;\n3° quater Ou produits de montagne au sens de l'article 82 du règlement (UE) 2024/1143 du Parlement européen et du Conseil du 11 avril 2024 concernant les indications géographiques relatives au vin, aux boissons spiritueuses et aux produits agricoles, ainsi que les spécialités traditionnelles garanties et les mentions de qualité facultatives pour les produits agricoles, modifiant les règlements (UE) n° 1308/2013, (UE) 2019/787 et (UE) 2019/1753 et abrogeant le règlement (UE) n° 1151/2012, lorsque leurs particularités en termes de qualité ou d'externalités environnementales sont attestées par un système de certification, au sens du r de l'article 2 de la directive 2005/29/CE du Parlement européen et du Conseil du 11 mai 2005 relative aux pratiques commerciales déloyales des entreprises vis-à-vis des consommateurs dans le marché intérieur et modifiant la directive 84/450/CEE du Conseil et les directives 97/7/CE, 98/27/CE et 2002/65/CE du Parlement européen et du Conseil et le règlement (CE) n° 2006/2004 du Parlement européen et du Conseil (“directive sur les pratiques commerciales déloyales”) ;\n4° Ou bénéficiant de l'écolabel prévu à l'article L. 644-15 ;\n4° bis Ou satisfaisant à certaines exigences relatives aux externalités environnementales et aux caractéristiques nutritionnelles objectivées des denrées, attestées par un système de certification, au sens du r de l'article 2 de la directive 2005/29/CE du Parlement européen et du Conseil du 11 mai 2005 précitée ;\n5° Ou bénéficiant du symbole graphique prévu à l'article 21 du règlement (UE) n° 228/2013 du Parlement européen et du Conseil du 13 mars 2013 portant mesures spécifiques dans le domaine de l'agriculture en faveur des régions ultrapériphériques de l'Union et abrogeant le règlement (CE) n° 247/2006 du Conseil, et dont l'utilisation est subordonnée au respect de règles destinées à favoriser la qualité des produits ou la préservation de l'environnement ;\n6° Ou issus d'une exploitation ayant fait l'objet de la certification prévue à l'article L. 611-6 et satisfaisant à un niveau d'exigences environnementales au sens du même article L. 611-6 ;\n7° (Abrogé) ;\n7° bis Ou produits issus de la pêche conformes aux exigences environnementales définies au règlement (UE) n° 1380/2013 du Parlement européen et du Conseil du 11 décembre 2013 relatif à la politique commune de la pêche, modifiant les règlements (CE) n° 1954/2003 et (CE) n° 1224/2009 du Conseil et abrogeant les règlements (CE) n° 2371/2002 et (CE) n° 639/2004 du Conseil et la décision 2004/585/CE du Conseil et issus d'une démarche collective définie par un cahier des charges garantissant l'origine, la traçabilité et la fraîcheur des produits, dont le respect est contrôlé ou vérifié par un organisme tiers indépendant accrédité ;\n7° ter Ou produits aquacoles conformes aux exigences de la réglementation européenne et issus d'une démarche collective définie par un cahier des charges garantissant l'origine, la traçabilité et la fraîcheur des produits, dont le respect est contrôlé ou vérifié par un organisme tiers indépendant accrédité ;\n8° Ou satisfaisant, au sens de l'article 43 de la directive 2014/24/ UE du Parlement européen et du Conseil du 26 février 2014 sur la passation des marchés publics et abrogeant la directive 2004/18/ CE, de manière équivalente, aux exigences définies par ces signes, mentions, écolabel ou certification.\nLes viandes bovines, porcines, ovines et de volaille et les produits de la pêche répondant aux conditions prévues au présent I doivent représenter une part au moins égale, en valeur, à 60 % des viandes bovines, porcines, ovines et de volaille et des produits de la pêche servis, ce taux étant fixé à 100 % dans les restaurants collectifs gérés par l'Etat, ses établissements publics et les entreprises publiques nationales.\nII. - Les personnes morales mentionnées au premier alinéa du I du présent article développent par ailleurs l'acquisition de produits dans le cadre des projets alimentaires territoriaux définis à l'article L. 111-2-2 du présent code.\nLorsqu'elles déterminent la nature et l'étendue du besoin à satisfaire dans le cadre d'un marché public de fournitures ou de services de produits agricoles et de denrées alimentaires, les personnes morales mentionnées au premier alinéa du I du présent article prennent en compte les conditions de fraîcheur, la nécessité de respecter la saisonnalité et le niveau de transformation attendu des produits.\nII bis. - Sauf en cas d'absence d'offre suffisante pour un produit particulier et non substituable dans les quantités demandées, les repas servis dans les restaurants collectifs dont les personnes morales de droit public ont la charge comprennent uniquement des produits qui, au sens de l'article 60 du règlement (UE) n° 952/2013 du Parlement européen et du Conseil du 9 octobre 2013 établissant le code des douanes de l'Union, sont originaires de l'Union européenne, de l'Espace économique européen ou des pays et territoires d'outre-mer relevant des articles 198 à 204 du traité sur le fonctionnement de l'Union européenne.\nL'absence d'offre suffisante s'apprécie au regard de critères objectifs tenant à la disponibilité des produits, aux volumes nécessaires et à la capacité d'assurer un approvisionnement régulier.\nII ter. - Les obligations définies au II bis du présent article ne sont pas applicables dans les collectivités régies par l'article 73 de la Constitution ni dans celles de Saint-Barthélemy, de Saint-Martin et de Saint-Pierre-et-Miquelon.\nIII. - Un décret en Conseil d'Etat précise les modalités d'application du présent article, notamment :\n1° La liste des signes et mentions à prendre en compte ;\n2° La caractérisation et l'évaluation des modalités de prise en compte des coûts imputés aux externalités environnementales liées aux produits pendant son cycle de vie prévues au 1° du I ;\n3° Le ou les niveaux d'exigences environnementales prévus au 6° du même I ;\n4° Les modalités de justification de l'équivalence prévue au 8° dudit I, notamment les conditions dans lesquelles celle-ci fait l'objet, pour les produits mentionnés au 6° du même I, d'une certification par un organisme indépendant ;\n5° Les conditions d'une application progressive du présent article et les modalités du suivi de sa mise en œuvre.\nIV. - (Abrogé).\nV. - Le Gouvernement transmet au Parlement et rend public au 1er janvier un bilan statistique annuel de l'application du présent article.\nCe bilan expose :\n1° La part de produits servis qui remplissent les conditions mentionnées au I et, parmi ceux-ci, de ceux mentionnés au 2° du même I ;\n2° La part de produits servis originaires de l'Union européenne ou de l'Espace économique européen et, parmi ceux-ci, de ceux originaires de France.\nLes informations nécessaires à la réalisation de ce bilan sont adressées chaque année au ministre chargé de l'agriculture par les personnes morales mentionnées audit I, selon des modalités précisées par arrêté du ministre chargé de l'agriculture.",
  "nota": "Conformément au III de l'article 8 de la loi n° 2026-796 du 18 août 2026, le II bis du présent article s'applique aux contrats pour lesquels une consultation est engagée ou un avis d'appel à la concurrence est envoyé à la publication à compter de la date de promulgation de ladite loi."
 },
 {
  "ref": "L. 230-5-6",
  "code": "Code rural et de la pêche maritime",
  "id": "LEGIARTI000043978714",
  "depuis": "2021-08-25",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000043978714/2021-08-25",
  "texte": "I.-Les gestionnaires, publics et privés, des services de restauration collective scolaire proposent, au moins une fois par semaine, un menu végétarien. Ce menu peut être composé de protéines animales ou végétales et respecte, lorsqu'elles s'appliquent, les règles relatives à la qualité nutritionnelle des repas prévues à l'article L. 230-5. Les gestionnaires veillent à privilégier des approvisionnements en produits agricoles et en denrées alimentaires répondant à des exigences en matière de qualité ou de préservation de l'environnement.\nII.-Sous réserve des conditions fixées par voie réglementaire destinées à garantir l'équilibre nutritionnel des repas servis et du respect d'exigences adaptées aux besoins des usagers, notamment à l'âge des enfants pour la restauration scolaire, et à titre expérimental, les collectivités territoriales volontaires proposent quotidiennement le choix d'un menu végétarien dans les services de restauration collective dont elles ont la charge.\nCette expérimentation débute à la date de publication de la loi n° 2021-1104 du 22 août 2021 portant lutte contre le dérèglement climatique et renforcement de la résilience face à ses effets, pour une durée de deux ans, et fait l'objet d'une évaluation, notamment sur son application territoriale, sur son impact sur le climat, sur l'évolution de l'approvisionnement des établissements concernés en produits de qualité bénéficiant de signes ou mentions prévus à l'article L. 230-5-1 du présent code, sur le gaspillage alimentaire, sur les taux de fréquentation, sur le coût des repas et sur la qualité nutritionnelle des repas servis. Les collectivités volontaires font connaître au représentant de l'Etat dans la région leur engagement dans l'expérimentation afin d'en faciliter l'évaluation. Le bilan de cette évaluation est présenté par le Gouvernement au Parlement et rendu public au plus tard six mois avant le terme de l'expérimentation.\nL'évaluation porte également sur les modalités d'application à la restauration scolaire à menu unique et prend en compte les avis de l'Agence nationale de sécurité sanitaire de l'alimentation, de l'environnement et du travail liés à la qualité nutritionnelle des repas végétariens et l'évaluation prévue à l'article L. 230-5-6 du code rural et de la pêche maritime, dans sa rédaction résultant de la loi n° 2018-938 du 30 octobre 2018 pour l'équilibre des relations commerciales dans le secteur agricole et alimentaire et une alimentation saine, durable et accessible à tous, pour recommander une généralisation de cette expérimentation.\nIII.-Au plus tard le 1er janvier 2023, dès lors qu'ils proposent habituellement un choix multiple de menus, les gestionnaires, publics et privés, des services de restauration collective de l'Etat, de ses établissements publics et des entreprises publiques nationales sont tenus de proposer quotidiennement le choix d'un menu végétarien. Les gestionnaires veillent à privilégier des approvisionnements en produits agricoles et en denrées alimentaires répondant à des exigences en matière de qualité ou de préservation de l'environnement.\nIV.-Une concertation entre les collectivités territoriales, leurs groupements et le représentant de l'Etat dans la région est organisée pendant la durée de l'expérimentation afin de veiller à sa mise en œuvre, notamment dans le cadre des comités régionaux pour l'alimentation définis à l'article L. 230-5-5. A l'occasion de cette concertation, les outils d'aide mentionnés à l'article L. 230-5-6-1 font l'objet d'une communication.",
  "nota": ""
 },
 {
  "ref": "L. 253-7",
  "code": "Code rural et de la pêche maritime",
  "id": "LEGIARTI000039329433",
  "depuis": "2019-12-14",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000039329433/2019-12-14",
  "texte": "I.-Sans préjudice des missions confiées à l'Agence nationale de sécurité sanitaire de l'alimentation, de l'environnement et du travail et des dispositions de l'article L. 211-1 du code de l'environnement, l'autorité administrative peut, dans l'intérêt de la santé publique ou de l'environnement, prendre toute mesure d'interdiction, de restriction ou de prescription particulière concernant la mise sur le marché, la délivrance, l'utilisation et la détention des produits mentionnés à l'article L. 253-1 du présent code et des semences traitées par ces produits. Elle en informe sans délai le directeur général de l'Agence nationale de sécurité sanitaire de l'alimentation, de l'environnement et du travail.\nL'autorité administrative peut interdire ou encadrer l'utilisation des produits phytopharmaceutiques dans des zones particulières, et notamment :\n1° Sans préjudice des mesures prévues à l'article L. 253-7-1, les zones utilisées par le grand public ou par des groupes vulnérables au sens de l'article 3 du règlement (CE) n° 1107/2009 ;\n2° Les zones protégées mentionnées à l'article L. 211-1 du code de l'environnement ;\n3° Les zones recensées aux fins de la mise en place de mesures de conservation visées à l'article L. 414-1 du code de l'environnement ;\n4° Les zones récemment traitées utilisées par les travailleurs agricoles ou auxquelles ceux-ci peuvent accéder.\nL'autorité administrative peut aussi prendre des mesures pour encadrer :\n1° Les conditions de stockage, de manipulation, de dilution et de mélange avant application des produits phytopharmaceutiques ;\n2° Les modalités de manipulation, d'élimination et de récupération des déchets issus de ces produits ;\n3° Les modalités de nettoyage du matériel utilisé ;\n4° Les dispositifs et techniques appropriés à mettre en œuvre lors de l'utilisation des produits mentionnés à l'article L. 253-1 du présent code pour éviter leur entraînement hors de la parcelle.\nII.-Il est interdit aux personnes publiques mentionnées à l'article L. 1 du code général de la propriété des personnes publiques d'utiliser ou de faire utiliser les produits phytopharmaceutiques mentionnés au premier alinéa de l'article L. 253-1 du présent code, à l'exception de ceux mentionnés au IV du présent article, pour l'entretien des espaces verts, des forêts, des voiries ou des promenades accessibles ou ouverts au public et relevant de leur domaine public ou privé. Cette interdiction ne s'applique pas aux traitements et mesures nécessaires à la destruction et à la prévention de la propagation des organismes nuisibles réglementés au sens de l'article L. 251-3, ordonnés en application du II de l'article L. 201-4. Cette interdiction ne s'applique pas non plus aux traitements par des produits phytopharmaceutiques qui, sur la base des résultats de la surveillance réalisée en application de l'article L. 251-1, s'avèrent nécessaires pour lutter contre un danger sanitaire grave menaçant la pérennité du patrimoine historique ou biologique et ne pouvant être maîtrisé par un autre moyen, y compris une méthode non chimique.\nII bis.-Par exception au II, l'utilisation des produits phytopharmaceutiques est autorisée pour l'entretien des voiries dans les zones étroites ou difficiles d'accès, telles que les bretelles, échangeurs, terre-pleins centraux et ouvrages, dans la mesure où leur interdiction ne peut être envisagée pour des raisons de sécurité des personnels chargés de l'entretien et de l'exploitation ou des usagers de la route, ou entraîne des sujétions disproportionnées sur l'exploitation routière.\nIII.-La mise sur le marché, la délivrance, l'utilisation et la détention des produits mentionnés au premier alinéa de l'article L. 253-1 pour un usage non professionnel sont interdites, à l'exception de ceux mentionnés au IV du présent article. Cette interdiction ne s'applique pas aux traitements et mesures nécessaires à la destruction et à la prévention de la propagation des organismes nuisibles réglementés mentionnés à l'article L. 251-3 et à la lutte contre ces organismes en application du II de l'article L. 201-4.\nIV.-Les II et III ne s'appliquent pas aux produits de bio-contrôle figurant sur une liste établie par l'autorité administrative, aux produits qualifiés à faible risque conformément au règlement (CE) n° 1107/2009 du Parlement européen et du Conseil du 21 octobre 2009 concernant la mise sur le marché des produits phytopharmaceutiques et abrogeant les directives 79/117/ CEE et 91/414/ CEE du Conseil, ni aux produits dont l'usage est autorisé dans le cadre de l'agriculture biologique.",
  "nota": "Aux termes du II de l'article 4 de la loi n° 2014-110 du 6 février 2014, modifié par le VII de l'article 68 de la loi n° 2015-992 du 17 août 2015, ces dispositions entrent en vigueur à compter du 1er janvier 2019."
 },
 {
  "ref": "Décret n° 2024-134, annexe",
  "code": "Décret n° 2024-134, relatif aux achats issus du réemploi ou du recyclage",
  "id": "LEGIARTI000049186009",
  "depuis": "2024-02-24",
  "lien": "https://www.legifrance.gouv.fr/loda/id/LEGITEXT000049185983",
  "texte": "ANNEXE\nLISTE DES CATÉGORIES DE PRODUITS POUR LESQUELS SONT FIXÉES DES PROPORTIONS MINIMALES DE MONTANT ANNUEL D'ACQUISITION DE BIENS ISSUS DU RÉEMPLOI OU DE LA RÉUTILISATION OU COMPORTANT DES MATIèRES RECYCLéES\nLes proportions minimales indiquées sont à respecter par ligne du tableau ci-dessous.\nLigne | Catégories de produits | % issu du réemploi ou de la réutilisation 2024 | % intégrant des matières recyclées 2024 | | % issu du réemploi ou de la réutilisation 2027 | % intégrant des matières recyclées 2027 | | % issu du réemploi ou de la réutilisation 2030 | % intégrant des matières recyclées 2030\n1 | Produits textiles à l'exception des équipements de protection individuels | 8 | 20 | | 15 | 25 | | 15 | 30\n2 | Matériel informatique et téléphonie | 20 | 20 | | 25 | 25 | | 30 | 30\n3 | Matériel de reprographie et d'impression | 20 | 20 | | 25 | 25 | | 25 | 30\n4 | Consommables d'impression | 20 | 20 | | 25 | 25 | | 30 | 30\n5 | Papier | 0 | 40 | | 0 | 40 | | 0 | 40\n6 | Fournitures de bureau | 0 | 30 | | 0 | 40 | | 0 | 50\n7 | Engins de transport et pièces détachées | 20 | 10 | | 20 | 10 | | 25 | 15\n8 | Véhicules et pièces détachées | 5 | 40 | | 10 | 50 | | 10 | 70\n9 | Mobilier et aménagement d'intérieur | 20 | 15 | | 20 | 20 | | 25 | 25\n10 | Mobilier urbain | 5 | 20 | | 5 | 30 | | 5 | 40\n11 | Equipements de collecte des déchets | 5 | 20 | | 10 | 25 | | 15 | 30\n12 | Bocaux et flacons | 10 | 10 | | 15 | 15 | | 20 | 20\n13 | Articles et équipement sportifs | 5 | 20 | | 10 | 25 | | 10 | 30\n14 | Matériel d'entretien des espaces verts | 10 | 10 | | 11 | 10 | | 17 | 15\n15 | Bâtiments modulaires ou préfabriqués | 20 | 20 | | 25 | 25 | | 30 | 30\n16 | Gros électroménager, y compris appareils professionnels | 20 | 20 | | 25 | 25 | | 30 | 30\n17 | Jeux et jouets | 5 | 20 | | 10 | 25 | | 15 | 30",
  "nota": ""
 },
 {
  "ref": "Décret n° 2024-134, art. 2",
  "code": "Décret n° 2024-134, relatif aux achats issus du réemploi ou du recyclage",
  "id": "LEGIARTI000049185997",
  "depuis": "2024-02-24",
  "lien": "https://www.legifrance.gouv.fr/loda/id/LEGITEXT000049185983",
  "texte": "Les catégories de produits et proportions minimales de biens issus du réemploi ou de la réutilisation et les proportions minimales de biens intégrant des matières recyclées devant être acquis par les personnes publiques mentionnées à l'article 1er sont définies en annexe au présent décret. Ces proportions sont exprimées en pourcentage du montant annuel hors taxes de la dépense consacrée à l'achat de chaque catégorie de produits au cours d'une année civile. La liste détaillée des produits relevant de chaque catégorie mentionnée en annexe est précisée par arrêté du ministre chargé de l'économie et du ministre chargé de l'environnement.\nLa valorisation des dons est réalisée sur la base d'un barème prévu par arrêté du ministre chargé de l'économie et du ministre chargé de l'environnement.",
  "nota": ""
 },
 {
  "ref": "Arrêté du 22/12/2022, art. 1",
  "code": "Journal officiel",
  "id": "JORFTEXT000046850496",
  "depuis": "2023-01-01",
  "lien": "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000046850496",
  "texte": "I. - Les données essentielles relatives aux marchés publics transmises par l'acheteur et publiées sur le portail national des données ouvertes sont :\n1° Le numéro d'identification unique du marché public ;\n2° Le numéro d'inscription de l'acheteur, ou du mandataire en cas de groupement, au répertoire des entreprises et de leurs établissements prévu à l'article R. 123-220 du code de commerce ;\n3° La nature du marché public correspondant à l'une des mentions suivantes : marché, marché de partenariat, marché de défense ou de sécurité ;\n4° L'objet du marché public ;\n5° La technique d'achat utilisée correspondant à une ou plusieurs, des mentions suivantes : accord cadre, concours, système de qualification, système d'acquisition dynamique, catalogue électronique, enchère électronique, sans objet ;\n6° La modalité d'exécution du marché public correspondant à une ou plusieurs des mentions suivantes : marché à tranches, bon de commande, marché subséquent, sans objet ;\n7° Pour un marché subséquent le numéro d'identification unique de marché public relevant de la technique d'achat accord-cadre ;\n8° Le principal code du vocabulaire commun pour les marchés publics (CPV) prévu par le règlement (CE) n° 213/2008 du 28 novembre 2007 susvisé ;\n9° La procédure de passation utilisée correspondant à l'une des mentions suivantes : procédure adaptée ; appel d'offres ouvert ; appel d'offres restreint ; procédure avec négociation ; marché passé sans publicité ni mise en concurrence préalable ; dialogue compétitif ;\n10° L'identifiant du lieu principal d'exécution sous la forme d'un code postal ou d'un code INSEE ;\n11° La durée du marché public en nombre de mois ;\n12° La date de notification du marché public par l'acheteur ;\n13° Considération sociale correspondant à une ou plusieurs des mentions suivantes : clause sociale, critère social, marché réservé, pas de considération sociale ;\n14° Considération environnementale correspondant à une ou plusieurs des mentions suivantes : clause environnementale, critère environnemental, pas de considération environnementale ;\n15° Marché public comportant des travaux, services ou fournitures innovants ;\n16° Pour les marchés de fournitures de denrées alimentaires, de véhicules, de produits de santé et d'habillement dont la liste figure dans le tableau de l'annexe II du présent arrêté, la part des produits issus de l'Union européenne, dont la part de produits français, avec laquelle le marché sera exécuté ;\n17° Le CCAG de référence correspondant à l'une des mentions suivantes : travaux, maitrise d'œuvre, fournitures courantes et services, marchés industriels, prestations intellectuelles, techniques de l'information et de la communication, pas de CCAG ;\n18° Le nombre d'offres reçues ;\n19° Le montant HT forfaitaire en euros ou estimé maximum en euros ;\n20° La forme du prix du marché public correspondant à l'une des mentions suivantes : unitaire, forfaitaire, mixte ;\n21° Le type de prix correspondant à une ou plusieurs, des mentions suivantes : définitif ferme, définitif actualisable, définitif révisable, provisoire ;\n22° L'attribution d'une avance ;\n23° Le taux de l'avance attribuée ;\n24° Le ou les numéros d'inscription du ou des titulaires au répertoire des entreprises et de leurs établissements prévu à l'article R. 123-220 du code de commerce, à défaut le numéro de TVA intracommunautaire lorsque le siège social est domicilié dans un Etat membre de l'Union européenne autre que la France ou le numéro en vigueur dans le pays lorsque le siège social est domicilié hors de l'Union européenne ;\n25° Le type de groupement d'opérateurs économiques correspondant à l'une des mentions suivantes : conjoint, solidaire, pas de groupement ;\n26° La sous-traitance déclarée à la passation du marché public ;\n27° La date de publication des données essentielles du marché public.\nII. - Les données essentielles relatives à la déclaration d'un sous-traitant transmises par l'acheteur et publiées sur le portail national des données ouvertes sont :\n1° Le numéro d'identification de l'acte spécial de sous-traitance ;\n2° Le numéro d'inscription du sous-traitant au répertoire des entreprises et de leurs établissements prévu à l'article R. 123-220 du code de commerce, à défaut le numéro de TVA intracommunautaire lorsque le siège social est domicilié dans un Etat membre de l'Union européenne autre que la France ou le numéro en vigueur dans le pays lorsque le siège social est domicilié hors de l'Union européenne ;\n3° La durée du contrat de sous-traitance en nombre de mois ;\n4° La date de notification de l'acte spécial de sous-traitance par l'acheteur ;\n5° Le montant en euros HT attribué au sous-traitant ;\n6° Les modalités de variation du prix du contrat de sous-traitance correspondant à l'une des mentions suivantes : ferme, actualisable ou révisable ;\n7° La date de publication des données essentielles de l'acte spécial de sous-traitance.\nIII. - Les données essentielles relatives aux modifications des marchés publics transmises par l'acheteur et publiées sur le portail national des données ouvertes sont :\n1° Le numéro d'identification de la modification ;\n2° La durée modifiée du marché public en nombre de mois ;\n3° Le montant modifié du marché public en euros HT ;\n4° Le ou les numéros d'inscription du ou des nouveaux titulaires au répertoire des entreprises et de leurs établissements prévu à l'article R. 123-220 du code de commerce, à défaut le numéro de TVA intracommunautaire lorsque le siège social est domicilié dans un Etat membre de l'Union européenne autre que la France ou le numéro en vigueur dans le pays lorsque le siège social est domicilié hors de l'Union européenne ;\n5° La date de notification par l'acheteur de la modification apportée au marché public ;\n6° La date de publication des données essentielles de la modification apportée au marché public.\nLes modifications résultant de la mise en œuvre des clauses de variations de prix sont exonérées de publication sur le portail national des données ouvertes.\nIV. - Les données essentielles relatives à la modification de l'acte spécial de sous-traitance des marchés publics transmises par l'acheteur et publiées sur le portail national des données ouvertes sont :\n1° Le numéro d'identification de l'acte spécial de sous-traitance modifié ;\n2° La durée modifiée du contrat de sous-traitance en nombre de mois ;\n3° La date de notification de la modification de l'acte spécial de sous-traitance par l'acheteur ;\n4° Le montant en euros HT modifié de l'acte spécial de sous-traitance ;\n5° La date de publication des données essentielles de la modification de l'acte spécial de sous-traitance.",
  "nota": "Les arrêtés du 22 décembre 2023 et du 18 mars 2024 ont précisé cet arrêté sans changer la liste des informations."
 },
 {
  "ref": "Avis sur les seuils du 04/12/2026",
  "code": "Journal officiel",
  "id": "JORFTEXT000055182842",
  "depuis": "2026-12-04",
  "lien": "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000055182842",
  "texte": "I. - Seuils de procédure formalisée applicables aux marchés publics : Les seuils mentionnés dans la deuxième partie du code de la commande publique sont les suivants :\n\nPOUVOIRS ADJUDICATEURS |\nFournitures et services : |\na) Autorités publiques centrales sauf dans les cas du c | 140 000 € HT\nb) Autres pouvoirs adjudicateurs | 216 000 € HT\nc) Fournitures des autorités publiques centrales dans le domaine de la défense pour des produits autres que ceux figurant à l'annexe 4 de l'appendice I de l'offre de l'Union européenne au titre de l'Accord sur les marchés publics (2) | 216 000 € HT\nTravaux | 5 404 000 € HT\nENTITÉS ADJUDICATRICES |\nFournitures et services | 432 000 € HT\nTravaux | 5 404 000 € HT\nMARCHÉS DE DÉFENSE OU DE SÉCURITÉ |\nFournitures et services | 2 000 000 € HT\nTravaux | 10 000 000 € HT\n\nII. - Seuil de procédure formalisée applicable aux contrats de concession : le seuil mentionné dans la troisième partie du code de la commande publique est de 5 404 000 € HT.\nIII. - Liste des autorités publiques centrales : les autorités publiques centrales mentionnées dans le code de la commande publique sont les suivantes (3) :\n1° L'Etat, à l'exception des établissements du service de santé des armées ;\n2° Les établissements publics de l'Etat autres que ceux ayant un caractère industriel et commercial, à l'exception des établissements publics de santé ;\n3° Les autorités administratives indépendantes dotées de la personnalité juridique ;\n4° La Caisse des dépôts et consignations ;\n5° L'ordre national de la Légion d'honneur ;\n6° L'Union des groupements d'achats publics (UGAP) ;\n7° La fondation Carnegie ;\n8° La fondation Singer-Polignac.\nIV. - Cet avis est applicable sur l'ensemble du territoire de la République.\nPour son application en Nouvelle-Calédonie, Polynésie française et dans les îles Wallis et Futuna, les montants exprimés en euros sont applicables sous réserve de leur contre-valeur en monnaie locale.\nV. - A compter du 1er janvier 2027, cet avis se substitue à l'avis relatif aux seuils de procédure et à la liste des autorités publiques centrales en droit de la commande publique publié au Journal officiel de la République française le 13 janvier 2026 (NOR : ECOM2600976V), et constitue l'annexe n° 2 du code de la commande publique.\n\n(1) Le présent avis est pris conformément à :\n\nLa directive 2009/81/CE du Parlement européen et du Conseil du 13 juillet 2009 relative à la coordination des procédures de passation de certains marchés de travaux, de fournitures et de services par des pouvoirs adjudicateurs ou entités adjudicatrices dans les domaines de la défense et de la sécurité, et modifiant les directive 2004/17/CE et 2004/18/CE, telle que modifiée par la directive (UE) 2026/2383 du Parlement européen et du Conseil du 21 octobre 2026 modifiant les directives 2009/43/CE et 2009/81/CE en ce qui concerne la simplification des transferts intra-UE de produits liés à la défense et la simplification des marchés publics dans les domaines de la sécurité et de la défense.\n\nLa directive 2014/23/UE du Parlement européen et du Conseil du 26 février 2014 sur l'attribution de contrats de concession, telle que modifiée par le règlement délégué (UE) 2025/2151 de la Commission du 22 octobre 2025.\n\nLa directive 2014/24/UE du Parlement européen et du Conseil du 26 février 2014 sur la passation des marchés publics et abrogeant la directive 2004/18/CE, telle que modifiée par le règlement délégué (UE) 2025/2152 de la Commission du 22 octobre 2025.\n\nLa directive 2014/25/UE du Parlement européen et du Conseil du 26 février 2014 relative à la passation de marchés par des entités opérant dans les secteurs de l'eau, de l'énergie, des transports et des services postaux et abrogeant la directive 2004/17/CE, telle que modifiée par le règlement délégué (UE) 2025/2150 de la Commission du 22 octobre 2025.\n\n(2) L'annexe 4 point 3 de l'offre de l'Union européenne au titre de l'Accord sur les marchés publics révisé est disponible sur le site de l'Organisation mondiale du commerce ( https://www.wto.org/french/tratop_f/gproc_f/gproc_f.htm).\n(3) Les autorités qui succèdent à celles visées par cette liste, par changement de dénomination, par fusion ou par absorption, sont considérées comme des autorités publiques centrales au sens des mêmes articles.",
  "nota": ""
 },
 {
  "ref": "Avis sur les seuils du 13/01/2026",
  "code": "Journal officiel",
  "id": "JORFTEXT000053346567",
  "depuis": "2026-01-13",
  "lien": "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000053346567",
  "texte": "I. - Seuils de procédure formalisée applicables aux marchés publics : Les seuils mentionnés dans la deuxième partie du code de la commande publique sont les suivants :\n\nPOUVOIRS ADJUDICATEURS |\nFournitures et services : |\na) Autorités publiques centrales sauf dans les cas du c) | 140 000 € HT\nb) Autres pouvoirs adjudicateurs | 216 000 € HT\nc) Fournitures des autorités publiques centrales dans le domaine de la défense pour des produits autres que ceux figurant à l'annexe 4 de l'appendice I de l'offre de l'Union européenne au titre de l'Accord sur les marchés publics (2) | 216 000 € HT\nTravaux | 5 404 000 € HT\nENTITÉS ADJUDICATRICES |\nFournitures et services | 432 000 € HT\nTravaux | 5 404 000 € HT\nMARCHÉS DE DÉFENSE OU DE SÉCURITÉ |\nFournitures et services | 432 000 € HT\nTravaux | 5 404 000 € HT\n\nII. - Seuil de procédure formalisée applicable aux contrats de concession : le seuil mentionné dans la troisième partie du code de la commande publique est de 5 404 000 € HT.\nIII. - Liste des autorités publiques centrales : Les autorités publiques centrales mentionnées dans le code de la commande publique sont les suivantes (3) :\n1° L'Etat, à l'exception des établissements du service de santé des armées ;\n2° Les établissements publics de l'Etat autres que ceux ayant un caractère industriel et commercial, à l'exception des établissements publics de santé ;\n3° Les autorités administratives indépendantes dotées de la personnalité juridique ;\n4° La Caisse des dépôts et consignations ;\n5° L'ordre national de la Légion d'honneur ;\n6° L'Union des groupements d'achats publics (UGAP) ;\n7° La fondation Carnegie ;\n8° La fondation Singer-Polignac.\nIV. - Cet avis est applicable sur l'ensemble du territoire de la République.\nPour son application en Nouvelle-Calédonie, Polynésie française et dans les îles Wallis et Futuna, les montants exprimés en euros sont applicables sous réserve de leur contre-valeur en monnaie locale.\nV. - A compter du 1 er janvier 2026, cet avis se substitue à l'avis relatif aux seuils de procédure et à la liste des autorités publiques centrales en droit de la commande publique publié au Journal officiel de la République française le 7 décembre 2023 (NOR : ECOM2530077V), et constitue l'annexe n° 2 du code de la commande publique.\n\nNotes. - (1) Le présent avis est pris conformément à :\n- la directive 2009/81/CE du Parlement européen et du Conseil du 13 juillet 2009 relative à la coordination des procédures de passation de certains marchés de travaux, de fournitures et de services par des pouvoirs adjudicateurs ou entités adjudicatrices dans les domaines de la défense et de la sécurité, et modifiant les directive 2004/17/CE et 2004/18/CE, telle que modifiée par le règlement délégué (UE) 2025/2487 de la Commission du 2 décembre 2025 ;\n- la directive 2014/23/UE du Parlement européen et du Conseil du 26 février 2014 sur l'attribution de contrats de concession, telle que modifiée par le règlement délégué (UE) 2025/2151 de la Commission du 22 octobre 2025 ;\n- la directive 2014/24/UE du Parlement européen et du Conseil du 26 février 2014 sur la passation des marchés publics et abrogeant la directive 2004/18/CE, telle que modifiée par le règlement délégué (UE) 2025/2152 de la Commission du 22 octobre 2025 ;\n- la directive 2014/25/UE du Parlement européen et du Conseil du 26 février 2014 relative à la passation de marchés par des entités opérant dans les secteurs de l'eau, de l'énergie, des transports et des services postaux et abrogeant la directive 2004/17/CE, telle que modifiée par le règlement délégué (UE) 2025/2150 de la Commission du 22 octobre 2025.\n(2) L'annexe 4 point 3 de l'offre de l'Union européenne au titre de l'Accord sur les marchés publics révisé est disponible sur le site de l'Organisation mondiale du commerce ( https://www.wto.org/french/tratop_f/gproc_f/gproc_f.htm).\n(3) Les autorités qui succèdent à celles visées par cette liste, par changement de dénomination, par fusion ou par absorption, sont considérées comme des autorités publiques centrales au sens des mêmes articles.",
  "nota": ""
 },
 {
  "ref": "Décret n° 2026-1213, art. 4",
  "code": "Journal officiel",
  "id": "JORFTEXT000055298054#art. 4",
  "depuis": "2026-12-20",
  "lien": "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000055298054",
  "texte": "Le code du travail est ainsi modifié :\n1° Il est ajouté dans le chapitre III du titre Ier du livre Ier de la huitième partie une section 6 intitulée « Mesure d'anonymisation des agents » et comprenant les articles R. 8113-10, R. 8113-11 et R. 8113-12 ainsi rédigés :\n\n« Art. R. 8113-10. - I. - L'autorisation mentionnée à l'article L. 8113-12 est délivrée par écrit par le directeur régional de l'économie, de l'emploi, du travail et des solidarités pour les agents de contrôle de l'inspection du travail mentionnés à l'article L. 8112-1 du code du travail ou par le directeur général du travail pour les agents de contrôle affectés au groupe national de veille, d'appui, et de contrôle visé à l'article R. 8121-15 du code du travail. L'autorisation indique :\n« 1° L'identité de l'agent de contrôle qui en est bénéficiaire et le numéro d'immatriculation administrative qui lui est attribué ;\n« 2° La procédure au titre de laquelle elle est délivrée ;\n« 3° Les conditions d'exercice du contrôle qui la motivent.\n« En cas d'urgence, l'autorisation peut être délivrée par tout moyen. Dans ce cas, elle est confirmée dès le premier jour ouvrable suivant sa délivrance dans les conditions prévues aux 1° à 3° du présent I.\n« II. - Cette autorisation est valable pour toute la durée de la procédure au titre de laquelle elle est délivrée et pour l'ensemble des actes liés à l'exercice de la mission de l'agent qui en est bénéficiaire.\n\n« Art. R. 8113-11. - Le numéro d'immatriculation administrative mentionné au du I de l'article L. 8113-12 est constitué d'un code composé de caractères alphanumériques attribué individuellement à l'agent et permettant de l'identifier avec certitude.\n« Dans le cas où le numéro d'immatriculation délivré à l'agent ne permet plus d'assurer son anonymat, un nouveau numéro peut lui être attribué par l'autorité compétente.\n\n« Art. R. 8113-12. - Pour l'application du deuxième alinéa du II de l'article L. 8113-12, la requête est adressée, par lettre recommandée avec demande d'avis de réception ou par remise, au greffe de la juridiction de jugement, contre récépissé. » ;\n2° A la première phrase de l'article R. 8211-1, les mots : « sixième alinéa de l'article L. 8224-3, à la seconde phrase du 4° de l'article L. 8256-3 ainsi qu'au dernier alinéa des articles L. 8224-5, L. 8234-1, L. 8234-2, L. 8243-1, L. 8243-2 et L. 8256-7 » sont remplacés par les mots : « 4° de l'article L. 8224-3, au 3° de l'article L. 8224-5, au dernier alinéa des articles L. 8234-1, L. 8234-2, L. 8243-1, L. 8243-2 et L. 8256-7, ainsi qu'au 4° de l'article L. 8256-3 ».\n\n3° Après l'article R. 8222-1, il est inséré un article R. 8222-1-1 ainsi rédigé :\n\n« Art. R. 8222-1-1. - Le montant minimal mentionné au premier alinéa de l'article L. 8222-1-1 est fixé à 5 000 euros hors taxes. »\n4° La première phase de l'article R. 8272-7 est ainsi modifiée :\na) Les mots : « l'employeur verbalisé » sont remplacés par les mots : « la personne concernée » ;\nb) Les mots : « qu'il encourt » sont remplacés par les mots : « qu'elle encourt » ;\n5° L'article R. 8272-8 est ainsi modifié :\na) Au premier alinéa :\ni) Les mots : « ayant servi à commettre l'infraction conformément » sont remplacés par le mot : « mentionnés » ;\nii) Après les mots : « des infractions relevées », sont insérés les mots : « ou des manquements constatés » ;\nb) Au troisième alinéa :\ni) Après les mots : « tout autre matériel », il est inséré le mot : « lui » ;\nii) Les mots : « à l'employeur » sont supprimés ;\n6° Le premier alinéa de l'article R. 8272-9 est ainsi modifié :\na) Les mots : « l'employeur mis en cause » sont remplacés par les mots : « l'entreprise mise en cause » ;\nb) Les mots : « son entreprise » sont remplacés par les mots : « celle-ci » ;\nc) Les mots : « l'établissement mis en cause » sont remplacés par les mots : « le lieu concerné » ;\nd) La seconde occurrence du mot : « employeur » est remplacée par le mot : « concerné ».",
  "nota": ""
 },
 {
  "ref": "Décret n° 2026-1213, art. 5",
  "code": "Journal officiel",
  "id": "JORFTEXT000055298054#art. 5",
  "depuis": "2026-12-20",
  "lien": "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000055298054",
  "texte": "1° Les dispositions du b du 2° de l'article 2 s'appliquent aux contrôles engagés à compter du 25 décembre 2026 et celles du 3° de l'article 4 aux opérations engagées à compter de la même date ;\n2° Les dispositions des a et b du 1° et a du 2° de l'article 2 s'appliquent aux contrôles engagés à compter du 1er janvier 2027 ;\n3° Les dispositions de l'article 1er s'appliquent aux chiffres d'affaires et aux recettes réalisés à compter du 1er janvier 2027 ;\n4° Les dispositions du c du 1° de l'article 2 s'appliquent aux contraintes notifiées à compter du 1er janvier 2027 ;\n5° Les dispositions des c et d du 2° de l'article 2 et le 1° de l'article 4 s'appliquent aux contrôles engagés à compter du lendemain de la publication du présent décret.",
  "nota": ""
 },
 {
  "ref": "Décret n° 2026-1216, art. 1",
  "code": "Journal officiel",
  "id": "JORFTEXT000055309345#art. 1",
  "depuis": "2026-12-22",
  "lien": "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000055309345",
  "texte": "Le décret n° 99-443 du 28 mai 1999 relatif au cahier des clauses techniques générales applicables aux marchés publics de contrôle technique est abrogé.",
  "nota": ""
 },
 {
  "ref": "Décret n° 2026-1216, art. 2",
  "code": "Journal officiel",
  "id": "JORFTEXT000055309345#art. 2",
  "depuis": "2026-12-22",
  "lien": "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000055309345",
  "texte": "Le cahier des clauses techniques générales applicables aux marchés publics de contrôle technique, dans sa rédaction issue du décret n° 99-433 du 28 mai 1999, demeure applicable aux marchés publics qui s'y réfèrent expressément et pour lesquels une consultation a été engagée ou un avis d'appel à la concurrence envoyé à la publication avant l'entrée en vigueur du présent décret.",
  "nota": ""
 },
 {
  "ref": "Décret n° 2026-792, art. 1",
  "code": "Journal officiel",
  "id": "JORFTEXT000054695696",
  "depuis": "2026-08-18",
  "lien": "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000054695696",
  "texte": "Jusqu'au 31 décembre 2026 inclus, les acheteurs mentionnés aux articles L. 1211-1 et L. 1212-1 du code de la commande publique peuvent conclure sans publicité ni mise en concurrence préalables un marché de travaux répondant à un besoin dont la valeur estimée est inférieure à 140 000 euros hors taxes et portant sur l'installation de pompes à chaleur dans les bâtiments ou le raccordement au réseau de chaleur urbain.\nLes dispositions du premier alinéa sont également applicables aux lots portant sur l'installation de pompes à chaleur dans les bâtiments ou le raccordement au réseau de chaleur urbain dont le montant est inférieur à 140 000 euros hors taxes, à la condition que le montant cumulé de ces lots n'excède pas 20 % de la valeur totale estimée de tous les lots.\nLes acheteurs veillent à choisir une offre pertinente, à faire une bonne utilisation des deniers publics et à ne pas contracter systématiquement avec un même opérateur économique lorsqu'il existe une pluralité d'offres susceptibles de répondre au besoin.",
  "nota": ""
 },
 {
  "ref": "Loi n° 75-1334, art. 14-1",
  "code": "LOI n° 75-1334 du 31 décembre 1975",
  "id": "LEGIARTI000006467159",
  "depuis": "2006-01-01",
  "lien": "https://www.legifrance.gouv.fr/loda/article_lc/LEGIARTI000006467159/2006-01-01",
  "texte": "Pour les contrats de travaux de bâtiment et de travaux publics :\n- le maître de l'ouvrage doit, s'il a connaissance de la présence sur le chantier d'un sous-traitant n'ayant pas fait l'objet des obligations définies à l'article 3 ou à l'article 6, ainsi que celles définies à l'article 5, mettre l'entrepreneur principal ou le sous-traitant en demeure de s'acquitter de ces obligations. Ces dispositions s'appliquent aux marchés publics et privés ;\n- si le sous-traitant accepté, et dont les conditions de paiement ont été agréées par le maître de l'ouvrage dans les conditions définies par décret en Conseil d'Etat, ne bénéficie pas de la délégation de paiement, le maître de l'ouvrage doit exiger de l'entrepreneur principal qu'il justifie avoir fourni la caution.\nLes dispositions ci-dessus concernant le maître de l'ouvrage ne s'appliquent pas à la personne physique construisant un logement pour l'occuper elle-même ou le faire occuper par son conjoint, ses ascendants, ses descendants ou ceux de son conjoint.\nLes dispositions du deuxième alinéa s'appliquent également au contrat de sous-traitance industrielle lorsque le maître de l'ouvrage connaît son existence, nonobstant l'absence du sous-traitant sur le chantier. Les dispositions du troisième alinéa s'appliquent également au contrat de sous-traitance industrielle.",
  "nota": ""
 },
 {
  "ref": "Loi n° 2021-1109, art. 1",
  "code": "LOI n°2021-1109 du 24 août 2021",
  "id": "LEGIARTI000043968705",
  "depuis": "2021-08-26",
  "lien": "https://www.legifrance.gouv.fr/loda/article_lc/LEGIARTI000043968705/2021-08-26",
  "texte": "I. - Lorsque la loi ou le règlement confie directement l'exécution d'un service public à un organisme de droit public ou de droit privé, celui-ci est tenu d'assurer l'égalité des usagers devant le service public et de veiller au respect des principes de laïcité et de neutralité du service public. Il prend les mesures nécessaires à cet effet et, en particulier, il veille à ce que ses salariés ou les personnes sur lesquelles il exerce une autorité hiérarchique ou un pouvoir de direction, lorsqu'ils participent à l'exécution du service public, s'abstiennent notamment de manifester leurs opinions politiques ou religieuses, traitent de façon égale toutes les personnes et respectent leur liberté de conscience et leur dignité.\nCet organisme veille également à ce que toute autre personne à laquelle il confie, en tout ou partie, l'exécution du service public s'assure du respect de ces obligations.\nLes organismes mentionnés à l'article L. 411-2 du code de la construction et de l'habitation et les sociétés d'économie mixte de construction et de gestion de logements sociaux agréées dans les conditions prévues à l'article L. 481-1 du même code, lorsqu'ils participent à l'exécution du service public, ainsi que les entreprises ferroviaires, lorsqu'elles assurent des services librement organisés de transport ferroviaire de voyageurs mentionnés à l'article L. 2121-12 du code des transports, à l'exception des services de transport international de voyageurs, sont soumis aux obligations mentionnées au premier alinéa du présent I.\nLes dispositions réglementaires applicables aux organismes mentionnés au présent I précisent les modalités de contrôle et de sanction des obligations mentionnées au présent I.\nII. - Lorsqu'un contrat de la commande publique, au sens de l'article L. 2 du code de la commande publique, a pour objet, en tout ou partie, l'exécution d'un service public, son titulaire est tenu d'assurer l'égalité des usagers devant le service public et de veiller au respect des principes de laïcité et de neutralité du service public. Il prend les mesures nécessaires à cet effet et, en particulier, il veille à ce que ses salariés ou les personnes sur lesquelles il exerce une autorité hiérarchique ou un pouvoir de direction, lorsqu'ils participent à l'exécution du service public, s'abstiennent notamment de manifester leurs opinions politiques ou religieuses, traitent de façon égale toutes les personnes et respectent leur liberté de conscience et leur dignité.\nLe titulaire du contrat veille également à ce que toute autre personne à laquelle il confie pour partie l'exécution du service public s'assure du respect de ces obligations. Il est tenu de communiquer à l'acheteur chacun des contrats de sous-traitance ou de sous-concession ayant pour effet de faire participer le sous-traitant ou le sous-concessionnaire à l'exécution de la mission de service public.\nLes clauses du contrat rappellent ces obligations et précisent les modalités de contrôle et de sanction du cocontractant lorsque celui-ci n'a pas pris les mesures adaptées pour les mettre en œuvre et faire cesser les manquements constatés.\nIII. - Le dernier alinéa du II s'applique aux contrats de la commande publique pour lesquels une consultation est engagée ou un avis de publicité est envoyé à la publication à compter de la publication de la présente loi.\nLes contrats pour lesquels une consultation ou un avis de publicité est en cours à la date de publication de la présente loi et les contrats en cours à cette même date sont modifiés, en tant que de besoin, pour se conformer aux obligations mentionnées au dernier alinéa du II dans un délai d'un an à compter de cette date ; toutefois, cette obligation de mise en conformité ne s'applique pas à ceux de ces contrats dont le terme intervient au cours des dix-huit mois suivant la publication de la présente loi.",
  "nota": ""
 },
 {
  "ref": "Loi n° 2026-403, art. 13",
  "code": "LOI n°2026-403 du 26 mai 2026",
  "id": "LEGIARTI000054133232",
  "depuis": "2026-05-28",
  "lien": "https://www.legifrance.gouv.fr/loda/article_lc/LEGIARTI000054133232/2026-05-28",
  "texte": "I. - Les acheteurs peuvent conclure un marché de travaux sans publicité ni mise en concurrence préalables pour répondre à un besoin dont la valeur estimée est inférieure au seuil européen applicable aux marchés de fournitures et de services passés par les autorités publiques centrales agissant en tant que pouvoirs adjudicateurs et qui figure dans un avis annexé au code de la commande publique.\nLe premier alinéa est également applicable aux lots qui portent sur des travaux dont le montant est inférieur au même seuil, à la condition que le montant cumulé de ces lots n'excède pas 20 % de la valeur totale estimée de tous les lots.\nLes acheteurs veillent à choisir une offre pertinente, à faire une bonne utilisation des deniers publics et à ne pas contracter systématiquement avec un même opérateur économique lorsqu'il existe une pluralité d'offres susceptibles de répondre au besoin.\nII. - Le I entre en vigueur le 1 er janvier 2027 et s'applique aux marchés publics pour lesquels une consultation est engagée ou un avis d'appel à la concurrence est envoyé à la publication à compter du 1 er janvier 2027.\nIII. - Le présent article est applicable aux marchés publics conclus par l'Etat et ses établissements publics dans les îles Wallis et Futuna, en Polynésie française, en Nouvelle-Calédonie et dans les Terres australes et antarctiques françaises.",
  "nota": ""
 },
 {
  "ref": "Loi n° 2026-403, art. 16",
  "code": "LOI n°2026-403 du 26 mai 2026",
  "id": "LEGIARTI000054133238",
  "depuis": "2026-05-28",
  "lien": "https://www.legifrance.gouv.fr/loda/article_lc/LEGIARTI000054133238/2026-05-28",
  "texte": "I. - L'acheteur peut passer un marché public sans publicité ni mise en concurrence préalables portant sur des travaux, des fournitures ou des services innovants, au sens du second alinéa de l'article L. 2172-3 du code de la commande publique, et répondant à un besoin dont la valeur estimée est inférieure au seuil européen applicable aux marchés de fournitures et de services passés par les autorités publiques centrales agissant en tant que pouvoirs adjudicateurs et qui figure dans un avis annexé au même code.\nLe premier alinéa du présent I est également applicable aux lots dont le montant est inférieur au seuil mentionné au même premier alinéa pour les marchés de travaux et à 80 000 euros hors taxes pour les marchés de services et de fournitures, à la condition que le montant cumulé de ces lots n'excède pas 20 % de la valeur totale estimée de tous les lots.\nLorsqu'il fait usage de cette faculté, l'acheteur veille à choisir une offre pertinente, à faire une bonne utilisation des deniers publics et à ne pas contracter systématiquement avec un même opérateur économique lorsqu'il existe une pluralité d'offres susceptibles de répondre au besoin.\nII. - Le I entre en vigueur le 1 er juillet 2026 et s'applique aux marchés publics pour lesquels une consultation est engagée ou un avis d'appel à la concurrence est envoyé à la publication à compter de cette même date.\nIII. - Le présent article est applicable aux marchés publics conclus par l'Etat et ses établissements publics dans les îles Wallis et Futuna, en Polynésie française, en Nouvelle-Calédonie et dans les Terres australes et antarctiques françaises.",
  "nota": ""
 },
 {
  "ref": "Loi n° 2020-105, art. 58",
  "code": "Loi n° 2020-105, du 10 février 2020, contre le gaspillage",
  "id": "LEGIARTI000041554728",
  "depuis": "2020-02-12",
  "lien": "https://www.legifrance.gouv.fr/loda/id/LEGITEXT000041554509",
  "texte": "I. - A compter du 1er janvier 2021, les biens acquis annuellement par les services de l'Etat ainsi que par les collectivités territoriales et leurs groupements sont issus du réemploi ou de la réutilisation ou intègrent des matières recyclées dans des proportions de 20 % à 100 % selon le type de produit.\nII. - En cas de contrainte opérationnelle liée à la défense nationale ou de contrainte technique significative liée à la nature de la commande publique, le pouvoir adjudicateur n'est pas soumis à l'obligation prévue au I.\nIII. - Un décret en Conseil d'Etat fixe la liste des produits concernés et, pour chaque produit, les taux pouvant être issus du réemploi, de la réutilisation ou du recyclage correspondant à ces produits.",
  "nota": ""
 },
 {
  "ref": "RGPD, art. 28",
  "code": "Règlement général sur la protection des données",
  "id": "CELEX:32016R0679#28",
  "depuis": "2018-05-25",
  "lien": "https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX:02016R0679-20160504",
  "texte": "1. Lorsqu'un traitement doit être effectué pour le compte d'un responsable du traitement, celui-ci fait uniquement appel à des sous-traitants qui présentent des garanties suffisantes quant à la mise en œuvre de mesures techniques et organisationnelles appropriées de manière à ce que le traitement réponde aux exigences du présent règlement et garantisse la protection des droits de la personne concernée.\n2. Le sous-traitant ne recrute pas un autre sous-traitant sans l'autorisation écrite préalable, spécifique ou générale, du responsable du traitement. Dans le cas d'une autorisation écrite générale, le sous-traitant informe le responsable du traitement de tout changement prévu concernant l'ajout ou le remplacement d'autres sous-traitants, donnant ainsi au responsable du traitement la possibilité d'émettre des objections à l'encontre de ces changements.\n3. Le traitement par un sous-traitant est régi par un contrat ou un autre acte juridique au titre du droit de l'Union ou du droit d'un État membre, qui lie le sous-traitant à l'égard du responsable du traitement, définit l'objet et la durée du traitement, la nature et la finalité du traitement, le type de données à caractère personnel et les catégories de personnes concernées, et les obligations et les droits du responsable du traitement. Ce contrat ou cet autre acte juridique prévoit, notamment, que le sous-traitant:\na) ne traite les données à caractère personnel que sur instruction documentée du responsable du traitement, y compris en ce qui concerne les transferts de données à caractère personnel vers un pays tiers ou à une organisation internationale, à moins qu'il ne soit tenu d'y procéder en vertu du droit de l'Union ou du droit de l'État membre auquel le sous-traitant est soumis; dans ce cas, le sous-traitant informe le responsable du traitement de cette obligation juridique avant le traitement, sauf si le droit concerné interdit une telle information pour des motifs importants d'intérêt public;\nb) veille à ce que les personnes autorisées à traiter les données à caractère personnel s'engagent à respecter la confidentialité ou soient soumises à une obligation légale appropriée de confidentialité;\nc) prend toutes les mesures requises en vertu de l'article 32;\nd) respecte les conditions visées aux paragraphes 2 et 4 pour recruter un autre sous-traitant;\ne) tient compte de la nature du traitement, aide le responsable du traitement, par des mesures techniques et organisationnelles appropriées, dans toute la mesure du possible, à s'acquitter de son obligation de donner suite aux demandes dont les personnes concernées le saisissent en vue d'exercer leurs droits prévus au chapitre III;\nf) aide le responsable du traitement à garantir le respect des obligations prévues aux articles 32 à 36, compte tenu de la nature du traitement et des informations à la disposition du sous-traitant;\ng) selon le choix du responsable du traitement, supprime toutes les données à caractère personnel ou les renvoie au responsable du traitement au terme de la prestation de services relatifs au traitement, et détruit les copies existantes, à moins que le droit de l'Union ou le droit de l'État membre n'exige la conservation des données à caractère personnel; et\nh) met à la disposition du responsable du traitement toutes les informations nécessaires pour démontrer le respect des obligations prévues au présent article et pour permettre la réalisation d'audits, y compris des inspections, par le responsable du traitement ou un autre auditeur qu'il a mandaté, et contribuer à ces audits.\nEn ce qui concerne le point h) du premier alinéa, le sous-traitant informe immédiatement le responsable du traitement si, selon lui, une instruction constitue une violation du présent règlement ou d'autres dispositions du droit de l'Union ou du droit des États membres relatives à la protection des données.\n4. Lorsqu'un sous-traitant recrute un autre sous-traitant pour mener des activités de traitement spécifiques pour le compte du responsable du traitement, les mêmes obligations en matière de protection de données que celles fixées dans le contrat ou un autre acte juridique entre le responsable du traitement et le sous-traitant conformément au paragraphe 3, sont imposées à cet autre sous-traitant par contrat ou au moyen d'un autre acte juridique au titre du droit de l'Union ou du droit d'un État membre, en particulier pour ce qui est de présenter des garanties suffisantes quant à la mise en œuvre de mesures techniques et organisationnelles appropriées de manière à ce que le traitement réponde aux exigences du présent règlement. Lorsque cet autre sous-traitant ne remplit pas ses obligations en matière de protection des données, le sous-traitant initial demeure pleinement responsable devant le responsable du traitement de l'exécution par l'autre sous-traitant de ses obligations.\n5. L'application, par un sous-traitant, d'un code de conduite approuvé comme le prévoit l'article 40 ou d'un mécanisme de certification approuvé comme le prévoit l'article 42 peut servir d'élément pour démontrer l'existence des garanties suffisantes conformément aux paragraphes 1 et 4 du présent article.\n6. Sans préjudice d'un contrat particulier entre le responsable du traitement et le sous-traitant, le contrat ou l'autre acte juridique visé aux paragraphes 3 et 4 du présent article peut être fondé, en tout ou en partie, sur les clauses contractuelles types visées aux paragraphes 7 et 8 du présent article, y compris lorsqu'elles font partie d'une certification délivrée au responsable du traitement ou au sous-traitant en vertu des articles 42 et 43.\n7. La Commission peut établir des clauses contractuelles types pour les questions visées aux paragraphes 3 et 4 du présent article et conformément à la procédure d'examen visée à l'article 93, paragraphe 2.\n8. Une autorité de contrôle peut adopter des clauses contractuelles types pour les questions visées aux paragraphes 3 et 4 du présent article et conformément au mécanisme de contrôle de la cohérence visé à l'article 63.\n9. Le contrat ou l'autre acte juridique visé aux paragraphes 3 et 4 se présente sous une forme écrite, y compris en format électronique.\n10. Sans préjudice des articles 82, 83 et 84, si, en violation du présent règlement, un sous-traitant détermine les finalités et les moyens du traitement, il est considéré comme un responsable du traitement pour ce qui concerne ce traitement.",
  "nota": ""
 }
]; // nodate : textes officiels
  const JURISPRUDENCE = [
 {
  "sujet": "Achat sous les seuils",
  "decision": "Conseil d’État, 19 octobre 2026, n° 513188",
  "lien": "https://www.legifrance.gouv.fr/ceta/id/CETATEXT000055002187",
  "dit": "Les seuils sont valides, mais les grands principes s’appliquent quand même",
  "regle": "RG-14",
  "extraits": [
   "Les acheteurs qui peuvent conclure un marché public sans publicité ni mise en concurrence préalables en vertu des dispositions de l’article R. 2122-8 du code de la commande publique doivent néanmoins respecter les principes énoncés à l’article L. 3 du code de la commande publique selon des modalités qu’ils déterminent, sous le contrôle du juge, en fonction de la nature et du montant du marché en cause. Ils doivent en particulier veiller à choisir une offre pertinente, à faire une bonne utilisation des deniers publics et à ne pas contracter systématiquement avec un même opérateur économique lorsqu’il existe une pluralité d’offres susceptibles de répondre au besoin"
  ]
 },
 {
  "sujet": "Demande de plusieurs devis",
  "decision": "Conseil d’État, 17 avril 2026, n° 503412",
  "lien": "https://www.legifrance.gouv.fr/ceta/id/CETATEXT000053910851",
  "dit": "Demander des devis ne déclenche pas la procédure adaptée, sauf si la commune écrit qu’elle s’y soumet",
  "regle": "RG-03",
  "extraits": [
   "la circonstance que celui-ci ait, avant de le conclure, fait le choix de procéder à une certaine forme de publicité ou d'avoir recours à une mise en concurrence",
   "L'application de ces procédures ne saurait en effet, dans un tel cas, que résulter de ce que l'acheteur y a expressément fait référence dans le règlement de la consultation, en indiquant s'y soumettre."
  ]
 },
 {
  "sujet": "Deux propositions comparées",
  "decision": "Tribunal administratif de Dijon, 2 octobre 2025, n° 2400004",
  "lien": "https://opendata.justice-administrative.fr/recherche/shareFile/TA21/DTA_2400004_20251002",
  "dit": "La commune gagne : deux entreprises comparées, offre pertinente, budget maîtrisé",
  "regle": "RG-14",
  "extraits": [
   "la commune de Charnay-lès-Mâcon a mis en concurrence deux sociétés pour le projet, que l’offre de la société Auduc Marot est pertinente et qu’au vu de l’enveloppe financière des deux projets concurrents, la collectivité a fait une bonne utilisation des deniers publics"
  ]
 },
 {
  "sujet": "Devis signé",
  "decision": "Tribunal administratif de Clermont-Ferrand, 17 novembre 2026, n° 2301083",
  "lien": "https://opendata.justice-administrative.fr/recherche/shareFile/TA63/DTA_2301083_20261117",
  "dit": "Un devis approuvé est un contrat. Une commune qui l’a annulé a été condamnée à payer la marge perdue, 2 750 €. Un appel reste possible",
  "regle": "RG-22",
  "extraits": [
   "Ce courrier se clôturait par l’information selon laquelle, en vertu de l’article L. 2195-3 du code de la commande publique et du 5° de l’article L. 6 du même code, l’acheteur a la possibilité de résilier le marché pour un motif d’intérêt général",
   "Il y a lieu, dans ces conditions, d’indemniser la société requérante de l’intégralité du préjudice qu’elle a subi, tiré du manque à gagner du fait de la résiliation du marché en litige, en lui allouant la somme de 2 750 euros"
  ]
 },
 {
  "sujet": "Devis accepté par courriel",
  "decision": "Tribunal administratif de Toulouse, 27 novembre 2025, n° 2300884",
  "lien": "https://opendata.justice-administrative.fr/recherche/shareFile/TA31/DTA_2300884_20251127",
  "dit": "Un simple courriel d’acceptation suffit à former le marché",
  "regle": "RG-22",
  "extraits": [
   "Par un courriel du 16 janvier 2019, ce commandant a accepté le devis, a indiqué à la société qu’il lui transmettrait dès réception la réquisition préfectorale et lui a demandé d’établir la facturation à l’ordre de la préfecture du Lot.",
   "Dans ces conditions, la société requérante et le préfet du Lot doivent être regardés comme ayant conclu, antérieurement à l’arrêté du 17 janvier 2019, un marché public de services pour un montant de 8 960,16 euros TTC."
  ]
 },
 {
  "sujet": "Marque déguisée",
  "decision": "Conseil d’État, 11 septembre 2006, n° 257545",
  "lien": "https://www.legifrance.gouv.fr/ceta/id/CETATEXT000008218612",
  "dit": "Attribution annulée : la commune avait recopié le catalogue d’un fabricant de pavés en effaçant son nom",
  "regle": "RG-15",
  "extraits": [
   "dès lors que ces spécifications propres à une marque de pavés ne sont pas justifiées par l'objet du contrat, la cour n'a commis aucune erreur de droit en jugeant que la commune, en reprenant au titre des exigences posées par le règlement de la consultation les normes et caractéristiques de cette marque, a porté atteinte au principe d'égalité entre les candidats",
   "une annexe dont il n'est pas contesté qu'elle est la copie d'une page du catalogue des produits Quartzo dont la commune a fait disparaître le nom"
  ]
 },
 {
  "sujet": "Exigence qui avantage une entreprise",
  "decision": "Conseil d’État, 16 juin 2026, n° 513564",
  "lien": "https://www.legifrance.gouv.fr/ceta/id/CETATEXT000054280090",
  "dit": "L’exigence doit être nécessaire à la bonne exécution (affaire de concession)",
  "regle": "RG-15",
  "extraits": [
   "elle ne saurait, sans porter atteinte au principe d'égalité entre les candidats à l'attribution d'un contrat de la commande publique, fixer des exigences susceptibles d'avantager ou de désavantager certains candidats qui ne seraient pas nécessaires à la bonne exécution du contrat"
  ]
 },
 {
  "sujet": "Entreprise locale",
  "decision": "Conseil d’État, 14 janvier 1998, n° 168688",
  "lien": "https://www.legifrance.gouv.fr/ceta/id/CETATEXT000007949527",
  "dit": "Être déjà implanté sur place ne peut pas être une condition ; s’engager à créer une antenne peut suffire",
  "regle": "RG-16",
  "extraits": [
   "n'aurait pu légalement faire de l'existence d'une implantation préalable dans le département une condition à l'obtention du marché",
   "l'obligation, justifiée en l'espèce par l'objet du marché, de posséder une \"antenne\" locale pouvait être satisfaite au regard des critères qu'il avait établis, par l'engagement pris par l'entreprise candidate de créer une telle \"antenne\" si le marché lui était attribué"
  ]
 },
 {
  "sujet": "Critères annoncés",
  "decision": "Conseil d’État, 30 janvier 2009, n° 290236",
  "lien": "https://www.legifrance.gouv.fr/ceta/id/CETATEXT000020212987",
  "dit": "Les critères et leur mise en œuvre sont connus dès le départ, selon le montant",
  "regle": "RG-17",
  "extraits": [
   "l'information appropriée des candidats sur les critères d'attribution d'un marché public est nécessaire, dès l'engagement de la procédure d'attribution du marché, dans l'avis d'appel public à concurrence ou le cahier des charges tenu à la disposition des candidats"
  ]
 },
 {
  "sujet": "Sous-critères",
  "decision": "Conseil d’État, 18 juin 2010, n° 337377",
  "lien": "https://www.legifrance.gouv.fr/ceta/id/CETATEXT000022364688",
  "dit": "Un sous-critère qui pèse sur les offres est annoncé avec son poids (procédure formalisée)",
  "regle": "RG-17",
  "extraits": [
   "il doit porter à la connaissance des candidats la pondération ou la hiérarchisation de ces sous-critères dès lors que, eu égard à leur nature et à l'importance de cette pondération ou hiérarchisation, ils sont susceptibles d'exercer une influence sur la présentation des offres par les candidats ainsi que sur leur sélection et doivent en conséquence être eux-mêmes regardés comme des critères de sélection"
  ]
 },
 {
  "sujet": "Expérience",
  "decision": "Conseil d’État, 2 août 2011, n° 348254",
  "lien": "https://www.legifrance.gouv.fr/ceta/id/CETATEXT000024448442",
  "dit": "Critère possible en procédure adaptée, si l’achat l’exige et sans discriminer",
  "regle": "RG-17",
  "extraits": [
   "un critère reposant sur l'expérience des candidats, et donc sur leurs références portant sur l'exécution d'autres marchés, lorsque sa prise en compte est rendue objectivement nécessaire par l'objet du marché et la nature des prestations à réaliser et n'a pas d'effet discriminatoire"
  ]
 },
 {
  "sujet": "Critère social",
  "decision": "Conseil d’État, 25 mai 2018, n° 417580",
  "lien": "https://www.legifrance.gouv.fr/ceta/id/CETATEXT000036945776",
  "dit": "Un critère social porte sur le marché, pas sur la politique générale de l’entreprise",
  "regle": "RG-05",
  "extraits": [
   "ces dispositions n'ont, en revanche, ni pour objet ni pour effet de permettre l'utilisation d'un critère relatif à la politique générale de l'entreprise en matière sociale, apprécié au regard de l'ensemble de son activité et indistinctement applicable à l'ensemble des marchés de l'acheteur, indépendamment de l'objet ou des conditions d'exécution propres au marché en cause"
  ]
 },
 {
  "sujet": "Délai et cohérence des pièces",
  "decision": "Conseil d’État, 5 août 2009, n° 307117",
  "lien": "https://www.legifrance.gouv.fr/ceta/id/CETATEXT000020964237",
  "dit": "Procédure annulée : délai de réponse trop court et durées contradictoires entre les pièces",
  "regle": "RG-21",
  "extraits": [
   "pour juger insuffisant le délai laissé aux candidats pour présenter une offre",
   "les documents de la consultation recelaient des contradictions ne permettant pas aux candidats de connaître avec précision la durée d'exécution du marché"
  ]
 },
 {
  "sujet": "Note de prix",
  "decision": "Conseil d’État, 3 novembre 2014, n° 373362",
  "lien": "https://www.legifrance.gouv.fr/ceta/id/CETATEXT000029691320",
  "dit": "Une formule qui écrase les écarts de prix est irrégulière",
  "regle": "RG-18",
  "extraits": [
   "une telle méthode de notation avait pour effet de neutraliser les écarts entre les prix de sorte que les offres ne pouvaient être différenciées qu'au regard des autres critères de sélection et qu'elle était ainsi susceptible de conduire à ce que l'offre économiquement la plus avantageuse ne soit pas choisie",
   "ces méthodes de notation sont entachées d'irrégularité si, en méconnaissance des principes fondamentaux d'égalité de traitement des candidats et de transparence des procédures, elles sont par elles-mêmes de nature à priver de leur portée les critères de sélection ou à neutraliser leur pondération",
   "une telle méthode de notation avait pour effet de neutraliser les écarts entre les prix"
  ]
 },
 {
  "sujet": "Note fixée par le candidat",
  "decision": "Conseil d’État, 22 novembre 2019, n° 418460",
  "lien": "https://www.legifrance.gouv.fr/ceta/id/CETATEXT000039417333",
  "dit": "Une note que l’entreprise se donne elle-même doit pouvoir être vérifiée par l’acheteur",
  "regle": "RG-10",
  "extraits": [
   "Une méthode de notation des offres par laquelle le pouvoir adjudicateur laisse aux candidats le soin de fixer, pour l'un des critères ou sous-critères, la note qu'ils estiment devoir leur être attribuée est, par elle-même, de nature à priver de portée utile le critère ou sous-critère en cause si cette note ne peut donner lieu à vérification au stade de l'analyse des offres, quand bien même les documents de la consultation prévoiraient que le candidat attributaire qui ne respecterait pas, lors de l'exécution du marché, les engagements que cette note entend traduire pourrait, de ce fait, se voir infliger des pénalités."
  ]
 },
 {
  "sujet": "Offre incomplète",
  "decision": "Conseil d’État, 3 juillet 2025, n° 501774",
  "lien": "https://www.legifrance.gouv.fr/ceta/id/CETATEXT000051847479",
  "dit": "Une pièce exigée et absente rend l’offre irrégulière ; une information seulement utile à la note, non",
  "regle": "RG-20",
  "extraits": [
   "Cette obligation ne fait pas obstacle à ce que ces documents prévoient en outre la communication, par les soumissionnaires, d'éléments d'information qui, sans être nécessaires pour la définition ou l'appréciation des offres et sans que leur communication doive donc être prescrite à peine d'irrégularité de l'offre, sont utiles au pouvoir adjudicateur pour lui permettre d'apprécier la valeur des offres au regard d'un critère ou d'un sous-critère et précisent qu'en l'absence de ces informations, l'offre sera notée zéro au regard du critère ou du sous-critère en cause."
  ]
 },
 {
  "sujet": "Prix trop bas",
  "decision": "Conseil d’État, 29 mai 2013, n° 366606",
  "lien": "https://www.legifrance.gouv.fr/ceta/id/CETATEXT000027479457",
  "dit": "On demande d’abord des explications ; un simple écart avec les autres ne suffit pas",
  "regle": "RG-19",
  "extraits": [
   "il incombe au pouvoir adjudicateur qui constate qu'une offre paraît anormalement basse de solliciter auprès de son auteur toutes précisions et justifications de nature à expliquer le prix proposé",
   "en se fondant ainsi, pour estimer que l'offre de l'attributaire était anormalement basse, sur le seul écart de prix avec l'offre concurrente, sans rechercher si le prix en cause était en lui-même manifestement sous-évalué et, ainsi, susceptible de compromettre la bonne exécution du marché, le juge des référés a commis une erreur de droit"
  ]
 },
 {
  "sujet": "Négociation",
  "decision": "Conseil d’État, 30 novembre 2011, n° 353121",
  "lien": "https://www.legifrance.gouv.fr/ceta/id/CETATEXT000024911131",
  "dit": "Possible en procédure adaptée, à égalité entre les candidats",
  "regle": "RG-17",
  "extraits": [
   "peut librement choisir les candidats avec lesquels il souhaite négocier et peut en conséquence, dans le respect du principe d'égalité de traitement entre les candidats, admettre à la négociation les candidats ayant remis des offres inappropriées, irrégulières ou inacceptables et ne pas les éliminer d'emblée"
  ]
 },
 {
  "sujet": "Conflit d’intérêts",
  "decision": "Conseil d’État, 14 octobre 2015, n° 390968",
  "lien": "https://www.legifrance.gouv.fr/ceta/id/CETATEXT000031315648",
  "dit": "Un lien récent avec l’attributaire suffit à faire douter de l’impartialité",
  "regle": "RG-23",
  "extraits": [
   "le caractère encore très récent de leur collaboration, à un haut niveau de responsabilité, pouvait légitimement faire naître un doute sur la persistance de tels intérêts et par voie de conséquence sur l'impartialité de la procédure suivie par la région Nord-Pas-de-Calais"
  ]
 },
 {
  "sujet": "Secret des prix",
  "decision": "Conseil d’État, 30 mars 2016, n° 375529",
  "lien": "https://www.legifrance.gouv.fr/ceta/id/CETATEXT000032346668",
  "dit": "Le prix global est en principe communicable, le bordereau de prix unitaires non",
  "regle": "RG-25",
  "extraits": [
   "l'acte d'engagement, le prix global de l'offre et les prestations proposées par l'entreprise attributaire sont en principe communicables, le bordereau unitaire de prix de l'entreprise attributaire, en ce qu'il reflète la stratégie commerciale de l'entreprise opérant dans un secteur d'activité et qu'il est susceptible, ainsi, de porter atteinte au secret commercial, n'est quant à lui, en principe, pas communicable"
  ]
 },
 {
  "sujet": "Recours et signature",
  "decision": "Conseil d’État, 8 décembre 2026, n° 515874",
  "lien": "https://www.legifrance.gouv.fr/ceta/id/CETATEXT000055232691",
  "dit": "Une commune paie 10 000 € de pénalité pour avoir signé pendant un recours, après avoir mal indiqué le tribunal",
  "regle": "RG-26",
  "extraits": [
   "lorsque le contrat a été signé en méconnaissance de l’obligation de suspension prévue à l’article L. 551-4 du même code, le juge du référé contractuel est tenu soit de priver d’effets le contrat en l’annulant ou en le résiliant, soit de prononcer une sanction de substitution consistant en une pénalité financière ou une réduction de sa durée",
   "il y a lieu d’infliger à la commune de Petit-Canal une pénalité financière de 10 000 euros",
   "l’erreur de ces sociétés sur la juridiction compétente résultait d’indications erronées données par le mandataire du pouvoir adjudicateur sur les voies de recours",
   "Cette interdiction de signer s’impose au pouvoir adjudicateur dès lors qu’il a été informé de cette saisine."
  ]
 },
 {
  "sujet": "Pénalités de retard",
  "decision": "Conseil d’État, 19 juillet 2017, n° 392707",
  "lien": "https://www.legifrance.gouv.fr/ceta/id/CETATEXT000035245504",
  "dit": "Elles s’appliquent même sans préjudice ; le juge peut réduire celles qui sont manifestement excessives",
  "regle": "RG-04",
  "extraits": [
   "elles sont applicables au seul motif qu'un retard dans l'exécution du marché est constaté et alors même que le pouvoir adjudicateur n'aurait subi aucun préjudice",
   "il peut, à titre exceptionnel, saisi de conclusions en ce sens par une partie, modérer ou augmenter les pénalités de retard résultant du contrat si elles atteignent un montant manifestement excessif ou dérisoire, eu égard au montant du marché et compte tenu de l'ampleur du retard constaté dans l'exécution des prestations"
  ]
 },
 {
  "sujet": "Offre dénaturée",
  "decision": "Tribunal administratif de Melun, 27 novembre 2026, n° 2618286",
  "lien": "https://opendata.justice-administrative.fr/recherche/shareFile/TA77/DTA_2618286_20261127",
  "dit": "Le juge vérifie que l’acheteur n’a pas manifestement altéré le contenu d’une offre",
  "regle": "RG-24",
  "extraits": [
   "de vérifier que le pouvoir adjudicateur n'a pas dénaturé le contenu d'une offre en en méconnaissant ou en en altérant manifestement les termes"
  ]
 },
 {
  "sujet": "Ce que dit la délibération",
  "decision": "Conseil d’État, 13 octobre 2004, n° 254007",
  "lien": "https://www.legifrance.gouv.fr/ceta/id/CETATEXT000008176734",
  "dit": "Sans délégation, le conseil autorise le maire à signer en indiquant l’objet précis, le montant exact et l’entreprise",
  "regle": "RG-52",
  "extraits": [
   "le conseil municipal doit, sauf à méconnaître l'étendue de sa compétence, se prononcer sur tous les éléments essentiels du contrat à intervenir, au nombre desquels figurent notamment l'objet précis de celui-ci, tel qu'il ressort des pièces constitutives du marché, mais aussi son montant exact et l'identité de son attributaire"
  ]
 },
 {
  "sujet": "Contrat déjà signé",
  "decision": "Conseil d’État, 4 avril 2014, n° 358994",
  "lien": "https://www.legifrance.gouv.fr/ceta/id/CETATEXT000028823786",
  "dit": "Un tiers lésé peut contester le contrat pendant deux mois après sa publicité. La délibération qui autorise à signer ne s’attaque pas séparément",
  "regle": "RG-45",
  "extraits": [
   "ce recours doit être exercé, y compris si le contrat contesté est relatif à des travaux publics, dans un délai de deux mois à compter de l'accomplissement des mesures de publicité appropriées, notamment au moyen d'un avis mentionnant à la fois la conclusion du contrat et les modalités de sa consultation dans le respect des secrets protégés par la loi",
   "la légalité du choix du cocontractant, de la délibération autorisant la conclusion du contrat et de la décision de le signer, ne peut être contestée qu'à l'occasion du recours ainsi défini"
  ]
 },
 {
  "sujet": "Travaux en plus",
  "decision": "Cour administrative d’appel de Nancy, 16 juin 2020, n° 18NC02300",
  "lien": "https://www.legifrance.gouv.fr/ceta/id/CETATEXT000042013639",
  "dit": "Les travaux en plus indispensables sont dus. Ici, l’entreprise perd : ils étaient déjà compris dans son prix forfaitaire",
  "regle": "RG-48",
  "extraits": [
   "L'entrepreneur a le droit d'être indemnisé du coût des travaux supplémentaires indispensables à la réalisation d'un ouvrage dans les règles de l'art.",
   "la société CIM ne peut être regardée comme ayant réalisé des travaux supplémentaires, non prévus par les stipulations contractuelles"
  ]
 },
 {
  "sujet": "Réception sans réserve",
  "decision": "Conseil d’État, 25 juin 2004, n° 221563",
  "lien": "https://www.legifrance.gouv.fr/ceta/id/CETATEXT000008159028",
  "dit": "Une commune perd la garantie décennale : les défauts étaient connus avant la réception sans réserve",
  "regle": "RG-47",
  "extraits": [
   "devaient être regardés comme apparents à cette date",
   "n'a, par suite, pas commis d'erreur de droit en déduisant de ces constatations que les conclusions de la COMMUNE DE GAP tendant à la condamnation des sociétés Festa père et fils et Ghebbano, de l'architecte Bernard Albert et de la société Socotec sur le fondement des principes dont s'inspirent les articles 1792 et 2270 du code civil ne pouvaient qu'être rejetées"
  ]
 },
 {
  "sujet": "Hausse des prix",
  "decision": "Cour administrative d’appel de Paris, 6 novembre 2026, n° 24PA02603",
  "lien": "https://www.legifrance.gouv.fr/ceta/id/CETATEXT000055070048",
  "dit": "Dans cette affaire, des surcoûts de 1,49 % à 5,48 % n’ont pas bouleversé les contrats : pas d’indemnité. Arrêt récent, un recours reste possible",
  "regle": "RG-45",
  "extraits": [
   "est évalué par elle-même à 3,82% du montant TTC du marché n° 20 13 009, à 2,53 % du montant TTC du marché n°20 13 011, à 5,48% du montant TTC du marché n°21 13 012 et à 1,49% du montant TTC du marché n° 19 13 017. Ces dépenses ne peuvent dès lors être regardées comme ayant bouleversé l’économie générale de ces marchés"
  ]
 },
 {
  "sujet": "Résiliation pour faute",
  "decision": "Tribunal administratif d’Amiens, 27 septembre 2024, n° 2104246",
  "lien": "https://opendata.justice-administrative.fr/recherche/shareFile/TA80/DTA_2104246_20240927",
  "dit": "La collectivité gagne, notamment pour ces raisons : mises en demeure répétées, observations reçues, plus de quinze jours laissés",
  "regle": "RG-45",
  "extraits": [
   "La décision de résiliation a été notifiée le 27 octobre 2021, soit plus de quinze jours après les mises en demeure",
   "la société SBE a formulé ses observations"
  ]
 },
 {
  "sujet": "Travaux en plus sans ordre écrit",
  "decision": "Tribunal administratif de Dijon, 29 juin 2023, n° 2002324",
  "lien": "https://opendata.justice-administrative.fr/recherche/shareFile/TA21/DTA_2002324_20230629",
  "dit": "Une commune paie 17 900 € HT de travaux en plus, faits sans ordre de service mais indispensables",
  "regle": "RG-48",
  "extraits": [
   "ne font pas obstacle à l'indemnisation de travaux supplémentaires réalisés sans ordre de service du maître d'ouvrage, mais indispensables à la réalisation de l'ouvrage dans les règles de l'art",
   "elle a droit à la somme de 17 900 euros HT"
  ]
 },
 {
  "sujet": "Signature trop rapide",
  "decision": "Conseil d’État, 10 novembre 2010, n° 314449",
  "lien": "https://www.legifrance.gouv.fr/ceta/id/CETATEXT000023038921",
  "dit": "Signer avant d’avoir transmis la délibération à la préfecture est une irrégularité, même si elle ne fait pas toujours tomber le contrat",
  "regle": "RG-52",
  "extraits": [
   "l'absence de transmission de la délibération du comité syndical autorisant le président du syndicat intercommunal à signer un contrat avant la date à laquelle le président procède à sa signature constitue un vice affectant les conditions dans lesquelles les parties ont donné leur consentement",
   "ce seul vice ne saurait être regardé comme d'une gravité telle que le juge doive écarter le contrat et que le litige qui oppose les parties ne doive pas être tranché sur le terrain contractuel"
  ]
 },
 {
  "sujet": "Première année après les travaux",
  "decision": "Cour administrative d’appel de Marseille, 13 juillet 2015, n° 12MA04748",
  "lien": "https://www.legifrance.gouv.fr/ceta/id/CETATEXT000031147504",
  "dit": "La garantie d’un an s’applique même si le contrat n’en parle pas",
  "regle": "RG-49",
  "extraits": [
   "selon les principes dont s'inspire l'article 1792-6 du code civil, la garantie de parfait achèvement comprend tant la reprise des désordres ayant fait l'objet de réserves dans le procès-verbal de réception que la réfection de ceux qui apparaissent et sont signalés dans l'année suivant la date de réception ; que les premiers juges ont considéré, à tort, que la commune d'Alaigne devait produire un document contractuel se référant à la garantie de parfait achèvement pour pouvoir l'invoquer"
  ]
 },
 {
  "sujet": "Hausse des prix",
  "decision": "Conseil d’État (avis), 15 septembre 2022, n° 405540",
  "lien": "https://www.conseil-etat.fr/plugin?plugin=Service.downloadFilePagePlugin&Index=Consilia_Web&Id=/Consilia_Web/CW/%7C103906",
  "dit": "L’entreprise n’a pas droit à une hausse. Les parties peuvent changer le prix seul, dans les cas prévus par le code",
  "regle": "RG-45",
  "extraits": [
   "en principe les prix prévus et les autres clauses financières lient les parties, ce dont il se déduit que le cocontractant de l’administration n’a pas de droit à leur modification",
   "il ne résulte pas des dispositions du code de la commande publique citées aux points 1 et 2 que les modifications des marchés et des concessions qu’elles autorisent et encadrent ne peuvent porter que sur les caractéristiques ou les conditions d’exécution des prestations initialement convenues, et non sur les clauses financières"
  ]
 },
 {
  "sujet": "Exécution",
  "decision": "Conseil d’État, 12 avril 2023, n° 461576",
  "lien": "https://www.legifrance.gouv.fr/ceta/id/CETATEXT000047439235",
  "dit": "Après une mise en demeure restée sans effet, l’acheteur peut faire exécuter par une autre entreprise, aux frais de la première, même si le contrat n’en dit rien",
  "regle": "RG-45",
  "extraits": [
   "l'acheteur public qui a vainement mis en demeure son cocontractant d'exécuter les prestations qu'il s'est engagé à réaliser conformément aux stipulations du contrat, dispose de la faculté de faire exécuter celles-ci, aux frais et risques de son cocontractant, par une entreprise tierce",
   "est possible même en l'absence de toute stipulation du contrat le prévoyant expressément"
  ]
 },
 {
  "sujet": "Recours",
  "decision": "Conseil d’État, 19 juillet 2023, n° 465308",
  "lien": "https://www.legifrance.gouv.fr/ceta/id/CETATEXT000047865657",
  "dit": "Le délai de deux mois pour contester un contrat ne part que d’un avis complet. Sans lui, le recours reste possible, en général pendant un an à compter du jour où l’entreprise a connu le contrat",
  "regle": "RG-45",
  "extraits": [
   "Ce délai de deux mois ne peut commencer à courir que si ces mesures indiquent au moins l'objet du contrat et l'identité des parties contractantes ainsi que les coordonnées, postales ou électroniques, du service auprès duquel le contrat peut être consulté.",
   "En règle générale et sauf circonstance particulière dont se prévaudrait le requérant, un délai excédant un an ne peut être regardé comme raisonnable."
  ]
 },
 {
  "sujet": "Cantine",
  "decision": "Tribunal administratif de la Martinique, 18 décembre 2023, n° 2300700",
  "lien": "https://opendata.justice-administrative.fr/recherche/shareFile/TA102/DTA_2300700_20231218",
  "dit": "Des repas scolaires livrés à un collège ont pu suivre une procédure adaptée, sous le seuil de 750 000 €, parce que la restauration scolaire figure dans la liste officielle des services spécifiques",
  "regle": "RG-01",
  "extraits": [
   "doit ainsi être regardé comme entrant dans le champ des marchés ayant pour objet des services sociaux et autres services spécifiques au sens des dispositions précitées de l'article R. 2123-1 du code de la commande publique",
   "inférieur au seuil européen de 750 000 euros soumettant à une procédure formalisée les contrats de la commande publique ayant pour objet de telles prestations"
  ]
 },
 {
  "sujet": "Comparer sur un scénario",
  "decision": "Cour administrative d’appel de Paris, 13 mai 2026, n° 25PA03468",
  "lien": "https://www.legifrance.gouv.fr/ceta/id/CETATEXT000054104645",
  "dit": "Comparer les prix sur une simulation est possible, si elle colle au marché, n’avantage aucun aspect particulier et est la même pour tous",
  "regle": "RG-66",
  "extraits": [
   "à la triple condition qu'elle corresponde à l'objet du marché, que le choix du contenu de la simulation n'ait pas pour effet d'en privilégier un aspect particulier de telle sorte que le critère du prix s'en trouverait dénaturé et que le montant des offres proposées par chaque candidat soit reconstitué en recourant à la même simulation"
  ]
 },
 {
  "sujet": "Trace de l’analyse",
  "decision": "Tribunal administratif de Rennes, 26 janvier 2026, n° 2600019",
  "lien": "https://opendata.justice-administrative.fr/recherche/shareFile/TA35/DTA_2600019_20260126",
  "dit": "Recours rejeté : le juge s’est appuyé sur le rapport d’analyse pour vérifier que les notes suivaient les critères annoncés (référé, procédure formalisée)",
  "regle": "RG-93",
  "extraits": [
   "Il ne résulte pas de l’instruction, et notamment du rapport d’analyse des offres, que les notes attribuées aux offres des candidats auraient été déterminées à partir d’autres critères que ceux qui ont été portés à la connaissance des candidats."
  ]
 },
 {
  "sujet": "Trace de l’estimation",
  "decision": "Tribunal administratif de Lille, 10 novembre 2026, n° 2402568",
  "lien": "https://opendata.justice-administrative.fr/recherche/shareFile/TA59/DTA_2402568_20261110",
  "dit": "La commune n’a pas produit au tribunal les estimations faites avant de lancer ses travaux. Le tribunal retient un manquement sur le choix de la procédure. Il n’annule pas les marchés, déjà exécutés",
  "regle": "RG-93",
  "extraits": [
   "Elle ne produit pas davantage le document contenant l’estimation du montant des travaux réactualisée le 27 janvier 2023, soit quelques jours avant la publication de l’avis d’appel public à la concurrence, dont elle se prévaut. Dans ces conditions, le préfet du Nord est fondé à soutenir que la commune de Bray-Dunes a commis un manquement aux règles de passation des marchés publics en recourant à une procédure adaptée",
   "Enfin, les marchés ayant été entièrement exécutés à la date du présent jugement, il n’y a pas davantage lieu d’en prononcer la résiliation.",
   "le préfet s’est fondé sur les mentions du rapport d’analyse des offres transmis par la commune dans le cadre du contrôle de légalité"
  ]
 },
 {
  "sujet": "Accès aux documents",
  "decision": "Commission d’accès aux documents administratifs, 18 avril 2024, n° 202401171",
  "lien": "https://cada.data.gouv.fr/202401171/",
  "dit": "Une fois le marché signé, toute personne peut demander le rapport d’analyse. Les notes et le classement d’une entreprise non retenue ne se donnent qu’à elle",
  "regle": "RG-25",
  "extraits": [
   "Ce droit de communication, dont bénéficient tant les entreprises non retenues que toute autre personne qui en fait la demande, doit toutefois s'exercer dans le respect du secret des affaires",
   "les notes et classements des entreprises non retenues ne sont communicables qu'à celles-ci, chacune en ce qui la concerne",
   "les mentions relatives aux détails techniques et financiers des offres de toutes les entreprises"
  ]
 },
 {
  "sujet": "Accès aux documents",
  "decision": "Commission d’accès aux documents administratifs, 26 janvier 2023, n° 20228008",
  "lien": "https://cada.data.gouv.fr/20228008/",
  "dit": "Le prix global d’une entreprise non retenue se masque quand la formule connue permet d’en déduire sa note",
  "regle": "RG-25",
  "extraits": [
   "permet de déterminer directement, à partir de l'offre globale de l'ensemble des candidats, la note et le classement obtenus par les candidats non retenus sur le critère du prix, les informations relatives au prix global proposé par ces candidats, figurant dans le rapport d'analyse des offres communiqué aux tiers, à l'attributaire du marché ou aux candidats non retenus, doivent alors être occultées, à l'exception de celles les concernant directement"
  ]
 }
]; // nodate : décisions datées
  const api = { VERIFIE_LE, TEXTES, JURISPRUDENCE, parRef: ref => TEXTES.find(x => x.ref === ref) || null };
  racine.AJ = Object.assign(racine.AJ || {}, { textes: api });
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);

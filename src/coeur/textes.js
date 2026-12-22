/* Achat juste — base juridique recopiée par programme (build/extraire_sources.py). NE PAS MODIFIER À LA MAIN. */
(function (racine) {
  'use strict';
  const VERIFIE_LE = '2026-12-22'; // nodate : date de lecture des textes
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
  "ref": "L. 3",
  "code": "Code de la commande publique",
  "id": "LEGIARTI000037703236",
  "depuis": "2019-04-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000037703236/2019-04-01",
  "texte": "Les acheteurs et les autorités concédantes respectent le principe d'égalité de traitement des candidats à l'attribution d'un contrat de la commande publique. Ils mettent en œuvre les principes de liberté d'accès et de transparence des procédures, dans les conditions définies dans le présent code.\nCes principes permettent d'assurer l'efficacité de la commande publique et la bonne utilisation des deniers publics.",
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
  "ref": "R. 2151-1",
  "code": "Code de la commande publique",
  "id": "LEGIARTI000037730545",
  "depuis": "2019-04-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000037730545/2019-04-01",
  "texte": "L'acheteur fixe les délais de réception des offres en tenant compte de la complexité du marché et du temps nécessaire aux opérateurs économiques pour préparer leur offre.",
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
  "ref": "R. 2182-4",
  "code": "Code de la commande publique",
  "id": "LEGIARTI000037729981",
  "depuis": "2019-04-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000037729981/2019-04-01",
  "texte": "L'acheteur notifie le marché au titulaire.\nLe marché prend effet à la date de réception de la notification.",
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
  "ref": "R. 2191-33",
  "code": "Code de la commande publique",
  "id": "LEGIARTI000050930241",
  "depuis": "2025-01-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000050930241/2025-01-01",
  "texte": "Le montant de la retenue de garantie ne peut être supérieur à 5 % du montant initial du marché augmenté, le cas échéant, du montant des modifications en cours d'exécution.\nLorsque le titulaire du marché public est une petite ou moyenne entreprise mentionnée à l'article R. 2151-13, ce taux ne peut être supérieur à 3 % pour les marchés publics passés par :\n1° L'Etat ;\n2° Les établissements publics administratifs de l'Etat, autres que les établissements publics de santé, dont les charges de fonctionnement constatées dans le compte financier au titre de l'avant-dernier exercice clos sont supérieures à 60 millions d'euros ;\n3° Les collectivités territoriales, leurs établissements publics et leurs groupements, dont les dépenses réelles de fonctionnement constatées dans le compte de gestion du budget principal au titre de l'avant-dernier exercice clos sont supérieures à 60 millions d'euros.",
  "nota": "Conformément au premier alinéa de l'article 7 du décret n° 2024-1251 du 30 décembre 2024, ces dispositions s'appliquent aux marchés publics et aux contrats de concession pour lesquels une consultation est engagée ou un avis d'appel à la concurrence est envoyé à la publication à compter du lendemain de la date de sa publication au Journal officiel de la République française.\nConformément au second alinéa de l'article 7 précité, les dispositions du premier alinéa du même article sont applicables aux marchés publics [et aux contrats de concession] conclus par l'Etat et ses établissements publics dans les îles Wallis et Futuna, en Polynésie française, en Nouvelle-Calédonie et dans les Terres australes et antarctiques françaises."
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
  "ref": "R. 2196-1",
  "code": "Code de la commande publique",
  "id": "LEGIARTI000045739606",
  "depuis": "2024-01-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000045739606/2024-01-01",
  "texte": "L'acheteur publie sur le portail national de données ouvertes les données essentielles des marchés répondant à un besoin dont la valeur est égale ou supérieure à 40 000 euros hors taxes dans les deux mois suivant la notification du marché ou sa modification.\nCes données essentielles portent sur :\n1° La procédure de passation du marché ;\n2° Le contenu du contrat ;\n3° L'exécution du marché et, le cas échéant, sa modification.\nUn arrêté du ministre chargé de l'économie qui figure en annexe au présent code fixe la liste de ces données essentielles ainsi que les modalités de leur publication.\nLes dispositions du présent article sont également applicables aux marchés conclus en application de l'article R. 2122-8 dont la valeur est égale ou supérieure à 25 000 euros hors taxes. Toutefois, pour ces mêmes marchés, l'acheteur peut satisfaire à cette obligation d'information en publiant au cours du premier trimestre de chaque année, sur le support de son choix, la liste de ces marchés conclus l'année précédente. Cette liste mentionne l'objet, le montant hors taxes et la date de conclusion du marché ainsi que le nom de l'attributaire et son code postal s'il est établi en France, ou le pays de son principal établissement, s'il n'est pas établi en France.",
  "nota": "Conformément au deuxième alinéa de l’article 11 du décret n° 2022-767 du 2 mai 2022, ces dispositions entrent en vigueur à une date fixée par un arrêté du ministre chargé de l'économie et au plus tard le 1er janvier 2024 et s'appliquent aux marchés et aux contrats de concession pour lesquels une consultation est engagée ou un avis d'appel à la concurrence est envoyé à la publication à compter de cette date."
 },
 {
  "ref": "CCAG-Fournitures et services, art. 1.2",
  "code": "Cahiers des clauses administratives générales (arrêtés du 30 mars 2021)",
  "id": "JORFTEXT000043310341#1.2",
  "depuis": "2021-04-01",
  "lien": "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000043310341",
  "texte": "1.2. Ces marchés peuvent prévoir de déroger à certaines de ces stipulations.\nCes dérogations doivent figurer dans le cahier des clauses administratives particulières (CCAP), ou dans tout autre document qui en tient lieu, et préciser à quels articles du présent CCAG elles dérogent.\nLe dernier article du CCAP, ou de tout autre document qui en tient lieu, contient la liste récapitulative des articles du présent CCAG auxquels il est dérogé.",
  "nota": "Texte publié en 2021. Les arrêtés du 30 septembre 2021 et du 29 décembre 2022 ne modifient pas cet article."
 },
 {
  "ref": "CCAG-Fournitures et services, art. 10.1.1",
  "code": "Cahiers des clauses administratives générales (arrêtés du 30 mars 2021)",
  "id": "JORFTEXT000043310341#10.1.1",
  "depuis": "2021-04-01",
  "lien": "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000043310341",
  "texte": "10.1.1. Les prix sont réputés fermes.",
  "nota": "Texte publié en 2021. Les arrêtés du 30 septembre 2021 et du 29 décembre 2022 ne modifient pas cet article."
 },
 {
  "ref": "CCAG-Fournitures et services, art. 14.1",
  "code": "Cahiers des clauses administratives générales (arrêtés du 30 mars 2021)",
  "id": "JORFTEXT000043310341#14.1",
  "depuis": "2021-04-01",
  "lien": "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000043310341",
  "texte": "14.1. Pénalités pour retard :\n14.1.1. Sous réserve des stipulations des articles 13.3 et 21.5, en cas de retard dans l'exécution des prestations par le titulaire, l'acheteur applique des pénalités.\nLorsque l'acheteur envisage d'appliquer des pénalités de retard, il invite, par écrit, le titulaire à présenter ses observations dans un délai de quinze jours. Cette invitation précise le montant des pénalités susceptibles d'être appliquées, le ou les retards concernés ainsi que le délai imparti au titulaire pour présenter ses observations.\nA défaut de réponse du titulaire dans ce délai ou si l'acheteur considère que les observations formulées par le titulaire en application du premier alinéa ne permettent pas de démontrer que le retard n'est pas imputable à celui-ci ou à ses sous-traitants, les pénalités pour retard s'appliquent et sont calculées à compter du lendemain du jour où le délai contractuel d'exécution des prestations est expiré.\nCette pénalité est calculée par application de la formule suivante :\nP = V * R / 1 000\ndans laquelle :\nP = le montant de la pénalité ;\nV = la valeur des prestations sur laquelle est calculée la pénalité, cette valeur étant égale au montant en prix de base, hors variations de prix et hors du champ d'application de la TVA, de la partie des prestations en retard, ou de l'ensemble des prestations si le retard d'exécution d'une partie rend l'ensemble inutilisable ;\nR = le nombre de jours de retard.\n14.1.2. Le montant total des pénalités de retard ne peut excéder 10 % du montant total hors taxes du marché, de la tranche considérée ou du bon de commande.\n14.1.3 Le titulaire est exonéré des pénalités dont le montant total ne dépasse pas 1 000 € pour l'ensemble du marché.",
  "nota": "Texte publié en 2021. Les arrêtés du 30 septembre 2021 et du 29 décembre 2022 ne modifient pas cet article."
 },
 {
  "ref": "CCAG-Fournitures et services, art. 33",
  "code": "Cahiers des clauses administratives générales (arrêtés du 30 mars 2021)",
  "id": "JORFTEXT000043310341#33",
  "depuis": "2021-04-01",
  "lien": "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000043310341",
  "texte": "33.1. Les prestations font l'objet d'une garantie minimale d'un an. Le point de départ du délai de garantie est la date de notification de la décision d'admission.\n33.2. Au titre de cette garantie, le titulaire s'oblige à remettre en état ou à remplacer à ses frais la partie de la prestation qui serait reconnue défectueuse, exception faite du cas où la défectuosité serait imputable à l'acheteur.\nCette garantie couvre également les frais de déplacement de personnel, de conditionnement, d'emballage et de transport de matériel nécessités par la remise en état ou le remplacement, qu'il soit procédé à ces opérations au lieu d'utilisation de la prestation ou que le titulaire ait obtenu que la fourniture soit renvoyée à cette fin dans ses locaux.\nLorsque, pendant la remise en état, la privation de jouissance entraîne pour l'acheteur un préjudice, celui-ci peut exiger un matériel de remplacement équivalent.",
  "nota": "Texte publié en 2021. Les arrêtés du 30 septembre 2021 et du 29 décembre 2022 ne modifient pas cet article."
 },
 {
  "ref": "CCAG-Fournitures et services, art. 4.1",
  "code": "Cahiers des clauses administratives générales (arrêtés du 30 mars 2021)",
  "id": "JORFTEXT000043310341#4.1",
  "depuis": "2021-04-01",
  "lien": "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000043310341",
  "texte": "4.1. Ordre de priorité :\nEn cas de contradiction entre les stipulations des pièces contractuelles du marché, elles prévalent dans l'ordre de priorité suivant :\n\n- l'acte d'engagement et ses éventuelles annexes financières ;\n- le cahier des clauses administratives particulières (CCAP) ou tout autre document qui en tient lieu et ses éventuelles annexes ;\n- le cahier des clauses techniques particulières (CCTP) ou tout autre document qui en tient lieu et ses éventuelles annexes ;\n- le présent cahier des clauses administratives générales (CCAG) ;\n- le cahier des clauses techniques générales (CCTG) applicable aux prestations objet du marché, si celui-ci s'y réfère ;\n- l'offre technique du titulaire ;\n- les actes spéciaux de sous-traitance et leurs éventuels actes modificatifs, postérieurs à la notification du marché.",
  "nota": "Texte publié en 2021. Les arrêtés du 30 septembre 2021 et du 29 décembre 2022 ne modifient pas cet article."
 },
 {
  "ref": "CCAG-Fournitures et services, art. 9",
  "code": "Cahiers des clauses administratives générales (arrêtés du 30 mars 2021)",
  "id": "JORFTEXT000043310341#9",
  "depuis": "2021-04-01",
  "lien": "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000043310341",
  "texte": "9.1. Le titulaire doit contracter les assurances permettant de garantir sa responsabilité à l'égard de l'acheteur et des tiers, victimes d'accidents ou de dommages causés par l'exécution des prestations.\n9.2. Il doit justifier, dans un délai de quinze jours à compter de la notification du marché et avant tout début d'exécution de celui-ci, qu'il est titulaire de ces contrats d'assurances, au moyen d'une attestation établissant l'étendue de la responsabilité garantie.\nA tout moment durant l'exécution du marché, le titulaire doit être en mesure de produire cette attestation, sur demande de l'acheteur et dans un délai de quinze jours à compter de la réception de la demande.",
  "nota": "Texte publié en 2021. Les arrêtés du 30 septembre 2021 et du 29 décembre 2022 ne modifient pas cet article."
 },
 {
  "ref": "CCAG-Prestations intellectuelles, art. 1.2",
  "code": "Cahiers des clauses administratives générales (arrêtés du 30 mars 2021)",
  "id": "JORFTEXT000043310613#1.2",
  "depuis": "2021-04-01",
  "lien": "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000043310613",
  "texte": "1.2. Ces marchés peuvent prévoir de déroger à certaines de ces stipulations.\nCes dérogations doivent figurer dans le cahier des clauses administratives particulières (CCAP), ou dans tout autre document qui en tient lieu, et préciser à quels articles du présent CCAG elles dérogent.\nLe dernier article du CCAP, ou de tout autre document qui en tient lieu, contient la liste récapitulative des articles du présent CCAG auxquels il est dérogé.",
  "nota": "Texte publié en 2021. Les arrêtés du 30 septembre 2021 et du 29 décembre 2022 ne modifient pas cet article."
 },
 {
  "ref": "CCAG-Prestations intellectuelles, art. 14.1",
  "code": "Cahiers des clauses administratives générales (arrêtés du 30 mars 2021)",
  "id": "JORFTEXT000043310613#14.1",
  "depuis": "2021-04-01",
  "lien": "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000043310613",
  "texte": "14.1. Pénalités pour retard :\n14.1.1. Sous réserve des stipulations des articles 13.3 et 21.5, en cas de retard dans l'exécution des prestations par le titulaire, l'acheteur applique des pénalités.\nLorsque l'acheteur envisage d'appliquer des pénalités de retard, il invite, par écrit, le titulaire à présenter ses observations dans un délai de quinze jours. Cette invitation précise le montant des pénalités susceptibles d'être appliquées, le ou les retards concernés ainsi que le délai imparti au titulaire pour présenter ses observations.\nA défaut de réponse du titulaire dans ce délai ou si l'acheteur considère que les observations formulées par le titulaire en application du premier alinéa ne permettent pas de démontrer que le retard n'est pas imputable à celui-ci ou à ses sous-traitants, les pénalités pour retard s'appliquent et sont calculées à compter du lendemain du jour où le délai contractuel d'exécution des prestations est expiré.\nCette pénalité est calculée par application de la formule suivante :\nP = V * R / 3 000\ndans laquelle :\nP = le montant de la pénalité ;\nV = la valeur des prestations sur laquelle est calculée la pénalité, cette valeur étant égale au montant en prix de base, hors variations de prix et hors du champ d'application de la TVA, de la partie des prestations en retard ou de l'ensemble des prestations, si le retard d'exécution d'une partie rend l'ensemble inutilisable ;\nR = le nombre de jours de retard.\n14.1.2. Le montant total des pénalités de retard ne peut excéder 10% du montant total hors taxes du marché, de la tranche considérée ou du bon de commande.\n14.1.3 Le titulaire est exonéré des pénalités dont le montant total ne dépasse pas 1 000 € pour l'ensemble du marché.",
  "nota": "Texte publié en 2021. Les arrêtés du 30 septembre 2021 et du 29 décembre 2022 ne modifient pas cet article."
 },
 {
  "ref": "CCAG-Prestations intellectuelles, art. 4.1",
  "code": "Cahiers des clauses administratives générales (arrêtés du 30 mars 2021)",
  "id": "JORFTEXT000043310613#4.1",
  "depuis": "2021-04-01",
  "lien": "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000043310613",
  "texte": "4.1. Ordre de priorité :\nEn cas de contradiction entre les stipulations des pièces contractuelles du marché, elles prévalent dans l'ordre de priorité suivant :\n\n- l'acte d'engagement et ses éventuelles annexes financières ;\n- le cahier des clauses administratives particulières (CCAP) ou tout autre document qui en tient lieu et ses éventuelles annexes ;\n- le cahier des clauses techniques particulières (CCTP) ou tout autre document qui en tient lieu et ses éventuelles annexes ;\n- le présent cahier des clauses administratives générales (CCAG) ;\n- le cahier des clauses techniques générales (CCTG) applicable aux prestations, objet du marché, si celui-ci s'y réfère ;\n- l'offre technique du titulaire ;\n- les actes spéciaux de sous-traitance et leurs éventuels actes modificatifs, postérieurs à la notification du marché ;",
  "nota": "Texte publié en 2021. Les arrêtés du 30 septembre 2021 et du 29 décembre 2022 ne modifient pas cet article."
 },
 {
  "ref": "CCAG-Travaux, art. 1.2",
  "code": "Cahiers des clauses administratives générales (arrêtés du 30 mars 2021)",
  "id": "JORFTEXT000043310421#1.2",
  "depuis": "2021-04-01",
  "lien": "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000043310421",
  "texte": "1.2. Ces marchés peuvent prévoir de déroger à certaines de ces stipulations.\nCes dérogations doivent figurer dans le cahier des clauses administratives particulières (CCAP), ou dans tout autre document qui en tient lieu, et préciser à quels articles du présent CCAG elles dérogent.\nLe dernier article du CCAP, ou de tout autre document qui en tient lieu, contient la liste récapitulative des articles du présent CCAG auxquels il est dérogé.",
  "nota": "Texte publié en 2021. Les arrêtés du 30 septembre 2021 et du 29 décembre 2022 ne modifient pas cet article."
 },
 {
  "ref": "CCAG-Travaux, art. 19.2",
  "code": "Cahiers des clauses administratives générales (arrêtés du 30 mars 2021)",
  "id": "JORFTEXT000043310421#19.2",
  "depuis": "2021-04-01",
  "lien": "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000043310421",
  "texte": "19.2. Pénalités de retard et retenues\n19.2.1. Le titulaire est exonéré des pénalités dont le montant total ne dépasse pas 1 000 euros pour l'ensemble du marché.\n19.2.2 Le montant total des pénalités de retard appliquées au titulaire ne peut excéder 10 % du montant total hors taxes du marché, de la tranche considérée ou du bon de commande.\nLe montant hors taxes de l'ensemble du marché, de la tranche considérée ou du bon de commande est celui qui résulte des prévisions du marché ou de l'accord cadre, c'est-à-dire du marché ou de l'accord cadre initial éventuellement modifié. Il est évalué à partir des prix initiaux du marché ou de l'accord cadre hors taxes définis à l'article 12.1.1.\n19.2.3 En cas de retard imputable au titulaire dans l'exécution des travaux, qu'il s'agisse de l'ensemble du marché, d'une tranche ou d'un bon de commande pour lequel un délai d'exécution partiel ou une date limite a été fixé, il est appliqué une pénalité journalière de 1/3 000 du montant hors taxes de l'ensemble du marché, de la tranche considérée ou du bon de commande.\n19.2.4. Lorsque le maître d'ouvrage envisage d'appliquer les pénalités de retard, constatées par le maître d'œuvre, il invite, par écrit, le titulaire à présenter ses observations dans un délai qui ne peut être inférieur à quinze jours. Le maître d'ouvrage précise le montant des pénalités susceptibles d'être appliquées, le ou les retards concernés ainsi que le délai imparti au titulaire pour présenter ses observations. A défaut de réponse du titulaire, le maître d'ouvrage applique les pénalités de retard.\nSi le maître d'ouvrage considère que les observations formulées par le titulaire en application du premier alinéa ne permettent pas de démontrer que le retard n'est pas imputable à celui-ci, les pénalités pour retard s'appliquent et sont calculées à compter du lendemain du jour où le délai contractuel d'exécution des prestations est expiré.",
  "nota": "Texte publié en 2021. Les arrêtés du 30 septembre 2021 et du 29 décembre 2022 ne modifient pas cet article."
 },
 {
  "ref": "CCAG-Travaux, art. 4.1",
  "code": "Cahiers des clauses administratives générales (arrêtés du 30 mars 2021)",
  "id": "JORFTEXT000043310421#4.1",
  "depuis": "2021-04-01",
  "lien": "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000043310421",
  "texte": "4.1. Ordre de priorité :\nEn cas de contradiction entre les stipulations des pièces contractuelles du marché, elles prévalent dans l'ordre de priorité suivant :\n\n- l'acte d'engagement (AE) et ses éventuelles annexes financières ;\n- le cahier des clauses administratives particulières (CCAP) ou tout autre document qui en tient lieu et ses éventuelles annexes ;\n- le programme ou le calendrier détaillé d'exécution des travaux établi conformément aux stipulations de l'article 28.2 et comportant les dates de début et de fin des travaux ;\n- le cahier des clauses techniques particulières (CCTP) ou tout autre document qui en tient lieu et ses éventuelles annexes ;\n- le présent cahier des clauses administratives générales (CCAG) ;\n- le cahier des clauses techniques générales (CCTG) applicable aux prestations, objet du marché, si celui-ci s'y réfère ;\n- l'offre technique du titulaire;\n- les actes spéciaux de sous-traitance et leurs éventuels actes modificatifs, postérieurs à la notification du marché ;\n- les éléments de décomposition de l'offre financière du titulaire;\n- le cas échéant, si l'opération fait l'objet d'une démarche BIM, le cahier des charges BIM du maître d'ouvrage ;\n- le cas échéant, si l'opération fait l'objet d'une démarche BIM, la convention BIM et ses évolutions successives.",
  "nota": "Texte publié en 2021. Les arrêtés du 30 septembre 2021 et du 29 décembre 2022 ne modifient pas cet article."
 },
 {
  "ref": "CCAG-Travaux, art. 8.1.3",
  "code": "Cahiers des clauses administratives générales (arrêtés du 30 mars 2021)",
  "id": "JORFTEXT000043310421#8.1.3",
  "depuis": "2021-04-01",
  "lien": "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000043310421",
  "texte": "8.1.3. Attestations d'assurance :\nLe titulaire doit justifier dans un délai de quinze jours à compter de la notification du marché et avant tout début d'exécution de celui-ci qu'il est titulaire de ces contrats d'assurances au moyen d'une attestation établissant l'étendue de la responsabilité garantie. Celle-ci précise la nature des risques couverts et les montants de garantie.\nA tout moment durant l'exécution du marché, le titulaire doit être en mesure de produire cette attestation, sur demande du maître d'ouvrage et dans un délai de quinze jours à compter de la réception de la demande.\nEn cas d'assurance de responsabilité décennale obligatoire au titre de la garantie décennale, le titulaire doit justifier qu'il satisfait à cette obligation, dans les conditions prévues par les articles L. 241-1 et L. 243-2 du code des assurances, par la remise d'une attestation conforme aux dispositions des articles A.243-2 et suivants du code des assurances. L'attestation doit être valable à la date de l'ouverture du chantier sur lequel le titulaire intervient et pour les activités objets de son marché.\n\nCommentaires : Le délai de quinze jours peut être réduit ou prolongé. En outre, l'absence de production des attestations d'assurance pertinentes n'exempte pas le titulaire de sa responsabilité et peut justifier la résiliation pour faute du marché en application de l'article 50.3.1 (f).",
  "nota": "Texte publié en 2021. Les arrêtés du 30 septembre 2021 et du 29 décembre 2022 ne modifient pas cet article."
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
  "ref": "L. 551-1",
  "code": "Code de justice administrative",
  "id": "LEGIARTI000054355491",
  "depuis": "2026-09-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000054355491/2026-09-01",
  "texte": "Le président du tribunal administratif, ou le magistrat qu'il délègue, peut être saisi en cas de manquement aux obligations de publicité et de mise en concurrence auxquelles est soumise la passation par les pouvoirs adjudicateurs de contrats administratifs ayant pour objet l'exécution de travaux, la livraison de fournitures ou la prestation de services, avec une contrepartie économique constituée par un prix ou un droit d'exploitation, la délégation d'un service public ou la sélection d'un actionnaire opérateur économique d'une société d'économie mixte à opération unique.\nLe juge est saisi avant la conclusion du contrat.",
  "nota": "Conformément au I de l’article 21 de la loi n° 2026-554 du 29 juin 2026, ces dispositions, dans leur rédaction résultant de ladite loi, entrent en vigueur à une date fixée par décret, et au plus tard le 1 er septembre 2026."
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
  "ref": "R. 554-25",
  "code": "Code de l'environnement",
  "id": "LEGIARTI000037522519",
  "depuis": "2020-01-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000037522519/2020-01-01",
  "texte": "I. – L'exécutant des travaux adresse une déclaration d'intention de commencement de travaux à chacun des exploitants d'ouvrages en service mentionnés à l'article précédent et dont la zone d'implantation est touchée par l'emprise des travaux, à l'exception des suivants :\n– les exploitants de réseaux mentionnés au I de l'article R. 554-21 ;\n– les exploitants ayant indiqué dans leur récépissé de déclaration de projet de travaux relatif au même projet qu'ils ne sont pas concernés, à condition que ce récépissé date de moins de trois mois, et qu'aucune indication contraire n'ait été donnée dans un envoi complémentaire délivré au responsable du projet en application du III de l'article R. 554-22.\nCes exceptions ne dispensent pas de l'application des dispositions prévues à l'article R. 554-24 et aux sous-sections suivantes.\nII. – La déclaration d'intention de commencement de travaux reprend, dans le volet relatif à la déclaration de projet de travaux, exactement les mêmes informations que celles portées dans la déclaration de projet de travaux à laquelle elle se rapporte. Elle comporte l'indication aussi précise que possible de la localisation et du périmètre de l'emprise des travaux et de la nature des travaux et techniques opératoires prévus.\nIII. – Un arrêté du ministre chargé de la sécurité des réseaux de transport et de distribution fixe le modèle de la déclaration d'intention de commencement de travaux ainsi que sa notice d'emploi, les règles relatives, le cas échéant, à la dématérialisation de l'envoi de la déclaration et les règles relatives à la précision minimale des informations accompagnant la déclaration. Il prévoit, le cas échéant, les mêmes autres exceptions que celles mentionnées au III de l'article R. 554-21.\nIV. – Sous réserve du respect des dispositions de l'article R. 554-23 en cas d'incertitude sur la localisation géographique d'au moins un des ouvrages souterrains et lorsqu'il n'est matériellement pas possible d'attendre la réponse à la déclaration de projet de travaux pour émettre l'ordre d'engagement des travaux auprès de l'exécutant, la déclaration de projet de travaux et la déclaration d'intention de commencement de travaux relatives à un même projet peuvent être effectuées conjointement par le responsable de projet et l'exécutant des travaux, et à partir d'un document unique. C'est notamment le cas lorsque le responsable du projet est également exécutant des travaux ou pour les opérations unitaires dont l'emprise géographique est très limitée et dont le temps de réalisation est très court, définies par arrêté du ministre chargé de la sécurité des réseaux de transport et de distribution.",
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
  "ref": "L. 241-1",
  "code": "Code des assurances",
  "id": "LEGIARTI000031010281",
  "depuis": "2015-08-08",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000031010281/2015-08-08",
  "texte": "Toute personne physique ou morale, dont la responsabilité décennale peut être engagée sur le fondement de la présomption établie par les articles 1792 et suivants du code civil, doit être couverte par une assurance.\nA l'ouverture de tout chantier, elle doit justifier qu'elle a souscrit un contrat d'assurance la couvrant pour cette responsabilité. Tout candidat à l'obtention d'un marché public doit être en mesure de justifier qu'il a souscrit un contrat d'assurance le couvrant pour cette responsabilité.\nTout contrat d'assurance souscrit en vertu du présent article est, nonobstant toute stipulation contraire, réputé comporter une clause assurant le maintien de la garantie pour la durée de la responsabilité décennale pesant sur la personne assujettie à l'obligation d'assurance.",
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
  "ref": "D. 8222-5",
  "code": "Code du travail",
  "id": "LEGIARTI000046078939",
  "depuis": "2023-01-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000046078939/2023-01-01",
  "texte": "La personne qui contracte, lorsqu'elle n'est pas un particulier répondant aux conditions fixées par l'article D. 8222-4, est considérée comme ayant procédé aux vérifications imposées par l'article L. 8222-1 si elle se fait remettre par son cocontractant, lors de la conclusion et tous les six mois jusqu'à la fin de son exécution :\n1° Une attestation de fourniture des déclarations sociales et de paiement des cotisations et contributions de sécurité sociale prévue à l'article L. 243-15 émanant de l'organisme de protection sociale chargé du recouvrement des cotisations et des contributions datant de moins de six mois dont elle s'assure de l'authenticité auprès de l'organisme de recouvrement des cotisations de sécurité sociale.\n2° Lorsque l'immatriculation du cocontractant au registre du commerce et des sociétés ou au Registre national des entreprises en tant qu'entreprise du secteur des métiers et de l'artisanat est obligatoire ou lorsqu'il s'agit d'une profession réglementée, l'un des documents suivants :\na) Un extrait de l'inscription au registre du commerce et des sociétés (K ou K bis) ;\nb) Un extrait d'immatriculation au Registre national des entreprises en tant qu'entreprise du secteur des métiers et de l'artisanat ;\nc) Un devis, un document publicitaire ou une correspondance professionnelle, à condition qu'y soient mentionnés le nom ou la dénomination sociale, l'adresse complète et le numéro d'immatriculation au registre du commerce et des sociétés ou au Registre national des entreprises en tant qu'entreprise du secteur des métiers et de l'artisanat ou à une liste ou un tableau d'un ordre professionnel, ou la référence de l'agrément délivré par l'autorité compétente ;\nd) L'accusé de réception électronique mentionné à l'article R. 123-6 du code de commerce, émanant du greffier du tribunal de commerce compétent ou de la chambre des métiers et de l'artisanat compétente.",
  "nota": "Conformément à l’article 18 du décret n° 2022-1015 du 19 juillet 2022, ces dispositions entrent en vigueur à compter du 1er janvier 2023."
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
  "ref": "D. 2131-5-1",
  "code": "Code général des collectivités territoriales",
  "id": "LEGIARTI000039633616",
  "depuis": "2020-01-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000039633616/2020-01-01",
  "texte": "Le seuil mentionné au 4° de l'article L. 2131-2, au 4° de l'article L. 3131-2 et au 3° de l'article L. 4141-2 est celui qui s'applique aux marchés publics de fournitures et de services passés par les pouvoirs adjudicateurs autres que les autorités publiques centrales selon l'une des procédures formalisées au sens de l'article L. 2124-1 du code de la commande publique.",
  "nota": "Conformément à l'article 2 du décret n° 2019-1375 du 17 décembre 2019, les dispositions de l'article D. 2131-5-1 du code général des collectivités territoriales qui en résultent sont applicables aux marchés pour lesquels une consultation est engagée ou un avis d'appel à la concurrence envoyé à la publication, postérieurement à la date d'entrée en vigueur du décret précité."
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
  "ref": "L. 2131-2",
  "code": "Code général des collectivités territoriales",
  "id": "LEGIARTI000044190560",
  "depuis": "2022-07-01",
  "lien": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000044190560/2022-07-01",
  "texte": "I.-Sont transmis au représentant de l'Etat dans le département ou à son délégué dans l'arrondissement, dans les conditions prévues au II :\n1° Les délibérations du conseil municipal ou les décisions prises par délégation du conseil municipal en application de l'article L. 2122-22 à l'exception :\na) Des délibérations relatives aux tarifs des droits de voirie et de stationnement, au classement, au déclassement, à l'établissement des plans d'alignement et de nivellement, à l'ouverture, au redressement et à l'élargissement des voies communales ;\nb) Des délibérations relatives aux taux de promotion pour l'avancement de grade des fonctionnaires, à l'affiliation ou à la désaffiliation aux centres de gestion ainsi qu'aux conventions portant sur les missions supplémentaires à caractère facultatif confiées aux centres de gestion.\n2° Les décisions réglementaires et individuelles prises par le maire dans l'exercice de son pouvoir de police. En sont toutefois exclues :\n-celles relatives à la circulation et au stationnement, à l'exception des sanctions prises en application de l'article L. 2212-2-1 ;\n-celles relatives à l'exploitation, par les associations, de débits de boissons pour la durée des manifestations publiques qu'elles organisent ;\n3° Les actes à caractère réglementaire pris par les autorités communales dans tous les autres domaines qui relèvent de leur compétence en application de la loi ;\n4° Les conventions relatives aux emprunts, les marchés et les accords-cadres d'un montant au moins égal à un seuil défini par décret, les marchés de partenariat ainsi que les contrats de concession, dont les délégations de service public, et les concessions d'aménagement ;\n5° Les décisions individuelles relatives à la nomination, au recrutement, y compris le contrat d'engagement, et au licenciement des agents non titulaires, à l'exception de celles prises pour faire face à un besoin lié à un accroissement temporaire ou saisonnier d'activité, en application de l'article L. 332-23 du code général de la fonction publique ;\n6° Le permis de construire et les autres autorisations d'utilisation du sol et le certificat d'urbanisme délivrés par le maire ou le président de l'établissement public de coopération intercommunale, lorsqu'il a reçu compétence dans les conditions prévues aux articles L. 422-1 et L. 422-3 du code de l'urbanisme ;\n7° Les ordres de réquisition du comptable pris par le maire ;\n8° Les décisions relevant de l'exercice de prérogatives de puissance publique, prises par les sociétés d'économie mixte locales pour le compte d'une commune ou d'un établissement public de coopération intercommunale.\nII.-La transmission prévue au I peut s'effectuer par voie électronique, selon des modalités fixées par décret en Conseil d'Etat. Pour les communes de plus de 50 000 habitants, cette transmission est réalisée selon ces modalités. La transmission des décisions individuelles intervient dans un délai de quinze jours à compter de leur signature.\nLa preuve de la réception des actes par le représentant de l'Etat dans le département ou son délégué dans l'arrondissement peut être apportée par tout moyen. L'accusé de réception, qui est immédiatement délivré, peut être utilisé à cet effet mais n'est pas une condition du caractère exécutoire des actes.",
  "nota": "Conformément à l'article 40 de l'ordonnance n° 2021-1310 du 7 octobre 2021, ces dispositions entrent en vigueur le 1er juillet 2022."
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
  "ref": "Décret n° 2026-792, art. 1",
  "code": "Journal officiel",
  "id": "JORFTEXT000054695696",
  "depuis": "2026-08-18",
  "lien": "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000054695696",
  "texte": "Jusqu'au 31 décembre 2026 inclus, les acheteurs mentionnés aux articles L. 1211-1 et L. 1212-1 du code de la commande publique peuvent conclure sans publicité ni mise en concurrence préalables un marché de travaux répondant à un besoin dont la valeur estimée est inférieure à 140 000 euros hors taxes et portant sur l'installation de pompes à chaleur dans les bâtiments ou le raccordement au réseau de chaleur urbain.\nLes dispositions du premier alinéa sont également applicables aux lots portant sur l'installation de pompes à chaleur dans les bâtiments ou le raccordement au réseau de chaleur urbain dont le montant est inférieur à 140 000 euros hors taxes, à la condition que le montant cumulé de ces lots n'excède pas 20 % de la valeur totale estimée de tous les lots.\nLes acheteurs veillent à choisir une offre pertinente, à faire une bonne utilisation des deniers publics et à ne pas contracter systématiquement avec un même opérateur économique lorsqu'il existe une pluralité d'offres susceptibles de répondre au besoin.",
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
 }
]; // nodate : textes officiels
  const JURISPRUDENCE = [
 {
  "sujet": "Achat sous les seuils",
  "decision": "Conseil d’État, 19 octobre 2026, n° 513188",
  "lien": "https://www.legifrance.gouv.fr/ceta/id/CETATEXT000055002187",
  "dit": "Les seuils sont valides, mais les grands principes s’appliquent quand même",
  "regle": "RG-14"
 },
 {
  "sujet": "Demande de plusieurs devis",
  "decision": "Conseil d’État, 17 avril 2026, n° 503412",
  "lien": "https://www.legifrance.gouv.fr/ceta/id/CETATEXT000053910851",
  "dit": "Demander des devis ne déclenche pas la procédure adaptée, sauf si la commune écrit qu’elle s’y soumet",
  "regle": "RG-03"
 },
 {
  "sujet": "Deux propositions comparées",
  "decision": "Tribunal administratif de Dijon, 2 octobre 2025, n° 2400004",
  "lien": "https://opendata.justice-administrative.fr/recherche/shareFile/TA21/DTA_2400004_20251002",
  "dit": "La commune gagne : deux entreprises comparées, offre pertinente, budget maîtrisé",
  "regle": "RG-14"
 },
 {
  "sujet": "Devis signé",
  "decision": "Tribunal administratif de Clermont-Ferrand, 17 novembre 2026, n° 2301083",
  "lien": "https://opendata.justice-administrative.fr/recherche/shareFile/TA63/DTA_2301083_20261117",
  "dit": "Un devis approuvé est un contrat. L’annuler coûte à la commune la marge perdue par l’entreprise",
  "regle": "RG-22"
 },
 {
  "sujet": "Devis accepté par courriel",
  "decision": "Tribunal administratif de Toulouse, 27 novembre 2025, n° 2300884",
  "lien": "https://opendata.justice-administrative.fr/recherche/shareFile/TA31/DTA_2300884_20251127",
  "dit": "Un simple courriel d’acceptation suffit à former le marché",
  "regle": "RG-22"
 },
 {
  "sujet": "Marque déguisée",
  "decision": "Conseil d’État, 11 septembre 2006, n° 257545",
  "lien": "https://www.legifrance.gouv.fr/ceta/id/CETATEXT000008218612",
  "dit": "Une commune perd pour avoir recopié la fiche d’un fabricant de pavés en effaçant son nom",
  "regle": "RG-15"
 },
 {
  "sujet": "Exigence qui avantage une entreprise",
  "decision": "Conseil d’État, 16 juin 2026, n° 513564",
  "lien": "https://www.legifrance.gouv.fr/ceta/id/CETATEXT000054280090",
  "dit": "L’exigence doit être nécessaire à la bonne exécution (affaire de concession)",
  "regle": "RG-15"
 },
 {
  "sujet": "Entreprise locale",
  "decision": "Conseil d’État, 14 janvier 1998, n° 168688",
  "lien": "https://www.legifrance.gouv.fr/ceta/id/CETATEXT000007949527",
  "dit": "Être déjà implanté sur place ne peut pas être une condition ; s’engager à créer une antenne peut suffire",
  "regle": "RG-16"
 },
 {
  "sujet": "Critères annoncés",
  "decision": "Conseil d’État, 30 janvier 2009, n° 290236",
  "lien": "https://www.legifrance.gouv.fr/ceta/id/CETATEXT000020212987",
  "dit": "Les critères et leur mise en œuvre sont connus dès le départ, selon le montant",
  "regle": "RG-17"
 },
 {
  "sujet": "Sous-critères",
  "decision": "Conseil d’État, 18 juin 2010, n° 337377",
  "lien": "https://www.legifrance.gouv.fr/ceta/id/CETATEXT000022364688",
  "dit": "Un sous-critère qui pèse sur les offres est annoncé avec son poids (procédure formalisée)",
  "regle": "RG-17"
 },
 {
  "sujet": "Expérience",
  "decision": "Conseil d’État, 2 août 2011, n° 348254",
  "lien": "https://www.legifrance.gouv.fr/ceta/id/CETATEXT000024448442",
  "dit": "Critère possible en procédure adaptée, si l’achat l’exige et sans discriminer",
  "regle": "RG-17"
 },
 {
  "sujet": "Critère social",
  "decision": "Conseil d’État, 25 mai 2018, n° 417580",
  "lien": "https://www.legifrance.gouv.fr/ceta/id/CETATEXT000036945776",
  "dit": "Un critère social porte sur le marché, pas sur la politique générale de l’entreprise",
  "regle": "RG-05"
 },
 {
  "sujet": "Délai et cohérence des pièces",
  "decision": "Conseil d’État, 5 août 2009, n° 307117",
  "lien": "https://www.legifrance.gouv.fr/ceta/id/CETATEXT000020964237",
  "dit": "Procédure annulée : délai de réponse trop court et durées contradictoires entre les pièces",
  "regle": "RG-21"
 },
 {
  "sujet": "Note de prix",
  "decision": "Conseil d’État, 3 novembre 2014, n° 373362",
  "lien": "https://www.legifrance.gouv.fr/ceta/id/CETATEXT000029691320",
  "dit": "Une formule qui écrase les écarts de prix est irrégulière",
  "regle": "RG-18"
 },
 {
  "sujet": "Note fixée par le candidat",
  "decision": "Conseil d’État, 22 novembre 2019, n° 418460",
  "lien": "https://www.legifrance.gouv.fr/ceta/id/CETATEXT000039417333",
  "dit": "L’acheteur doit pouvoir vérifier chaque note",
  "regle": "RG-10"
 },
 {
  "sujet": "Offre incomplète",
  "decision": "Conseil d’État, 3 juillet 2025, n° 501774",
  "lien": "https://www.legifrance.gouv.fr/ceta/id/CETATEXT000051847479",
  "dit": "Une pièce exigée et absente rend l’offre irrégulière ; une information seulement utile à la note, non",
  "regle": "RG-20"
 },
 {
  "sujet": "Prix trop bas",
  "decision": "Conseil d’État, 29 mai 2013, n° 366606",
  "lien": "https://www.legifrance.gouv.fr/ceta/id/CETATEXT000027479457",
  "dit": "On demande d’abord des explications ; un simple écart avec les autres ne suffit pas",
  "regle": "RG-19"
 },
 {
  "sujet": "Négociation",
  "decision": "Conseil d’État, 30 novembre 2011, n° 353121",
  "lien": "https://www.legifrance.gouv.fr/ceta/id/CETATEXT000024911131",
  "dit": "Possible en procédure adaptée, à égalité entre les candidats",
  "regle": "RG-17"
 },
 {
  "sujet": "Conflit d’intérêts",
  "decision": "Conseil d’État, 14 octobre 2015, n° 390968",
  "lien": "https://www.legifrance.gouv.fr/ceta/id/CETATEXT000031315648",
  "dit": "Un lien récent avec l’attributaire suffit à faire douter de l’impartialité",
  "regle": "RG-23"
 },
 {
  "sujet": "Secret des prix",
  "decision": "Conseil d’État, 30 mars 2016, n° 375529",
  "lien": "https://www.legifrance.gouv.fr/ceta/id/CETATEXT000032346668",
  "dit": "Le prix global est en principe communicable, le bordereau de prix unitaires non",
  "regle": "RG-25"
 },
 {
  "sujet": "Recours et signature",
  "decision": "Conseil d’État, 8 décembre 2026, n° 515874",
  "lien": "https://www.legifrance.gouv.fr/ceta/id/CETATEXT000055232691",
  "dit": "Une commune paie 10 000 € de pénalité pour avoir signé pendant un recours, après avoir mal indiqué le tribunal",
  "regle": "RG-26"
 },
 {
  "sujet": "Pénalités de retard",
  "decision": "Conseil d’État, 19 juillet 2017, n° 392707",
  "lien": "https://www.legifrance.gouv.fr/ceta/id/CETATEXT000035245504",
  "dit": "Elles s’appliquent même sans préjudice ; le juge peut réduire celles qui sont manifestement excessives",
  "regle": "RG-04"
 },
 {
  "sujet": "Offre dénaturée",
  "decision": "Tribunal administratif de Melun, 27 novembre 2026, n° 2618286",
  "lien": "https://opendata.justice-administrative.fr/recherche/shareFile/TA77/DTA_2618286_20261127",
  "dit": "Le juge vérifie que l’acheteur n’a pas manifestement altéré le contenu d’une offre",
  "regle": "RG-24"
 }
]; // nodate : décisions datées
  const api = { VERIFIE_LE, TEXTES, JURISPRUDENCE, parRef: ref => TEXTES.find(x => x.ref === ref) || null };
  racine.AJ = Object.assign(racine.AJ || {}, { textes: api });
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);

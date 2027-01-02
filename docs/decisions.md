# Décisions techniques — Achat juste

Version documentée : 0.8.7

| Date | Décision | Raison |
|---|---|---|
| 22/12/2026 | Un seul outil, deux parcours | Demande de l'autrice ; les critères annoncés passent directement à la comparaison |
| 22/12/2026 | Format A, un seul fichier hors ligne | Offres couvertes par le secret des affaires ; rien à installer |
| 22/12/2026 | Textes officiels embarqués et recopiés par programme | Exigence « ne rien inventer » : une référence absente de la base fait échouer le test `test_sources.js` |
| 22/12/2026 | Les contrats renvoient au CCAG au lieu de fixer une pénalité | Aucune valeur inventée ; dérogation écrite seulement si la commune en fixe une |
| 22/12/2026 | Aucun indice, formule de révision ou délai de recours proposé | Pas de source générale valable pour tous les achats |
| 22/12/2026 | Aucun montant proposé sans le mot « total » | Dans un tableau PDF, « 420 » et « 118,00 » peuvent se lire « 420 118,00 » |
| 22/12/2026 | Listes officielles enfermées dans le fichier (7,4 Mo) au lieu d'un appel à un service en ligne | L'outil doit rester 100 % local ; le fichier passe de 2,2 à 9,6 Mo |
| 22/12/2026 | Tribunal désigné par l'article R. 221-3, non par l'annuaire | L'annuaire cite tous les tribunaux de la cour d'appel et oublie celui de quatre départements |
| 22/12/2026 | SIRET pris dans Sirene (siège), non dans l'annuaire | 257 communes ont dans l'annuaire un autre établissement que le siège |
| 22/12/2026 | Accords-cadres et bons de commande exclus des achats comparables | Leur montant publié est un maximum estimé, pas un prix |
| 22/12/2026 | Aucun nom d'entreprise titulaire dans les achats comparables | Informer sur les prix sans orienter vers une entreprise |
| 22/12/2026 | « La personne publique » pour les syndicats et les CCAS | Terme juridiquement exact pour tous, accordé au féminin comme « la commune » |
| 22/12/2026 | Achats comparables triés par ressemblance du besoin, non par distance | Demande de l'autrice : un achat semblable à 400 km éclaire mieux qu'un achat différent à 20 km. Poids choisis par l'outil : mots 60 %, code 25 %, taille 15 % |
| 22/12/2026 | Montant écarté de la ressemblance | Trier par prix voisin ferait confirmer l'estimation par elle-même |
| 22/12/2026 | Version installable servie par GitHub Pages, sans changer `connect-src 'none'` | La page ne peut toujours appeler personne ; seul le fichier `sw.js` télécharge la version suivante, depuis le même site |
| 22/12/2026 | La nouvelle version attend le démarrage suivant | Un rechargement forcé ferait perdre un travail en cours |
| 22/12/2026 | Poids des critères repris seulement si le total fait 100 et si aucun nom de critère ne contient de chiffre | Un sous-critère mal découpé donnerait un exemple faux |
| 22/12/2026 | Aucun contact repris des avis | Les avis du BOAMP contiennent des noms, téléphones et courriels d'agents |
| 22/12/2026 | Communes « à l'étude » écartées des sites patrimoniaux remarquables | Sans numéro dans la liste du ministère, la protection n'existe pas encore |
| 22/12/2026 | Surveillance des textes par les fichiers ouverts de la DILA, chaque semaine | Sans compte ni clé ; la DILA retire les fichiers quotidiens à chaque nouvelle base complète, un passage mensuel pourrait en manquer |
| 22/12/2026 | Listes publiées sans relecture humaine, textes jamais | Une liste se contrôle par programme ; une règle de droit se lit |
| 22/12/2026 | Présentation propre à l'outil, sans charte de collectivité | Demande de l'autrice : outil public, générique |
| 22/12/2026 | Délais des CCAG donnés seulement si le contrat y renvoie | Ces cahiers ne valent que par la volonté des parties ; un simple devis n'en relève pas |
| 22/12/2026 | Articles 18.1.1 et 50.2.1 du CCAG-Travaux absents de la base | Modifiés par l'arrêté du 29 décembre 2022 : la version publiée en 2021 serait fausse. Les autres extraits cités ne sont touchés par aucun des trois arrêtés modificatifs |
| 22/12/2026 | Aucune durée proposée dans le calendrier, sauf celles d'un texte ou des avis publiés | Aucun texte ne dit combien de temps prend une analyse ou un chantier |
| 22/12/2026 | Pas de calcul des intérêts de retard | Il demande le taux de la Banque centrale européenne du semestre : le comptable le connaît, l'outil hors ligne non |
| 22/12/2026 | Une étape sans texte s'affiche « Conseil pratique » | L'agent doit pouvoir distinguer une règle d'un bon réflexe |
| 22/12/2026 | Achats de l'année dans un fichier à part | Il se garde toute l'année, un achat se referme |
| 23/12/2026 | Une preuve recopiée par affirmation, contrôlée par programme | Une référence juste peut accompagner une phrase fausse : c'est arrivé. Le passage oblige à relire |
| 23/12/2026 | Une seule table pour les délais, seuils et taux | Un même délai écrit à trois endroits finit par différer |
| 23/12/2026 | Relecture par une IA et par un juriste comptées à part | Ne jamais laisser croire qu'un juriste a relu |
| 23/12/2026 | CCAG lus dans leur version consolidée, article par article | Remplace la lecture du Journal officiel de 2021, corrigée à la main. Quatre passages étaient rattachés au mauvais numéro : le découpage se fait maintenant sur les numéros publiés |
| 23/12/2026 | Texte visé dans les actes choisi d'après le montant | De 100 000 à 140 000 € de travaux, l'article R. 2122-8 n'autorise rien |
| 23/12/2026 | Contrat proposé avec un devis dès 25 000 € | Un devis seul ne prévoit ni retard, ni réception, ni ordre des documents |
| 23/12/2026 | Coût complet sans taux d'actualisation | Un taux caché changerait le résultat sans que l'agent le voie |
| 23/12/2026 | Essai des points sur des offres inventées seulement | Régler les points après l'ouverture des offres serait une faute |
| 23/12/2026 | Un travail par lot | Gérer plusieurs contrats dans un écran perdrait le débutant ; l'outil le dit et garde le montant total |
| 23/12/2026 | Trois cahiers (travaux, services, prestations intellectuelles), et une question quand le doute existe | Une étude recevait le délai des services : quinze jours au lieu de deux mois |
| 23/12/2026 | Vérification du sous-traitant : « opérations engagées à compter du 25 décembre 2026 » | Le décret n° 2026-1213 (article 5) parle d'opérations pour ce seuil ; la note de l'article R. 8222-1-1 parle de contrôles. Le texte publié au Journal officiel est retenu. Aucun texte trouvé pour la liste des documents : l'outil le dit |
| 23/12/2026 | Nom du code affiché à côté de chaque numéro | L. 2131-1 existe dans deux codes |
| 23/12/2026 | Exemples inventés dans les cases, sans modèle à recopier | Montrer la forme et le niveau de détail. Un modèle prérempli finirait dans un vrai dossier |
| 23/12/2026 | Bonnes pratiques paraphrasées, jamais recopiées, à part des règles de droit | Un guide conseille, un texte oblige. Les mélanger ferait croire à des obligations |
| 23/12/2026 | BOAMP montré comme un usage | Un avis publié n'est ni vérifié, ni exemplaire |
| 23/12/2026 | Guide du sourçage : édition de mars 2019 | L'édition de décembre 2025 n'a pas pu être ouverte. L'outil écrit qu'une version plus récente existe |
| 23/12/2026 | Menus en onglets de dossier, avec icône ; les trois temps d'un achat reliés | Demande de l'autrice : menus trop discrets. L'ordre se voit sans explication |
| 23/12/2026 | Une phrase libre à l'accueil, lue par des listes de mots | Le débutant ne sait pas quel menu choisir. Une IA demanderait d'envoyer la phrase ; des listes de mots se relisent et se testent |
| 23/12/2026 | Balance : l'achat face au seuil | C'est la première question de tout achat. Une image la fait comprendre sans vocabulaire |
| 23/12/2026 | Pas de fenêtre de bienvenue à l'ouverture | Elle cachait l'outil au premier regard. La visite est un lien visible |
| 23/12/2026 | Contrôle automatique de chaque proposition avant acceptation | La publication s'arrêtait après la fusion : l'erreur se découvrait trop tard |
| 23/12/2026 | Article sur les données personnelles ajouté au contrat, à faire relire | Le règlement européen exige un contrat ; l'outil n'en disait rien |
| 23/12/2026 | Reconnaître les personnes avec les prénoms de l'Insee, en plus des tournures | Les tournures seules laissaient passer « Paul Durand, gérant ». Mesuré sur 20 000 intitulés publiés : 2 % contiennent un nom masqué, presque toujours une personne qui a donné son nom à un lieu |
| 23/12/2026 | Montrer les mots inhabituels encore visibles | Aucun repérage n'est parfait. Une seconde liste, construite autrement, aide la relecture au lieu de la remplacer |
| 23/12/2026 | Enregistrer la comparaison, offres comprises | Sans la table des codes, la réponse arrivée le lendemain était inutilisable. Le fichier le dit : à garder comme les offres |
| 23/12/2026 | Une référence dans chaque dossier masqué | Deux achats ont tous deux une « Entreprise A ». Sans référence, l'outil pouvait remettre les noms d'un autre achat |
| 23/12/2026 | Tableurs : masquer dans le doute | Un nombre sans signe € dans une cellule est souvent un prix |
| 23/12/2026 | Embarquer les comptes publiés, budget principal seulement | Un conseil demande d'abord « peut-on se le permettre ? ». Les budgets annexes ont leurs propres recettes : les mélanger tromperait |
| 23/12/2026 | Ni feu, ni note, ni « oui » ou « non » | Les comptes publiés ne montrent ni les projets votés, ni la trésorerie du jour. Un verdict pourrait être faux sans que rien ne le montre |
| 23/12/2026 | L'épargne montrée en mois | « 11 mois d'épargne » se comprend sans connaître les finances locales |
| 23/12/2026 | FCTVA compté au taux le plus bas | Le budget 2027 est adopté mais pas publié. Se tromper dans ce sens laisse une marge à la collectivité |
| 23/12/2026 | Le plan n'entre dans la délibération que sur demande | Une délibération engage. L'outil n'y ajoute rien sans un geste de l'agent |
| 27/12/2026 | La trace du choix est une page à part, à signer | La note de choix explique la décision. La trace dit aussi ce que l'outil et l'IA ont proposé. Mélanger les deux aurait brouillé la note |
| 27/12/2026 | L'outil ne coche jamais « Suivi » | Une réponse préremplie serait une fausse preuve |
| 27/12/2026 | Ce qui n'est pas fait est écrit | Une trace qui cache un manque perd sa valeur le jour où elle sert |
| 27/12/2026 | Durée de conservation : deux articles, pas un | Le premier jet ne citait que cinq ans. Le contrat d'un marché de travaux se garde dix ans après la fin : l'erreur aurait pu faire détruire des pièces utiles |
| 27/12/2026 | Aucune phrase sur la note de prix et les règles des décisions par algorithme (L. 311-3-1 du CRPA) | Aucune décision trouvée sur leur application aux marchés. Question laissée ouverte, à poser à un juriste |
| 27/12/2026 | Note communicable : masquer les prix des entreprises non retenues dès que la formule est connue | Avis de la CADA du 26 janvier 2023. Au cas par cas, la commission l'admet parfois ; l'outil prend le parti prudent |
| 27/12/2026 | Seuil proche : une règle pour les travaux, une autre pour le reste | L'opération de travaux (R. 2121-5) et les achats homogènes (R. 2121-6) ne se comptent pas pareil. Le premier jet citait un seul article pour les deux |
| 27/12/2026 | « Écrit par la commune » plutôt que « Estimation justifiée » | L'outil ne sait pas si une justification est bonne. Il ne doit pas le laisser croire |
| 29/12/2026 | Contrôle technique : une alerte, pas un modèle de contrat | Aucun document de l'outil ne cite l'ancien cahier. Le risque vient d'un ancien contrat recopié. Le décret était paru la veille du début de la surveillance automatique ; le Journal officiel du 1er au 29 décembre a été relu par titre, rien d'autre ne manquait |
| 02/01/2027 | Calcul du total : une phrase de rappel, pas de nouveaux champs | Le calcul était juste. Oublier une option ou un autre service fait sous-estimer l'achat. Restent de côté, car sans risque : la dispense des petits lots de fournitures et de services (R. 2122-8), et le maximum des accords-cadres (R. 2121-8) |
| 02/01/2027 | Achats de l'année : un total proposé, pas de nomenclature imposée | Un acheteur a rappelé que 40 000 € se traitent autrement selon ce qui est déjà dépensé sur la ligne. C'est exact. Mais Bercy écrit qu'une nomenclature n'a pas de valeur juridique, même si elle sert de référence (fiche du 16 juin 2023 sur les livres, point 3.1) : en exiger une compliquerait l'achat des petites communes. Un nom de groupe suffit, un numéro de ligne convient aussi |
| 02/01/2027 | Fournitures et services : l'année de la date de lancement, pas les douze mois glissants | R. 2121-7 permet les deux. Douze mois glissants compteraient deux fois un achat qui revient chaque année |

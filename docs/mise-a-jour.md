# Mettre à jour les textes officiels

Version documentée : 0.8.2

Trois choses vieillissent : les textes, les listes et l'outil lui-même.

| Quoi | Qui s'en charge | Publié seul ? |
|---|---|---|
| Listes (communes, adresses, achats, avis, monuments, vacances, comptes) | GitHub, du 6 au 9 du mois (`listes.yml`), avec contrôles : la première nuit qui réussit suffit | Oui, si tous les contrôles passent |
| Textes officiels | GitHub, chaque lundi (`textes.yml`) : signalement et proposition | Non, jamais |
| L'outil installé sur les postes | Le navigateur, à l'ouverture | Oui, au démarrage suivant |
| Le fichier téléchargé | La personne qui l'utilise | Non : lien « Vérifier s'il existe une version plus récente » |

Dans tous les cas, l'outil connaît la date limite de ses seuils, prévient 90 jours avant, puis refuse de proposer une démarche.

## À faire dès la publication du budget de l'État pour 2027
L'outil compte la TVA rendue par l'État (FCTVA) à 11,404 %, d'après un texte adopté le 18 décembre 2026 et pas encore publié au Journal officiel le 23. Cette baisse est contestée devant le Conseil constitutionnel (affaire n° 2026-919 DC) : s'il l'annule, le taux reste à 16,404 %. Le contrôle du lundi signalera la publication. À ce moment-là :
1. Lire l'article L. 1615-6 du code général des collectivités territoriales dans sa nouvelle version, et l'arrêté qui fixe les dépenses gardées à 16,404 %.
2. Refaire la base avec `build/extraire_sources.py`, puis changer `fctva` dans `src/coeur/regles.js` et `FCTVA_2027` dans `src/coeur/soutenir.js`.
3. Corriger les trois phrases de `src/ecrans/soutenir.js` qui disent que le texte est adopté, contesté et pas encore publié.

Passé le 31 janvier 2027 sans cette relecture, l'écran prévient de lui-même.

## Accepter une proposition, ou revenir en arrière
Toute modification passe par une proposition (« pull request »). GitHub rejoue alors les contrôles de la publication (`verifier.yml`).

| En bas de la proposition | Ce que cela veut dire |
|---|---|
| Coche verte, « Vérifier la proposition » | Les contrôles passent. Lire la description, puis « Merge pull request » : le site est refait en quelques minutes |
| Croix rouge | Ne pas accepter en l'état. Une phrase, un passage ou un calcul ne correspond plus |

**Revenir à la version d'avant** : ouvrir la proposition acceptée, cliquer sur « Revert », puis accepter la proposition que GitHub prépare. Le site et les outils installés reprennent la version d'avant au démarrage suivant. Aucun travail enregistré n'est touché.

## Quand un signalement « Textes officiels à relire » arrive
1. Lire chaque texte cité sur Légifrance, et les textes récents du Journal officiel : une loi peut créer un seuil sans modifier l'article du code.
2. Dire si une règle change. Si oui : SPEC, puis `seuils.js`, `familles.js` ou `trames.js`, puis un test.
3. Faire valider par un juriste ou un acheteur nommé.
4. Ouvrir la proposition préparée (lien en bas du signalement). Elle porte souvent une croix rouge : les phrases qui s'appuyaient sur l'ancien passage sont à corriger d'abord. Une fois la coche verte, l'accepter : le site est refait tout seul.

La surveillance cherche les articles par leur numéro officiel et les nouveaux textes par leur titre : elle peut en oublier. Elle suit aussi les trois CCAG, dont l'outil garde des extraits : un extrait changé se reprend avec `build/extraire_sources.py`. Elle ne suit pas le règlement européen sur les données personnelles ni les décisions de justice. La relecture complète ci-dessous reste utile une fois par an, en décembre.

## Après un changement : refaire la preuve

1. `node build/affirmations.js "R. 2192-10"` donne les phrases qui s'appuient sur ce texte. Le signalement hebdomadaire les liste aussi.
2. Mettre la base à jour avec `build/extraire_sources.py`, jamais à la main. Les passages qui ont changé font échouer `tests/test_preuves.js`.
3. Corriger la phrase **et** son passage. Un délai ou un montant se change dans `src/coeur/regles.js`.
4. `node build/relire.js` écrit ce qui reste à relire. Après lecture : `node build/relire.js --par ia AAAA-MM-JJ`. Pour un juriste : `node build/relire.js --par juriste AAAA-MM-JJ fichier.json`, avec le fichier que le carnet lui permet d'enregistrer.
5. `node build/carnet.js` fabrique le carnet de relecture. Il est aussi publié avec le site.

## Relecture complète, à la main
1. Relire à la source (Libre justice ou Légifrance) chaque texte de `src/coeur/textes.js`. Un article réécrit change d'identifiant LEGIARTI.
2. Chercher au Journal officiel les lois, décrets, arrêtés et avis récents sur la commande publique. C'est indispensable : une loi peut créer un seuil sans modifier l'article du code (c'est le cas en 2026).
3. Enregistrer les réponses dans un dossier, puis lancer `python3 -I build/extraire_sources.py <dossier> <AAAA-MM-JJ>`. Le script s'arrête si un texte ou une décision ne correspond pas à la source.
4. Comparer l'ancienne et la nouvelle base : `python3 build/comparer_sources.py <ancien textes.js> <nouveau textes.js>`.
5. **Faire valider les changements par un juriste ou un acheteur nommé.** Rien n'entre dans l'outil sans cet accord.
6. Adapter `seuils.js` ou les trames, ajouter un test, changer le numéro de version, publier à la même adresse.

## Les guides des bonnes pratiques
Une fois par an, chercher une nouvelle édition des six guides de `src/coeur/pratiques.js`. Pour chaque conseil : ouvrir la page citée, vérifier que le conseil y est toujours, changer la page, la date du guide et `LU_LE`. Le conseil reste écrit avec les mots de l'outil. Première chose à faire : lire l'édition de décembre 2025 du guide du sourçage.

## Les listes embarquées (communes, adresses, codes, achats publiés)
GitHub s'en charge chaque mois. À faire à la main en janvier, quand l'Insee publie la nouvelle liste des communes : tant que `MILLESIME` n'est pas changé, le contrôle échoue et les anciennes listes restent en ligne.
1. `python3 build/referentiels.py telecharger <dossier>` : environ 6 Go, tout vient des sites officiels.
2. En janvier : changer `MILLESIME` dans `build/referentiels.py` et l'adresse des fichiers de l'Insee.
3. `python3 build/referentiels.py construire <dossier> <AAAA-MM-JJ>` : environ quatre minutes. Le programme s'arrête si la liste des communes ne correspond pas au code officiel géographique, si un SIRET est faux ou si un code européen manque.
4. Lancer `python3 build/controler_listes.py <ancien etat.json> src/referentiels/etat.json` puis `node tests/test_referentiels.js`, et déposer la nouvelle version.

| Données | Producteur | Fichier pris le 22/12/2026 |
|---|---|---|
| Communes, anciennes communes, articles des noms | Insee, code officiel géographique | millésime 2026, 34 875 communes |
| Population, codes postaux, centre des communes | geo.api.gouv.fr (Insee, La Poste, IGN) | jour même |
| Mairies, préfectures, tribunaux, comptables, UDAP | DILA, annuaire du service public | `all_latest.tar.bz2` du 22/12/2026, https://lecomarquage.service-public.gouv.fr/donnees_locales_v4/all_latest.tar.bz2 |
| Groupements, membres, compétences | DGCL, base nationale sur l'intercommunalité | export France du 22/12/2026 |
| SIRET des sièges, CCAS | Insee, base Sirene | fichiers du 01/12/2026 |
| Codes européens et clés | Office des publications de l'Union européenne | règlement (CE) n° 213/2008 et liste eForms |
| Index BT, TP et divers | Insee, banque de données macroéconomiques | jour même |
| Achats publiés 2025 et 2026 | Ministère de l'Économie | fichiers du 14/12/2026 |
| Avis de procédure adaptée, quinze derniers mois | DILA, BOAMP | jour même, https://boamp-datadila.opendatasoft.com |
| Immeubles protégés, sites patrimoniaux remarquables | Ministère de la Culture | fichiers des 17/12/2026 et 21/12/2026 |
| Comptes 2025, budget principal (communes, groupements, CCAS) | Observatoire des finances et de la gestion publique locales, https://data.ofgl.fr | pris le 23/12/2026 : 34 873 communes, 9 075 groupements, 10 298 CCAS |
| Vacances scolaires, académie de chaque département | Ministère de l'Éducation nationale | jour même |
| Fusions et changements de code des communes | Insee | millésime 2026 |

**Les comptes** passent seuls à l'année suivante quand 97 % des communes sont publiées, en général en fin d'année. Pour les refaire sans le reste : `python3 build/referentiels.py comptes <dossier>` (environ 110 Mo, trois minutes). Le programme s'arrête si recettes moins dépenses ne donne pas l'épargne publiée. Brunet (04) et Geloux (40) n'ont pas de comptes 2025.

Points connus : l'annuaire ne donne pas l'adresse de 10 communes, ni le SIRET de 148 groupements ; l'outil les demande. 25 immeubles protégés n'ont pas pu être rattachés à une commune actuelle (notice sans code ou territoire hors périmètre). Seuls 3 087 avis sur 22 499 donnent le poids de leurs critères sous une forme sûre. L'annuaire cite tous les tribunaux d'une même cour d'appel : c'est l'article R. 221-3 du code de justice administrative qui désigne le tribunal, par département.

## Les prénoms et les mots ordinaires

`src/coeur/lexique.js` sert à reconnaître un nom de personne avant l'envoi d'un dossier masqué. Il vient du fichier des prénoms de l'Insee (naissances jusqu'en 2025, Licence Ouverte) et des objets des marchés publiés. À refaire une fois par an, sans urgence :

1. Télécharger le fichier national sur https://www.insee.fr/fr/statistiques/8595130 et l'ouvrir.
2. `python3 -I build/lexique.py <prenoms-AAAA-nat.csv> <dossier des fichiers decp> <date>`
3. `node tests/test_comparaison.js`

## Dates déjà connues
| Date | Ce qui change |
|---|---|
| 01/01/2027 | Nouvelle liste des communes (fusions) : l'outil garde celle du 1er janvier 2026 jusqu'à la version suivante |
| 31/12/2026 | Fin du seuil temporaire pour les pompes à chaleur (décret n° 2026-792) |
| 01/01/2027 | Travaux : 140 000 € HT (loi n° 2026-403, art. 13) ; nouvel avis sur les seuils |
| Fin janvier 2027 | Deux décisions récentes à revoir : tribunal administratif de Clermont-Ferrand, 17/11/2026, n° 2301083 (appel possible) et cour administrative d'appel de Paris, 06/11/2026, n° 24PA02603 (cassation possible) |
| À surveiller | Texte fixant les documents à demander à un sous-traitant (L. 8222-1-1 du code du travail) ; décret sur la déclaration pour les établissements de moins de 300 m² (L. 122-3 du code de la construction) ; arrêté approuvant le nouveau cahier (CCTG) du contrôle technique : revoir alors la phrase « Un nouveau cahier est annoncé » (`avisControleTechnique`, RG-98) |
| 31/12/2027 | Date limite de vérification de tous les seuils de l'outil |

Validation des changements : personne à désigner.

## Le guide en images

Le guide (`decouvrir.html` et son PDF) reprend les images du README et leurs textes. Pour changer une phrase : `docs/guide/guide.json`. Après un changement d'image ou de phrase, refaire le PDF avec `python3 build/guide.py pdf` ; la page en ligne, elle, se refait à chaque publication. Une image sans texte dans le README arrête la publication.

## Le film

Le fichier est `film/achat-juste.mp4`, son affiche `images/20-film-affiche.webp` (et `images/19-film.webp`, avec un bouton, pour le README), son texte dans `build/guide.py` (« Lire le film en texte »). Pour le remplacer : déposer le nouveau fichier sous le même nom, puis relire le texte.

**À revérifier dans le film à chaque changement de règle :** le seuil de 140 000 € HT pour les travaux en 2027 (loi n° 2026-403, art. 13) et la mise en demeure de 15 jours (CCAG-Travaux, art. 52.1). Si l'un des deux change, retirer le film en attendant sa nouvelle version : une vidéo ne se corrige pas toute seule. Il ne montre pas encore « Peut-on se le permettre ? », ajouté en 0.7.0.

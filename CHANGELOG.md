# Journal des versions — Achat juste

Une entrée par version livrée, en langage métier : ce que l'agent verra de nouveau.

## [0.8.7] — 2027-01-02
### Ajouté
- **Ce qui est déjà dépensé se reprend d'un clic.** Le fichier « Achats de l'année » est ouvert ? En préparant un achat, l'outil montre les totaux déjà notés : « Mobilier, 25 000 € ». Un clic remplit « Achats liés », et la démarche suit. L'agent dit si c'est le même besoin. Sans fichier ouvert, rien ne change. Idée venue d'un commentaire public.
- Une fois l'achat ajouté à la liste de l'année, il rejoint tout seul le groupe choisi.
- « À regrouper avec » accepte aussi un numéro de nomenclature, pour les collectivités qui en ont une.
### Corrigé
- Un achat déjà compté dans la liste de l'année n'est plus proposé une seconde fois parmi les achats publiés.

## [0.8.6] — 2027-01-02
### Ajouté
- **Sous le montant, ce qu'on oublie souvent de compter.** Pour des travaux : les options, et le matériel fourni à l'entreprise. Pour le reste : les options, et les achats semblables des autres services. Le calcul ne change pas ; l'article R. 2121-2 du code de la commande publique s'ouvre d'un clic.

## [0.8.5] — 2026-12-31
### Ajouté
- **Mettre à jour sans crainte** : un lien en bas de l'outil dit si le fichier téléchargé est à jour, et une page explique comment le remplacer, pas à pas, sans perdre son travail. Rien ne part tout seul : il faut cliquer.

## [0.8.4] — 2026-12-31
### Corrigé
- **« Les achats de l'année » : une opération de travaux étalée sur deux ans.** Le seuil se compare au total de l'opération, pas à celui de l'année (R. 2121-5). L'outil montre maintenant les deux totaux quand le même nom de groupe existe les années d'avant. L'agent dit si c'est la même opération.

## [0.8.3] — 2026-12-31
### Corrigé
- **TVA rendue par l'État (FCTVA)** : la loi de finances pour 2027 est publiée. L'outil disait encore « pas encore publié ». Le taux compté ne change pas : 11,404 %, par prudence, tant que l'arrêté qui garde certaines dépenses à 16,404 % n'est pas paru.
### Ajouté
- En bas de l'outil : trois précautions avant de s'en servir au travail, et les mentions légales. Demandé par un utilisateur.

## [0.8.2] — 2026-12-29
### Ajouté
- **Contrôle technique d'une construction : l'ancien cahier n'existe plus.** Le décret n° 2026-1216 du 21 décembre 2026 abroge le cahier technique (CCTG) de 1999. L'outil prévient dès que l'achat porte sur ce sujet, et signale un ancien modèle recopié qui y renvoie encore. Une consultation lancée avant le 23 décembre 2026 garde l'ancien cahier : pas d'alerte dans ce cas.
### Corrigé
- « Contrôle technique du camion » ou « de l'ascenseur » était pris pour une fourniture ou des travaux. C'est un service.

## [0.8.1] — 2026-12-27
### Ajouté
- **« Un mot pour l’atelier ? »** en bas de l’outil : une carte postale pour dire un défaut ou une idée, sans compte. Rien de ce qui est saisi dans l’outil ne part avec.

## [0.8.0] — 2026-12-27
### Ajouté
- **La trace du choix.** Une page Word à signer le jour de la décision : ce que l'outil a conseillé, ce que la collectivité a décidé, et pourquoi. L'outil remplit ce qu'il sait ; il ne répond jamais « suivi » à la place de l'agent.
- **Ce qu'une IA a proposé reste écrit**, même corrigé ou écarté, avec la suite donnée.
- **Combien de temps garder le dossier** : cinq ans pour les offres, plus longtemps pour le contrat, et jamais de destruction sans l'accord des archives. Dans « Que faire si… ? » : quoi ressortir quand une entreprise conteste, avec une affaire de novembre 2026 où une commune n'avait pas produit son estimation, et quoi masquer quand quelqu'un demande les documents.
- **Un conseil de plus** pour les achats sur devis, tiré d'une fiche du ministère de l'économie.
### Corrigé
- **La note de choix disait toujours « L'analyse a été faite par les agents », même quand une IA avait aidé.** Elle le dit maintenant, avec le nom de l'IA.
- **Elle disait aussi « L'outil n'a ni noté ni classé les offres ».** C'était inexact : l'outil calcule la note de prix avec la formule annoncée. La phrase est corrigée partout. Il ne donne toujours ni note globale, ni classement.
- **La note de choix « communicable » montrait le prix des entreprises non retenues.** Avec la formule annoncée, ce prix donne leur note, qui ne se communique qu'à elles (Commission d'accès aux documents administratifs, 26 janvier 2023, n° 20228008). Ces prix y sont maintenant masqués.
- **Prix bas** : l'outil disait « inférieur à celui des autres ». Il compare en fait au prix médian des autres offres, et le dit.
### À savoir
- Une comparaison enregistrée avant cette version s'ouvre toujours. Ce que l'IA avait écrit au départ n'y était pas gardé : la trace le dit.

## [0.7.0] — 2026-12-23
### Ajouté
- **Peut-on se le permettre ?** Une étape nouvelle dans « Dépenser moins ». Elle montre ce que l'achat pèse dans le budget, qui paie, et ce qu'il coûtera chaque année. Aucun feu vert, aucun feu rouge : la collectivité décide.
- **Les comptes 2025 sont déjà là** : 34 873 communes, 9 075 intercommunalités et syndicats, 10 298 CCAS. Des chiffres plus récents se saisissent d'un clic.
- **À l'étape « L'achat »**, une ligne prévient quand l'achat compte vraiment dans le budget. Elle reste cachée pour les petits achats.
- **L'étude d'impact** : l'outil prévient quand la loi en demande une avant un gros investissement.
- **Le plan de financement** a sa page Word. Il s'ajoute à la page pour le maire et, si on le demande, à la délibération.
### À savoir
- Le taux de la TVA rendue par l'État (FCTVA) baisse avec le budget 2027, adopté mais contesté devant le Conseil constitutionnel et pas encore publié. L'outil compte au plus bas, le dit, et laisse choisir.

## [0.6.1] — 2026-12-23
### Corrigé
- **À l'accueil**, la lettre montrée pendant la saisie d'une phrase disait « la achat fixe les modalités » au lieu de « la commune ». Les documents à télécharger n'étaient pas touchés.
### Ajouté
- **Le guide en images** : un parcours par page, à lire en ligne ou à envoyer en PDF.

## [0.6.0] — 2026-12-23
### Corrigé
- **Masquage** : des noms passaient sans alerte (« Paul Durand, gérant », un nom repris seul à la page suivante, un sous-traitant cité deux fois), ainsi que des prix écrits « 98 450.00 » ou « € 98 450 ».
- **Comparer** : après le retrait d'une entreprise, la suivante pouvait recevoir une lettre déjà prise. Deux « Devis.pdf » dans la même offre se confondaient.
- **Comparer** : le total TVA comprise n'est plus proposé comme total à reprendre. « 5 jours » n'est plus retrouvé dans « 15 jours ».
- **Réponse de l'IA** : une phrase avant, une virgule en trop ou une fin coupée faisaient tout refuser.
### Ajouté
- **Comparer : tous les plis d'un coup.** Un seul ZIP suffit, l'outil propose de séparer les entreprises. Les dossiers se glissent aussi. Excel et LibreOffice sont lus.
- **Remettre les vrais noms** : la réponse de l'IA revient avec les vrais noms et le passage exact de l'offre. Un autre texte peut aussi être collé. Codes inconnus, nombres absents du passage et réponse d'un autre dossier sont signalés.
- **Enregistrer la comparaison**, pour reprendre plus tard sans perdre les offres, les codes ni les constats.
- **« Encore visibles »** : les mots inhabituels qui restent dans un document masqué, à masquer d'un clic. « Voir ce que l'IA recevra » montre le texte tel qu'il partira.

## [0.5.0] — 2026-12-23
### Ajouté
- **Une phrase suffit pour commencer.** On écrit l'achat ou le problème avec ses mots. L'outil montre ce qu'il a compris, et ne pose que les questions qui manquent. Sans IA, sans envoi.
- **Une grande balance à l'accueil** : elle pèse l'achat face au seuil du jour et donne la réponse. Elle prévient si un seuil va bientôt changer.
- **Annuler l'effacement**, pendant une minute.
- **Données personnelles** : une question, et l'article qui manque souvent dans les contrats.
- **« Dépenser moins »** : huit questions avant d'acheter (réparer, partager, prendre d'occasion, réduire…), un essai des points pour voir ce qu'ils valent en euros, et le coût complet sur toute la durée d'usage. Le coût complet peut aussi servir à juger les offres : l'outil l'annonce alors dans le dossier.
- **Réemploi et recyclé** : dans les achats de l'année, la part atteinte et ce qui manque, pour les dix-sept sortes de produits du décret du 21 février 2024. Les parts changent le 1er janvier 2027.
- **Une preuve sous chaque règle** : le passage officiel est recopié mot à mot, et surligné dans le texte complet. Une case l'affiche sous chaque étape.
- **Un contrôle qui bloque la publication** : phrase sans texte, passage qui a changé, chiffre absent du passage, durée écrite en dur, phrase jamais relue.
- **Un carnet de relecture** pour un juriste volontaire : chaque phrase, son passage, trois cases.
- **Solde d'un chantier** : dates pour répondre au décompte, et décompte général à remplir. Sans réponse à temps, celui de l'entreprise devient définitif.
- **Contrat avec un devis** : proposé dès 25 000 € HT, conseillé pour des travaux.
- **Subvention, amiante, réseaux enterrés, durée totale du contrat** : quatre questions posées avant qu'il soit trop tard.
- Lettres nouvelles : preuves avant signature, avant des pénalités, invitation à négocier, réserves non corrigées, réponse à une déclaration de sous-traitance, avis de conclusion du contrat, texte pour publier l'avis.
- **« Que faire si… ? »** : 36 situations courantes, de « Aucune entreprise ne répond » à « Un défaut apparaît après les travaux ». Quoi faire, quoi éviter, le texte officiel, quand demander de l'aide, et une lettre qui s'écrit à côté.
- **Suivre le contrat signé** : notification, ordre de commencer, modification avec sa limite, réception des travaux ou vérification d'une prestation, date limite de paiement, garanties.
- **Le calendrier à l'envers** : partir du jour où tout doit être prêt, remonter jusqu'au jour où commencer. Conseil municipal, convocation, urbanisme et vacances compris.
- **Dates pour l'agenda** : un fichier à ouvrir, et les échéances sont dans l'agenda de l'ordinateur.
- **La décision** : délibération avant ou après l'achat, décision par délégation, et une page pour le maire ou le président.
- **Les achats de l'année** : regroupements face aux seuils, contrats qui se terminent, reprise des achats déjà publiés par la collectivité, export pour un tableur.
- **Être guidé, une question à la fois** : dix questions, un exemple inventé à côté.
- **Un exemple dans chaque case vide**, adapté au type d'achat : toit, voirie, cantine, ménage, espaces verts, mobilier, étude. Il s'efface à la première lettre, se revoit d'un clic, et n'entre jamais dans un document.
- **Un bouton « Bonnes pratiques »** : 37 conseils de cinq guides publics, sous les cases, au fil de la saisie, avec le guide et la page. L'outil dit aussi ce qu'il repère : une exigence qui se mesure, une date en plein été, un prix à plus de 60 points. À côté, ce que d'autres ont publié au BOAMP.
- **Trois cahiers officiels au lieu de deux** : le CCAG des prestations intellectuelles est lu. L'outil demande lequel le contrat cite.
- 165 textes officiels et 14 décisions de justice de plus : 286 textes et 37 décisions.
### Corrigé avant publication (deux relectures contradictoires, l'une en juriste, l'autre en acheteur)
- Attestations sociales et fiscales : demandées **avant** la signature. Après, on ne peut plus passer à l'entreprise suivante.
- Travaux de 100 000 à 140 000 € HT en 2027 : les actes citent la loi du 26 mai 2026, et non l'article R. 2122-8. La liste annuelle n'y remplace pas la publication.
- Permis de construire pour un bâtiment ouvert au public : cinq mois, et non trois.
- Réception des travaux : c'est l'arrivée de la décision chez l'entreprise qui compte, pas son envoi.
- Garantie de dix ans : une lettre n'arrête pas le délai.
- Repas de cantine : la part de 30 % manquait. Prix révisable proposé d'office.
- Lots : ne pas découper n'est permis que pour des raisons limitées.
- Recours contre un contrat signé : le délai ne part que d'un avis complet.
- Plusieurs résumés de décisions allaient plus loin que la décision.
### Corrigé après la relecture du carnet (chaque point vérifié à la source)
- **Sous-traitant accepté** : dès 5 000 € HT, la collectivité vérifie qu'il est en règle, puis recommence. C'est obligatoire pour les opérations engagées à compter du 25 décembre 2026.
- **Étude ou conseil** : deux mois pour vérifier, et non quinze jours, quand le contrat cite le CCAG des prestations intellectuelles.
- **Avance et retenue** : bornes propres aux collectivités de plus de 60 millions d'euros de dépenses de fonctionnement (10 % au moins et 3 % au plus pour une petite ou moyenne entreprise).
- **Budget non voté** : l'investissement s'arrête au vote du budget, ou au 15 avril.
- **Recours après signature** : trente et un jours seulement après un avis au Journal officiel de l'Union européenne ; six mois sinon.
- **Travaux en plus** : le seuil européen est dit à côté des 10 et 15 % ; 50 % s'entend pour chaque modification.
- **Acomptes** : la phrase dit qu'elle ne vaut que pour les fournitures et les services. Pour des travaux, le paiement reste mensuel.
- **Convocation** : l'article qui impose cinq jours francs aux intercommunalités est cité. Pour un syndicat mixte ouvert, l'outil renvoie aux statuts.
- **Références** : quatre numéros du CCAG corrigés, textes récents ajoutés, liens vers les versions consolidées, nom du code à côté de chaque numéro.
- Formules plus prudentes quand une seule décision de justice est citée.
- Surveillance des textes : les changements des CCAG n'étaient plus vus, et les fichiers officiels du lundi soir étaient sautés.
- Contrat : la garantie d'un an cite l'article du cahier choisi.
### Modifié
- **L'accueil s'ouvre directement**, sans fenêtre à fermer. La visite de trois minutes reste proposée. Le champ « Que se passe-t-il ? » est passé en haut de la page ; il cherchait seulement les problèmes, il comprend maintenant aussi les achats.
- **Des menus bien visibles** : grands onglets avec une icône, menu ouvert en bleu nuit. Préparer, Comparer et Suivre se tiennent, dans l'ordre d'un achat. Sur téléphone, les six menus se voient d'un coup d'œil ; avant, il fallait les faire glisser.
- L'accueil suit la vie d'un achat : un besoin, des réponses, un contrat signé.
- Le fichier de travail garde aussi le suivi et le calendrier. Les anciens fichiers se rouvrent.
- À chaque nouvelle étape, le document revient à droite ; avant, les textes officiels restaient affichés après une lecture.
- Les montants avec centimes s'écrivent avec deux chiffres.

## [0.4.1] — 2026-12-22
### Corrigé
- Vacances des élèves : quand les dates embarquées sont épuisées, l’outil le dit. Avant, le repère disparaissait sans un mot. La date de fin est celle de l'académie : la Martinique s'arrête au 1er avril 2027, la métropole au printemps 2028.
- Mise à jour mensuelle des listes : elle se serait arrêtée en avril 2027, quand le calendrier de la Martinique se termine. Une académie en retard ne bloque plus les autres, et la fin du calendrier est jugée sur la date médiane des académies, plus sur la plus lointaine (Mayotte, 2029).

## [0.4.0] — 2026-12-22
### Modifié
- Achats publiés et avis des autres : les plus ressemblants d'abord, dans toute la France (mots de l'objet, code d'achat, taille de la collectivité). Un bouton donne les plus proches en distance. Chaque ligne dit pourquoi elle ressemble.
- Le montant ne compte pas dans la ressemblance, pour ne pas confirmer d'office l'estimation.

## [0.3.0] — 2026-12-22
### Ajouté
- **Application installable, mise à jour toute seule** : ouverte depuis son site, elle fonctionne sans Internet et propose la nouvelle version au démarrage suivant, jamais pendant un travail. Le fichier à télécharger existe toujours.
- « Un monument protégé à proximité ? » : 47 007 immeubles protégés et 1 059 communes ayant un site patrimonial remarquable, la règle, et le service à appeler.
- « Pendant les vacances des élèves ? » : les dates de l'académie, écrites dans les contraintes d'un clic.
- « Comment les autres choisissent » : 22 499 avis publiés au BOAMP depuis octobre 2025, dont 3 087 avec le poids de leurs critères ; délais laissés pour répondre.
- « À faire préciser » : questions aux entreprises et courriers prêts à envoyer.
- Consigne à copier pour décrire le besoin avec une IA, sans montant ni nom de collectivité.
- La consigne pour lire les offres relève aussi les contradictions et les questions à poser. L'outil vérifie que les deux passages d'une contradiction existent.
- Six textes officiels de plus, sur le patrimoine : 121 textes.
- Automatismes du dépôt : listes reprises et contrôlées chaque mois ; textes officiels comparés chaque semaine, proposition à relire, jamais publiée seule.
### Modifié
- Le masquage couvre la forme juridique, le capital, l'effectif, l'année de création, les numéros de certificat et d'assurance, les sites internet sans « www ». Un nom seul en signature est signalé.
- L'interface emploie des tournures neutres : « le document », « le travail », « l'estimation ».
- Rédaction : les constantes APP_VERSION et ETAT_REF restent, la version affichée donne aussi la date des listes.

## [0.2.0] — 2026-12-22
### Ajouté
- Choix de l'acheteur dans la liste officielle : 34 875 communes, 9 263 intercommunalités et syndicats, 12 144 CCAS. L'adresse, le SIRET, le tribunal, le comptable et la préfecture se remplissent.
- Alerte quand une compétence liée à l'achat est confiée à une intercommunalité ou à un syndicat.
- « Combien les autres ont-ils payé ? » : 122 132 achats publiés par des communes et des groupements, les plus proches d'abord.
- Rappel des achats de la même famille déjà publiés par l'acheteur depuis un an.
- Codes européens des achats (9 454) proposés d'après l'objet, et liste officielle des index de prix des travaux (73).
- Fiche « Données à publier » prête à recopier dans le profil d'acheteur.
- Contrôle du SIRET des entreprises, avec un lien vers l'annuaire officiel.
- Huit textes officiels de plus : 115 textes.
### Modifié
- Nouvelle présentation : le document s'écrit à droite pendant la saisie, règle graduée des montants, questions qui apparaissent une à une, polices embarquées.
- Les documents disent « la communauté de communes », « la métropole » ou « la personne publique » selon l'acheteur.
- Rédaction : la fonction documentsPour accorde les textes à l'acheteur.
- Le masquage reconnaît aussi les communes officielles d'un code postal écrit dans l'offre.
- L'écran d'accueil montre une règle à manipuler ; le tableau des seuils est passé dans la page des sources.

## [0.1.0] — 2026-12-22
### Ajouté
- Parcours « Préparer » : démarche selon le montant et la date, textes officiels affichés, documents Word.
- Parcours « Comparer » : import en lot, contrôle des pièces, masquage facultatif, comparaison par critère, note de choix et courriers.
- Base de 107 textes et 23 décisions, recopiée et contrôlée par programme.
- Exemple inventé, visite guidée, guide et assistant.

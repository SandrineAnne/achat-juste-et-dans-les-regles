/* Achat juste — un exemple dans chaque case à remplir (RG-69). Tout est inventé.
   Un exemple s'affiche en gris dans la case vide. Il n'est jamais écrit dans un document, ni enregistré dans le fichier de travail. */
(function (racine) {
  'use strict';
  const FAMILLES = {
    batiment: { objet: 'Réfection du toit de l’école', lieu: 'École maternelle, côté cour',
      contexte: 'Le toit date de 1985. Des tuiles sont cassées et l’eau entre dans deux classes depuis l’automne. L’école accueille 60 enfants.',
      attendu: 'Déposer la couverture actuelle et évacuer les déchets\nPoser une couverture neuve en tuiles de terre cuite\nRemplacer les gouttières, 64 mètres\nProtéger les classes de la pluie pendant le chantier\nNettoyer les lieux à la fin',
      contraintes: 'École occupée : travaux bruyants hors des heures de classe\nAccès des engins par la cour, avant 8 h ou après 17 h',
      delai: '8 semaines', duree: '6 mois', quantites: [['Dépose du toit', 'm²', '420'], ['Gouttières neuves', 'm', '64']],
      capacites: 'Trois toitures de taille comparable\nNombre de personnes prévues sur le chantier', raisonLots: 'une seule prestation, la couverture', lots: 'Lot 1 : couverture\nLot 2 : isolation' },
    voirie: { objet: 'Réfection de la rue des Tilleuls', lieu: 'Rue des Tilleuls',
      contexte: 'La chaussée a des nids-de-poule sur 300 mètres. L’eau stagne devant quatre entrées. Le car scolaire y passe deux fois par jour.',
      attendu: 'Reprendre la chaussée sur 300 mètres de long et 5 mètres de large\nRefaire la pente pour que l’eau s’écoule\nRemplacer 40 mètres de bordures\nPoser et retirer la signalisation du chantier\nRemettre les abords en état',
      contraintes: 'Riverains : accès à pied maintenu chaque jour\nCar scolaire à 8 h et à 17 h\nCollecte des déchets le mardi matin',
      delai: '3 semaines', duree: '3 mois', quantites: [['Chaussée à reprendre', 'm²', '1 500'], ['Bordures à remplacer', 'm', '40']],
      capacites: 'Trois chantiers de voirie comparables\nMatériel disponible pour ce chantier', raisonLots: 'une seule prestation, la chaussée', lots: 'Lot 1 : chaussée et bordures\nLot 2 : éclairage public' },
    espacesverts: { objet: 'Entretien des espaces verts', lieu: 'Parc, stade et cimetière',
      contexte: 'La commune entretient 2 hectares. La tonte prend du retard au printemps, surtout au stade.',
      attendu: 'Tondre le parc et le stade, 16 passages par an\nTailler 250 mètres de haies deux fois par an\nComposter les déchets verts\nDésherber les allées du cimetière sans produit chimique\nSignaler à la mairie tout arbre dangereux',
      contraintes: 'Cimetière : aucun passage pendant une cérémonie\nStade : tonte finie le vendredi midi\nPas de matériel bruyant avant 8 h',
      delai: 'De mars à novembre, un passage toutes les deux semaines', duree: '1 an, renouvelable deux fois', quantites: [['Tonte du parc', 'passage', '16'], ['Taille des haies', 'm', '500']],
      capacites: 'Deux contrats d’entretien comparables\nListe du matériel', raisonLots: 'une seule prestation, l’entretien courant', lots: 'Lot 1 : tonte et haies\nLot 2 : élagage' },
    menage: { objet: 'Ménage de la mairie et de la salle des fêtes', lieu: 'Mairie et salle des fêtes',
      contexte: 'Le contrat actuel finit le 31 août. La salle des fêtes sert presque tous les week-ends.',
      attendu: 'Sols propres et secs à l’ouverture, chaque jour\nSanitaires nettoyés et réapprovisionnés chaque jour\nBureaux dépoussiérés une fois par semaine\nVitres lavées trois fois par an\nSalle des fêtes remise en état le lundi',
      contraintes: 'Passage avant 8 h ou après 18 h\nClés et alarme : consignes remises au début\nSalle des archives non comprise',
      delai: 'À partir du 1er septembre, du lundi au vendredi', duree: '1 an, renouvelable deux fois', quantites: [['Bureaux et couloirs', 'm²', '320'], ['Lavage des vitres', 'passage', '3']],
      capacites: 'Deux contrats de ménage comparables\nNombre d’heures prévues par semaine', raisonLots: 'une seule prestation, le ménage des locaux', lots: 'Lot 1 : ménage courant\nLot 2 : vitres en hauteur' },
    cantine: { objet: 'Repas de la cantine scolaire', lieu: 'Restaurant scolaire',
      contexte: 'La commune n’a pas de cuisine. Les repas arrivent froids et sont réchauffés sur place.',
      attendu: 'Livrer environ 85 repas par jour d’école\nAdapter les portions aux maternelles et aux élémentaires\nEnvoyer les menus et les allergènes trois semaines avant\nReprendre les contenants vides\nPrévoir un repas de secours en cas de panne',
      contraintes: 'Livraison entre 8 h et 9 h 30\nCommande modifiable la veille avant 10 h\nDeux réfrigérateurs seulement sur place',
      delai: 'Chaque jour d’école, de septembre à juillet', duree: '1 an, renouvelable deux fois', quantites: [['Repas maternelle', 'repas', '4 900'], ['Repas élémentaire', 'repas', '7 300']],
      capacites: 'Deux restaurants scolaires livrés aujourd’hui\nOrganisation prévue en cas de panne', raisonLots: 'une seule prestation, la livraison de repas', lots: 'Lot 1 : repas\nLot 2 : pain' },
    fournitures: { objet: 'Tables et chaises de la salle des fêtes', lieu: 'Salle des fêtes',
      contexte: 'Les chaises ont vingt ans et une sur cinq est cassée. La salle accueille 120 personnes assises.',
      attendu: 'Fournir 120 chaises empilables et 20 tables pliantes\nMobilier solide pour un usage chaque semaine\nTables déplaçables par une seule personne\nLivraison et montage compris\nReprise de l’ancien mobilier',
      contraintes: 'Livraison un mardi ou un jeudi matin\nLocal de rangement : 2 mètres sur 4\nSalle occupée le week-end',
      delai: '6 semaines après la commande', duree: '6 mois', quantites: [['Chaises empilables', 'unité', '120'], ['Tables pliantes', 'unité', '20']],
      capacites: 'Deux livraisons comparables\nDurée de disponibilité des pièces détachées', raisonLots: 'une seule prestation, le mobilier de la salle', lots: 'Lot 1 : mobilier\nLot 2 : sonorisation' },
    etude: { objet: 'Étude pour rénover la salle polyvalente', lieu: 'Salle polyvalente',
      contexte: 'La salle coûte cher à chauffer. Le conseil hésite entre la rénover et en construire une autre. Il décidera à l’automne.',
      attendu: 'Décrire l’état du bâtiment et ses points faibles\nComparer deux solutions, avec leur coût et leur calendrier\nPrésenter les résultats au conseil en une heure\nRemettre un rapport court et les fichiers modifiables',
      contraintes: 'Rapport attendu avant la séance de septembre\nPlans disponibles : ceux de 1994 seulement\nDeux réunions sur place',
      delai: '4 mois', duree: '6 mois', quantites: [['Rapport et comparaison', 'unité', '1'], ['Réunions sur place', 'unité', '2']],
      capacites: 'Deux études comparables\nMétiers réunis dans l’équipe', raisonLots: 'une seule prestation, l’étude', lots: 'Lot 1 : étude du bâtiment\nLot 2 : étude du sol' },
    autre: { objet: 'Location d’un chapiteau pour la fête du village', lieu: 'Place de la mairie',
      contexte: 'La fête réunit 300 personnes en juin. L’an dernier, la pluie a fait annuler le repas.',
      attendu: 'Abriter 300 personnes assises\nInstaller et démonter le chapiteau\nRemettre les documents de sécurité du matériel\nRester joignable pendant la fête',
      contraintes: 'Montage le vendredi, démontage le dimanche soir\nPlace pavée, en légère pente\nAccès des camions par une seule rue',
      delai: 'Du vendredi 18 au dimanche 20 juin', duree: '3 jours', quantites: [['Grand chapiteau', 'unité', '1'], ['Plancher', 'm²', '300']],
      capacites: 'Deux installations comparables', raisonLots: 'une seule prestation, la location du chapiteau', lots: 'Lot 1 : chapiteau\nLot 2 : sonorisation' },
  };
  const ENTREPRISE = 'Entreprise Imaginaire';
  const ACHAT = { commune: 'Commune de Valmorin-sur-Test', adresse: '1 place de la Mairie, 00000 Valmorin-sur-Test', siret: '123 456 789 00012', montant: '45 000', autres: '8 000', annuel: '12 000', annees: '3',
    justification: 'Devis reçu l’an dernier pour un achat semblable : 41 000 € HT\nTrois achats publiés ailleurs, entre 38 000 et 52 000 €\nHausse des prix ajoutée : 3 %',
    donneesObjet: 'Le nom et la classe des 85 enfants, pour compter les repas, pendant l’année scolaire', intervention: '4 heures', visite: 'Mercredi 10 mars à 14 h, ou sur rendez-vous', courriel: 'mairie@commune.example', contact: 'Secrétariat de mairie, le matin', heureLimite: '12 h', signataire: 'Prénom Nom, maire',
    piecesExigees: 'Attestation d’assurance\nDescription des produits proposés', conditionEnv: 'L’entreprise reprend et recycle les emballages.', validite: '90', profil: 'https://achats.commune.example', preparation: '2 semaines', avance: '10 %', retenue: '3 %', penalite: '100 €', comptable: 'Service de gestion comptable du secteur',
    delegation: '12 juin 2026, n° 2026-21', chapitre: '21', urgence: 'Un orage a arraché une partie du toit de l’école le 4 juin. La pluie entre dans deux classes.', coutAnnees: '12', coutKwh: '0,20',
    conclusionPistes: 'Vingt chaises réparées, quarante achetées d’occasion. La dépense passe de 9 000 à 3 500 €.' };
  // Ces cases restent sans exemple : l'outil renvoie à un juriste, ou remplit lui-même.
  const SANS = { tribunal: 'Une erreur recopiée ferait saisir le mauvais tribunal.', indice: 'L’outil n’en propose pas : à demander à un juriste.', formuleRevision: 'L’outil n’en propose pas : à demander à un juriste.', sanctionLaicite: 'À faire rédiger avec un juriste.' };
  const SUIVI = { entreprise: ENTREPRISE, montant: '44 200', serviceConsultation: 'Secrétariat de mairie, mairie@commune.example', baissePrix: '180 €, pour quatre chaises cassées', litigesDecompte: 'Réserve non levée : fixation de la gouttière nord', refFacture: 'F-2027-018',
    erreurs: 'Total différent du devis : 44 200 € au lieu de 42 400 €\nNuméro du bon de commande absent', pieces: 'Le bon de livraison signé\nLe détail des quantités', sousTraitant: 'Zinguerie Fictive' };
  const RESERVES = { travaux: 'Classe 2 : trace d’eau au plafond, côté fenêtre\nGouttière nord : une fixation manque\nCour : gravats à évacuer', autre: '4 chaises sur 120 arrivées cassées\nMontage non fait\nNotice d’entretien absente' };
  const LETTRES = {
    'sans-suite': { motif: 'toutes les offres dépassent le budget voté', suite: 'Une nouvelle consultation sera lancée au printemps.' }, 'hors-delai': { arrivee: 'le 4 mars 2027 à 12 h 07' },
    completer: { pieces: 'Le tableau de prix rempli\nLa description des produits proposés' }, corriger: { avantCorrection: 'Livraison avant le 1er mai', apresCorrection: 'Livraison avant le 1er juin' },
    'repondre-tous': { question: 'Le chantier est-il accessible le samedi ?', reponse: 'Oui, de 8 h à 12 h, sauf le 5 juin.' },
    motifs: { motif: 'Votre offre obtient 71 points sur 100, celle retenue 84. L’écart vient surtout du délai : douze semaines au lieu de huit.', retenue: ENTREPRISE, avantages: 'un délai plus court et une protection des classes chaque soir' },
    communiquer: { documentsJoints: 'Le contrat signé\nLe rapport d’analyse des offres', masque: 'Le détail des prix unitaires' },
    'mise-en-demeure': { constat: 'Aucun ouvrier sur place depuis le 2 juin\nLe toit du préau n’est pas bâché', attendu: 'reprendre le chantier et bâcher le toit du préau', delaiJours: '15' },
    administrateur: { administrateur: 'Cabinet Exemple', avancement: 'la moitié du toit est couverte, les gouttières ne sont pas commencées' }, penalites: { joursRetard: '12', montantPenalites: '540', delaiJours: '15' },
    negocier: { sujets: 'Le prix des gouttières\nLe délai d’exécution\nL’organisation pendant les heures de classe' }, 'reserves-non-levees': { delaiJours: '15' }, 'sous-traitant-refus': { manques: 'Le montant maximum à lui verser\nLa déclaration du sous-traitant' },
    'signaler-defaut': { defaut: 'Classe 2 : l’eau coule le long du mur depuis le 14 novembre\nLe plafond est taché sur un mètre' },
  };
  const MODIFICATION = { nom: 'Remplacer aussi 12 mètres de charpente abîmée', raison: 'Le bois pourri n’était pas visible avant la dépose des tuiles.', montant: '2 800', delai: 'Deux semaines de plus' };
  const ANNEE = { objet: 'Tonte du stade', groupe: 'Espaces verts', montant: '4 200', entreprise: 'Jardins Fictifs', avance: '4', reemploi: '1 500', recycle: '2 000' };
  const OPTION = { nom: 'Modèle sobre', achat: '19 500', energie: '5 200', entretien: '500', fin: '300' }, REGLAGE = { annees: '12', kwh: '0,20', hausse: '2' };
  const PISTES = { reparer: 'Pièces disponibles : 300 € de réparation contre 2 400 € en neuf.', moins: '40 chaises suffisent : 60 n’ont jamais servi l’an dernier.', partager: 'La commune voisine prête sa nacelle deux jours par mois.', reemploi: 'Trois tables reconditionnées trouvées, garanties un an.', louer: 'Servira cinq jours par an : la location revient moins cher.', grouper: 'L’intercommunalité lance un achat groupé en mars.', demander: 'Deux entreprises disent que la couleur demandée double le prix.', date: 'Report à l’automne : le délai peut passer à dix semaines.' };
  const OFFRE = { prixTexte: '98 450,00', energie: '5 200', entretien: '500', fin: '300', explications: 'L’entreprise avait déjà les tuiles en stock. Elle joint la facture.', nom: ENTREPRISE, siret: '123 456 789 00012' };
  const CONSTAT = { constat: 'Bâche les classes chaque soir et finit en huit semaines.', citation: 'Une bâche protège les classes chaque soir jusqu’à la fin de la couverture.', page: '4' };
  const CHOIX = { raisons: 'Offre la mieux classée, avec 84 points sur 100. Le délai est de huit semaines et les classes sont protégées chaque soir.', motif: 'Offre classée deuxième : délai de douze semaines, protection des classes non décrite.', demarchePourquoi: 'Une vraie consultation a été lancée, pour laisser répondre plus d’entreprises.', prochePourquoi: 'Rien d’autre dans la même opération : vérifié avec la comptabilité le 3 mars.', constatsPourquoi: 'Le deuxième dossier est un scan peu lisible : relu à l’écran par la secrétaire et l’adjoint.', verificationsPourquoi: 'L’attestation d’assurance est attendue lundi. Rien ne sera signé avant.', iaNom: 'L’assistant autorisé par la collectivité, le 12 mars', liensNote: 'Un élu a un lien avec une entreprise : il ne participe pas à cet achat. Décidé par le maire le 3 mars.' };
  const CRITERE = { nom: 'Délai', sous: 'Nombre de semaines proposé', points: '10' };
  // Commune inventée d'environ 640 habitants.
  const COMPTES = { recettes: '610 000', epargne: '92 000', rembourse: '31 000', equipement: '118 000', reserves: '145 000', dette: '240 000' }, AIDE = { nom: 'Département' };
  const BUDGET = { cout: '45 000', emprunt: '40 000', taux: '3,5', duree: '12', entretien: '600', personnel: '0', economies: '2 500', avant: '9 800' };

  const famille = a => FAMILLES[a && a.famille] || FAMILLES.batiment;
  const achat = (cle, a) => famille(a)[cle] || ACHAT[cle] || '';
  const suivi = (cle, a) => (cle === 'listeReserves' ? (a && a.nature && a.nature !== 'travaux' ? RESERVES.autre : RESERVES.travaux) : SUIVI[cle] || '');
  const lettre = (doc, cle, a) => (LETTRES[doc] || {})[cle] || suivi(cle, a);
  const quantites = (a, i) => famille(a).quantites[i] || null;
  const api = { FAMILLES, SANS, LETTRES, MODIFICATION, ANNEE, OPTION, REGLAGE, PISTES, OFFRE, CONSTAT, CHOIX, CRITERE, COMPTES, AIDE, BUDGET, achat, suivi, lettre, quantites, tous: () => [FAMILLES, ACHAT, SUIVI, RESERVES, LETTRES, MODIFICATION, ANNEE, OPTION, REGLAGE, PISTES, OFFRE, CONSTAT, CHOIX, CRITERE, COMPTES, AIDE, BUDGET].flatMap(function plat(x) { return typeof x === 'string' ? [x] : Object.values(x).flatMap(plat); }) };
  racine.AJ = Object.assign(racine.AJ || {}, { exemples: api });
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);

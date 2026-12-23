/* Achat juste — la table unique des règles chiffrées (RG-59).
   Chaque délai, seuil ou taux fixé par un texte est écrit ici une seule fois : valeur, unité, référence, passage recopié.
   Les calculs viennent le chercher ici ; tests/test_preuves.js vérifie que la valeur figure bien dans le passage, et le passage dans le texte officiel. */
(function (racine) {
  'use strict';
  const T = 'CCAG-Travaux, art. ', F = 'CCAG-Fournitures et services, art. ', I = 'CCAG-Prestations intellectuelles, art. ';
  const r = (n, u, ref, citation) => ({ n, u, ref, citation });
  const REGLES = {
    // Seuils en euros hors taxes
    vigilance: r(5000, '€', 'R. 8222-1', "sont obligatoires pour toute opération d'un montant au moins égal à 5 000 euros hors taxes"),
    ecrit: r(25000, '€', 'R. 2112-1', 'Le seuil à compter duquel les marchés sont conclus par écrit est fixé à 25 000 euros hors taxes.'),
    donnees: r(40000, '€', 'R. 2196-1', 'les données essentielles des marchés répondant à un besoin dont la valeur est égale ou supérieure à 40 000 euros hors taxes'),
    donneesSansConcurrence: r(25000, '€', 'R. 2196-1', "aux marchés conclus en application de l'article R. 2122-8 dont la valeur est égale ou supérieure à 25 000 euros hors taxes"),
    avance: r(50000, '€', 'R. 2191-3', 'lorsque le montant initial du marché est supérieur à 50 000 euros hors taxes'),
    profil: r(60000, '€', 'R. 2132-2', "Pour les marchés qui répondent à un besoin dont la valeur estimée est égale ou supérieure à 60 000 euros hors taxes et dont la procédure donne lieu à la publication d'un avis d'appel à la concurrence, cette mise à disposition s'effectue sur un profil d'acheteur"),
    annonce: r(90000, '€', 'R. 2131-12', "Lorsque la valeur estimée du besoin est égale ou supérieure à 90 000 euros hors taxes et inférieure aux seuils de procédure formalisée, un avis de marché […] est publié soit dans le Bulletin officiel des annonces des marchés publics soit dans un journal habilité à recevoir des annonces légales"),
    // Après la signature
    delaiDonnees: r(2, 'mois', 'R. 2196-1', 'dans les deux mois suivant la notification du marché ou sa modification'),
    delaiAvance: r(2, 'mois', 'R. 2191-3', "le délai d'exécution est supérieur à deux mois"),
    attestations: r(6, 'mois', 'D. 8222-5', "lors de la conclusion et tous les six mois jusqu'à la fin de son exécution"),
    assurancesTravaux: r(15, 'jour', T + '8.1.3', "dans un délai de quinze jours à compter de la notification du marché et avant tout début d'exécution de celui-ci"),
    assurancesServices: r(15, 'jour', F + '9', "dans un délai de quinze jours à compter de la notification du marché et avant tout début d'exécution de celui-ci"),
    assurancesEtudes: r(15, 'jour', I + '9', "dans un délai de quinze jours à compter de la notification du marché et avant tout début d'exécution de celui-ci"),
    vigilanceSousTraitant: r(5000, '€', 'Décret n° 2026-1213, art. 4', "Le montant minimal mentionné au premier alinéa de l'article L. 8222-1-1 est fixé à 5 000 euros hors taxes."),
    modificationTravaux: r(15, '%', 'R. 2194-8', 'à 15 % du montant du marché initial pour les marchés de travaux'),
    modificationServices: r(10, '%', 'R. 2194-8', 'à 10 % du montant du marché initial pour les marchés de services et de fournitures'),
    // Réception et vérification
    visite: r(20, 'jour', T + '41.1', "dans un délai qui est de vingt jours à compter de la date de réception de l'avis mentionné ci-dessus ou de la date indiquée dans cet avis pour l'achèvement des travaux, si cette dernière date est postérieure"),
    decisionReception: r(30, 'jour', T + '41.3', 'La décision ainsi prise est notifiée au titulaire dans les trente jours suivant la date du procès-verbal.'),
    verification: r(15, 'jour', F + '28.2', "est de quinze jours. Passé ce délai, la décision d'admission des fournitures ou des services est réputée acquise."),
    verificationEtudes: r(2, 'mois', I + '28.2', "L'acheteur dispose d'un délai de deux mois pour procéder aux vérifications et notifier sa décision"),
    reserves: r(3, 'mois', T + '41.6', "en l'absence d'un tel délai, trois mois avant l'expiration du délai de garantie"),
    decompte: r(30, 'jour', T + '12.3.2', 'dans un délai de trente jours à compter de la date de notification de la décision de réception des travaux'),
    // Paiement
    paiement: r(30, 'jour', 'R. 2192-10', 'est fixé à trente jours pour les pouvoirs adjudicateurs'),
    decompteGeneral: r(30, 'jour', T + '12.4.2', "trente jours à compter de la réception par le maître d'ouvrage de la demande de paiement finale transmise par le titulaire"),
    decompteReplique: r(10, 'jour', T + '12.4.4', "Dans un délai de dix jours à compter de la réception de ces documents, le maître d'ouvrage notifie le décompte général au titulaire."),
    interets: r(45, 'jour', 'R. 2192-36', "sont payés dans un délai de quarante-cinq jours suivant la mise en paiement du principal"),
    nouveauDelai: r(30, 'jour', 'R. 2192-29', "Ce délai est de trente jours ou égal au solde restant à courir à la date de réception de la notification de l'interruption si ce solde est supérieur à trente jours."),
    // Garanties
    parfaitAchevement: r(1, 'an', '1792-6', "La garantie de parfait achèvement, à laquelle l'entrepreneur est tenu pendant un délai d'un an, à compter de la réception"),
    equipements: r(2, 'an', '1792-3', "une garantie de bon fonctionnement d'une durée minimale de deux ans à compter de sa réception"),
    decennale: r(10, 'an', '1792-4-1', 'après dix ans à compter de la réception des travaux'),
    garantieServices: r(1, 'an', F + '33', "Les prestations font l'objet d'une garantie minimale d'un an. Le point de départ du délai de garantie est la date de notification de la décision d'admission."),
    garantieEtudes: r(1, 'an', I + '30', "Les prestations font l'objet d'une garantie minimale d'un an. Le point de départ du délai de garantie est la date de notification de la décision d'admission."),
    // Avance et retenue : bornes, et bornes propres aux petites et moyennes entreprises quand la collectivité dépasse 60 millions d'euros
    avanceMin: r(5, '%', 'R. 2191-7', "le montant de l'avance est fixé entre 5 % et 30 % du montant initial toutes taxes comprises du marché"),
    avanceMax: r(30, '%', 'R. 2191-7', "le montant de l'avance est fixé entre 5 % et 30 % du montant initial toutes taxes comprises du marché"),
    avanceMinPme: r(10, '%', 'R. 2191-7', "3° 10 % pour les marchés publics passés par les collectivités territoriales, leurs établissements publics et leurs groupements, dont les dépenses réelles de fonctionnement constatées dans le compte de gestion du budget principal au titre de l'avant-dernier exercice clos sont supérieures à 60 millions d'euros"),
    retenueMax: r(5, '%', 'R. 2191-33', "Le montant de la retenue de garantie ne peut être supérieur à 5 % du montant initial du marché"),
    retenueMaxPme: r(3, '%', 'R. 2191-33', "ce taux ne peut être supérieur à 3 % pour les marchés publics passés par […] 3° Les collectivités territoriales, leurs établissements publics et leurs groupements, dont les dépenses réelles de fonctionnement constatées dans le compte de gestion du budget principal au titre de l'avant-dernier exercice clos sont supérieures à 60 millions d'euros"),
    retenue: r(30, 'jour', 'R. 2191-35', "celle-ci est remboursée dans un délai de trente jours à compter de la date d'expiration du délai de garantie"),
    // Conseil, urbanisme, préparation
    reseaux: r(3, 'mois', 'R. 554-22', "Si le marché de travaux ou la commande des travaux n'est pas signé dans les trois mois suivant la date de la consultation du guichet unique […] le responsable du projet renouvelle sa déclaration sauf si le marché de travaux prévoit des mesures techniques et financières"),
    accordCadre: r(4, 'an', 'L. 2125-1', 'La durée des accords-cadres ne peut dépasser quatre ans pour les pouvoirs adjudicateurs'),
    convocationPetite: r(3, 'jour', 'L. 2121-11', "la convocation est adressée trois jours francs au moins avant celui de la réunion"),
    convocationGrande: r(5, 'jour', 'L. 2121-12', 'Le délai de convocation est fixé à cinq jours francs.'),
    habitants: r(3500, 'habitant', 'L. 2121-12', 'Dans les communes de 3 500 habitants et plus'),
    declaration: r(1, 'mois', 'R. 423-23', 'Un mois pour les déclarations préalables'),
    permis: r(3, 'mois', 'R. 423-23', "Trois mois pour les autres demandes de permis de construire et pour les demandes de permis d'aménager."),
    abords: r(1, 'mois', 'R. 423-24', "est majoré d'un mois : […] c) Lorsque le projet est situé dans le périmètre d'un site patrimonial remarquable ou dans les abords des monuments historiques"),
    permisPublic: r(5, 'mois', 'R. 423-28', "b) Cinq mois lorsqu'un permis de construire porte sur des travaux relatifs à un établissement recevant du public"),
    autorisationPublic: r(4, 'mois', 'R. 122-16', "Le délai d'instruction de la demande d'autorisation est de quatre mois à compter du dépôt du dossier."),
    // Financer et tenir dans la durée (RG-88 à RG-90)
    fctva: r(16.404, '%', 'L. 1615-6', "Le taux de compensation forfaitaire est fixé à 16,404 % pour les dépenses éligibles réalisées à compter du 1er janvier 2015."),
    participation: r(20, '%', 'L. 1111-10', "cette participation minimale du maître d'ouvrage est de 20 % du montant total des financements apportés par des personnes publiques à ce projet"),
    avanceDetr: r(30, '%', 'R. 2334-30', 'Une avance représentant 30 % du montant prévisionnel de la subvention peut être versée'),
    acomptesDetr: r(80, '%', 'R. 2334-30', "Des acomptes, n'excédant pas au total 80 % du montant prévisionnel de la subvention, peuvent être versés"),
    etude1: r(150, '%', 'D. 1611-35', 'dont la population est inférieure à 5 000 habitants, le seuil est fixé à 150 % des recettes réelles de fonctionnement'),
    etude2: r(100, '%', 'D. 1611-35', 'dont la population est comprise entre 5 000 et 14 999 habitants, le seuil est fixé à 100 % des recettes réelles de fonctionnement'),
    etude3: r(75, '%', 'D. 1611-35', 'dont la population est comprise entre 15 000 et 49 999 habitants, le seuil est fixé à 75 % des recettes réelles de fonctionnement'),
    etude4: r(50, '%', 'D. 1611-35', "dont la population est comprise entre 50 000 et 400 000 habitants, le seuil est fixé à 50 % des recettes réelles de fonctionnement ou à 50 millions d'euros"),
    etude5: r(25, '%', 'D. 1611-35', "dont la population est supérieure à 400 000 habitants, le seuil est fixé à 25 % des recettes réelles de fonctionnement ou à 100 millions d'euros"),
    preparation: r(2, 'mois', T + '28.1', "Cette période est incluse dans le délai d'exécution du marché. Elle est, sauf stipulation contraire dans les documents particuliers du marché, fixée à une durée de deux mois."),
  };
  // Sous ce total, les CCAG n'appliquent aucune pénalité de retard (19.2.1 et 14.1.3).
  const FRANCHISE_PENALITES = 1000;
  const regle = cle => { const x = REGLES[cle]; if (!x) throw new Error('Règle inconnue : ' + cle); return x; };
  const n = cle => regle(cle).n;
  const mois = cle => { const x = regle(cle); if (x.u !== 'an' && x.u !== 'mois') throw new Error('Pas une durée en mois : ' + cle); return x.u === 'an' ? x.n * 12 : x.n; };
  // Les preuves de plusieurs règles, sous la forme { référence: passage } ; deux passages du même texte se suivent.
  const preuve = (...cles) => { const p = {}; for (const c of cles) { const x = regle(c); p[x.ref] = p[x.ref] ? p[x.ref] + ' […] ' + x.citation : x.citation; } return p; };
  const api = { FRANCHISE_PENALITES, REGLES, n, mois, preuve };
  racine.AJ = Object.assign(racine.AJ || {}, { regles: api });
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);

/* Achat juste — aide à la rédaction par famille d'achat (RG-05).
   Deux sortes de lignes, jamais mélangées :
   - « regles » : une obligation, toujours avec le texte officiel qui la fonde ;
   - « questions » et « environnement » : des propositions de rédaction, à garder, modifier ou supprimer. */
(function (racine) {
  'use strict';
  const DECHETS = { quand: 'travaux', texte: 'L’entreprise confie les déchets à des installations autorisées. La commune, qui les détient, en reste responsable jusqu’à leur traitement final.', source: 'L. 541-2' };
  const AMIANTE = { texte: 'Avant de lancer les travaux, la commune fait rechercher l’amiante si le bâtiment ou l’ouvrage peut en contenir, et remet le résultat aux entreprises.', source: 'R. 4412-97' };
  const PREVENTION = { texte: 'Un plan de prévention écrit est établi avant le début si l’opération atteint 400 heures sur douze mois, ou si elle comporte des travaux dangereux.', source: 'R. 4512-7' };
  const COORDINATION = { texte: 'Si plusieurs entreprises interviennent sur le chantier, sous-traitants compris, la commune organise la coordination de la sécurité.', source: 'L. 4532-2' };
  const DECENNALE = { texte: 'L’entreprise justifie de son assurance décennale lorsque les travaux l’exigent.', source: 'L. 241-1' };
  const RECEPTION = { texte: 'La réception est prononcée en présence des deux parties. L’entreprise doit ensuite réparer pendant un an les désordres signalés.', source: '1792-6' };

  const FAMILLES = {
    batiment: { nom: 'Toiture et bâtiment', nature: 'travaux', ccag: 'travaux',
      questions: ['Quel est l’état actuel, et quelle est l’année de construction ?', 'Quelle surface ou quelles longueurs ?', 'Le bâtiment reste-t-il occupé pendant les travaux ?', 'Comment accède-t-on au chantier ?'],
      regles: [DECENNALE, AMIANTE, COORDINATION, DECHETS, RECEPTION],
      environnement: { condition: 'L’entreprise trie les déchets du chantier et remet à la commune, à la fin des travaux, les justificatifs de leur traitement.', critere: 'Environnement', sous: 'Gestion des déchets du chantier, provenance et durée de vie des matériaux' } },
    voirie: { nom: 'Voirie et réseaux', nature: 'travaux', ccag: 'travaux',
      questions: ['Quelles rues, quelles longueurs, quelles surfaces ?', 'Quelles réfections : chaussée, trottoirs, bordures ?', 'Comment la circulation est-elle maintenue ?', 'Qui assure la signalisation ?'],
      regles: [{ texte: 'La commune adresse une déclaration de projet de travaux aux exploitants des réseaux proches.', source: 'R. 554-21' }, { texte: 'L’entreprise adresse ensuite sa déclaration d’intention de commencement de travaux.', source: 'R. 554-25' }, AMIANTE, COORDINATION, DECHETS],
      environnement: { condition: 'L’entreprise précise le devenir des matériaux retirés et remet à la commune les justificatifs de leur traitement.', critere: 'Environnement', sous: 'Réemploi ou recyclage des matériaux, réduction des transports' } },
    espacesverts: { nom: 'Espaces verts', nature: 'services', ccag: 'services',
      questions: ['Quels lieux et quelles surfaces ?', 'Combien de passages par an, et à quelles périodes ?', 'Que deviennent la tonte et les tailles ?', 'Le cimetière est-il compris ?'],
      regles: [{ texte: 'Les produits phytopharmaceutiques sont interdits pour entretenir les espaces verts ouverts au public, sauf exceptions prévues par la loi.', source: 'L. 253-7' }, DECHETS, PREVENTION],
      environnement: { condition: 'Les déchets verts sont valorisés. L’entreprise indique chaque année leur destination.', critere: 'Environnement', sous: 'Valorisation des déchets verts, économies d’eau, matériel utilisé' } },
    menage: { nom: 'Ménage et entretien des locaux', nature: 'services', ccag: 'services',
      questions: ['Quels locaux et quelles surfaces ?', 'Quelles tâches, et à quelle fréquence ?', 'À quelles heures ?', 'Qui fournit les produits et le matériel ?', 'Une entreprise est-elle déjà en place, avec du personnel à reprendre ?'],
      regles: [PREVENTION],
      environnement: { condition: 'L’entreprise utilise en priorité des produits porteurs d’un écolabel et remet la liste des produits employés.', critere: 'Environnement', sous: 'Produits utilisés, dosage, consommation d’eau et déchets' } },
    cantine: { nom: 'Repas et cantine', nature: 'services', ccag: 'services',
      questions: ['Combien de repas par jour, et combien de jours par an ?', 'Pour quels âges ?', 'Repas livrés chauds ou froids, ou préparés sur place ?', 'Jusqu’à quand peut-on modifier une commande ?'],
      regles: [{ texte: 'Les repas comprennent, en valeur, au moins 50 % de produits de qualité et durables, dont au moins 20 % issus de l’agriculture biologique.', source: 'L. 230-5-1' }, { texte: 'La cantine scolaire propose un menu végétarien au moins une fois par semaine.', source: 'L. 230-5-6' }],
      environnement: { condition: 'L’entreprise remet chaque trimestre la part, en valeur, des produits de qualité et durables, dont les produits biologiques.', critere: 'Environnement', sous: 'Lutte contre le gaspillage, emballages, saisonnalité des produits' } },
    fournitures: { nom: 'Fournitures, mobilier et matériel', nature: 'fournitures', ccag: 'services',
      questions: ['Quels articles, quelles quantités ?', 'Quelles dimensions ou performances sont vraiment nécessaires ?', 'Livraison, montage et reprise de l’ancien matériel sont-ils compris ?'],
      regles: [{ texte: 'Aucune marque n’est citée. Si c’est impossible à éviter, elle est suivie de « ou équivalent ».', source: 'R. 2111-7' }],
      environnement: { condition: 'L’entreprise reprend les emballages de livraison.', critere: 'Environnement', sous: 'Réparabilité, disponibilité des pièces, matériaux recyclés' } },
    etude: { nom: 'Étude ou conseil', nature: 'services', ccag: 'intellectuel',
      questions: ['À quelle décision l’étude doit-elle aider ?', 'Quels documents sont attendus, et à quelle date ?', 'Combien de réunions ?', 'Quels documents la commune fournit-elle ?'],
      regles: [],
      environnement: { condition: 'Les documents sont remis sous forme numérique, sans impression systématique.', critere: 'Environnement', sous: 'Organisation des déplacements, prise en compte de l’environnement dans l’étude' } },
    autre: { nom: 'Autre achat', nature: '', ccag: '', questions: ['Qu’attendez-vous exactement ?', 'En quelle quantité, et pour quand ?', 'Quelles contraintes l’entreprise doit-elle connaître ?'], regles: [], environnement: { condition: '', critere: 'Environnement', sous: '' } },
  };
  const CCAG = {
    travaux: { nom: 'CCAG-Travaux', long: 'cahier des clauses administratives générales des marchés publics de travaux', penalite: 'CCAG-Travaux, art. 19.2', formule: 'une pénalité par jour de retard égale à 1/3 000 du montant hors taxes du marché', derogation: '19.2.3', assurance: 'CCAG-Travaux, art. 8.1.3' },
    services: { nom: 'CCAG-Fournitures et services', long: 'cahier des clauses administratives générales des marchés publics de fournitures courantes et de services', penalite: 'CCAG-Fournitures et services, art. 14.1', formule: 'une pénalité par jour de retard égale à 1/1 000 de la valeur des prestations en retard', derogation: '14.1.1', assurance: 'CCAG-Fournitures et services, art. 9' },
    intellectuel: { nom: 'CCAG-Prestations intellectuelles', long: 'cahier des clauses administratives générales des marchés publics de prestations intellectuelles', penalite: 'CCAG-Prestations intellectuelles, art. 14.1', formule: 'une pénalité par jour de retard égale à 1/3 000 de la valeur des prestations en retard', derogation: '14.1.1', assurance: '' },
  };
  // La nature commande le cahier applicable ; la famille le précise pour les études.
  const ccagPour = (famille, nature) => (nature === 'travaux' ? CCAG.travaux : famille === 'etude' ? CCAG.intellectuel : CCAG.services);
  const api = { FAMILLES, CCAG, ccagPour };
  racine.AJ = Object.assign(racine.AJ || {}, { familles: api });
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);

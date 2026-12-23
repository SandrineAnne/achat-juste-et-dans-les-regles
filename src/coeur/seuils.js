/* Achat juste — démarche selon la nature et le montant (RG-01, RG-02, RG-14).
   Cœur pur : aucune lecture de fichier, aucun affichage, aucun appel réseau.
   « source » renvoie toujours à un texte de src/coeur/textes.js : le test test_sources.js le vérifie. */
(function (racine) {
  'use strict';
  const nodeReq = typeof require === 'function' && typeof module !== 'undefined';
  const R = nodeReq ? require('./regles.js') : racine.AJ.regles, preuve = R.preuve;
  // Seuils valables jusqu'au : 2027-12-31 (relecture des textes à faire avant).
  // RG-02 : « au » = dernier jour où le seuil s'applique, ou dernier jour où il peut servir sans être revérifié (valable jusqu'au).
  const SEUILS_DISPENSE = [
    { nature: 'travaux', montant: 100000, du: '2026-04-01', au: '2026-12-31', source: 'R. 2122-8', preuve: 'à 100 000 euros hors taxes pour les marchés de travaux' }, // nodate : seuil fixé par un texte daté
    { nature: 'travaux', cas: 'chaleur', montant: 140000, du: '2026-08-19', au: '2026-12-31', source: 'Décret n° 2026-792, art. 1', preuve: 'Jusqu\'au 31 décembre 2026 inclus […] un marché de travaux répondant à un besoin dont la valeur estimée est inférieure à 140 000 euros hors taxes et portant sur l\'installation de pompes à chaleur dans les bâtiments ou le raccordement au réseau de chaleur urbain' }, // nodate : seuil temporaire
    { nature: 'travaux', montant: 140000, du: '2027-01-01', au: '2027-12-31', source: 'Loi n° 2026-403, art. 13', preuve: 'inférieure au seuil européen applicable aux marchés de fournitures et de services passés par les autorités publiques centrales' }, // nodate : seuil fixé par un texte daté
    { nature: 'fournitures', montant: 60000, du: '2026-04-01', au: '2027-12-31', source: 'R. 2122-8', preuve: 'inférieure à 60 000 euros hors taxes pour les marchés de fournitures ou de services' }, // nodate : seuil fixé par un texte daté
  ];
  const SEUILS_FORMALISES = [
    { travaux: 5404000, fournitures: 216000, du: '2026-01-01', au: '2026-12-31', source: 'Avis sur les seuils du 13/01/2026' }, // nodate : avis publié au Journal officiel
    { travaux: 5404000, fournitures: 216000, du: '2027-01-01', au: '2027-12-31', source: 'Avis sur les seuils du 04/12/2026' }, // nodate : avis publié au Journal officiel
  ];
  const { vigilance, ecrit, donnees, donneesSansConcurrence, avance, profil, annonce } = Object.fromEntries(Object.entries(R.REGLES).map(([k, x]) => [k, x.n]));
  // Une obligation = une phrase, le texte principal à ouvrir, et les passages qui la fondent (contrôlés par tests/test_preuves.js).
  const obligation = (texte, p) => ({ texte, source: Object.keys(p)[0], p });

  const familleSeuil = nature => (nature === 'travaux' ? 'travaux' : 'fournitures');
  const enVigueur = (s, date) => date >= s.du && date <= s.au;
  function seuilDispense(nature, date, cas) {
    const possibles = SEUILS_DISPENSE.filter(s => s.nature === familleSeuil(nature) && enVigueur(s, date));
    return possibles.find(s => s.cas && s.cas === cas) || possibles.find(s => !s.cas) || null;
  }
  // RG-14 : on estime l'achat entier (R. 2121-1, R. 2121-5, R. 2121-6), jamais un morceau (R. 2121-4).
  const montantEntier = (montant, autres) => Math.round(((Number(montant) || 0) + (Number(autres) || 0)) * 100) / 100;

  // Un contrat de plusieurs années s'estime pour toute sa durée, renouvellements compris (R. 2121-1).
  const surPlusieursAnnees = (parAn, annees) => (Number(parAn) > 0 && Number(annees) > 0 ? Math.round(Number(parAn) * Number(annees) * 100) / 100 : 0);

  // Obligations communes, chacune avec son texte.
  function obligationsCommunes(total, nature, formalise) {
    const o = [];
    if (total >= vigilance) o.push(obligation('Obtenir les attestations sociales de l’entreprise retenue avant de signer, puis tous les six mois (dès 5 000 € HT).', preuve('attestations', 'vigilance')));
    if (total >= ecrit) o.push(obligation('Conclure le marché par écrit (dès 25 000 € HT).', preuve('ecrit')));
    if (total > avance) o.push(obligation('Accorder une avance si le délai d’exécution dépasse deux mois (au-delà de 50 000 € HT).', preuve('avance', 'delaiAvance')));
    if (total >= formalise.fournitures) o.push(obligation('Transmettre le marché à la préfecture (dès 216 000 € HT, travaux compris).', { 'D. 2131-5-1': "celui qui s'applique aux marchés publics de fournitures et de services passés par les pouvoirs adjudicateurs autres que les autorités publiques centrales", [formalise.source]: '216 000 € HT', 'L. 2131-2': 'les marchés et les accords-cadres d\'un montant au moins égal à un seuil défini par décret' }));
    return o;
  }
  // L'article R. 2122-8 couvre toujours les achats sous ses propres montants, même quand un texte plus large existe à côté.
  const fondementDevis = (nature, total, seuil) => (SEUILS_DISPENSE.some(s => s.source === 'R. 2122-8' && s.nature === familleSeuil(nature) && total < s.montant) ? 'R. 2122-8' : seuil.source);
  function obligationsDevis(total, seuil, fondement) {
    const o = [obligation('Choisir une offre pertinente, bien utiliser l’argent public, ne pas toujours retenir la même entreprise.', { [seuil.source]: "à choisir une offre pertinente, à faire une bonne utilisation des deniers publics et à ne pas contracter systématiquement avec un même opérateur économique" })];
    o.push(obligation('Prévoir une condition sur l’environnement, liée à l’achat. Elle vaut aussi pour un devis.', { 'L. 2112-2': "Les clauses du marché précisent les conditions d'exécution des prestations, qui doivent être liées à son objet. […] Les conditions d'exécution prennent en compte des considérations relatives à l'environnement." }));
    const liste = " […] l'acheteur peut satisfaire à cette obligation d'information en publiant au cours du premier trimestre de chaque année, sur le support de son choix, la liste de ces marchés conclus l'année précédente";
    // La liste annuelle n'est ouverte qu'aux achats fondés sur R. 2122-8 : ni la loi de 2026, ni le décret sur la chaleur.
    if (total >= donnees && fondement !== 'R. 2122-8') o.push(obligation('Publier les données essentielles du marché dans les deux mois (dès 40 000 € HT). La liste annuelle ne suffit pas ici : elle est réservée aux achats fondés sur l’article R. 2122-8.', { 'R. 2196-1': preuve('donnees', 'delaiDonnees')['R. 2196-1'] + liste }));
    else if (total >= donnees) o.push(obligation('Publier les données essentielles du marché dans les deux mois (dès 40 000 € HT). Une liste annuelle au premier trimestre peut suffire.', { 'R. 2196-1': preuve('donnees', 'delaiDonnees')['R. 2196-1'] + liste }));
    else if (total >= donneesSansConcurrence) o.push(obligation('Publier les données essentielles de l’achat (dès 25 000 € HT sans mise en concurrence). Une liste annuelle au premier trimestre peut suffire.', { 'R. 2196-1': preuve('donneesSansConcurrence')['R. 2196-1'] + liste }));
    return o;
  }
  function obligationsConsultation(total) {
    const o = [];
    if (total >= annonce) o.push(obligation('Publier un avis au BOAMP ou dans un journal d’annonces légales (dès 90 000 € HT).', preuve('annonce')));
    else o.push(obligation('Choisir une publicité adaptée au montant et à la nature de l’achat.', { 'R. 2131-12': "les modalités de publicité sont librement adaptées en fonction des caractéristiques du marché, notamment de son montant et de la nature des travaux, des fournitures ou des services en cause" }));
    o.push(obligation('Découper en lots quand l’achat réunit des prestations distinctes, comme la toiture et l’électricité. Ne pas découper n’est permis que si la commune ne peut pas coordonner elle-même, si les lots réduisent la concurrence, ou s’ils risquent de rendre l’exécution plus difficile ou plus chère. Écrire laquelle de ces raisons, avec les faits.', { 'L. 2113-10': "Les marchés sont passés en lots séparés, sauf si leur objet ne permet pas l'identification de prestations distinctes.", 'L. 2113-11': "L'acheteur peut décider de ne pas allotir un marché dans l'un des cas suivants : 1° Il n'est pas en mesure d'assurer par lui-même les missions d'organisation, de pilotage et de coordination ; 2° La dévolution en lots séparés est de nature à restreindre la concurrence ou risque de rendre techniquement difficile ou financièrement plus coûteuse l'exécution des prestations […] il motive son choix en énonçant les considérations de droit et de fait" }));
    if (total >= profil) o.push(obligation('Mettre les documents en ligne, gratuitement, sur un profil d’acheteur (dès 60 000 € HT avec un avis publié).', { 'R. 2132-2': 'Les documents de la consultation sont gratuitement mis à disposition des opérateurs économiques. […] ' + preuve('profil')['R. 2132-2'] }));
    o.push(obligation('Échanger avec les entreprises par voie électronique.', { 'R. 2132-7': "les communications et les échanges d'informations lors de la passation d'un marché en application du présent livre ont lieu par voie électronique" }));
    o.push(obligation('Prévoir au moins une condition et un critère sur l’environnement.', { 'L. 2152-7': "Au moins un de ces critères prend en compte les caractéristiques environnementales de l'offre.", 'L. 2112-2': "Les conditions d'exécution prennent en compte des considérations relatives à l'environnement." }));
    if (total >= donnees) o.push(obligation('Publier les données essentielles du marché dans les deux mois qui suivent sa notification.', preuve('donnees', 'delaiDonnees')));
    return o;
  }

  /* RG-01 : renvoie la démarche, son seuil, ses obligations et ses sources.
     date : jour où la consultation est lancée (R. 2121-3), au format AAAA-MM-JJ. */
  function demarche({ nature, montant, autres, date, cas }) {
    if (!['travaux', 'fournitures', 'services'].includes(nature)) return { erreur: 'E-SEUIL-02' };
    const total = montantEntier(montant, autres);
    if (!(total > 0)) return { erreur: 'E-SEUIL-03' };
    const seuil = seuilDispense(nature, date || '', cas), avis = SEUILS_FORMALISES.find(s => enVigueur(s, date || ''));
    if (!seuil || !avis) return { erreur: 'E-SEUIL-01' };
    const formalise = avis[familleSeuil(nature)];
    const type = total < seuil.montant ? 'devis' : total < formalise ? 'consultation' : 'formalisee';
    const fondement = type === 'devis' ? fondementDevis(nature, total, seuil) : '';
    const propres = type === 'devis' ? obligationsDevis(total, seuil, fondement) : type === 'consultation' ? obligationsConsultation(total) : [];
    return { type, total, seuil, fondement, formalise, sourceFormalise: avis.source, obligations: propres.concat(obligationsCommunes(total, nature, avis)), proche: type === 'devis' && total >= seuil.montant * 0.9 };
  }

  // Dernier jour où la base peut servir : au-delà, l'outil refuse de proposer une démarche.
  const limiteDeValidite = () => [...SEUILS_DISPENSE, ...SEUILS_FORMALISES].map(s => s.au).sort().pop();
  function etatDeLaBase(date) {
    const limite = limiteDeValidite();
    const jours = Math.round((Date.parse(limite) - Date.parse(date)) / 86400000);
    return { limite, jours, etat: jours < 0 ? 'perimee' : jours <= 90 ? 'bientot' : 'a-jour' };
  }
  const api = { SEUILS_DISPENSE, SEUILS_FORMALISES, obligationsCommunes, obligationsDevis, obligationsConsultation, demarche, montantEntier, surPlusieursAnnees, seuilDispense, etatDeLaBase };
  racine.AJ = Object.assign(racine.AJ || {}, { seuils: api });
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);

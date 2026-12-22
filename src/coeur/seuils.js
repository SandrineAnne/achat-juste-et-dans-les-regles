/* Achat juste — démarche selon la nature et le montant (RG-01, RG-02, RG-14).
   Cœur pur : aucune lecture de fichier, aucun affichage, aucun appel réseau.
   « source » renvoie toujours à un texte de src/coeur/textes.js : le test test_sources.js le vérifie. */
(function (racine) {
  'use strict';
  // Seuils valables jusqu'au : 2027-12-31 (relecture des textes à faire avant).
  // RG-02 : « au » = dernier jour où le seuil s'applique, ou dernier jour où il peut servir sans être revérifié (valable jusqu'au).
  const SEUILS_DISPENSE = [
    { nature: 'travaux', montant: 100000, du: '2026-04-01', au: '2026-12-31', source: 'R. 2122-8' }, // nodate : seuil fixé par un texte daté
    { nature: 'travaux', cas: 'chaleur', montant: 140000, du: '2026-08-19', au: '2026-12-31', source: 'Décret n° 2026-792, art. 1' }, // nodate : seuil temporaire
    { nature: 'travaux', montant: 140000, du: '2027-01-01', au: '2027-12-31', source: 'Loi n° 2026-403, art. 13' }, // nodate : seuil fixé par un texte daté
    { nature: 'fournitures', montant: 60000, du: '2026-04-01', au: '2027-12-31', source: 'R. 2122-8' }, // nodate : seuil fixé par un texte daté
  ];
  const SEUILS_FORMALISES = [
    { travaux: 5404000, fournitures: 216000, du: '2026-01-01', au: '2026-12-31', source: 'Avis sur les seuils du 13/01/2026' }, // nodate : avis publié au Journal officiel
    { travaux: 5404000, fournitures: 216000, du: '2027-01-01', au: '2027-12-31', source: 'Avis sur les seuils du 04/12/2026' }, // nodate : avis publié au Journal officiel
  ];
  const SEUIL_VIGILANCE = 5000, SEUIL_ECRIT = 25000, SEUIL_DONNEES = 40000, SEUIL_AVANCE = 50000, SEUIL_PROFIL = 60000, SEUIL_ANNONCE = 90000;

  const familleSeuil = nature => (nature === 'travaux' ? 'travaux' : 'fournitures');
  const enVigueur = (s, date) => date >= s.du && date <= s.au;
  function seuilDispense(nature, date, cas) {
    const possibles = SEUILS_DISPENSE.filter(s => s.nature === familleSeuil(nature) && enVigueur(s, date));
    return possibles.find(s => s.cas && s.cas === cas) || possibles.find(s => !s.cas) || null;
  }
  // RG-14 : on estime l'achat entier (R. 2121-1, R. 2121-5, R. 2121-6), jamais un morceau (R. 2121-4).
  const montantEntier = (montant, autres) => Math.round(((Number(montant) || 0) + (Number(autres) || 0)) * 100) / 100;

  // Obligations communes, chacune avec son texte.
  function obligationsCommunes(total, nature, formalise) {
    const o = [];
    if (total >= SEUIL_VIGILANCE) o.push({ texte: 'Demander les attestations sociales à l’entreprise retenue, à la signature puis tous les six mois (dès 5 000 € HT).', source: 'D. 8222-5' });
    if (total >= SEUIL_ECRIT) o.push({ texte: 'Conclure le marché par écrit (dès 25 000 € HT).', source: 'R. 2112-1' });
    if (total > SEUIL_AVANCE) o.push({ texte: 'Accorder une avance si le délai d’exécution dépasse deux mois (au-delà de 50 000 € HT).', source: 'R. 2191-3' });
    if (total >= formalise.fournitures) o.push({ texte: 'Transmettre le marché à la préfecture (dès 216 000 € HT, travaux compris).', source: 'D. 2131-5-1' });
    return o;
  }
  function obligationsDevis(total, seuil) {
    const o = [{ texte: 'Choisir une offre pertinente, bien utiliser l’argent public, ne pas toujours retenir la même entreprise.', source: seuil.source }];
    if (total >= SEUIL_DONNEES) o.push({ texte: 'Publier les données essentielles du marché dans les deux mois (dès 40 000 € HT). Pour un achat fondé sur l’article R. 2122-8, une liste annuelle au premier trimestre peut suffire.', source: 'R. 2196-1' });
    else if (total >= SEUIL_ECRIT) o.push({ texte: 'Publier les données essentielles de l’achat (dès 25 000 € HT sans mise en concurrence). Une liste annuelle au premier trimestre peut suffire.', source: 'R. 2196-1' });
    return o;
  }
  function obligationsConsultation(total) {
    const o = [];
    if (total >= SEUIL_ANNONCE) o.push({ texte: 'Publier un avis au BOAMP ou dans un journal d’annonces légales (dès 90 000 € HT).', source: 'R. 2131-12' });
    else o.push({ texte: 'Choisir une publicité adaptée au montant et à la nature de l’achat.', source: 'R. 2131-12' });
    if (total >= SEUIL_PROFIL) o.push({ texte: 'Mettre les documents en ligne, gratuitement, sur un profil d’acheteur (dès 60 000 € HT avec un avis publié).', source: 'R. 2132-2' });
    o.push({ texte: 'Échanger avec les entreprises par voie électronique.', source: 'R. 2132-7' });
    o.push({ texte: 'Prévoir au moins une condition et un critère sur l’environnement.', source: 'L. 2152-7' });
    if (total >= SEUIL_DONNEES) o.push({ texte: 'Publier les données essentielles du marché dans les deux mois qui suivent sa notification.', source: 'R. 2196-1' });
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
    const propres = type === 'devis' ? obligationsDevis(total, seuil) : type === 'consultation' ? obligationsConsultation(total) : [];
    return { type, total, seuil, formalise, sourceFormalise: avis.source, obligations: propres.concat(obligationsCommunes(total, nature, avis)), proche: type === 'devis' && total >= seuil.montant * 0.9 };
  }

  // Dernier jour où la base peut servir : au-delà, l'outil refuse de proposer une démarche.
  const limiteDeValidite = () => [...SEUILS_DISPENSE, ...SEUILS_FORMALISES].map(s => s.au).sort().pop();
  function etatDeLaBase(date) {
    const limite = limiteDeValidite();
    const jours = Math.round((Date.parse(limite) - Date.parse(date)) / 86400000);
    return { limite, jours, etat: jours < 0 ? 'perimee' : jours <= 90 ? 'bientot' : 'a-jour' };
  }
  const api = { SEUILS_DISPENSE, SEUILS_FORMALISES, demarche, montantEntier, seuilDispense, etatDeLaBase };
  racine.AJ = Object.assign(racine.AJ || {}, { seuils: api });
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);

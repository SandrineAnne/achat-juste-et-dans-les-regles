/* Achat juste — données essentielles à publier (RG-33) : la liste et les valeurs permises viennent de l'arrêté du 22 décembre 2022
   et de son annexe, dans la rédaction de l'arrêté du 22 décembre 2023. L'outil prépare la fiche ; l'agent la recopie dans son profil d'acheteur. */
(function (racine) {
  'use strict';
  const nodeReq = typeof require === 'function' && typeof module !== 'undefined';
  const T = nodeReq ? require('./trames.js') : racine.AJ.trames, P = nodeReq ? require('./prix.js') : racine.AJ.prix, G = nodeReq ? require('./regles.js') : racine.AJ.regles;
  const { h, p, tab, v } = T;
  const choisir = liste => v('', 'choisir ' + liste.map(x => '« ' + x + ' »').join(', ').replace(/, (?=[^,]*$)/, ' ou '));

  /* « 8 semaines » → 2 ; une durée illisible n'est pas devinée. Règle de l'annexe : arrondir au mois entier supérieur. */
  function dureeEnMois(texte) {
    const m = /^\s*(\d+(?:[.,]\d+)?)\s*(jours?|semaines?|mois|ans?|années?)\s*$/i.exec(String(texte || '')); if (!m) return null;
    const n = Number(m[1].replace(',', '.')), u = m[2].toLowerCase();
    return Math.max(1, Math.ceil(u.startsWith('j') ? n / 30 : u.startsWith('s') ? n * 7 / 30 : u === 'mois' ? n : n * 12));
  }
  function donneesEssentielles(a, comp) {
    const e = comp.entreprises.find(x => x.nom === comp.choix) || {}, consultation = a.type === 'consultation', c = T.criteres(a);
    const env = [a.conditionEnv && 'Clause environnementale', c.some(x => x.env) && 'Critère environnemental'].filter(Boolean);
    const ccag = !consultation && a.contratDevis !== 'oui' ? 'Pas de CCAG' : a.nature === 'travaux' ? 'Travaux' : a.famille === 'etude' ? 'Prestations intellectuelles' : 'Fournitures courantes et services';
    const mois = dureeEnMois(a.duree || a.delai), avance = consultation && a.total > G.n('avance') && a.delaiCourt !== 'oui';
    const taux = /^\s*(\d+(?:[.,]\d+)?)\s*%?\s*$/.exec(String(a.avance || ''));
    const r = [
      ['Numéro du marché', v('', 'numéro choisi par l’acheteur, 1 à 16 caractères'), 'id'], ['SIRET de l’acheteur', v(T.ecrireSiret(a.siret), 'SIRET de l’acheteur'), 'acheteur.id'], ['Nature', 'Marché', 'nature'], ['Objet', v(String(a.objet || '').slice(0, 1000), 'objet de l’achat'), 'objet'],
      ['Technique d’achat', 'Sans objet', 'techniques'], ['Modalité d’exécution', 'Sans objet', 'modalitesExecution'], ['Code CPV principal', v(a.cpv, 'code européen de l’achat'), 'codeCPV'],
      ['Procédure', consultation && !a.direct ? 'Procédure adaptée' : 'Marché passé sans publicité ni mise en concurrence préalable', 'procedure'], ['Lieu d’exécution', a.lieuInsee ? a.lieuInsee + ' (code commune' + (a.lieuCommune ? ' de ' + a.lieuCommune : '') + ')' : v('', 'code postal ou code commune du lieu'), 'lieuExecution'],
      ['Durée en mois', mois ? String(mois) : v('', 'durée en mois entiers'), 'dureeMois'], ['Date de notification', v('', 'jour où l’entreprise a reçu l’accord'), 'dateNotification'],
      ['Considération sociale', choisir(['Clause sociale', 'Critère social', 'Marché réservé', 'Pas de considération sociale']), 'considerationsSociales'], ['Considération environnementale', env.length ? env.join(', ') : 'Pas de considération environnementale', 'considerationsEnvironnementales'],
      ['Marché innovant', choisir(['oui', 'non']), 'marcheInnovant'], ['Part de produits de l’Union européenne, dont France', 'À renseigner pour les denrées, véhicules, produits de santé et vêtements de l’annexe II de l’arrêté', 'origineUE, origineFrance'],
      ['CCAG', ccag, 'ccag'], ['Nombre d’offres reçues', String(comp.entreprises.length), 'offresRecues'], ['Montant HT', e.prix != null ? P.afficher(e.prix) : v('', 'montant du marché'), 'montant'],
      ['Forme du prix', consultation ? (a.formePrix === 'unitaire' ? 'Unitaire' : 'Forfaitaire') : choisir(['Unitaire', 'Forfaitaire', 'Mixte']), 'formePrix'], ['Type de prix', consultation ? (a.revision === 'revisable' ? 'Définitif révisable' : 'Définitif actualisable') : choisir(['Définitif ferme', 'Définitif actualisable', 'Définitif révisable']), 'typesPrix'],
      ['Avance', avance ? 'oui' : 'non', 'attributionAvance'], ['Taux de l’avance', avance ? (taux ? String(Number(taux[1].replace(',', '.')) / 100) : v('', 'taux, par exemple 0.05 pour 5 %')) : '', 'tauxAvance'],
      ['SIRET de l’entreprise', v(T.ecrireSiret(e.siret), 'SIRET de l’entreprise retenue'), 'titulaires.id'], ['Groupement d’entreprises', choisir(['Conjoint', 'Solidaire', 'Pas de groupement']), 'typeGroupementOperateurs'], ['Sous-traitance déclarée', choisir(['oui', 'non']), 'sousTraitanceDeclaree'], ['Date de publication', v('', 'jour de la publication'), 'datePublicationDonnees']];
    return { id: 'donnees-essentielles', nom: 'Données à publier', titre: 'Données essentielles à publier', blocs: [
      p('À publier sur le portail national de données ouvertes, dans les deux mois qui suivent la notification (article R. 2196-1 du code de la commande publique ; liste fixée par l’arrêté du 22 décembre 2022, article 1). Les valeurs proposées viennent de vos réponses : relisez-les.'),
      ...(consultation || a.fondement !== 'R. 2122-8' ? [] : [p('Achat fondé sur l’article R. 2122-8 du code de la commande publique : la liste annuelle prévue à l’article R. 2196-1 peut remplacer cette publication.')]),
      tab(['Information', 'Valeur', 'Nom technique'], r, [30, 47, 23]), h('Vérifiez deux points'), p('« Sans objet » convient à un marché simple. Si vous passez des bons de commande ou découpez en tranches, changez la modalité d’exécution.')] };
  }
  const api = { donneesEssentielles: T.selonAcheteur(donneesEssentielles), dureeEnMois };
  racine.AJ = Object.assign(racine.AJ || {}, { donnees: api });
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);

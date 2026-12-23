/* Achat juste — le calendrier à l'envers (RG-50, RG-51). On part du jour où tout doit être prêt et on remonte.
   Une durée fixée par un texte est proposée avec ce texte. Les autres se demandent : l'outil n'en invente aucune. */
(function (racine) {
  'use strict';
  const nodeReq = typeof require === 'function' && typeof module !== 'undefined';
  const D = nodeReq ? require('./dates.js') : racine.AJ.dates, G = nodeReq ? require('./regles.js') : racine.AJ.regles, { mois, preuve } = G;

  const nombre = x => (x === '' || x == null || !isFinite(Number(x)) || Number(x) < 0 ? null : Math.round(Number(x)));
  const EN_LETTRES = ['', 'Un', 'Deux', 'Trois', 'Quatre', 'Cinq', 'Six'];
  /* Délais d'instruction, comptés à partir d'un dossier complet. Un bâtiment ouvert au public change tout :
     cinq mois pour un permis (R. 423-28), et sans permis une autorisation de quatre mois, même pour des travaux intérieurs (L. 122-3, R. 122-16). */
  const ACCORD_PUBLIC = "Les travaux qui conduisent à la création, l'aménagement ou la modification d'un établissement recevant du public ne peuvent être exécutés qu'après autorisation délivrée par l'autorité administrative";
  function instructions({ autorisation, abords, public: ouvert }) {
    const l = [], plus = abords ? mois('abords') : 0;
    if (autorisation === 'pc' && ouvert) l.push({ id: 'autorisation', nom: 'Dossier de permis complet déposé', mois: Math.max(mois('permisPublic'), mois('permis') + plus), pour: 'un permis de construire sur un bâtiment ouvert au public', p: { ...preuve('permisPublic'), 'L. 122-3': "Lorsque ces travaux sont soumis à permis de construire, celui-ci tient lieu de cette autorisation" } });
    else if (autorisation) { const cle = autorisation === 'pc' ? 'permis' : 'declaration'; l.push({ id: 'autorisation', nom: 'Dossier d’urbanisme complet déposé', mois: mois(cle) + plus, pour: (autorisation === 'pc' ? 'un permis de construire' : 'une déclaration préalable') + (abords ? ', dont un pour le patrimoine protégé' : ''), p: { ...preuve(cle), ...(abords ? preuve('abords') : {}) } }); }
    if (ouvert && autorisation !== 'pc') l.push({ id: 'public', nom: 'Demande d’autorisation déposée, bâtiment ouvert au public', mois: mois('autorisationPublic'), pour: 'vérifier l’accessibilité et la sécurité incendie', p: { ...preuve('autorisationPublic'), 'L. 122-3': ACCORD_PUBLIC } });
    return l;
  }
  const RECEPTION_CCAG = G.n('visite') + G.n('decisionReception'); // opérations préalables (41.1), puis décision (41.3)

  /* e : { objectif, type, nature, cahier, decideur, autorisation, abords, seance, francs, durees:{reception,travaux,signature,analyse,reponse,preparation} }
     « public » : le bâtiment reçoit du public (école, mairie, salle).
     Renvoie { dates, manque, commencer } ; chaque date dit d'où elle vient : texte, choix ou calcul. */
  function remonter(e, aujourdhui) {
    const d = e.durees || {}, travaux = e.nature === 'travaux', dates = [], manque = [];
    if (!D.bonne(e.objectif)) return { dates, manque: ['objectif'], commencer: '', etat: 'attente' };
    let curseur = e.objectif;
    const poser = (id, nom, detail, plus) => { const x = { id, nom, detail, date: curseur ? D.ouvreAvant(curseur) : '', ...plus }; if (curseur) curseur = x.date; dates.unshift(x); return x; };
    const reculer = (cle, unite) => { const n = nombre(d[cle]); if (n == null) { manque.push(cle); curseur = ''; return; } if (curseur) curseur = D.plus(curseur, -n * (unite || 1)); };
    dates.unshift({ id: 'objectif', nom: travaux ? 'Tout doit être prêt' : 'La prestation doit être là', detail: '', date: e.objectif, fin: true });
    if (travaux) {
      reculer('reception');
      poser('achevement', 'Fin des travaux', 'Le bâtiment ou l’ouvrage ne s’utilise pas avant sa réception.', { duree: 'reception', refs: e.cahier ? ['CCAG-Travaux, art. 41.1', 'CCAG-Travaux, art. 41.3', 'CCAG-Travaux, art. 41.8'] : ['1792-6'] });
    }
    reculer('travaux', 7);
    const debut = poser('debut', travaux ? 'Début des travaux' : 'Début de l’exécution', travaux && e.cahier ? 'La préparation du chantier, deux mois sauf si le contrat dit autre chose, est comprise dans le délai.' : '', { duree: 'travaux', refs: travaux && e.cahier ? ['CCAG-Travaux, art. 28.1'] : [] });
    reculer('signature');
    const conseil = apres => {
      const limite = curseur, x = poser('conseil', 'Le conseil décide, au plus tard', apres ? 'La délibération indique l’objet précis, le montant exact et l’entreprise. Les autres sont prévenues ensuite, sans délai. Le contrat se signe une fois la délibération transmise à la préfecture et publiée.' : 'La délibération fixe l’étendue du besoin et le montant prévisionnel. Elle est transmise à la préfecture et publiée.', { refs: apres ? ['L. 2121-29', 'L. 2131-1', 'R. 2181-1'] : ['L. 2122-21-1', 'L. 2131-1'], ...(apres ? { duree: 'signature' } : {}) });
      if (D.bonne(e.seance)) { if (limite && e.seance > limite) x.probleme = 'La séance prévue tombe trop tard.'; else { x.date = e.seance; x.nom = 'Le conseil décide'; if (limite) curseur = e.seance; } }
      if (e.francs) { const c = x.date ? D.ouvreAvant(D.convocation(x.date, e.francs)) : ''; dates.unshift({ id: 'convocation', nom: 'Convocation envoyée, au plus tard', detail: (e.francs === 5 ? 'Cinq' : 'Trois') + ' jours francs avant la séance' + (e.groupement ? ', quelle que soit la population.' : '.'), date: c, refs: [e.francs === G.n('convocationGrande') ? 'L. 2121-12' : 'L. 2121-11', ...(e.groupement ? ['L. 5211-1'] : []), ...(e.groupement === 'SMF' ? ['L. 5711-1'] : [])], texte: true }); if (c && curseur) curseur = c; }
    };
    if (e.decideur === 'apres') conseil(true);
    if (e.decideur === 'apres') poser('choix', 'Choix proposé au conseil', '', {}); else poser('choix', 'Choix de l’entreprise', 'Les autres entreprises sont prévenues sans délai.', { duree: 'signature', refs: ['R. 2181-1'] });
    reculer('analyse');
    poser('limite', 'Date limite de réponse', '', { duree: 'analyse' });
    reculer('reponse');
    poser('lancement', e.type === 'consultation' ? 'Lancement de la consultation' : 'Envoi des demandes de devis', '', { duree: 'reponse', refs: ['R. 2151-1'] });
    const lancementPrevu = curseur;
    if (e.decideur === 'avant') conseil(false);
    // Ce qui doit être prêt quand le dossier part : sans date propre, posé au jour du lancement.
    const pret = (id, nom, detail, p) => dates.splice(dates.findIndex(x => x.id === 'lancement'), 0, { id, nom, detail, date: lancementPrevu, refs: Object.keys(p), p, texte: true });
    if (e.reseaux) pret('reseaux', 'Réponses des exploitants de réseaux reçues', 'La déclaration part au moins deux à trois semaines avant. Leurs réponses sont jointes au dossier. À refaire si rien n’est signé dans les trois mois.', { 'R. 554-23': "Le responsable du projet annexe au dossier de consultation des entreprises copie de l'ensemble des déclarations de projet de travaux qu'il a effectuées et des réponses reçues des exploitants d'ouvrages en service", 'R. 554-22': 'dans le délai de neuf jours, jours fériés non compris […] ' + preuve('reseaux')['R. 554-22'] });
    if (e.amiante) pret('amiante', 'Rapport de recherche d’amiante prêt', 'Il est remis aux entreprises avec le dossier.', { 'R. 4412-97': "fait réaliser la recherche d'amiante", 'L. 4412-2': "Ce document est joint aux documents de la consultation remis aux entreprises candidates" });
    if (e.subvention) { const i = dates.findIndex(x => x.id === 'choix'), jourChoix = i < 0 ? '' : dates[i].date; dates.splice(i < 0 ? 0 : i, 0, { id: 'subvention', nom: 'Demande de subvention reçue par le financeur', detail: 'Avant toute signature, même celle d’un devis. Les autres financeurs que l’État ont leurs propres règles.', date: jourChoix, refs: ['R. 2334-24'], p: { 'R. 2334-24': "Aucune subvention ne peut être accordée si l'opération a connu un commencement d'exécution avant la date de réception de la demande de subvention" }, texte: true }); }
    reculer('preparation');
    poser('commencer', 'Commencer à préparer', 'Décrire le besoin, écrire les documents.', { duree: 'preparation' });
    if (travaux) for (const i of instructions(e)) dates.splice(dates.indexOf(debut), 0, { id: i.id, nom: i.nom, detail: EN_LETTRES[i.mois] + ' mois d’instruction pour ' + i.pour + '. Le projet est déjà décrit à cette date. Une pièce manquante allonge le délai.', date: debut.date ? D.ouvreAvant(D.plusMois(debut.date, -i.mois)) : '', refs: Object.keys(i.p), p: i.p, texte: true });
    if (dates.every(x => x.date)) dates.sort((a, b) => a.date.localeCompare(b.date)); // tant qu'une date manque, l'ordre des étapes suffit
    const premiere = dates.every(x => x.date) ? dates[0].date : '';
    return { dates, manque, commencer: premiere, etat: manque.length ? 'attente' : premiere < aujourdhui ? 'tard' : 'possible', retard: premiere && premiere < aujourdhui ? D.ecart(premiere, aujourdhui) : 0 };
  }
  // Périodes qui tombent pendant des vacances : à regarder, sans conclure à la place de l'agent.
  function croise(debut, fin, vacances) { return debut && fin ? vacances.filter(v => v.debut < fin && v.fin > debut) : []; }
  const api = { remonter, croise, instructions, RECEPTION_CCAG };
  racine.AJ = Object.assign(racine.AJ || {}, { calendrier: api });
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);

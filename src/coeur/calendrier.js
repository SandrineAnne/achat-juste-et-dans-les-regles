/* Achat juste — le calendrier à l'envers (RG-50, RG-51). On part du jour où tout doit être prêt et on remonte.
   Une durée fixée par un texte est proposée avec ce texte. Les autres se demandent : l'outil n'en invente aucune. */
(function (racine) {
  'use strict';
  const nodeReq = typeof require === 'function' && typeof module !== 'undefined';
  const D = nodeReq ? require('./dates.js') : racine.AJ.dates;

  const nombre = x => (x === '' || x == null || !isFinite(Number(x)) || Number(x) < 0 ? null : Math.round(Number(x)));
  // Délais du code de l'urbanisme, comptés à partir d'un dossier complet.
  const INSTRUCTION = { dp: { mois: 1, nom: 'une déclaration préalable' }, pc: { mois: 3, nom: 'un permis de construire' } };
  const RECEPTION_CCAG = 50; // 20 jours pour les opérations préalables (41.1) + 30 jours pour décider (41.3)

  /* e : { objectif, type, nature, cahier, decideur, autorisation, abords, seance, francs, durees:{reception,travaux,signature,analyse,reponse,preparation} }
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
      const limite = curseur, x = poser('conseil', 'Le conseil décide, au plus tard', apres ? 'La délibération indique l’objet précis, le montant exact et l’entreprise. Les autres sont prévenues ensuite, sans délai.' : 'La délibération fixe l’étendue du besoin et le montant prévisionnel.', { refs: apres ? ['L. 2121-29', 'R. 2181-1'] : ['L. 2122-21-1'], ...(apres ? { duree: 'signature' } : {}) });
      if (D.bonne(e.seance)) { if (limite && e.seance > limite) x.probleme = 'La séance prévue tombe trop tard.'; else { x.date = e.seance; x.nom = 'Le conseil décide'; if (limite) curseur = e.seance; } }
      if (e.francs) { const c = x.date ? D.ouvreAvant(D.convocation(x.date, e.francs)) : ''; dates.unshift({ id: 'convocation', nom: 'Convocation envoyée, au plus tard', detail: (e.francs === 5 ? 'Cinq' : 'Trois') + ' jours francs avant la séance.', date: c, refs: [e.francs === 5 ? 'L. 2121-12' : 'L. 2121-11'], texte: true }); if (c && curseur) curseur = c; }
    };
    if (e.decideur === 'apres') conseil(true);
    if (e.decideur === 'apres') poser('choix', 'Choix proposé au conseil', '', {}); else poser('choix', 'Choix de l’entreprise', 'Les autres entreprises sont prévenues sans délai.', { duree: 'signature', refs: ['R. 2181-1'] });
    reculer('analyse');
    poser('limite', 'Date limite de réponse', '', { duree: 'analyse' });
    reculer('reponse');
    poser('lancement', e.type === 'consultation' ? 'Lancement de la consultation' : 'Envoi des demandes de devis', '', { duree: 'reponse', refs: ['R. 2151-1'] });
    if (e.decideur === 'avant') conseil(false);
    reculer('preparation');
    poser('commencer', 'Commencer à préparer', 'Décrire le besoin, écrire les documents.', { duree: 'preparation' });
    const i = INSTRUCTION[e.autorisation];
    if (i && travaux) { const mois = i.mois + (e.abords ? 1 : 0); dates.splice(dates.indexOf(debut), 0, { id: 'autorisation', nom: 'Dossier d’urbanisme complet déposé', detail: ['', 'Un', 'Deux', 'Trois', 'Quatre'][mois] + ' mois d’instruction pour ' + i.nom + (e.abords ? ', dont un pour le patrimoine protégé' : '') + '. Une pièce manquante allonge ce délai.', date: debut.date ? D.ouvreAvant(D.plusMois(debut.date, -mois)) : '', refs: ['R. 423-23'].concat(e.abords ? ['R. 423-24'] : []), texte: true }); }
    if (dates.every(x => x.date)) dates.sort((a, b) => a.date.localeCompare(b.date)); // tant qu'une date manque, l'ordre des étapes suffit
    const premiere = dates.every(x => x.date) ? dates[0].date : '';
    return { dates, manque, commencer: premiere, etat: manque.length ? 'attente' : premiere < aujourdhui ? 'tard' : 'possible', retard: premiere && premiere < aujourdhui ? D.ecart(premiere, aujourdhui) : 0 };
  }
  // Périodes qui tombent pendant des vacances : à regarder, sans conclure à la place de l'agent.
  function croise(debut, fin, vacances) { return debut && fin ? vacances.filter(v => v.debut < fin && v.fin > debut) : []; }
  const api = { remonter, croise, INSTRUCTION, RECEPTION_CCAG };
  racine.AJ = Object.assign(racine.AJ || {}, { calendrier: api });
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);

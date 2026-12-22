/* Achat juste — après la signature : dates, modifications, paiement, garanties (RG-47, RG-48, RG-49).
   Chaque date dit son texte. Les délais des cahiers officiels (CCAG) ne valent que si le contrat y renvoie. */
(function (racine) {
  'use strict';
  const nodeReq = typeof require === 'function' && typeof module !== 'undefined';
  const D = nodeReq ? require('./dates.js') : racine.AJ.dates;
  const PLAFOND = { travaux: 15, fournitures: 10, services: 10 };
  const date = (d, nom, refs, detail, plus) => ({ date: d, nom, refs, detail: detail || '', texte: true, ...plus });

  /* RG-49 : quel cahier s'applique ? Les prestations intellectuelles ont le leur, que l'outil ne détaille pas. */
  function cahierDe(a, s) { if (!s || s.cahier !== 'oui') return ''; if (a.nature === 'travaux') return 'travaux'; return a.famille === 'etude' ? '' : a.nature ? 'services' : ''; }

  function lancement(a, s) {
    const c = cahierDe(a, s), n = s.notification, r = []; if (!D.bonne(n)) return r;
    const m = Number(s.montant) || 0;
    if (c) r.push(date(D.plus(n, 15), 'Assurances de l’entreprise remises, au plus tard', [c === 'travaux' ? 'CCAG-Travaux, art. 8.1.3' : 'CCAG-Fournitures et services, art. 9'], 'Et dans tous les cas avant tout début d’exécution.'));
    if (m >= 40000) r.push(date(D.plusMois(n, 2), 'Données essentielles publiées, au plus tard', ['R. 2196-1'], 'Dans les deux mois qui suivent la notification.'));
    if (m >= 5000) { const fin = D.bonne(s.fin) ? s.fin : ''; for (let i = 1, x = D.plusMois(n, 6); i <= 8 && fin && x < fin; i++, x = D.plusMois(n, 6 * i)) r.push(date(x, 'Redemander les attestations sociales', ['D. 8222-5'], 'Tous les six mois jusqu’à la fin de l’exécution.')); }
    return r;
  }

  /* RG-48 : le cumul des hausses se compare au montant de départ. Une baisse ne vient pas en déduction : elle se fait vérifier. */
  function modifications(a, s) {
    const depart = Number(s.montant) || 0, plafond = PLAFOND[a.nature] || 0, l = (s.modifications || []).map(m => Number(m.montant) || 0), cumul = Math.round(l.filter(x => x > 0).reduce((t, x) => t + x, 0) * 100) / 100;
    if (!depart || !plafond) return { etat: 'attente', cumul, plafond };
    const limite = Math.min(Math.round(depart * plafond) / 100, s.seuilEuropeen || Infinity), part = cumul / depart * 100;
    return { depart, plafond, limite, cumul, part, reste: Math.round((limite - cumul) * 100) / 100, baisse: l.some(x => x < 0), total: Math.round((depart + cumul) * 100) / 100, etat: cumul < limite ? 'sous' : 'depasse' };
  }

  function reception(a, s) {
    const c = cahierDe(a, s), r = [];
    if (c === 'travaux') {
      if (D.bonne(s.avis)) r.push(date(D.plus(s.avis, 20), 'Visite de fin de chantier avec l’entreprise, au plus tard', ['CCAG-Travaux, art. 41.1'], 'Vingt jours après l’avis d’achèvement, ou après la date annoncée si elle est plus tardive.'));
      if (D.bonne(s.pv)) r.push(date(D.plus(s.pv, 30), 'Décision de réception envoyée, au plus tard', ['CCAG-Travaux, art. 41.3'], 'Trente jours après le procès-verbal. Sans décision, les propositions du maître d’œuvre s’imposent.'));
    }
    if (c === 'services' && D.bonne(s.livraison)) r.push(date(D.plus(s.livraison, 15), 'Décision après vérification, au plus tard', ['CCAG-Fournitures et services, art. 28.2'], 'Quinze jours. Passé ce délai, la prestation est réputée acceptée.', { grave: true }));
    return r;
  }

  /* Paiement : trente jours, interruption unique (R. 2192-27 à R. 2192-29). */
  function paiement(f) {
    if (!D.bonne(f.recue)) return { etat: 'attente' };
    const depart = D.bonne(f.executee) && f.executee > f.recue ? f.executee : f.recue; let limite = D.plus(depart, 30);
    const refs = ['R. 2192-10', depart === f.recue ? 'R. 2192-12' : 'R. 2192-13'];
    if (D.bonne(f.interrompue)) {
      refs.push('R. 2192-27', 'R. 2192-29');
      if (f.interrompue < f.recue) return { etat: 'erreur', message: 'La demande de correction ne peut pas être antérieure à la facture.' };
      if (f.interrompue > limite) return { etat: 'erreur', message: 'La demande de correction est arrivée après la fin du délai de paiement : elle ne l’a pas interrompu.' };
      if (!D.bonne(f.completee)) return { etat: 'interrompu', depart, limite: '', refs };
      if (f.completee < f.interrompue) return { etat: 'erreur', message: 'La facture corrigée ne peut pas arriver avant la demande.' };
      limite = D.plus(f.completee, Math.max(30, D.ecart(f.interrompue, limite)));
    }
    return { etat: 'calcule', depart, limite, refs, interets: D.plus(limite, 1) };
  }

  function garanties(a, s) {
    const c = cahierDe(a, s), r = [], d = s.reception;
    if (a.nature === 'travaux' && D.bonne(d)) {
      const an = D.plusMois(d, 12);
      if (c === 'travaux') r.push(date(D.plus(D.bonne(s.decision) ? s.decision : d, 30), 'Décompte final de l’entreprise attendu', ['CCAG-Travaux, art. 12.3.2'], 'Trente jours après l’envoi de la décision de réception.' + (D.bonne(s.decision) ? '' : ' Calculé ici sur la date de réception, faute de date d’envoi.')));
      if (s.reserves === 'oui') r.push(D.bonne(s.finReserves) ? date(s.finReserves, 'Réserves corrigées, au plus tard', ['CCAG-Travaux, art. 41.6'], 'Date fixée dans la décision de réception.', { texte: false }) : c === 'travaux' ? date(D.plusMois(an, -3), 'Réserves corrigées, au plus tard', ['CCAG-Travaux, art. 41.6'], 'Aucun délai n’est fixé dans la décision : trois mois avant la fin de la garantie.') : date('', 'Réserves corrigées', ['1792-6'], 'Délai à fixer d’un commun accord avec l’entreprise.'));
      r.push({ date: D.plus(an, -60), nom: 'Faire le tour de l’ouvrage', refs: [], detail: 'Conseil pratique : noter les défauts avant la fin de la garantie d’un an.', texte: false });
      r.push(date(an, 'Fin de la garantie de parfait achèvement', ['1792-6'], 'Un an après la réception. Les défauts se signalent par écrit avant cette date.', { grave: true }));
      if (s.retenue === 'oui') r.push(c === 'travaux' ? date(D.plus(an, 30), 'Retenue de garantie rendue, au plus tard', ['R. 2191-35', 'CCAG-Travaux, art. 44.1'], 'Trente jours après la fin de la garantie. Si des réserves notifiées restent à corriger : trente jours après leur levée.') : date('', 'Retenue de garantie rendue', ['R. 2191-35'], 'Trente jours après la fin du délai de garantie écrit dans le contrat.'));
      r.push(date(D.plusMois(d, 24), 'Fin de la garantie minimale des équipements', ['1792-3'], 'Deux ans au moins, pour les éléments d’équipement concernés.'));
      r.push(date(D.plusMois(d, 120), 'Fin de la garantie décennale', ['1792', '1792-4-1'], 'Dix ans, pour les dommages qui touchent la solidité ou empêchent l’usage de l’ouvrage.'));
    }
    if (c === 'services' && D.bonne(s.admission)) {
      const an = D.plusMois(s.admission, 12); r.push(date(an, 'Fin de la garantie minimale', ['CCAG-Fournitures et services, art. 33'], 'Un an après l’envoi de la décision d’admission.', { grave: true }));
      if (s.retenue === 'oui') r.push(date(D.plus(an, 30), 'Retenue de garantie rendue, au plus tard', ['R. 2191-35'], 'Trente jours après la fin de la garantie, si le contrat ne prévoit pas une garantie plus longue.'));
    }
    return r.sort((x, y) => (x.date || '9').localeCompare(y.date || '9'));
  }
  const api = { PLAFOND, cahierDe, lancement, modifications, reception, paiement, garanties };
  racine.AJ = Object.assign(racine.AJ || {}, { suivi: api });
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);

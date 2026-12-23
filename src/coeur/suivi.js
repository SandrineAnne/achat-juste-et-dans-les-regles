/* Achat juste — après la signature : dates, modifications, paiement, garanties (RG-47, RG-48, RG-49).
   Chaque date dit son texte. Les délais des cahiers officiels (CCAG) ne valent que si le contrat y renvoie. */
(function (racine) {
  'use strict';
  const nodeReq = typeof require === 'function' && typeof module !== 'undefined';
  const D = nodeReq ? require('./dates.js') : racine.AJ.dates, G = nodeReq ? require('./regles.js') : racine.AJ.regles;
  const { n: regle, mois, preuve } = G, T = 'CCAG-Travaux, art. ', F = 'CCAG-Fournitures et services, art. ', I = 'CCAG-Prestations intellectuelles, art. ';
  const PLAFOND = { travaux: regle('modificationTravaux'), fournitures: regle('modificationServices'), services: regle('modificationServices') };
  // p : { référence: passage recopié }. Aucune durée légale n'est écrite ici : elle vient de regles.js, avec son texte.
  const date = (d, nom, p, detail, plus) => ({ date: d, nom, refs: Object.keys(p), p, detail: detail || '', texte: true, ...plus });

  // Dans les cahiers officiels, une notification compte au jour où l'entreprise la reçoit, pas au jour de l'envoi.
  const RECUE = c => ({ [c + '3.1.1']: "est faite par tout moyen matériel ou dématérialisé permettant de déterminer de façon certaine la date et, le cas échéant, l'heure de sa réception" });

  /* RG-49 : quel cahier s'applique ? Fournitures et services : quinze jours pour vérifier. Études et conseil : deux mois. Pour des services
     sans autre indice, l'outil le demande : « lequel » répond « services », « etudes » ou « autre ». */
  function lequel(a, s) { return (s && s.lequel) || (a.famille === 'etude' ? 'etudes' : a.nature === 'fournitures' || a.famille && a.famille !== 'autre' ? 'services' : ''); }
  function cahierDe(a, s) { if (!s || s.cahier !== 'oui' || !a.nature) return ''; if (a.nature === 'travaux') return 'travaux'; const l = lequel(a, s); return l === 'autre' ? '' : l; }

  function lancement(a, s) {
    const c = cahierDe(a, s), n = s.notification, r = []; if (!D.bonne(n)) return r;
    const m = Number(s.montant) || 0;
    const assurances = { travaux: 'assurancesTravaux', etudes: 'assurancesEtudes' }[c] || 'assurancesServices', devis = (s.demarche || a.type) === 'devis';
    if (c) r.push(date(D.plus(n, regle(assurances)), 'Assurances de l’entreprise remises, au plus tard', preuve(assurances), 'Et dans tous les cas avant tout début d’exécution.'));
    if (m >= regle('donnees')) r.push(date(D.plusMois(n, mois('delaiDonnees')), 'Données essentielles publiées, au plus tard', preuve('donnees', 'delaiDonnees'), 'Dans les deux mois qui suivent la notification.'));
    if (devis && m >= regle('donneesSansConcurrence') && (!a.fondement || a.fondement === 'R. 2122-8')) r.push(date((Number(n.slice(0, 4)) + 1) + '-03-31', 'Liste annuelle des achats publiée, au plus tard', { 'R. 2196-1': preuve('donneesSansConcurrence')['R. 2196-1'] + " […] l'acheteur peut satisfaire à cette obligation d'information en publiant au cours du premier trimestre de chaque année, sur le support de son choix, la liste de ces marchés conclus l'année précédente" }, 'Seulement pour un achat fondé sur l’article R. 2122-8. Cette liste remplace alors la publication achat par achat.'));
    if (m >= regle('vigilance')) { const fin = D.bonne(s.fin) ? s.fin : '', pas = mois('attestations'); for (let i = 1, x = D.plusMois(n, pas); i <= 8 && fin && x < fin; i++, x = D.plusMois(n, pas * i)) r.push(date(x, 'Redemander les attestations sociales', preuve('attestations'), 'Tous les six mois jusqu’à la fin de l’exécution.')); }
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
      if (D.bonne(s.avis)) r.push(date(D.plus(s.avis, regle('visite')), 'Visite de fin de chantier avec l’entreprise, au plus tard', preuve('visite'), 'Vingt jours après l’avis d’achèvement, ou après la date annoncée si elle est plus tardive.'));
      if (D.bonne(s.pv)) r.push(date(D.plus(s.pv, regle('decisionReception')), 'Décision de réception reçue par l’entreprise, au plus tard', { ...RECUE(T), [T + '41.3']: preuve('decisionReception')[T + '41.3'] + " […] à défaut de décision du maître d'ouvrage notifiée dans le délai précisé ci-dessus, les propositions du maître d'œuvre s'imposent au maître d'ouvrage et au titulaire" }, 'Trente jours après le procès-verbal. C’est la réception par l’entreprise qui compte : l’envoyer plusieurs jours avant. Sans décision reçue à temps, les propositions du maître d’œuvre s’imposent.'));
    }
    if (c === 'services' && D.bonne(s.livraison)) r.push(date(D.plus(s.livraison, regle('verification')), 'Réponse reçue par l’entreprise, au plus tard', { ...RECUE(F), [F + '28.2']: 'Le délai qui lui est imparti pour y procéder et notifier sa décision ' + preuve('verification')[F + '28.2'] }, 'Quinze jours. Passé ce délai, la prestation est réputée acceptée. L’envoyer plusieurs jours avant.', { grave: true }));
    if (c === 'etudes' && D.bonne(s.livraison)) r.push(date(D.plusMois(s.livraison, mois('verificationEtudes')), 'Réponse reçue par l’entreprise, au plus tard', { ...RECUE(I), [I + '28.2']: preuve('verificationEtudes')[I + '28.2'], [I + '29']: "Si l'acheteur ne notifie pas sa décision dans le délai mentionné à l'article 28.2, les prestations sont considérées comme admises" }, 'Deux mois. Passé ce délai, la prestation est réputée acceptée. L’envoyer plusieurs jours avant.', { grave: true }));
    return r;
  }

  /* Paiement : trente jours, interruption unique (R. 2192-27 à R. 2192-29). Le solde de travaux part du décompte général et définitif (R. 2192-16). */
  function paiement(f) {
    if (f.solde) { if (!D.bonne(f.decompte)) return { etat: 'attente' }; f = { ...f, recue: f.decompte, executee: '' }; }
    if (!D.bonne(f.recue)) return { etat: 'attente' };
    const depart = D.bonne(f.executee) && f.executee > f.recue ? f.executee : f.recue; let limite = D.plus(depart, regle('paiement'));
    const refs = ['R. 2192-10', f.solde ? 'R. 2192-16' : depart === f.recue ? 'R. 2192-12' : 'R. 2192-13'];
    if (D.bonne(f.interrompue)) {
      refs.push('R. 2192-27', 'R. 2192-29');
      if (f.interrompue < f.recue) return { etat: 'erreur', message: 'La demande de correction ne peut pas être antérieure à la facture.' };
      if (f.interrompue > limite) return { etat: 'erreur', message: 'La demande de correction est arrivée après la fin du délai de paiement : elle ne l’a pas interrompu.' };
      if (!D.bonne(f.completee)) return { etat: 'interrompu', depart, limite: '', refs };
      if (f.completee < f.interrompue) return { etat: 'erreur', message: 'La facture corrigée ne peut pas arriver avant la demande.' };
      limite = D.plus(f.completee, Math.max(regle('nouveauDelai'), D.ecart(f.interrompue, limite)));
    }
    return { etat: 'calcule', depart, limite, refs, interets: D.plus(limite, 1) };
  }

  /* Le solde d'un chantier (CCAG-Travaux, 12.4) : la commune établit le décompte général. Si elle se tait, celui de l'entreprise devient définitif. */
  function solde(a, s) {
    const r = []; if (cahierDe(a, s) !== 'travaux') return r;
    if (D.bonne(s.decompteFinal)) r.push(date(D.plus(s.decompteFinal, regle('decompteGeneral')), 'Décompte général reçu par l’entreprise, au plus tard', { ...RECUE(T), ...preuve('decompteGeneral') }, 'Trente jours après l’arrivée de sa demande de paiement finale, à la commune ou chez le maître d’œuvre si elle y arrive plus tard.', { grave: true }));
    if (D.bonne(s.projetGeneral)) r.push(date(D.plus(s.projetGeneral, regle('decompteReplique')), 'Dernier jour pour répondre au décompte de l’entreprise', { [T + '12.4.4']: preuve('decompteReplique')[T + '12.4.4'] + " […] Si, dans ce délai de dix jours, le maître d'ouvrage n'a pas notifié au titulaire le décompte général, le projet de décompte général transmis par le titulaire devient le décompte général et définitif. […] Ce décompte lie définitivement les parties" }, 'Dix jours. Sans réponse reçue à temps, le décompte de l’entreprise devient définitif, même s’il oublie des pénalités.', { grave: true }));
    return r;
  }

  function garanties(a, s) {
    const c = cahierDe(a, s), r = [], d = s.reception;
    if (a.nature === 'travaux' && D.bonne(d)) {
      const an = D.plusMois(d, mois('parfaitAchevement'));
      if (c === 'travaux') r.push(date(D.plus(D.bonne(s.decision) ? s.decision : d, regle('decompte')), 'Décompte final de l’entreprise attendu', preuve('decompte'), 'Trente jours après la décision de réception. La commune doit ensuite y répondre : voir « Payer ».' + (D.bonne(s.decision) ? '' : ' Calculé ici sur la date de réception, faute de date de décision.')));
      if (s.reserves === 'oui') r.push(D.bonne(s.finReserves) ? date(s.finReserves, 'Réserves corrigées, au plus tard', c === 'travaux' ? { [T + '41.6']: "dans le délai fixé par le maître d'ouvrage dans la décision de réception" } : { '1792-6': "Les délais nécessaires à l'exécution des travaux de réparation sont fixés d'un commun accord" }, 'Date fixée dans la décision de réception.', { texte: false }) : c === 'travaux' ? date(D.plusMois(an, -mois('reserves')), 'Réserves corrigées, au plus tard', preuve('reserves'), 'Aucun délai n’est fixé dans la décision : trois mois avant la fin de la garantie.') : date('', 'Réserves corrigées', { '1792-6': "Les délais nécessaires à l'exécution des travaux de réparation sont fixés d'un commun accord" }, 'Délai à fixer d’un commun accord avec l’entreprise.'));
      r.push({ date: D.plus(an, -60) /* conseil */, nom: 'Faire le tour de l’ouvrage', refs: [], p: {}, detail: 'Conseil pratique : noter les défauts avant la fin de la garantie d’un an.', texte: false });
      r.push(date(an, 'Fin de la garantie de parfait achèvement', { '1792-6': preuve('parfaitAchevement')['1792-6'] + " […] par voie de notification écrite pour ceux révélés postérieurement à la réception" }, 'Un an après la réception. Les défauts se signalent par écrit avant cette date.' + (c === 'travaux' && s.reserves === 'oui' ? ' Si des défauts restent à corriger, une décision écrite peut prolonger la garantie.' : ''), { grave: true }));
      if (s.retenue === 'oui') r.push(c === 'travaux' ? date(D.plus(an, regle('retenue')), 'Retenue de garantie rendue, au plus tard', { 'R. 2191-35': preuve('retenue')['R. 2191-35'] + " […] la retenue de garantie est remboursée dans un délai de trente jours après la date de leur levée", [T + '44.1']: "d'un an à compter de la date d'effet de la réception" }, 'Trente jours après la fin de la garantie. Si des réserves notifiées restent à corriger : trente jours après leur levée.') : date('', 'Retenue de garantie rendue', preuve('retenue'), 'Trente jours après la fin du délai de garantie écrit dans le contrat.'));
      r.push(date(D.plusMois(d, mois('equipements')), 'Fin de la garantie minimale des équipements', preuve('equipements'), 'Deux ans au moins, pour les éléments d’équipement concernés.'));
      r.push({ date: D.plusMois(d, mois('decennale') - 12) /* conseil */, nom: 'Dernière année de la garantie de dix ans', refs: ['1792-4-1', '2241'], p: { ...preuve('decennale'), '2241': "La demande en justice, même en référé, interrompt le délai de prescription ainsi que le délai de forclusion." }, detail: 'Conseil pratique : faire le tour de l’ouvrage. Si un défaut grave apparaît, voir un juriste tout de suite : une lettre n’arrête pas ce délai, c’est la demande au tribunal qui l’arrête.', texte: false });
      r.push(date(D.plusMois(d, mois('decennale')), 'Fin de la garantie décennale', { '1792': "qui compromettent la solidité de l'ouvrage ou qui […] le rendent impropre à sa destination", ...preuve('decennale') }, 'Dix ans, pour les dommages qui touchent la solidité ou empêchent l’usage de l’ouvrage.'));
    }
    if ((c === 'services' || c === 'etudes') && D.bonne(s.admission)) {
      const g = c === 'etudes' ? 'garantieEtudes' : 'garantieServices', an = D.plusMois(s.admission, mois(g)); r.push(date(an, 'Fin de la garantie minimale', preuve(g), 'Un an après la décision d’admission.', { grave: true }));
      if (s.retenue === 'oui') r.push(date(D.plus(an, regle('retenue')), 'Retenue de garantie rendue, au plus tard', preuve('retenue'), 'Trente jours après la fin de la garantie, si le contrat ne prévoit pas une garantie plus longue.'));
    }
    return r.sort((x, y) => (x.date || '9').localeCompare(y.date || '9'));
  }
  const api = { PLAFOND, lequel, cahierDe, lancement, modifications, reception, paiement, solde, garanties };
  racine.AJ = Object.assign(racine.AJ || {}, { suivi: api });
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);

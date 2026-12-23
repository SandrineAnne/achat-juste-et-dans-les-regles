/* Achat juste — après la signature : lancer, modifier, recevoir, payer, garder les garanties (RG-46 à RG-49, RG-57). */
'use strict';
const suivi = () => { const s = etat.suivi; if (!s.modifications) s.modifications = []; const c = etat.comp; // ce que la comparaison sait déjà
  if (c.choix && !s.entreprise) { s.entreprise = c.choix; const e = (c.entreprises || []).find(x => nomEntreprise(x) === c.choix); if (e && e.prix != null && !s.montant) s.montant = e.prix / 100; } return s; };
const cahierConnu = () => AJ.suivi.cahierDe(etat.achat, suivi());
const OUI_NON = [['oui', 'Oui'], ['non', 'Non']];
const question = (titre, ...x) => el('section', { class: 'question' }, el('h2', {}, titre), ...x);
const comble = (libelle, n) => { n.dataset.comble = libelle; return n; };

/* Le minimum pour écrire à une entreprise. Les champs déjà connus tiennent sur une ligne. */
function blocIdentite(options = {}) {
  const a = etat.achat, s = suivi(), zone = el('div'), redessiner = options.apres || (() => afficherEtape(false));
  const manque = !a.commune || !a.objet || !a.signataire || (options.nature && !a.nature) || (options.entreprise && !s.entreprise);
  if (!manque && !etat.identiteOuverte) return el('div', { class: 'rappel' }, el('p', {}, el('strong', {}, a.objet), el('br'), [a.commune, s.entreprise, Number(s.montant) > 0 ? AJ.trames.euros(s.montant) + ' HT' : ''].filter(Boolean).join(', ')), el('button', { type: 'button', class: 'lien', onclick: () => { etat.identiteOuverte = true; afficherEtape(false); } }, 'Modifier'));
  mettre(zone, acheteurChoisi() ? carteAcheteur(() => afficherEtape(false)) : comble('nom de la commune', rechercheAcheteur(() => afficherEtape(false), { aide: 'L’adresse se remplit toute seule.' })));
  if (!acheteurChoisi() && a.commune) mettre(zone, champ(a, 'commune', 'Nom de la collectivité'), champ(a, 'adresse', 'Adresse', { comble: 'adresse de la mairie' }));
  mettre(zone, champ(a, 'objet', 'L’achat en une phrase', { aide: 'Exemple : réfection du toit de l’école.', comble: 'objet de l’achat' }));
  if (options.nature) mettre(zone, boutonsRadio(a, 'nature', 'Nature de l’achat', [['travaux', 'Travaux'], ['fournitures', 'Fournitures'], ['services', 'Services']], redessiner));
  if (options.entreprise) mettre(zone, el('div', { class: 'duo' }, champ(s, 'entreprise', 'Entreprise', { comble: 'nom de l’entreprise' }), champ(s, 'montant', 'Montant du contrat, hors taxes', { type: 'montant', comble: 'montant hors taxes' })));
  mettre(zone, champ(a, 'signataire', 'Signataire', { aide: 'Nom et fonction.', comble: 'nom et fonction du signataire' })); return zone;
}
function questionCahier() {
  const a = etat.achat, s = suivi(), sigle = a.nature === 'travaux' ? 'CCAG-Travaux' : a.famille === 'etude' ? 'CCAG-Prestations intellectuelles' : 'CCAG-Fournitures et services';
  return el('div', { 'data-tuto': 'cahier' }, boutonsRadio(s, 'cahier', 'Le contrat signé cite-t-il un cahier officiel, le « CCAG » ?', [['oui', 'Oui'], ['non', 'Non, ou simple devis']], () => afficherEtape(false)),
    el('p', { class: 'aide' }, 'Chercher « CCAG » dans le document signé. ' + (s.cahier === 'oui' ? 'Ses délais s’appliquent, sauf si le contrat en décide autrement. L’outil connaît l’édition de 2021 : dans un contrat plus ancien, l’année écrite à côté du CCAG peut être différente, et les articles aussi. Vérifier cette année avant de citer un article.' + (a.famille === 'etude' ? ' L’outil ne détaille pas celui des prestations intellectuelles : relire le contrat.' : '') : s.cahier === 'non' ? 'Sans lui, seuls comptent la loi et ce qui est écrit dans le document signé.' : 'Pour cet achat, ce serait le ' + sigle + '. La réponse change les délais.')));
}
function blocDates(titre, dates, vide) {
  const l = dates.filter(Boolean); if (!l.length) return vide ? el('p', { class: 'info' }, vide) : null;
  return el('section', { class: 'bloc-dates', 'data-tuto': 'dates' }, el('h2', {}, titre), frise(l), el('div', { class: 'actions' }, boutonAgenda(l, etat.achat.objet)));
}
const enregistrerSuivi = () => el('p', {}, el('button', { type: 'button', class: 'lien', onclick: enregistrerTravail }, 'Enregistrer le travail'), ' pour le rouvrir à l’étape suivante. L’outil, lui, ne garde rien.');

function ecranLancer(m) {
  const a = etat.achat, s = suivi(); if (!etat.exemple && !a.commune) etat.identiteOuverte = true;
  const devisSeul = (s.demarche || a.type) === 'devis' && a.contratDevis !== 'oui'; // un devis accepté vaut commande : pas de « contrat signé » à notifier
  etat.docs = () => [...(devisSeul ? [] : [AJ.courriers.courrier('notification', a, s, aujourdhui())]), AJ.courriers.ordre(a, s), AJ.courriers.avisConclusion(a, s)];
  mettre(m, el('h1', {}, 'Le contrat démarre'), el('p', { class: 'chapo' }, 'Prévenir l’entreprise, publier la conclusion du contrat, noter les dates. Les lettres s’écrivent à côté.'));
  const dates = el('div'), maj = () => { const l = AJ.suivi.lancement(a, s); vider(dates); const b = blocDates('Dates à retenir', l); if (b) mettre(dates, b); };
  mettre(m, question('Le contrat', blocIdentite({ nature: true, entreprise: true }), questionCahier()));
  mettre(m, question('Les dates', el('div', { class: 'duo' }, champ(s, 'notification', 'Contrat reçu par l’entreprise le', { type: 'date', apres: maj, aide: 'Il prend effet ce jour-là.' }), champ(s, 'fin', 'Fin prévue', { type: 'date', apres: maj }), champ(s, 'debut', 'Début de l’exécution', { type: 'date', comble: 'date de début' }), champ(a, 'delai', 'Délai d’exécution', { comble: 'délai d’exécution' })), el('p', { class: 'aide' }, refBouton('R. 2182-4'))));
  const total = Number(s.montant) || 0, seuilPrefecture = (AJ.seuils.SEUILS_FORMALISES.find(x => aujourdhui() >= x.du && aujourdhui() <= x.au) || AJ.seuils.SEUILS_FORMALISES.slice(-1)[0]).fournitures;
  const verifs = [...(a.decideur ? [['La délibération ou la décision a été transmise à la préfecture et publiée, avant la signature', 'L. 2131-1']] : []), ['Les assurances de l’entreprise sont arrivées', cahierConnu() === 'travaux' ? 'CCAG-Travaux, art. 8.1.3' : cahierConnu() ? 'CCAG-Fournitures et services, art. 9' : ''], ...(total >= AJ.regles.n('vigilance') ? [['Les attestations sociales et l’immatriculation étaient là avant la signature', 'D. 8222-5']] : []), ...(total > AJ.regles.n('avance') ? [['L’avance est versée, si le délai dépasse deux mois', 'R. 2191-3']] : []), ...(total >= seuilPrefecture ? [['Le contrat a été transmis à la préfecture avant d’être envoyé à l’entreprise', 'D. 2131-5-1']] : []), ['L’avis de conclusion est publié : objet, entreprise, service où consulter le contrat', 'Conseil d’État, 19 juillet 2023, n° 465308'], ...(total >= AJ.regles.n('donnees') ? [['Les données essentielles sont publiées', 'R. 2196-1']] : []), ...(a.subvention === 'oui' ? [['Le financeur est prévenu du début', 'R. 2334-24']] : []), ...(a.nature === 'travaux' && a.abords === 'oui' ? [['L’autorisation liée au patrimoine protégé est obtenue', 'L. 621-32']] : []), ...(a.nature === 'travaux' && a.public === 'oui' ? [['L’autorisation de travaux dans un bâtiment ouvert au public est obtenue', 'L. 122-3']] : [])];
  mettre(m, question('Avant le premier jour', el('div', {}, verifs.map(([t, r]) => el('div', { class: 'verif' }, caseACocher(t, (s.faites || []).includes(t), x => { s.faites = x ? (s.faites || []).concat(t) : s.faites.filter(y => y !== t); }), r ? refBouton(r) : null)))), dates);
  maj(); mettre(m, el('p', { class: 'aide' }, 'Sans avis de conclusion complet, le délai de deux mois pour contester le contrat ne commence pas. Le recours reste alors possible en général pendant un an, à partir du jour où l’entreprise a connu le contrat. ', refBouton('Conseil d’État, 19 juillet 2023, n° 465308')), champ(s, 'serviceConsultation', 'Service où consulter le contrat', { aide: 'Avec son adresse ou son courriel.', comble: 'service où consulter le contrat, avec son adresse ou son courriel' }), el('h2', {}, 'Les lettres'), boutonsDocument(), enregistrerSuivi());
  textesDeLEtape(['R. 2182-4', 'D. 8222-5', 'R. 2191-3', 'R. 2196-1', ...(cahierConnu() === 'travaux' ? ['CCAG-Travaux, art. 8.1.3', 'CCAG-Travaux, art. 28.1'] : cahierConnu() ? ['CCAG-Fournitures et services, art. 9'] : [])]);
}

/* La jauge des modifications : ce qui est déjà consommé, et la limite. */
function jauge(c) {
  const part = Math.min(100, c.cumul / (c.limite * 1.5) * 100), n = el('div', { class: 'jauge ' + c.etat, role: 'img', 'aria-label': 'Modifications : ' + AJ.trames.euros(c.cumul) + ' sur une limite de ' + AJ.trames.euros(c.limite) }, el('i'), el('span', { class: 'limite' }, el('b', {}, AJ.trames.euros(c.limite)), ' limite, ' + c.plafond + ' %')); n.querySelector('i').style.width = part + '%'; return n;
}
function ecranModifier(m) {
  const a = etat.achat, s = suivi(), S = AJ.seuils.SEUILS_FORMALISES.find(x => aujourdhui() >= x.du && aujourdhui() <= x.au); s.seuilEuropeen = S ? S[a.nature === 'travaux' ? 'travaux' : 'fournitures'] : 0;
  if (!s.modifications.length) s.modifications.push({ nom: '', raison: '', montant: '', delai: '' });
  const vue = Math.min(etat.modifVue == null ? s.modifications.length - 1 : etat.modifVue, s.modifications.length - 1), x = s.modifications[vue];
  etat.docs = () => [AJ.courriers.modification(a, { ...s, modifications: s.modifications.slice(0, vue + 1) }, x)];
  const zone = el('div', { 'aria-live': 'polite' }), e = AJ.trames.euros;
  const franchit = c => { const d = AJ.seuils.seuilDispense(a.nature, a.date || aujourdhui()); return Boolean(d && c.depart < d.montant && c.total >= d.montant); };
  const maj = () => {
    const c = AJ.suivi.modifications(a, s); vider(zone); if (c.etat === 'attente') { mettre(zone, el('p', { class: 'info' }, 'Indiquer la nature de l’achat et le montant de départ pour connaître la limite.')); return; }
    mettre(zone, jauge(c), el('p', { class: 'reponse' }, c.cumul === 0 ? ['Jusqu’à ', el('strong', {}, e(c.limite)), ' de hausse cumulée, la modification est simple.'] : c.etat === 'sous' ? ['Il reste ', el('strong', {}, e(c.reste)), ' avant la limite.'] : el('strong', {}, 'La limite est atteinte.')),
      el('p', {}, c.etat === 'depasse' ? ['Il faut un autre fondement : modification prévue au contrat, supplément devenu nécessaire, imprévu, ou changement qui n’est pas substantiel. Un juriste est utile avant de signer. ', listeRefs(['R. 2194-1', 'R. 2194-2', 'R. 2194-3', 'R. 2194-5', 'R. 2194-7'])] : ['Toutes les modifications s’additionnent, et la nature du marché ne change pas. ', listeRefs(['R. 2194-8', 'R. 2194-9', 'L. 2194-1'])]),
      franchit(c) ? el('p', { class: 'message' }, el('strong', {}, 'Point à faire vérifier. '), 'Le nouveau total atteint le seuil sous lequel l’achat avait été dispensé de mise en concurrence. L’outil n’a pas de texte qui tranche ce cas : un juriste ou un service des marchés avant de signer. ', refBouton('R. 2122-8')) : null,
      c.baisse ? el('p', { class: 'message' }, 'Une baisse de prix ne vient pas en déduction du cumul ici, par prudence. À faire vérifier.') : null);
  };
  mettre(m, el('h1', {}, 'Le contrat doit changer'), el('p', { class: 'chapo' }, 'Un supplément, un imprévu, un délai : on écrit et on signe avant de faire.'), el('p', { class: 'message' }, 'Une commune a dû payer 17 900 € de travaux faits sans ordre de service, parce qu’ils étaient indispensables. ', refBouton('Tribunal administratif de Dijon, 29 juin 2023, n° 2002324')),
    question('Le contrat', blocIdentite({ nature: true, entreprise: true })));
  const bloc = question('La modification');
  if (s.modifications.length > 1) mettre(bloc, el('div', { class: 'onglets', role: 'group', 'aria-label': 'Modifications' }, s.modifications.map((k, i) => el('button', { type: 'button', 'aria-pressed': String(i === vue), onclick: () => { etat.modifVue = i; afficherEtape(false); } }, k.nom || 'Modification ' + (i + 1)))));
  mettre(bloc, champ(x, 'nom', 'Ce qui change', { lignes: 2, comble: 'ce qui est modifié' }), champ(x, 'raison', 'Pourquoi', { lignes: 2, comble: 'raison de la modification' }), el('div', { class: 'duo' }, champ(x, 'montant', 'Prix en plus, hors taxes', { type: 'montant', apres: maj, comble: 'montant de la modification', aide: 'Avec un signe moins pour une baisse.' }), champ(x, 'delai', 'Effet sur le délai', { comble: 'effet sur le délai, ou « aucun »', aide: 'Exemple : deux semaines de plus.' })),
    el('div', { class: 'actions' }, el('button', { type: 'button', class: 'second', onclick: () => { s.modifications.push({ nom: '', raison: '', montant: '', delai: '' }); etat.modifVue = s.modifications.length - 1; afficherEtape(false); } }, 'Ajouter une autre modification'), s.modifications.length > 1 ? el('button', { type: 'button', class: 'lien', onclick: () => { s.modifications.splice(vue, 1); etat.modifVue = null; afficherEtape(false); } }, 'Retirer celle-ci') : null));
  const verifsModif = [['La personne qui signe en a le droit : délégation, ou délibération du conseil', 'L. 2122-22'], ['Les crédits sont inscrits au budget', 'L. 2122-22'], ...(Number(s.montant) >= AJ.regles.n('donnees') ? [['Une fois signée, la modification est publiée avec les données essentielles, dans les deux mois', 'R. 2196-1']] : [])];
  mettre(m, bloc, question('Est-ce possible ?', zone), question('Avant de signer', listeVerifs(verifsModif, s, 'faites'))); maj(); mettre(m, boutonsDocument(), enregistrerSuivi());
  textesDeLEtape(['L. 2194-1', 'R. 2194-8', 'R. 2194-9', 'R. 2194-1', 'R. 2194-2', 'R. 2194-3', 'R. 2194-5', 'R. 2194-7', 'L. 2122-22']);
}

function ecranRecevoir(m) {
  const a = etat.achat, s = suivi(), k = cahierConnu(), revoir = () => afficherEtape(false);
  mettre(m, el('h1', {}, a.nature === 'travaux' ? 'Recevoir les travaux' : 'Vérifier la prestation'), el('p', { class: 'chapo' }, a.nature === 'travaux' ? 'La réception ferme le chantier et ouvre les garanties. Un défaut visible s’écrit ce jour-là.' : 'Vérifier vite, répondre par écrit.'), question('Le contrat', blocIdentite({ nature: true, entreprise: true }), a.nature ? questionCahier() : null));
  if (!a.nature) { textesDeLEtape([]); return; }
  const dates = el('div'), maj = () => { vider(dates); const b = blocDates('Dates à tenir', AJ.suivi.reception(a, s)); if (b) mettre(dates, b); };
  if (a.nature === 'travaux') {
    etat.docs = () => (s.reserves || s.pv ? [AJ.courriers.decisionReception(a, s), AJ.courriers.visite(a, s)] : [AJ.courriers.visite(a, s), AJ.courriers.decisionReception(a, s)]);
    mettre(m, question('La visite de fin de chantier', el('p', {}, 'La fiche de visite s’imprime et se remplit sur place, avec l’entreprise. ', refBouton('1792-6')), el('div', { class: 'duo' }, k ? champ(s, 'avis', 'L’entreprise annonce la fin le', { type: 'date', apres: maj }) : null, champ(s, 'pv', 'Visite et procès-verbal le', { type: 'date', apres: maj, comble: 'date du procès-verbal' }))),
      question('La décision', comble('avec ou sans réserves', boutonsRadio(s, 'reserves', 'Après la visite', [['non', 'Tout est conforme'], ['oui', 'Des défauts à corriger'], ['refus', 'L’essentiel manque']], revoir)),
        s.reserves === 'non' ? el('p', { class: 'message' }, 'Un défaut déjà visible et non écrit peut faire perdre la garantie. ', refBouton('Conseil d’État, 25 juin 2004, n° 221563')) : null,
        s.reserves && s.reserves !== 'non' ? champ(s, 'listeReserves', 'Défauts à corriger', { lignes: 4, aide: 'Une ligne par défaut : lieu et constat.', comble: 'défauts à corriger' }) : null,
        el('div', { class: 'duo' }, s.reserves !== 'refus' ? champ(s, 'reception', 'Date retenue pour la réception', { type: 'date', aide: 'Elle fait partir toutes les garanties.', comble: 'date de réception' }) : null, s.reserves === 'oui' ? champ(s, 'finReserves', 'Défauts corrigés avant le', { type: 'date', comble: 'date limite pour corriger' }) : null)),
      el('p', { class: 'info' }, 'Le bâtiment ne s’utilise pas avant la réception', k ? ['. ', refBouton('CCAG-Travaux, art. 41.8')] : ' : un état des lieux signé des deux côtés est utile s’il faut entrer plus tôt.'));
  } else {
    etat.docs = () => [AJ.courriers.decisionServices(a, s)];
    mettre(m, question('La livraison', champ(s, 'livraison', 'Livraison ou fin de la prestation le', { type: 'date', apres: maj, comble: 'date de livraison' })),
      question('La réponse', comble('décision', boutonsRadio(s, 'issue', 'Après vérification', [['admission', 'Accepter'], ['ajournement', 'Faire corriger'], ['refaction', 'Accepter avec une baisse de prix'], ['rejet', 'Refuser']], revoir)), s.issue && s.issue !== 'admission' ? champ(s, 'listeReserves', 'Raisons', { lignes: 3, aide: 'Une ligne par constat.', comble: 'défauts à corriger' }) : null, s.issue === 'refaction' ? champ(s, 'baissePrix', 'Baisse de prix', { comble: 'baisse de prix' }) : null,
        s.issue === 'refaction' || s.issue === 'rejet' ? el('p', { class: 'message' }, 'L’entreprise doit d’abord pouvoir s’expliquer. ', k ? refBouton('CCAG-Fournitures et services, art. 30.3') : '') : null, s.issue === 'admission' || s.issue === 'refaction' ? champ(s, 'admission', 'Décision reçue par l’entreprise le', { type: 'date' }) : null));
  }
  mettre(m, dates); maj(); mettre(m, el('h2', {}, 'Le document'), boutonsDocument(), enregistrerSuivi());
  textesDeLEtape(a.nature === 'travaux' ? ['1792-6', ...(k ? ['CCAG-Travaux, art. 41.1', 'CCAG-Travaux, art. 41.2', 'CCAG-Travaux, art. 41.3', 'CCAG-Travaux, art. 41.6', 'CCAG-Travaux, art. 41.8'] : [])] : k ? ['CCAG-Fournitures et services, art. 28.2', 'CCAG-Fournitures et services, art. 30.1', 'CCAG-Fournitures et services, art. 30.2', 'CCAG-Fournitures et services, art. 30.3'] : ['L. 3']);
}

function ecranPayer(m) {
  const a = etat.achat, s = suivi(), zone = el('div', { 'aria-live': 'polite' }), erreurVue = s.factureFausse === 'oui';
  if (erreurVue) etat.docs = () => [AJ.courriers.courrier('interruption', a, s, aujourdhui())];
  const zoneSolde = el('div'), chantier = a.nature === 'travaux' && s.solde === 'oui', officiel = cahierConnu() === 'travaux';
  if (chantier && officiel && !erreurVue) etat.docs = () => [AJ.courriers.decompteGeneral(a, s)];
  const majSolde = () => { vider(zoneSolde); const b = blocDates('Répondre au décompte, sans attendre', AJ.suivi.solde(a, s)); if (b) mettre(zoneSolde, b); };
  const maj = () => {
    majSolde();
    const r = AJ.suivi.paiement({ solde: a.nature === 'travaux' && s.solde === 'oui', decompte: s.decompte, recue: s.recue, executee: s.executee, interrompue: erreurVue ? s.interrompue : '', completee: s.completee }), j = aujourdhui(); vider(zone);
    if (r.etat === 'attente') mettre(zone, el('p', { class: 'info' }, s.solde === 'oui' && a.nature === 'travaux' ? 'Indiquer la date de réception du décompte général et définitif.' : 'Indiquer la date de réception de la facture.')); else if (r.etat === 'erreur') mettre(zone, el('p', { class: 'message' }, r.message));
    else if (r.etat === 'interrompu') mettre(zone, el('div', { class: 'echeance' }, el('p', {}, 'Le délai est interrompu.'), el('p', { class: 'grand' }, 'Trente jours à partir de la facture corrigée'), el('p', {}, listeRefs(r.refs))));
    else { const n = AJ.dates.ecart(j, r.limite); mettre(zone, el('div', { class: 'echeance' + (n < 0 ? ' retard' : '') }, feuillet(r.limite), el('div', {}, el('p', { class: 'grand' }, n < 0 ? 'La date limite est passée depuis ' + -n + (n < -1 ? ' jours' : ' jour') : 'À payer au plus tard le ' + enLettres(r.limite)), el('p', {}, n < 0 ? 'Les intérêts courent depuis le ' + enLettres(r.interets) + '. S’y ajoutent 40 €, même sans demande de l’entreprise.' : n === 0 ? 'C’est aujourd’hui.' : 'Dans ' + n + (n > 1 ? ' jours.' : ' jour.') + ' Prévoir le temps du comptable, compris dans les trente jours.'), el('p', {}, listeRefs(n < 0 ? ['L. 2192-13', 'D. 2192-35', 'R. 2192-31'] : r.refs)))), el('div', { class: 'actions' }, n < 0 ? el('button', { type: 'button', class: 'second', onclick: () => { s.limitePaiement = r.limite; ouvrirSituation('paiement-retard'); } }, 'Que faire maintenant ?') : boutonAgenda([{ date: r.limite, nom: 'Payer la facture' + (s.refFacture ? ' ' + s.refFacture : ''), detail: 'Date limite de paiement', refs: r.refs }], a.objet))); }
  };
  mettre(m, el('h1', {}, 'Payer dans les temps'), el('p', { class: 'chapo' }, 'Trente jours, comptable compris. L’outil donne la date.'),
    question('La facture', boutonsRadio(a, 'nature', 'Quel achat ?', [['travaux', 'Travaux'], ['fournitures', 'Fournitures'], ['services', 'Services']], () => afficherEtape(false)), a.nature === 'travaux' ? [boutonsRadio(s, 'solde', 'Est-ce le dernier paiement du chantier, le solde ?', OUI_NON, () => afficherEtape(false)), s.solde === 'oui' ? el('p', { class: 'message' }, 'Pour le solde, le délai part de la réception du décompte général et définitif, signé des deux côtés, et non de la facture. ', refBouton('R. 2192-16')) : null] : null, el('div', { class: 'duo' }, a.nature === 'travaux' && s.solde === 'oui' ? champ(s, 'decompte', 'Décompte général et définitif reçu le', { type: 'date', apres: maj }) : null, champ(s, 'recue', 'Facture reçue le', { type: 'date', apres: maj, comble: 'date de réception de la facture' }), champ(s, 'executee', 'Travail terminé le', { type: 'date', apres: maj, aide: 'S’il s’est terminé après.' })), el('p', { class: 'aide' }, 'Le contrat peut faire partir le délai du jour où la collectivité constate que tout est conforme : le relire. ', refBouton('R. 2192-17'))),
    chantier ? question('Le décompte du chantier', el('p', {}, 'C’est la collectivité qui établit le décompte général : travaux, modifications, pénalités, avances, acomptes, retenue. Une somme oubliée est en principe perdue une fois le décompte définitif. ', officiel ? refBouton('CCAG-Travaux, art. 12.4.3') : ''), questionCahier(),
      officiel ? [el('div', { class: 'duo' }, champ(s, 'decompteFinal', 'Demande de paiement finale de l’entreprise reçue le', { type: 'date', apres: maj, comble: 'date de réception du décompte final' }), champ(s, 'projetGeneral', 'L’entreprise a envoyé son propre décompte général, reçu le', { type: 'date', apres: maj, aide: 'Seulement si la collectivité n’a pas répondu à temps.' })), zoneSolde, blocIdentite({ entreprise: true }), champ(s, 'litigesDecompte', 'Réserves, litiges ou réclamations connus', { lignes: 2, aide: 'À écrire dans le décompte. Sinon, la collectivité ne pourra plus rien réclamer à ce titre.', comble: 'réserves non levées, litiges ou réclamations connus, ou « aucun »' }), boutonsDocument()] : null) : a.nature ? el('p', { class: 'aide' }, 'Une demande de paiement en cours de contrat est un acompte. Il ne dépasse pas la valeur de ce qui est déjà fait : comparer avec l’avancement, puis déduire l’avance et la retenue. ', refBouton('L. 2191-4'), ' ', refBouton('R. 2191-22')) : null,
    question('La date limite', zone), question('Une erreur dans la facture ?', boutonsRadio(s, 'factureFausse', 'La facture est-elle complète et exacte ?', [['non', 'Oui'], ['oui', 'Non, il faut la corriger']], () => afficherEtape(false)),
      erreurVue ? el('div', {}, el('p', { class: 'message' }, 'Le délai ne peut être interrompu qu’une fois : tout dire en une seule lettre. ', refBouton('R. 2192-27')), blocIdentite({ entreprise: true }), champ(s, 'refFacture', 'Numéro de la facture', { comble: 'numéro de la facture' }), champ(s, 'erreurs', 'Erreurs constatées', { lignes: 3, aide: 'Une ligne par erreur.', comble: 'erreurs constatées' }), champ(s, 'pieces', 'Pièces à fournir', { lignes: 2, aide: 'Facultatif.' }), boutonsDocument(), el('div', { class: 'duo' }, champ(s, 'interrompue', 'Lettre reçue par l’entreprise le', { type: 'date', apres: maj }), champ(s, 'completee', 'Facture corrigée reçue le', { type: 'date', apres: maj }))) : null), enregistrerSuivi());
  maj(); textesDeLEtape(['R. 2192-10', 'R. 2192-12', 'R. 2192-13', 'R. 2192-27', 'R. 2192-28', 'R. 2192-29', 'L. 2192-13', 'D. 2192-35', 'R. 2192-31', 'R. 2192-32']);
}

function ecranGaranties(m) {
  const a = etat.achat, s = suivi(), k = cahierConnu(), zone = el('div'), revoir = () => afficherEtape(false), travaux = a.nature === 'travaux';
  const maj = () => { vider(zone); const l = AJ.suivi.garanties(a, s), b = blocDates('Les garanties, dans l’ordre', l, a.nature && !travaux && !k ? 'Sans cahier officiel, la garantie est celle qui est écrite dans le document signé.' : 'La date ci-dessus suffit pour tout calculer.'); if (b) mettre(zone, b); };
  mettre(m, el('h1', {}, 'Garder les garanties'), el('p', { class: 'chapo' }, 'Une garantie oubliée est une garantie perdue. Les dates partent dans l’agenda en un clic.'), question('Le contrat', blocIdentite({ nature: true, entreprise: true }), a.nature ? questionCahier() : null));
  if (a.nature) mettre(m, question('Le point de départ', travaux ? champ(s, 'reception', 'Date de réception des travaux', { type: 'date', apres: maj }) : champ(s, 'admission', 'Décision d’acceptation reçue par l’entreprise le', { type: 'date', apres: maj }), boutonsRadio(s, 'retenue', 'Une retenue de garantie a-t-elle été gardée ?', OUI_NON, maj), travaux ? boutonsRadio(s, 'reserves', 'Des réserves ont-elles été faites ?', OUI_NON, revoir) : null, travaux && s.reserves === 'oui' ? champ(s, 'finReserves', 'Défauts à corriger avant le', { type: 'date', apres: maj }) : null), zone);
  maj(); mettre(m, el('div', { class: 'actions' }, el('button', { type: 'button', class: 'second', onclick: () => ouvrirSituation('defaut') }, 'Un défaut est apparu')), enregistrerSuivi());
  textesDeLEtape(travaux ? ['1792-6', '1792-3', '1792', '1792-4-1', 'R. 2191-32', 'R. 2191-35', 'R. 2191-36', ...(k ? ['CCAG-Travaux, art. 44.1', 'CCAG-Travaux, art. 12.3.2'] : [])] : ['R. 2191-35', ...(k ? ['CCAG-Fournitures et services, art. 33'] : [])]);
}

/* Achat juste — bonnes pratiques tirées de guides publics, montrées sous la case en cours (RG-70 à RG-72).
   Ce sont des conseils, jamais des obligations : une règle de droit a sa place dans les écrans, avec son texte officiel.
   Chaque conseil est écrit avec les mots de l'outil. Le guide et la page permettent de lire l'original. */
(function (racine) {
  'use strict';
  const LU_LE = '2026-12-23';
  const GUIDES = {
    probite: { nom: 'Maîtriser le risque de corruption dans le cycle de l’achat public', qui: 'Agence française anticorruption et direction des achats de l’État', date: 'septembre 2026', lien: 'https://www.economie.gouv.fr/files/files/directions_services/dae/media-document/Guide_maitriser_le_risque_de_corruption_2026.pdf' },
    facture: { nom: 'Bonnes pratiques de facturation et de règlement dans les marchés publics de travaux', qui: 'Observatoire économique de la commande publique', date: 'septembre 2024', lien: 'https://www.economie.gouv.fr/files/files/directions_services/daj/marches_publics/oecp/guide_bonnes_pratiques_facturation/Guide_bonnes_pratiques_facturation_marche_travaux.pdf' },
    prix: { nom: 'Le prix dans les marchés publics', qui: 'Observatoire économique de la commande publique', date: '2023', lien: 'https://www.economie.gouv.fr/files/2024-04/Guide%20prix%202023_20230929-VF.pdf' },
    pme: { nom: 'Faciliter l’accès des TPE/PME à la commande publique', qui: 'Observatoire économique de la commande publique', date: '2019', lien: 'https://www.var.gouv.fr/contenu/telechargement/14743/118176/file/guide_de_bonnes_pratiques-2.pdf' },
    seuils: { nom: 'Mesures de simplification du droit de la commande publique et rehaussement des seuils', qui: 'Ministère chargé de l’économie, direction des affaires juridiques', date: 'décembre 2025', lien: 'https://www.economie.gouv.fr/files/files/directions_services/daj/media-document/FT_Mesures%20de%20simplification%20du%20droit%20de%20la%20commande%20publique%20et%20rehaussement%20des%20seuils.pdf' },
    sourcing: { nom: 'Le sourcing opérationnel', qui: 'Direction des achats de l’État', date: 'mars 2019, une édition plus récente existe', lien: 'https://daaf.martinique.agriculture.gouv.fr/IMG/pdf/guide_sourcing.pdf' },
  };
  const texte = x => String(x == null ? '' : x).trim(), lignes = x => texte(x).split('\n').filter(l => l.trim()), pluriel = (n, un, des) => n + ' ' + (n > 1 ? des : un);
  const fait = dit => ({ etat: 'fait', dit }), voir = dit => ({ etat: 'voir', dit }), info = dit => ({ etat: 'info', dit });
  const PREP = ['preparer', 'premiere'], travaux = a => a.nature === 'travaux', consultation = a => a.type === 'consultation', remplies = a => (a.quantites || []).filter(q => texte(q.designation) && texte(q.quantite));
  const jours = (a, b) => Math.round((Date.parse(b) - Date.parse(a)) / 864e5);
  const nommes = a => (a.criteres || []).filter(c => texte(c.nom));

  /* voir(a, jour) relit ce qui est écrit et le dit. Il ne juge pas : il montre ce qu'il a repéré. */
  const LISTE = [
    { id: 'besoin-avant', ou: PREP, cle: 'objet', t: 'Bien décrire le besoin avant d’appeler une entreprise, même pour un petit achat.', g: 'probite', p: 77 },
    { id: 'comparer-ailleurs', ou: PREP, cle: 'objet', t: 'Regarder comment des collectivités semblables ont fait.', g: 'probite', p: 77 },
    { id: 'prix-recents', ou: PREP, cle: 'justification', t: 'Partir des prix les plus récents, surtout quand ils bougent vite.', g: 'prix', p: 90, voir: (a, j) => { const t = texte(a.justification), an = Number(j.slice(0, 4)), l = (t.match(/\b20\d\d\b/g) || []).map(Number); if (!t) return null; const m = Math.max(...l); return l.length ? (m >= an - 1 ? fait('Une année récente est citée : ' + m + '.') : voir('L’année la plus récente citée est ' + m + '.')) : /l.an dernier|cette année|ce mois/i.test(t) ? fait('Un prix récent est cité.') : voir('Aucune date dans cette note : de quand sont ces prix ?'); } },
    { id: 'plusieurs-tailles', ou: PREP, cle: 'montant', t: 'Avant de lancer l’achat, parler avec des entreprises de tailles différentes. Donner à toutes la même information et garder une trace.', g: 'pme', p: 5 },
    { id: 'plusieurs-devis', ou: PREP, cle: 'montant', si: a => a.type === 'devis', t: 'Demander plusieurs devis pour un petit achat.', g: 'probite', p: 82 },
    { id: 'hors-conges', ou: PREP, cle: 'date', t: 'Éviter de consulter pendant l’été, les fêtes ou juste avant des congés.', g: 'pme', p: 11, voir: a => { const d = texte(a.date).slice(5); return !d ? null : d >= '07-10' && d <= '08-31' ? voir('Cette date tombe en été.') : d >= '12-15' || d <= '01-03' ? voir('Cette date tombe pendant les fêtes.') : fait('La date est hors de l’été et des fêtes.'); } },
    { id: 'resultat', ou: PREP, cle: 'attendu', t: 'Décrire le résultat attendu plutôt que la façon de faire.', g: 'pme', p: 7 },
    { id: 'mesurable', ou: PREP, cle: 'attendu', t: 'Ajouter ce qui se mesure : quantité, fréquence, niveau attendu.', g: 'pme', p: 7, voir: a => { const n = lignes(a.attendu).filter(l => /\d|\b(?:deux|trois|quatre|cinq|six|chaque|une fois)\b/i.test(l)).length; return !texte(a.attendu) ? null : n ? fait(pluriel(n, 'ligne se mesure', 'lignes se mesurent') + ' déjà.') : remplies(a).length ? fait('Les quantités sont dans le tableau.') : voir('Rien de mesurable repéré pour l’instant.'); } },
    { id: 'exigence-chere', ou: PREP, cle: 'contraintes', t: 'Repérer l’exigence qui fait monter le prix ou qui écarte des entreprises. Est-elle vraiment utile ?', g: 'sourcing', p: 11 },
    { id: 'ampleur', ou: PREP, cle: 'quantites', t: 'Donner l’ampleur de l’achat. Sans quantité précise, indiquer celle des années passées.', g: 'prix', p: 90, voir: a => (remplies(a).length ? fait(pluriel(remplies(a).length, 'ligne chiffrée', 'lignes chiffrées') + '.') : null) },
    { id: 'visite-egale', ou: PREP, cle: 'visite', t: 'Pendant une visite, donner les mêmes informations à toutes les entreprises.', g: 'probite', p: 24 },
    { id: 'plusieurs-criteres', ou: PREP, cle: 'criteres', t: 'Retenir plusieurs critères, liés à l’achat.', g: 'pme', p: 14, voir: a => (nommes(a).length > 1 ? fait(nommes(a).length + ' critères.') : null) },
    { id: 'poids-adapte', ou: PREP, cle: 'criteres', t: 'Choisir le poids des critères pour cet achat, sans reprendre toujours les mêmes.', g: 'prix', p: 96 },
    { id: 'prix-60', ou: PREP, cle: 'criteres', si: consultation, t: 'Donner plus de 60 points sur 100 au prix devrait rester exceptionnel.', g: 'prix', p: 99, voir: a => { const c = nommes(a).find(k => k.prix), n = c && Number(c.points); return !n ? null : n > 60 ? voir('Le prix pèse ' + n + ' points.') : fait('Le prix pèse ' + n + ' points.'); } },
    { id: 'essayer-notes', ou: PREP, cle: 'criteres', si: consultation, t: 'Essayer la notation sur des offres imaginaires avant de publier.', g: 'prix', p: 99, lien: ['mieux', 1, 'Faire l’essai'] },
    { id: 'temps-reponse', ou: PREP, cle: 'dateLimite', t: 'Laisser plus de temps quand l’achat est complexe, ou quand des entreprises peuvent vouloir se grouper.', g: 'pme', p: 11, voir: (a, j) => { const d = a.date && a.date > j ? a.date : j, n = a.dateLimite ? jours(d, a.dateLimite) : null; return n == null ? null : n > 0 ? info(pluriel(n, 'jour', 'jours') + ' pour répondre, à partir du ' + d.split('-').reverse().join('/') + '.') : voir('La réponse est attendue avant le lancement.'); } },
    { id: 'peu-de-pieces', ou: PREP, cle: 'piecesExigees', t: 'Demander peu de documents, et ne pas redemander ceux qui ont déjà été fournis.', g: 'pme', p: 13, voir: a => { const n = lignes(a.piecesExigees).length; return !n ? null : n > 5 ? voir(n + ' pièces demandées : chacune sert-elle à choisir ?') : info(pluriel(n, 'pièce demandée', 'pièces demandées') + '.'); } },
    { id: 'exigences-justes', ou: PREP, cle: 'capacites', t: 'Vérifier que chaque exigence est à la mesure de l’achat.', g: 'probite', p: 77 },
    { id: 'lots-pme', ou: PREP, cle: 'lots', t: 'Penser aux lots : ils permettent à de petites entreprises de répondre directement.', g: 'pme', p: 9 },
    { id: 'negocier-egal', ou: PREP, cle: 'negociation', si: a => a.negociation === 'oui', t: 'Envoyer à toutes les entreprises la même liste de sujets, garder un compte rendu et annoncer le dernier tour.', g: 'pme', p: 23 },
    { id: 'clause-recopiee', ou: PREP, cle: 'revision', t: 'Ne pas recopier la clause de prix d’un ancien contrat sans vérifier qu’elle est encore valable et que l’indice existe toujours.', g: 'pme', p: 41 },
    { id: 'avance-volontaire', ou: PREP, cle: 'delaiCourt', t: 'Prévoir une avance même quand rien ne l’impose, surtout si l’entreprise dépense beaucoup avant de commencer.', g: 'pme', p: 28 },
    { id: 'peu-penalites', ou: PREP, cle: 'penalite', t: 'Garder peu de pénalités : celles qui servent vraiment la bonne exécution.', g: 'pme', p: 37 },
    { id: 'relire-deux', ou: PREP, cle: 'signataire', t: 'Faire relire le dossier par une autre personne de la collectivité, jamais par une entreprise qui pourrait répondre.', g: 'probite', p: 78 },
    { id: 'methode-avant', ou: ['comparer'], cle: 'prixTexte', t: 'Fixer la façon de noter avant d’ouvrir les offres.', g: 'prix', p: 100 },
    { id: 'separer-prix', ou: ['comparer'], cle: 'constat', t: 'Étudier la qualité à part du prix.', g: 'probite', p: 85 },
    { id: 'analyser-deux', ou: ['comparer'], cle: 'raisons', t: 'Analyser et noter à plusieurs, puis garder la trace des notes.', g: 'probite', p: 85 },
    { id: 'expliquer-devis', ou: ['comparer'], cle: 'conseils', si: a => a.type === 'devis', t: 'Pouvoir expliquer le choix même sans mise en concurrence : garder les devis, les catalogues regardés et les prix de référence.', g: 'seuils', p: 3 },
    { id: 'demander-absents', ou: ['comparer'], cle: 'choix', t: 'Demander aux entreprises qui ont pris le dossier sans répondre ce qui les a arrêtées.', g: 'probite', p: 82 },
    { id: 'reunion-depart', ou: ['suivre'], cle: 'notification', si: travaux, t: 'Réunir l’entreprise, le maître d’œuvre s’il y en a un et la comptabilité avant le premier jour, pour expliquer les factures.', g: 'facture', p: 5 },
    { id: 'une-personne', ou: ['suivre'], cle: 'entreprise', si: travaux, t: 'Nommer une seule personne pour suivre les paiements.', g: 'facture', p: 5 },
    { id: 'ecrit-avant', ou: ['suivre'], cle: 'nom', si: travaux, t: 'Écrire et chiffrer l’ordre de faire un supplément avant que l’entreprise commence.', g: 'facture', p: 13 },
    { id: 'service-fait', ou: ['suivre'], cle: 'recue', t: 'Confirmer vite que le travail est fait, en cinq jours environ.', g: 'pme', p: 35 },
    { id: 'deux-personnes', ou: ['suivre'], cle: 'recue', t: 'Confier la commande et la vérification du travail fait à deux personnes différentes.', g: 'probite', p: 89 },
    { id: 'fin-annee', ou: ['suivre'], cle: 'recue', si: travaux, t: 'Prévenir l’entreprise des dates de clôture des comptes en fin d’année.', g: 'facture', p: 8 },
    { id: 'amiable', ou: ['suivre'], cle: 'litigesDecompte', t: 'Chercher un accord amiable sans attendre : un désaccord se règle moins bien avec le temps.', g: 'facture', p: 20 },
    { id: 'rendre-retenue', ou: ['suivre'], cle: 'retenue', si: (a, s) => s && s.retenue === 'oui', t: 'Rendre la retenue dès le lendemain de la fin de la garantie, si tout est corrigé.', g: 'pme', p: 29 },
    { id: 'bilan', ou: ['suivre'], cle: 'fin', t: 'À la fin, noter ce qui a bien marché ou non : retards, changements, pénalités. Cela servira à l’achat suivant.', g: 'probite', p: 91 },
  ];
  /* Les conseils utiles ici et maintenant. Un calcul impossible se tait. */
  function pour(ou, cle, a, s, jour) {
    return LISTE.filter(x => x.cle === cle && x.ou.includes(ou) && (!x.si || x.si(a, s))).map(x => ({ id: x.id, t: x.t, lien: x.lien, guide: GUIDES[x.g], page: x.p, constat: x.voir ? x.voir(a, jour) : null }));
  }
  const api = { LU_LE, GUIDES, LISTE, pour, cles: ou => [...new Set(LISTE.filter(x => x.ou.includes(ou)).map(x => x.cle))] };
  racine.AJ = Object.assign(racine.AJ || {}, { pratiques: api });
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);

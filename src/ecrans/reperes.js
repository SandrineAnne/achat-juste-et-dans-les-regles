/* Achat juste — repères publics autour de l'achat : patrimoine protégé, vacances des élèves, avis publiés, consigne pour décrire le besoin (RG-35 à RG-38, RG-41). */
'use strict';
const lienPublic = (href, texte) => el('a', { href, target: '_blank', rel: 'noopener noreferrer' }, texte);
const JOURS = ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'], MOIS_FR = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
const enLettres = (d, avecJour) => { const [a, m, j] = d.split('-').map(Number); return (avecJour ? JOURS[new Date(a, m - 1, j).getDay()] + ' ' : '') + (j === 1 ? '1er' : j) + ' ' + MOIS_FR[m - 1] + ' ' + a; };

// ——— RG-35, RG-36 : monuments et sites protégés ———
function blocPatrimoine() {
  const a = etat.achat, zone = el('div', { 'data-tuto': 'patrimoine' }); let tout = false;
  const dessiner = () => {
    vider(zone); if (a.nature !== 'travaux' || !a.lieuInsee) return;
    const x = AJ.ref.patrimoine(a.lieuInsee), n = x ? x.monuments.length : 0; if (!x) return;
    const ou = x.commune.replace(/'/g, '’'), section = el('section', { class: 'reperage' }, el('h2', {}, 'Un monument protégé à proximité ?'));
    if (x.site) section.append(el('p', {}, el('strong', {}, ou + ' a un site patrimonial remarquable.'), ' Dans son périmètre, modifier l’extérieur d’un bâtiment demande une autorisation. ', refBouton('L. 632-1')));
    section.append(el('p', {}, n ? el('strong', {}, nombre(n) + (n > 1 ? ' monuments protégés' : ' monument protégé') + ' à ' + ou + '.') : 'Aucun monument protégé à ' + ou + ' dans la liste officielle. Celui d’une commune voisine peut compter s’il est proche.', ' Autour d’un monument, changer l’aspect extérieur d’un immeuble demande une autorisation, avec l’accord de l’architecte des Bâtiments de France. ', refBouton('L. 621-32'), ' ', refBouton('L. 632-2')));
    if (n) section.append(el('ul', { class: 'monuments' }, x.monuments.slice(0, tout ? n : 5).map(k => el('li', {}, lienPublic('https://pop.culture.gouv.fr/notice/merimee/' + encodeURIComponent(k.ref), k.nom), el('span', { class: 'meta' }, [k.adresse, k.classe && k.inscrit ? 'classé et inscrit en partie' : k.classe ? 'classé' : k.inscrit ? 'inscrit' : ''].filter(Boolean).join(', '))))), n > 5 && !tout ? el('button', { type: 'button', class: 'lien', onclick: () => { tout = true; dessiner(); } }, 'Voir les ' + nombre(n)) : '');
    section.append(el('p', {}, 'Autour veut dire : dans le périmètre fixé pour ce monument. S’il n’y en a pas : à moins de 500 mètres, et visible du monument ou en même temps que lui. ', refBouton('L. 621-30')), el('p', { class: 'meta' }, 'Si le bâtiment est lui-même classé ou inscrit, d’autres règles s’ajoutent. ', refBouton('L. 621-9'), ' ', refBouton('L. 621-27')),
      boutonsRadio(a, 'abords', 'Ces travaux sont-ils concernés ?', [['oui', 'Oui'], ['non', 'Non'], ['averifier', 'À vérifier']], () => { etat.enregistre = false; suite(); majFeuille(); })); const apres = el('div', { 'aria-live': 'polite' }); section.append(apres, el('p', { class: 'meta' }, 'Sources : ministère de la Culture, immeubles protégés et sites patrimoniaux remarquables, lus le ' + dateRef() + '.'));
    const suite = () => { vider(apres); if (a.abords !== 'oui' && a.abords !== 'averifier') return; const c = AJ.ref.acheteur('c' + a.lieuInsee); apres.append(el('div', { class: 'info' }, el('p', {}, a.abords === 'oui' ? 'Les documents préviennent les entreprises. À prévoir avant le début des travaux : l’autorisation.' : 'Le service du patrimoine du département répond à cette question :'), el('p', {}, contactsDe(c && c.patrimoine)))); };
    suite(); zone.append(section);
  };
  dessiner(); zone.actualiser = () => { tout = false; dessiner(); }; return zone;
}

// ——— RG-37 : caler les travaux sur les vacances ———
const LIEU_SCOLAIRE = /(?:^| )(?:ecoles?|scolaires?|periscolaires?|extrascolaires?|maternelles?|elementaires?|primaires?|cantines?|classes?|colleges?|lycees?|creches?|accueil de loisirs|centre de loisirs)(?: |$)/;
const nomVacances = n => n.replace(/^Vacances/, 'vacances').replace('d’Été', 'd’été').replace('d’Hiver', 'd’hiver').replace('de Printemps', 'de printemps');
function blocVacances(apres) {
  const a = etat.achat, zone = el('div', { 'data-tuto': 'vacances' });
  const dessiner = () => {
    vider(zone); const texte = ' ' + AJ.ref.plier([a.objet, a.lieu, a.contexte, a.attendu].filter(Boolean).join(' ')) + ' ';
    if (a.nature === 'fournitures' || !a.lieuInsee || !LIEU_SCOLAIRE.test(texte)) return;
    const { academie, connuAu, liste } = AJ.ref.vacances(a.lieuInsee, a.date && a.date > aujourdhui() ? a.date : aujourdhui());
    if (!liste.length) { // RG-43 : une liste épuisée se dit, elle ne disparaît pas sans un mot
      if (connuAu) zone.append(el('section', { class: 'reperage' }, el('h2', {}, 'Pendant les vacances des élèves ?'), el('p', {}, 'Les dates embarquées pour l’académie ' + (/^[AEIOU]/.test(academie) ? 'd’' : 'de ') + academie + ' s’arrêtent au ' + enLettres(connuAu) + '. Prenez une version plus récente de l’outil, ou demandez les dates à l’établissement.')));
      return;
    }
    const phrase = v => 'Exécution pendant les ' + nomVacances(v.nom) + ', entre le ' + enLettres(v.debut) + ' et la reprise des cours le ' + enLettres(v.fin) + '.';
    zone.append(el('section', { class: 'reperage' }, el('h2', {}, 'Pendant les vacances des élèves ?'), el('p', {}, 'Le lieu semble accueillir des élèves. Voici les prochaines vacances de l’académie ' + (/^[AEIOU]/.test(academie) ? 'd’' : 'de ') + academie + '. Un clic l’écrit dans les contraintes.'),
      el('div', { class: 'puces vacances' }, liste.map(v => { const t = phrase(v), mis = (a.contraintes || '').includes(t), s = Math.round((Date.parse(v.debut) - Date.parse(aujourdhui())) / 6048e5), n = Math.round((Date.parse(v.fin) - Date.parse(v.debut)) / 864e5); return el('button', { type: 'button', class: 'puce', 'aria-pressed': String(mis), onclick: () => { a.contraintes = mis ? a.contraintes.split('\n').filter(l => l !== t).join('\n') : [a.contraintes, t].filter(Boolean).join('\n'); etat.enregistre = false; dessiner(); apres(); } }, el('strong', {}, nomVacances(v.nom).replace(/^v/, 'V')), el('span', {}, 'du ' + enLettres(v.debut, true)), el('span', {}, 'au ' + enLettres(v.fin, true) + ', jour de reprise'), el('small', {}, n + ' jours, ' + (s > 1 ? 'dans ' + s + ' semaines' : s >= 0 ? 'très bientôt' : 'en cours'))); })),
      el('p', { class: 'meta' }, 'Calendrier du ministère de l’Éducation nationale, lu le ' + dateRef() + '. À confirmer avec l’établissement.')));
  };
  dessiner(); zone.actualiser = dessiner; return zone;
}

// ——— RG-38 : comment les autres choisissent ———
function avisDesAutres(max) {
  const a = etat.achat, x = acheteurChoisi(), mots = (a.motsComparables || motsUtiles(a.objet || '').join(' ')).trim(); if (!mots) return null;
  const demande = { objet: a.objet, cpv: a.cpv, acheteur: x, max, tri: a.triAvis || 'besoin' }; let r = AJ.ref.avisSemblables({ ...demande, mots }), avec = mots;
  // Trop peu de réponses avec tous les mots : on garde le mot le plus précis, et on le dit.
  if (r.total < 5) for (const m of mots.split(/\s+/)) { const y = AJ.ref.avisSemblables({ ...demande, mots: m }); if (y.total > r.total && (r.total < 5 || y.total < r.total)) { r = y; avec = m; } }
  return r.total ? { ...r, avec } : null;
}
function blocAvis() {
  const zone = el('section', { class: 'reperage', 'data-tuto': 'avis' }), dessiner = max => {
    const r = avisDesAutres(max); vider(zone).append(el('h3', {}, 'Comment les autres choisissent'));
    if (!r) { zone.append(el('p', {}, 'Aucun avis publié avec les mots de cet achat.')); return; }
    zone.append(el('p', {}, el('strong', {}, nombre(r.total) + (r.total > 1 ? ' avis publiés' : ' avis publié')), ' par des communes et des groupements depuis ' + enLettres(ETAT_REF.avisDu).replace(/^\S+ /, '') + ' avec « ' + r.avec + ' ».' + (r.avecCriteres ? '' : ' Aucun ne donne le poids de ses critères.')));
    if (r.prix) zone.append(el('p', {}, 'Le prix compte pour ' + pointsEntre(r.prix) + ' sur 100 dans la moitié des ' + r.prix.nombre + ' avis qui le précisent.'));
    const l = r.liste.filter(k => k.criteres.length || max > 3 || !r.avecCriteres);
    if (l.length > 1) zone.append(choixTri('triAvis', acheteurChoisi(), () => dessiner(max)));
    zone.append(el('ul', { class: 'achats avis' }, l.map(k => el('li', {}, el('span', { class: 'objet' }, k.objet), k.criteres.length ? barreCriteres(k.criteres) : null, el('span', { class: 'meta' }, [(k.acheteur ? k.acheteur.court.replace(/'/g, '’') : 'Acheteur inconnu') + (k.km ? ' à ' + nombre(k.km) + ' km' : ''), AJ.trames.dateFr(k.date), k.delai ? k.delai + ' jours pour répondre' : '', k.lots ? k.lots + ' lots' : '', ...k.raisons].filter(Boolean).join(', ')), lienPublic('https://www.boamp.fr/pages/avis/?q=idweb:' + encodeURIComponent(k.id), 'Lire l’avis')))));
    if (max <= 3 && r.total > l.length) zone.append(el('button', { type: 'button', class: 'lien', onclick: () => dessiner(20) }, 'En voir plus'));
    zone.append(el('p', { class: 'meta' }, 'Un exemple n’est pas un modèle : les critères se rattachent à cet achat, et à lui seul. ', refBouton('L. 2152-7'), ' Source : Bulletin officiel des annonces des marchés publics, procédures adaptées, lu le ' + dateRef() + '.'));
  };
  dessiner(3); return zone;
}
const pointsEntre = x => (Math.round(x.bas) === Math.round(x.haut) ? Math.round(x.bas) + ' points' : Math.round(x.bas) + ' à ' + Math.round(x.haut) + ' points');
// Les poids à l'échelle, avec leur nom et leur nombre : la couleur n'est jamais seule à parler.
function barreCriteres(l) { return el('span', { class: 'poids' }, l.map(c => { const s = el('span', { class: c.prix ? 'prix' : null }, el('b', {}, String(c.points)), ' ' + c.nom); s.style.flexGrow = String(c.points); return s; })); }
function delaiDesAutres() { const r = avisDesAutres(1); return r && r.delai ? 'Pour des achats semblables, la moitié des avis laisse ' + (Math.round(r.delai.bas) === Math.round(r.delai.haut) ? Math.round(r.delai.bas) : Math.round(r.delai.bas) + ' à ' + Math.round(r.delai.haut)) + ' jours pour répondre.' : ''; }

// ——— RG-41 : consigne pour décrire le besoin ———
function blocConsigneBesoin() {
  const a = etat.achat, id = 'consigne-besoin', texte = el('textarea', { id, rows: 9, spellcheck: 'false' }), remplir = () => { texte.value = AJ.ia.consigneBesoin(a, AJ.familles.FAMILLES[a.famille]); };
  const n = el('details', { class: 'plis', 'data-tuto': 'consigne', ontoggle: () => { if (n.open) remplir(); } }, el('summary', {}, 'Se faire aider par une IA pour décrire le besoin (facultatif)'),
    el('p', {}, 'L’outil n’appelle aucune IA. Il prépare une consigne à coller dans l’IA autorisée par la collectivité. Elle posera des questions, puis proposera un texte à recopier ici après relecture.'),
    el('p', {}, 'Ni le montant estimé ni le nom de la collectivité n’y sont ajoutés. Retirer tout nom de personne avant de copier.'),
    el('div', { class: 'champ' }, el('label', { for: id }, 'Consigne à relire'), texte),
    el('div', { class: 'actions' }, el('button', { type: 'button', class: 'second', onclick: () => copier(texte.value, 'Consigne copiée.') }, 'Copier la consigne'), el('button', { type: 'button', class: 'second', onclick: () => telecharger(BIB.strToU8(texte.value), 'Consigne besoin.txt', 'text/plain') }, 'La télécharger')));
  return n;
}
async function copier(texte, dit) { try { await navigator.clipboard.writeText(texte); annoncer(dit); } catch (e) { annoncer('Copie refusée par le navigateur : utiliser le téléchargement.'); } }

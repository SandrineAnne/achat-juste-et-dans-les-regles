/* Achat juste — l'ouverture : une phrase, une balance, une réponse (RG-73 à RG-76).
   La phrase est lue par src/coeur/phrase.js, sur place. La balance compare l'achat au seuil du jour, tiré de la même table que la démarche. */
'use strict';
const SVG = document.documentElement.namespaceURI.replace('1999/xhtml', '2000/svg');
const svg = (nom, attrs, ...enfants) => { const n = document.createElementNS(SVG, nom); for (const [k, v] of Object.entries(attrs || {})) if (v != null) n.setAttribute(k, v); n.append(...enfants.flat().filter(x => x != null)); return n; };
const PHRASES = ['Refaire le toit de l’école, environ 45 000 €', 'Le ménage de la mairie, 24 000 € par an pendant 3 ans', 'L’entreprise ne vient plus', 'J’ai reçu trois devis'];
const TRACES = { probleme: 'M16 4a12 12 0 1 0 0 24 12 12 0 0 0 0-24zM16 11a5 5 0 1 0 0 10 5 5 0 0 0 0-10zM7.5 7.5l5 5M19.5 19.5l5 5M24.5 7.5l-5 5M12.5 19.5l-5 5', offres: 'M5 5h9v22H5zM18 5h9v22h-9zM8 11h3M8 16h3M21 11h3M21 16h3M21 21h3', suivi: 'M5 8h22v19H5zM5 14h22M11 4v6M21 4v6M11 20l4 4 7-7' };
const arrondi = n => AJ.trames.euros(n);

/* La grande balance. À gauche l'achat, à droite le seuil, comme un poids en fonte. */
function grandeBalance() {
  const bras = svg('g', { class: 'bras' }), gauche = svg('g', { class: 'pan' }), droite = svg('g', { class: 'pan' }), plateau = x => [svg('path', { d: `M${x} 62 L${x - 62} 196 M${x} 62 L${x + 62} 196`, class: 'fil' }), svg('path', { d: `M${x - 78} 196 h156 a78 30 0 0 1 -156 0z`, class: 'coupe' })];
  const paquet = svg('g', { class: 'paquet' }), texteG = svg('text', { x: 96, y: 190, class: 'poids-texte' }), texteD = svg('text', { x: 384, y: 180, class: 'fonte-texte' });
  const dessin = svg('path', { d: ICONES.batiment }), boite = svg('g', { class: 'boite' }, svg('rect', { x: 42, y: 108, width: 108, height: 88, rx: 8 }), svg('g', { transform: 'translate(70 114) scale(1.62)', class: 'trait' }, dessin));
  paquet.append(boite); texteG.setAttribute('y', '188');
  const fonte = svg('g', { class: 'fonte' }, svg('path', { d: 'M372 122a12 12 0 1 1 24 0' }), svg('path', { d: 'M344 130h80l16 66h-112z', class: 'masse' }));
  gauche.append(...plateau(96), paquet, texteG); droite.append(...plateau(384), fonte, texteD); bras.append(svg('path', { d: 'M96 62H384', class: 'fleau-grand' }), gauche, droite, svg('circle', { cx: 240, cy: 62, r: 11, class: 'pivot' }));
  const n = svg('svg', { viewBox: '0 0 480 300', class: 'grande-balance', 'aria-hidden': 'true' }, svg('path', { d: 'M240 40V296M170 298h140', class: 'pied' }), bras);
  /* angle : positif quand l'achat est plus lourd que le seuil. Le rapport est lu sur une échelle qui ne sature qu'aux extrêmes. */
  n.peser = ({ trace, montant, seuil, vide }) => {
    dessin.setAttribute('d', trace || ICONES.autre); n.classList.toggle('vide', Boolean(vide)); texteG.textContent = montant ? arrondi(montant) : vide ? '?' : ''; texteD.textContent = seuil ? arrondi(seuil) : ''; droite.classList.toggle('sans-poids', !seuil);
    const angle = montant && seuil ? Math.max(-13, Math.min(13, Math.log10(montant / seuil) * 17)) : seuil ? -9 : 0;
    bras.style.transform = 'rotate(' + -angle + 'deg)'; for (const p of [gauche, droite]) p.style.transform = 'rotate(' + angle + 'deg)';
  };
  n.poser = () => { paquet.classList.remove('tombe'); void n.getBoundingClientRect(); paquet.classList.add('tombe'); };
  return n;
}
/* Ce que la phrase a dit, morceau par morceau. Chaque morceau se retire. */
function morceaux(x) {
  const L = []; if (x.objet) L.push(['objet', x.objet]);
  if (x.famille) L.push(['famille', majuscule(AJ.phrase.NOMS[x.famille])]);
  if (x.annuel) L.push(['montant', x.annees ? arrondi(x.annuel) + ' par an, ' + x.annees + ' ans : ' + arrondi(x.montant) : arrondi(x.annuel) + ' par an']); else if (x.montant) L.push(['montant', arrondi(x.montant) + ' hors taxes' + (x.fourchette ? ', le haut de la fourchette' : '')]);
  if (x.lieu && !(x.objet || '').toLowerCase().includes(x.lieu.toLowerCase())) L.push(['lieu', x.lieu]); if (x.public) L.push(['public', 'Ouvert au public']); if (x.quantite) L.push(['quantite', x.quantite.quantite + ' ' + x.quantite.designation.toLowerCase()]); if (x.objectif) L.push(['objectif', 'Prêt pour le ' + AJ.phrase.enFrancais(x.objectif)]);
  return L;
}
const majuscule = t => t.charAt(0).toUpperCase() + t.slice(1);
const NUMEROS = ['zéro', 'une', 'deux', 'trois', 'quatre', 'cinq', 'six', 'sept', 'huit', 'neuf', 'dix'];
const QUI = ['acheteurId', 'genre', 'commune', 'adresse', 'siret', 'comptable', 'tribunal', 'signataire', 'courriel', 'contact', 'profil', 'decideur', 'delegation', 'grande', 'lieuInsee', 'lieuCommune'];
/* Reprendre dans l'achat ce qui a été compris, puis ne demander que le reste. */
function commencer(x, complet) {
  if (etat.achat.objet && etat.achat.objet !== x.objet) etat.achat = Object.fromEntries(QUI.filter(k => etat.achat[k] != null).map(k => [k, etat.achat[k]])); // un autre achat : seule la collectivité est gardée
  const a = etat.achat; for (const k of ['objet', 'famille', 'nature', 'montant', 'annuel', 'annees', 'lieu', 'public']) if (x[k] != null && x[k] !== '') a[k] = x[k];
  if (x.famille) { a.criteres = null; a.conditionEnv = ''; } if (x.quantite) a.quantites = [{ ...x.quantite }]; if (x.objectif) etat.cal.objectif = x.objectif; if (!a.date) a.date = aujourdhui(); if (x.annees) a.annees = x.annees; etat.enregistre = false; etat.phrase = '';
  if (complet) { allerA('preparer', 0); return; } etat.cheminNeuf = questionsUtiles(a); allerA('premiere', etat.cheminNeuf[0]);
}
// Sauter seulement ce que la phrase a dit sans ambiguïté. Le montant se revoit toujours : c'est là que se posent les achats liés.
const questionsUtiles = a => PAS.map((_, i) => i).filter(i => !(i === 0 && acheteurChoisi()) && !(i === 1 && a.objet) && !(i === 2 && a.famille && a.nature));

function blocOuverture() {
  const balance = grandeBalance(), socle = el('div', { class: 'socle' }), reponse = el('div', { class: 'compris', role: 'status' }), retires = new Set(), liasse = el('div', { class: 'liasse' }), vitrine = el('div', { class: 'vitrine', 'aria-hidden': 'true', inert: true }, liasse); let dernier = '';
  const essais = el('div', { class: 'propositions' }, el('span', {}, 'Essayer :'), PHRASES.map(t => el('button', { type: 'button', onclick: () => essayer(t) }, t)));
  const saisie = el('textarea', { id: 'phrase', rows: '2', 'aria-describedby': 'phrase-aide', autocomplete: 'off', maxlength: '400' }); saisie.value = etat.phrase || '';
  // Pour un problème ou un contrat signé, la feuille montre la lettre qui sera préparée.
  const lettreDe = doc => { vitrine.hidden = !doc; if (doc) vider(liasse).append(apercu(AJ.courriers.courrier(doc, { ...etat.achat, nature: etat.achat.nature || 'travaux' }, { ...etat.suivi }, aujourdhui()))); };
  const feuilleDe = x => { vitrine.hidden = false; const d = x && x.nature && x.montant ? demarcheDe(x) : null, type = d && d.type === 'consultation' ? 'consultation' : 'devis'; vider(liasse).append(apercu(AJ.trames.documentsPour({ ...etat.achat, ...(x || {}), genre: etat.achat.genre, contexte: '', attendu: '', total: 0, criteres: null, quantites: x && x.quantite ? [x.quantite] : null }, type)[0])); };
  const verdict = (titre, detail, ref) => { vider(socle).append(el('strong', {}, titre), el('span', {}, detail || '', ref ? [' ', ref] : null)); };
  const repos = () => { balance.peser({ trace: ICONES.autre, seuil: 0, vide: true }); verdict('Votre achat, pesé en direct', 'La balance le compare au seuil du jour.'); };
  const demarcheDe = x => AJ.seuils.demarche({ nature: x.nature, montant: x.montant || 0, date: aujourdhui() }), seuilDe = x => { const s = x.nature && AJ.seuils.seuilDispense(x.nature, aujourdhui()); return s ? s.montant : 0; };
  function peser(x, exemple) {
    const d = x.nature && x.montant ? demarcheDe(x) : null; balance.peser({ trace: ICONES[x.famille || 'autre'], montant: x.montant, seuil: seuilDe(x), vide: !x.montant });
    if (d && !d.erreur) verdict({ devis: 'Des devis suffisent', consultation: 'Il faut une consultation', formalisee: 'Faites-vous accompagner' }[d.type], (exemple ? 'Exemple : ' : '') + arrondi(d.total) + (d.type === 'devis' ? ', sous le seuil de ' + arrondi(d.seuil.montant) + ' hors taxes.' : d.type === 'consultation' ? ', le seuil est à ' + arrondi(d.seuil.montant) + ' hors taxes.' : ' : la procédure, dite « formalisée », est plus stricte.'), exemple ? null : refBouton(d.type === 'formalisee' ? d.sourceFormalise : d.seuil.source));
    else if (d && d.erreur === 'E-SEUIL-01') verdict('La balance s’arrête', 'Les seuils de cette version ne sont plus vérifiés. Prendre la dernière version.');
    else verdict(x.nature ? 'Il manque un poids : le montant' : 'De quel achat s’agit-il ?', x.nature ? 'Une estimation suffit.' : 'Travaux, fournitures ou services ?');
  }
  const bouton = (t, f, classe = 'bouton') => el('button', { type: 'button', class: classe, onclick: f }, t);
  const situation = (id, principale) => { const s = AJ.situations.parId(id); return s ? el('button', { type: 'button', class: principale ? 'bouton' : 'lien', onclick: () => { etat.phrase = ''; ouvrirSituation(id); } }, principale ? 'Voir quoi faire' : s.titre) : null; };
  function reagir(immediat) {
    const texte = saisie.value.trim(); etat.phrase = saisie.value; const x = AJ.phrase.comprendre(texte, aujourdhui()); for (const k of retires) { delete x[k]; if (k === 'montant') { delete x.annuel; delete x.annees; delete x.montantTtc; } if (k === 'famille') { delete x.nature; delete x.public; } }
    const empreinte = JSON.stringify([x, texte ? 1 : 0]); if (empreinte === dernier && !immediat) return; dernier = empreinte; vider(reponse); essais.hidden = Boolean(texte); if (!texte) { repos(); feuilleDe(null); return; }
    const nouveau = balance.dataset.famille !== (x.famille || x.genre); balance.dataset.famille = x.famille || x.genre;
    if (x.genre === 'achat') {
      peser(x); feuilleDe(x); const L = morceaux(x), a = { ...etat.achat, ...x }, n = questionsUtiles(a).length, autre = etat.achat.objet && etat.achat.objet !== x.objet;
      mettre(reponse, el('p', {}, el('strong', {}, 'Compris :')), el('ul', { class: 'morceaux' }, L.map(([k, t]) => el('li', {}, t, el('button', { type: 'button', title: 'Retirer', 'aria-label': 'Retirer : ' + t, onclick: () => { retires.add(k); reagir(true); saisie.focus(); } }, '×')))),
        x.horsPerimetre === 'terrain' ? el('p', { class: 'a-savoir' }, 'L’outil n’est pas fait pour l’achat d’un terrain ou d’un bâtiment. Voir un notaire ou un juriste.') : x.horsPerimetre ? el('p', { class: 'a-savoir' }, 'L’outil ne rédige pas les contrats d’architecte ni de maîtrise d’œuvre. Il peut donner la démarche.') : null, avisControleTechnique(texte, aujourdhui()), x.montantTtc ? el('p', { class: 'a-savoir' }, arrondi(x.montantTtc) + ' toutes taxes comprises : le seuil se compte hors taxes. Écrire le montant hors taxes.') : null, x.annuel && !x.annees ? el('p', { class: 'a-savoir' }, 'Pendant combien d’années ? C’est le total qui compte.') : null, bascule(x), faits(x),
        autre ? el('p', { class: 'a-savoir' }, 'L’achat en cours, « ' + etat.achat.objet + ' », sera remplacé. ', bouton('L’enregistrer d’abord', () => enregistrerTravail(), 'lien')) : null,
        el('div', { class: 'actions' }, bouton('Commencer : ' + (NUMEROS[n] || n) + ' question' + (n > 1 ? 's' : ''), () => commencer(x)), bouton('Tout voir sur une page', () => commencer(x, true), 'lien')), x.aussi ? el('p', {}, 'Ou bien : ', situation(x.aussi)) : null);
    } else if (x.genre === 'probleme') {
      const s = AJ.situations.parId(x.situations[0]); balance.peser({ trace: TRACES.probleme }); verdict('Une marche à suivre existe', AJ.situations.SITUATIONS.length + ' situations courantes, avec le texte officiel et la lettre.'); lettreDe(s.doc);
      mettre(reponse, el('p', {}, el('strong', {}, (x.incertain ? 'Peut-être : ' : '') + s.titre)), el('p', {}, s.bref), el('div', { class: 'actions' }, situation(s.id, true)), x.situations.length > 1 ? el('p', {}, 'Plutôt : ', x.situations.slice(1).map((id, i) => [i ? ', ' : null, situation(id)])) : null);
    } else if (x.genre === 'offres') {
      balance.peser({ trace: TRACES.offres }); verdict('Place à la comparaison', 'Les mêmes critères pour toutes les entreprises.'); lettreDe(''); mettre(reponse, el('p', {}, el('strong', {}, 'Des réponses à comparer.'), ' Elles restent sur cet ordinateur.'), el('div', { class: 'actions' }, bouton('Comparer les offres', () => { etat.phrase = ''; allerA('comparer', 0); }), situation('une-offre')));
    } else if (x.genre === 'suivi') {
      const N = ['Le contrat démarre', 'Une modification', 'Les travaux ou la livraison sont là', 'Une facture à payer', 'Les garanties'][x.etape]; balance.peser({ trace: TRACES.suivi }); verdict('Les bonnes dates, au bon moment', 'Lettres, délais et garanties.'); lettreDe(['notification', 'modification', 'reception', '', 'signaler-defaut'][x.etape]); mettre(reponse, el('p', {}, el('strong', {}, N + '.'), ' L’outil calcule les dates et prépare les lettres.'), el('div', { class: 'actions' }, bouton('Suivre le contrat', () => { etat.phrase = ''; allerA('suivre', x.etape); })));
    } else {
      repos(); feuilleDe(null); mettre(reponse, texte.length > 6 ? [el('p', {}, el('strong', {}, 'Pas encore compris.'), ' Dire l’achat et son prix, ou le problème rencontré.'), el('div', { class: 'actions' }, bouton('Décrire l’achat pas à pas', () => allerA('premiere', 0), 'second'))] : null);
    }
    if (nouveau) balance.poser();
  }
  // Un seuil qui change bientôt peut changer la réponse : on le dit tout de suite.
  function bascule(x) {
    if (!x.nature || !x.montant) return null; const s = AJ.seuils.SEUILS_DISPENSE.find(k => !k.cas && k.du > aujourdhui() && k.nature === (x.nature === 'travaux' ? 'travaux' : 'fournitures')); if (!s) return null;
    const avant = demarcheDe(x), apres = AJ.seuils.demarche({ nature: x.nature, montant: x.montant, date: s.du }); if (avant.erreur || apres.erreur || avant.type === apres.type) return null;
    return el('p', { class: 'a-savoir' }, 'À partir du ' + AJ.phrase.enFrancais(s.du) + ', ', el('strong', {}, apres.type === 'devis' ? 'des devis suffiront' : 'il faudra une consultation'), ' : le seuil passe à ' + arrondi(s.montant) + '. ', refBouton(s.source));
  }
  /* Ce que d'autres ont payé : de vrais achats publiés, cherchés dans la page. */
  function faits(x) {
    const mots = x.objet ? motsUtiles(x.objet).join(' ') : ''; if (!mots) return null; const r = AJ.ref.comparables({ mots, objet: x.objet, acheteur: acheteurChoisi(), max: 1 }); if (r.total < 5 || !r.stats) return null; const e = n => arrondi(Math.round(n / 100) * 100);
    return el('p', { class: 'ailleurs' }, 'Ailleurs en France : ', el('strong', {}, nombre(r.total) + ' achats de ce genre'), ' publiés. La moitié entre ' + e(r.stats.bas) + ' et ' + e(r.stats.haut) + '.');
  }
  const plusTard = differer(() => reagir(), 320); saisie.addEventListener('input', () => { arreterDemo(); retires.clear(); plusTard(); });
  saisie.addEventListener('keydown', ev => { if (ev.key === 'Enter' && !ev.shiftKey) { ev.preventDefault(); reagir(true); const b = reponse.querySelector('.bouton, .second'); if (b) b.focus(); } });
  const essayer = t => { arreterDemo(); retires.clear(); saisie.value = t; reagir(true); };
  /* À l'ouverture, un exemple s'écrit et se pèse une seule fois, en moins de cinq secondes. Il disparaît dès qu'on écrit. */
  let horloge = null; const arreterDemo = () => { if (horloge) { clearTimeout(horloge); horloge = null; } saisie.placeholder = 'Exemple : ' + PHRASES[0].toLowerCase(); };
  const demo = () => {
    const t = PHRASES[0], x = AJ.phrase.comprendre(t, aujourdhui()), calme = matchMedia('(prefers-reduced-motion:reduce)').matches, fin = () => { horloge = null; peser(x, true); balance.poser(); feuilleDe(x); }; etat.demoVue = true;
    if (calme) { saisie.placeholder = 'Exemple : ' + t.toLowerCase(); fin(); return; } let i = 0; const avancer = () => { if (!saisie.isConnected || saisie.value) { horloge = null; return; } i++; saisie.placeholder = t.slice(0, i); if (i < t.length) horloge = setTimeout(avancer, 38); else horloge = setTimeout(fin, 180); }; horloge = setTimeout(avancer, 500);
  };
  const enCours = etat.achat.nature && etat.achat.montant ? { famille: etat.achat.famille, nature: etat.achat.nature, montant: AJ.seuils.montantEntier(etat.achat.montant, etat.achat.autres) } : null;
  repos(); feuilleDe(null); if (saisie.value.trim()) reagir(true); else if (enCours) { arreterDemo(); peser(enCours); } else if (etat.demoVue) { arreterDemo(); peser(AJ.phrase.comprendre(PHRASES[0], aujourdhui()), true); feuilleDe(AJ.phrase.comprendre(PHRASES[0], aujourdhui())); } else demo();
  const gauche = el('div', { class: 'parler', 'data-tuto': 'phrase' }, el('label', { for: 'phrase' }, 'Que se passe-t-il ? Une phrase suffit.'), saisie, el('p', { class: 'aide', id: 'phrase-aide' }, 'Avec des mots ordinaires, comme pour un collègue.'), essais, reponse);
  return { gauche, droite: el('div', { class: 'pesee' }, balance, socle, vitrine) };
}
/* Une preuve plutôt qu'une promesse : l'outil continue quand Internet est coupé. */
function preuveHorsLigne() {
  const n = el('p', { class: 'preuve', role: 'status' }), dire = () => { vider(n).append(navigator.onLine === false ? el('span', {}, el('b', { 'aria-hidden': 'true' }, '✓ '), 'Internet est coupé, et l’outil continue.') : el('span', {}, 'Rien ne sort de cet ordinateur. Pour le vérifier : couper Internet, l’outil continue.')); }; dire();
  const suivre = () => { if (!n.isConnected) { removeEventListener('online', suivre); removeEventListener('offline', suivre); return; } dire(); }; addEventListener('online', suivre); addEventListener('offline', suivre); return n;
}

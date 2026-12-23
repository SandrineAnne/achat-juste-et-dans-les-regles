/* Achat juste — acheter mieux quand le budget est serré (RG-64 à RG-66). Trois étapes : une autre solution, le poids des points, le coût complet.
   Tout est calculé ici, à partir de ce que l'agent saisit. L'outil montre un effet ; il ne recommande aucune offre. */
'use strict';
const mieux = () => { const x = etat.mieux || (etat.mieux = {}); if (!x.pistes) x.pistes = {}; if (!x.options) x.options = []; if (!x.reglage) x.reglage = { annees: '', kwh: '', hausse: '' }; return x; };
const pourcent = x => x.toLocaleString('fr-FR', { maximumFractionDigits: x < 10 ? 1 : 0 }) + ' %', unDixieme = x => x.toLocaleString('fr-FR', { maximumFractionDigits: 1 });

// ——— 1. Une autre solution que l'achat neuf ? ———
function ecranPistes(m) {
  const a = etat.achat, x = mieux(), M = AJ.mieux, revoir = () => { etat.enregistre = false; afficherEtape(false); };
  etat.docs = () => [M.notePistes(a, x.pistes)];
  const annee = (a.date || aujourdhui()).slice(0, 4);
  mettre(m, el('h1', {}, 'Et si on achetait autrement ?'), el('p', { class: 'chapo' }, 'L’achat le moins cher est parfois celui qu’on ne fait pas. Huit questions, avant de consulter. Rien n’oblige à répondre à toutes.'),
    a.objet ? null : champ(a, 'objet', 'L’achat en une phrase', { exemple: 'Tables et chaises de la salle des fêtes', comble: 'objet de l’achat' }));
  for (const k of M.PISTES) {
    const r = x.pistes[k.cle] || (x.pistes[k.cle] = { r: '', note: '' });
    mettre(m, el('section', { class: 'autrement' + (r.r ? ' ' + r.r : '') }, el('h2', {}, k.nom), el('p', {}, k.aide, ' ', k.p ? listeRefs(Object.keys(k.p), k.p) : null), k.reemploi ? choixReemploi(annee) : null,
      boutonsRadio(r, 'r', k.nom, Object.entries(M.REPONSES), revoir), r.r ? champ(r, 'note', 'Pourquoi, en une phrase', { exemple: AJ.exemples.PISTES[k.cle], comble: k === M.etudiees(x.pistes)[0] ? 'raison, en une phrase' : null }) : null,
      k.situation && r.r === 'voir' ? el('p', {}, el('button', { type: 'button', class: 'lien', onclick: () => ouvrirSituation(k.situation) }, 'Comment faire ?')) : k.cle === 'louer' && r.r === 'voir' ? el('p', {}, el('button', { type: 'button', class: 'lien', onclick: () => allerA('mieux', 2) }, 'Comparer le coût complet')) : null));
  }
  m.querySelectorAll('.autrement legend').forEach(l => l.classList.add('cache'));
  if (M.etudiees(x.pistes).length) mettre(m, champ(a, 'conclusionPistes', 'Conclusion', { lignes: 2, aide: 'Ce qui est finalement acheté, et pourquoi.', comble: 'ce qui est finalement acheté, et pourquoi' }), boutonsDocument());
  textesDeLEtape(['L. 2111-1', 'R. 2111-1', 'L. 2113-4', 'L. 2113-6', 'Loi n° 2020-105, art. 58', 'Décret n° 2024-134, annexe']);
}
/* Les parts minimales de l'année, pour la sorte de produit choisie. */
function choixReemploi(annee) {
  const x = mieux(), M = AJ.mieux, zone = el('div', { 'aria-live': 'polite' }), dire = () => {
    const s = x.categorie === '' || x.categorie == null ? null : M.parts(Number(x.categorie), annee); vider(zone); if (!s) return;
    zone.append(el('p', { class: 'parts' }, s.reemploi ? el('span', {}, el('strong', {}, s.reemploi + ' %'), ' issus du réemploi') : null, el('span', {}, el('strong', {}, s.recycle + ' %'), ' contenant des matières recyclées')), el('p', { class: 'aide' }, 'Parts minimales de ' + annee + ', en euros dépensés dans l’année pour cette sorte de produits. ', refBouton('Décret n° 2024-134, annexe'), ' ', refBouton('Décret n° 2024-134, art. 2'), ' Le suivi se fait dans « Achats de l’année ».'));
  };
  const n = champ(x, 'categorie', 'Sorte de produits', { choix: [['', 'Choisir, si elle est dans la liste…']].concat(M.REEMPLOI.map((r, i) => [String(i), M.nomReemploi(i)])), apres: dire }); dire(); return el('div', {}, n, zone);
}

// ——— 2. Ce que les points veulent dire en euros ———
function ecranPoints(m) {
  const a = etat.achat, x = mieux(), M = AJ.mieux, e = AJ.trames.euros, annonce = (a.criteres || []).find(c => c.prix), base = Number(a.montant) || 100000;
  if (x.points == null) x.points = annonce && Number(annonce.points) > 0 && Number(annonce.points) < 100 ? Number(annonce.points) : 50; if (x.avance == null) x.avance = 5;
  if (!x.essai) x.essai = [{ nom: 'Offre A', prix: Math.round(base * .88 / 100) * 100, qualite: 45 }, { nom: 'Offre B', prix: Math.round(base / 100) * 100, qualite: 70 }, { nom: 'Offre C', prix: Math.round(base * 1.15 / 100) * 100, qualite: 90 }];
  const phrase = el('div', { 'aria-live': 'polite' }), table = el('div'), bande = el('div', { class: 'bande' });
  const glissiere = (cle, min, max, libelle, dit) => { const v = el('output', {}, dit(x[cle])), id = 'g-' + cle, i = el('input', { type: 'range', id, min: String(min), max: String(max), oninput: () => { x[cle] = Number(i.value); v.textContent = dit(x[cle]); i.setAttribute('aria-valuetext', dit(x[cle])); maj(); } }); i.value = String(x[cle]); i.setAttribute('aria-valuetext', dit(x[cle])); return el('div', { class: 'glissiere' }, el('label', { for: id }, libelle), v, i); };
  const maj = () => {
    const P = x.points, k = M.surcoutAccepte(P, x.avance), perte = M.pointsPerdus(P, .1), s = M.simuler(x.essai, P), max = Math.max(...s.map(o => o.total)), b = M.bascules(x.essai);
    vider(phrase).append(el('p', { class: 'reponse' }, k === Infinity ? 'Avec si peu de points au prix, l’écart de prix ne compte presque plus.' : ['Pour ', el('strong', {}, unDixieme(x.avance) + (x.avance > 1 ? ' points' : ' point') + ' de mieux'), ', la collectivité accepte de payer jusqu’à ', el('strong', {}, pourcent(k * 100) + ' de plus'), a.montant > 0 ? ', soit ' + e(Math.round(k * base / 10) * 10) + ' sur cet achat.' : '.']),
      el('p', {}, 'Une offre 10 % plus chère perd ' + unDixieme(perte) + ' points. Il lui faut les regagner sur le reste, noté sur ' + (100 - P) + '.' + (P >= 70 ? ' À ce niveau, la qualité départage rarement les offres.' : P <= 25 ? ' À ce niveau, un prix élevé ne pénalise presque pas.' : '')));
    vider(table).append(...s.map(o => { const n = el('i', { class: 'n-prix' }), q = el('i', { class: 'reste-note' }); n.style.width = o.notePrix + '%'; q.style.width = o.noteReste + '%'; return el('div', { class: 'essai' }, el('span', {}, o.nom), el('span', { class: 'cumul', role: 'img', 'aria-label': o.nom + ' : ' + unDixieme(o.notePrix) + ' points de prix, ' + unDixieme(o.noteReste) + ' points pour le reste' }, n, q), el('strong', {}, unDixieme(o.total) + (max - o.total < .005 ? ' (en tête)' : ''))); }));
    vider(bande); if (b.length) { const l = el('div', { class: 'tranches', role: 'img', 'aria-label': b.map(t => 'Prix sur ' + t.de + ' à ' + t.a + ' points : ' + t.tete + ' en tête').join('. ') }); for (const t of b) { const n = el('span', { class: 't' + Math.max(0, x.essai.findIndex(o => o.nom === t.tete)) }, t.a - t.de >= 9 ? t.tete : ''); n.style.flexGrow = String(t.a - t.de + 1); l.append(n); } const c = el('b', { 'aria-hidden': 'true' }); c.style.left = P + '%'; l.append(c); bande.append(el('p', { class: 'etiquette' }, 'Qui passe en tête, selon les points donnés au prix'), l, el('p', { class: 'echelle' }, el('span', {}, '0 point au prix'), el('span', {}, '100 points'))); }
  };
  const cellule = (o, cle, nom, i, type) => el('td', {}, el('input', { type: type || 'text', inputmode: type ? 'numeric' : null, min: type ? '0' : null, max: cle === 'qualite' ? '100' : null, value: o[cle], 'aria-label': nom + ', offre ' + (i + 1), oninput: ev => { o[cle] = type ? Math.max(0, Math.min(cle === 'qualite' ? 100 : 1e9, Number(ev.target.value) || 0)) : ev.target.value; maj(); } }));
  mettre(m, el('h1', {}, 'Ce que valent les points'), el('p', { class: 'chapo' }, 'Les points décident du résultat, bien avant l’arrivée des offres. Les essayer ici évite les surprises. Ensuite, ils ne changent plus.'),
    glissiere('points', 5, 95, 'Points donnés au prix', v => v + ' sur 100'), glissiere('avance', 1, 30, 'Avance d’une offre sur tout le reste', v => v + (v > 1 ? ' points' : ' point')), phrase,
    el('h2', {}, 'Essayer avec trois offres inventées'), el('p', {}, 'Une moins chère et moyenne, une au milieu, une plus chère et très bonne. Changer les chiffres pour coller au marché attendu.'),
    el('div', { class: 'tableau quantites inventees' }, el('table', {}, el('thead', {}, el('tr', {}, ['Offre inventée', 'Prix hors taxes, en euros', 'Qualité du reste, sur 100'].map(t => el('th', { scope: 'col' }, t)))), el('tbody', {}, x.essai.map((o, i) => el('tr', {}, cellule(o, 'nom', 'Nom', i), cellule(o, 'prix', 'Prix', i, 'number'), cellule(o, 'qualite', 'Qualité', i, 'number')))))),
    el('div', { class: 'essais' }, el('p', { class: 'meta' }, el('i', { class: 'pastille n-prix' }), ' Prix ', el('i', { class: 'pastille reste-note' }), ' Tout le reste'), table), bande,
    el('p', { class: 'aide' }, 'Calcul : (prix le plus bas ÷ prix de l’offre) × points. C’est la formule que l’outil annonce. Une formule qui écrase les écarts de prix peut faire annuler le marché. ', refBouton('Conseil d’État, 3 novembre 2014, n° 373362')),
    el('p', { class: 'message' }, 'À faire avant de publier, jamais après l’ouverture des offres. Les points annoncés sont ceux qui s’appliquent. ', refBouton('R. 2152-11')),
    el('div', { class: 'actions' }, el('button', { type: 'button', class: 'bouton', onclick: () => { reporterPoints(x.points); allerA('preparer', 2); annoncer('Prix sur ' + x.points + ' points. Les autres critères sont ajustés : à relire.'); } }, 'Utiliser ces points dans l’achat')));
  maj(); textesDeLEtape(['L. 2152-7', 'R. 2152-7', 'R. 2152-11', 'L. 3']);
}
// Les autres critères gardent leurs proportions entre eux ; le dernier prend l'arrondi pour que le total fasse 100.
function reporterPoints(p) {
  const a = etat.achat; if (!Array.isArray(a.criteres) || !a.criteres.length) a.criteres = criteresParDefaut(a);
  const prix = a.criteres.find(c => c.prix), l = a.criteres.filter(c => !c.prix && c.nom), t = l.reduce((n, c) => n + (Number(c.points) || 0), 0); if (prix) prix.points = p; let reste = 100 - p;
  l.forEach((c, i) => { c.points = i === l.length - 1 ? reste : Math.min(reste, Math.max(1, Math.round((t ? (Number(c.points) || 0) / t : 1 / l.length) * (100 - p)))); reste -= c.points; }); etat.enregistre = false;
}

// ——— 3. Le coût complet ———
const TRAITS = [['#1f2268', ''], ['#8c1c3d', '9 5'], ['#0b6e69', '2 5'], ['#8a5a00', '14 4 2 4']];
function courbes(r) {
  const N = document.documentElement.namespaceURI.replace('1999/xhtml', '2000/svg'), s = (n, o, ...f) => { const k = document.createElementNS(N, n); for (const [c, v] of Object.entries(o)) k.setAttribute(c, v); k.append(...f); return k; };
  const L = 640, H = 300, g = 66, d = 16, h = 14, b = 34, n = r[0].annees, haut = Math.max(...r.flatMap(x => x.courbe)) || 1, bas = Math.min(0, ...r.flatMap(x => x.courbe)), px = t => g + (L - g - d) * t / n, py = v => h + (H - h - b) * (1 - (v - bas) / (haut - bas));
  const p10 = 10 ** Math.floor(Math.log10(haut) - 1), pas = [1, 2, 2.5, 5, 10, 20].map(k => k * p10).find(k => haut / k <= 5) || haut, traits = [];
  for (let v = 0; v <= haut; v += pas) traits.push(s('line', { x1: g, x2: L - d, y1: py(v), y2: py(v), class: 'grille' }), s('text', { x: g - 8, y: py(v) + 4, 'text-anchor': 'end' }, v >= 1000 ? (v / 1000).toLocaleString('fr-FR') + ' k€' : v + ' €'));
  const cadence = Math.ceil(n / 10); for (let t = 0; t <= n; t += cadence) traits.push(s('text', { x: px(t), y: H - 10, 'text-anchor': t === n ? 'end' : 'middle' }, t === 0 ? 'Achat' : 'An ' + t));
  return s('svg', { viewBox: `0 0 ${L} ${H}`, class: 'courbes', role: 'img', 'aria-label': 'Dépense cumulée au fil des ans : ' + r.map(x => x.nom + ', ' + AJ.trames.euros(x.total) + ' au bout de ' + n + ' ans').join(' ; ') }, ...traits, ...r.map((x, i) => s('path', { d: x.courbe.map((v, t) => (t ? 'L' : 'M') + px(t).toFixed(1) + ' ' + py(v).toFixed(1)).join(''), fill: 'none', stroke: TRAITS[i][0], 'stroke-width': '3', 'stroke-dasharray': TRAITS[i][1], 'stroke-linejoin': 'round' })));
}
function ecranCout(m) {
  const a = etat.achat, x = mieux(), M = AJ.mieux, e = v => AJ.trames.euros(Math.round(v)), r = x.reglage, zone = el('div', { 'aria-live': 'polite' }), revoir = () => { etat.enregistre = false; afficherEtape(false); };
  if (!x.options.length) x.options.push({ nom: 'Solution 1' }, { nom: 'Solution 2' });
  etat.docs = () => (a.coutComplet === 'oui' ? [M.cadreCout(a), M.noteCout(a, x.options, r)] : [M.noteCout(a, x.options, r)]);
  const maj = () => {
    vider(zone); const l = x.options.filter(o => o.nom && Number(o.achat) > 0); if (!(Number(r.annees) > 0) || l.length < 2) { zone.append(el('p', { class: 'info' }, 'Indiquer la durée d’usage et le prix d’au moins deux solutions.')); return; }
    const c = l.map(o => M.coutComplet(o, r)), bas = c.reduce((p, k) => (k.total < p.total ? k : p)), achatBas = c.reduce((p, k) => (k.achat < p.achat ? k : p)), t = bas === achatBas ? null : M.rattrapage(bas, achatBas);
    zone.append(el('p', { class: 'reponse' }, bas === achatBas ? [el('strong', {}, bas.nom), ' est la moins chère à l’achat, et aussi sur ' + c[0].annees + ' ans.'] : [el('strong', {}, bas.nom), ' coûte ' + e(bas.achat - achatBas.achat) + ' de plus à l’achat, mais ', el('strong', {}, e(achatBas.total - bas.total) + ' de moins'), ' sur ' + c[0].annees + ' ans.', t ? ' La différence est rattrapée la ' + (t.annee === 1 ? 'première' : t.annee + 'e') + ' année.' : '']),
      courbes(c), el('ul', { class: 'legende' }, c.map((k, i) => { const q = el('i'); q.style.borderTop = '3px ' + (TRAITS[i][1] ? 'dashed ' : 'solid ') + TRAITS[i][0]; return el('li', {}, q, k.nom); })),
      el('div', { class: 'tableau', tabindex: '0', role: 'region', 'aria-label': 'Tableau du coût complet' }, el('table', {}, el('thead', {}, el('tr', {}, ['Solution', 'Achat et pose', 'Usage', 'Fin de vie', 'Total', 'Par an'].map(k => el('th', { scope: 'col' }, k)))), el('tbody', {}, c.map(k => el('tr', {}, el('th', { scope: 'row' }, k.nom), ...[k.achat, k.usage, k.fin].map(v => el('td', {}, e(v))), el('td', {}, el('strong', {}, e(k.total))), el('td', {}, e(k.parAn))))))));
  };
  const carte = (o, i) => el('section', { class: 'carte' }, champ(o, 'nom', 'Nom de la solution', { exemple: AJ.exemples.OPTION.nom, apres: maj }), champ(o, 'achat', 'Achat et pose, hors taxes', { exemple: AJ.exemples.OPTION.achat, type: 'montant', apres: maj }), champ(o, 'energie', 'Énergie par an, en kWh', { exemple: AJ.exemples.OPTION.energie, type: 'number', apres: maj, aide: 'Facultatif. Sur la fiche technique ou l’étiquette énergie.' }), champ(o, 'entretien', 'Entretien et consommables par an', { exemple: AJ.exemples.OPTION.entretien, type: 'montant', apres: maj }), champ(o, 'fin', 'Reprise ou élimination à la fin', { exemple: AJ.exemples.OPTION.fin, type: 'number', apres: maj, aide: 'Avec un signe moins si la revente rapporte.' }), x.options.length > 2 ? el('button', { type: 'button', class: 'lien', onclick: () => { x.options.splice(i, 1); revoir(); } }, 'Retirer', el('span', { class: 'cache' }, ' ' + (o.nom || 'cette solution'))) : null);
  mettre(m, el('h1', {}, 'Le coût complet'), el('p', { class: 'chapo' }, 'Un prix bas peut cacher une facture d’énergie ou d’entretien. Comparer sur toute la durée d’usage change souvent la réponse.'),
    el('div', { class: 'duo' }, champ(r, 'annees', 'Durée d’usage, en années', { exemple: AJ.exemples.REGLAGE.annees, type: 'number', apres: maj }), champ(r, 'kwh', 'Prix du kWh, en euros', { exemple: AJ.exemples.REGLAGE.kwh, type: 'number', apres: maj, aide: 'Sur la dernière facture.' })), champ(r, 'hausse', 'Hausse des dépenses chaque année, en %', { exemple: AJ.exemples.REGLAGE.hausse, type: 'number', apres: maj, aide: 'Facultatif. L’outil n’en suppose aucune.' }),
    el('div', { class: 'colonnes solutions' }, x.options.map(carte)), x.options.length < 4 ? el('p', {}, el('button', { type: 'button', class: 'second', onclick: () => { x.options.push({ nom: 'Solution ' + (x.options.length + 1) }); revoir(); } }, 'Ajouter une solution')) : null, zone,
    el('h2', {}, 'S’en servir pour choisir une entreprise ?'), el('p', {}, 'C’est permis, si les données demandées et la méthode de calcul sont écrites dans le dossier dès le départ. ', refBouton('R. 2152-10'), ' ', refBouton('R. 2152-9')),
    boutonsRadio(a, 'coutComplet', 'Juger les offres sur le coût complet ?', [['non', 'Non, sur le prix'], ['oui', 'Oui, l’annoncer dans le dossier']], () => { if (a.coutComplet === 'oui') { a.coutAnnees = r.annees; a.coutKwh = r.kwh; } revoir(); }),
    a.coutComplet === 'oui' ? el('div', { class: 'duo' }, champ(a, 'coutAnnees', 'Durée annoncée, en années', { type: 'number', comble: 'durée d’usage retenue, en années' }), champ(a, 'coutKwh', 'Prix du kWh annoncé, en euros', { type: 'number', comble: 'prix du kWh retenu', aide: 'Zéro si l’achat ne consomme rien.' })) : null,
    el('h2', {}, 'Le document'), boutonsDocument());
  maj(); textesDeLEtape(['R. 2152-9', 'R. 2152-10', 'R. 2152-7', 'Cour administrative d’appel de Paris, 13 mai 2026, n° 25PA03468']);
}

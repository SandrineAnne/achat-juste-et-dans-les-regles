/* Achat juste — les achats de l'année : regrouper, comparer au seuil, voir les fins de contrat (RG-54, RG-55, RG-100). */
(function (racine) {
  'use strict';
  const nodeReq = typeof require === 'function' && typeof module !== 'undefined';
  const D = nodeReq ? require('./dates.js') : racine.AJ.dates, S = nodeReq ? require('./seuils.js') : racine.AJ.seuils, G = nodeReq ? require('./regles.js') : racine.AJ.regles;
  const NATURES = ['travaux', 'fournitures', 'services'], CLES = ['objet', 'nature', 'groupe', 'montant', 'date', 'entreprise', 'fin', 'avance', 'concurrence', 'categorie', 'reemploi', 'recycle'];
  const plie = t => String(t || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
  const arrondi = n => Math.round(n * 100) / 100;

  // Seules les clés connues sont reprises ; un fichier modifié à la main ne peut pas glisser autre chose.
  function propre(x) {
    const r = {}; for (const k of CLES) r[k] = String(x && x[k] != null ? x[k] : '').slice(0, 300);
    r.montant = Number(String(r.montant).replace(',', '.')) || 0; r.avance = Math.min(24, Math.max(0, Math.round(Number(r.avance) || 0)));
    if (!NATURES.includes(r.nature)) r.nature = ''; r.concurrence = r.concurrence === 'oui' ? 'oui' : ''; for (const k of ['reemploi', 'recycle']) r[k] = Math.max(0, Number(String(r[k]).replace(',', '.')) || 0); if (!/^(?:\d|1[0-6])$/.test(r.categorie)) r.categorie = ''; for (const k of ['date', 'fin']) if (!D.bonne(r[k])) r[k] = ''; return r;
  }
  /* Un groupe = une opération pour les travaux (R. 2121-5), un ensemble homogène pour le reste (R. 2121-6).
     Le classement revient à l'agent : l'outil additionne ce qui porte le même nom de groupe, et la même nature de seuil. */
  function groupes(achats, annee) {
    const m = new Map();
    for (const x of achats.filter(y => y.date.startsWith(String(annee)) && y.nature && y.montant > 0)) {
      const seuilDe = x.nature === 'travaux' ? 'travaux' : 'fournitures', nom = x.groupe.trim(), cle = seuilDe + '|' + (nom ? plie(nom) : 'seul|' + m.size + '|' + x.objet);
      if (!m.has(cle)) m.set(cle, { nom: nom || x.objet, sansGroupe: !nom, nature: seuilDe, achats: [], total: 0, derniere: '' });
      const g = m.get(cle); g.cle = nom ? cle : ''; g.achats.push(x); g.total = arrondi(g.total + x.montant); if (x.date > g.derniere) g.derniere = x.date;
    }
    /* R. 2121-5 : une opération de travaux se compte en entier, même étalée sur plusieurs années. L'outil additionne aussi les années d'avant qui portent le même nom de groupe ;
       c'est à l'agent de dire si c'est la même opération : les deux totaux restent visibles. */
    const avant = g => (g.nature === 'travaux' && g.cle ? arrondi(achats.reduce((t, y) => t + (y.nature === 'travaux' && y.montant > 0 && y.date && y.date.slice(0, 4) < String(annee) && 'travaux|' + plie(y.groupe.trim()) === g.cle ? y.montant : 0), 0)) : 0);
    return [...m.values()].map(g => {
      const a = avant(g), s0 = S.seuilDispense(g.nature, g.derniere); return { ...g, avant: a, operation: arrondi(g.total + a), operationDepasse: !!(a && s0 && g.total + a >= s0.montant) };
    }).map(g => {
      const s = S.seuilDispense(g.nature, g.derniere), reste = s ? arrondi(s.montant - g.total) : null;
      return { ...g, seuil: s ? s.montant : null, source: s ? s.source : '', reste, part: s ? g.total / s.montant * 100 : null, etat: !s ? 'inconnu' : g.total >= s.montant ? (g.achats.every(x => x.concurrence === 'oui') ? 'couvert' : 'depasse') : g.total >= s.montant * 0.8 ? 'proche' : 'sous' };
    }).sort((a, b) => (b.part || 0) - (a.part || 0) || b.total - a.total);
  }
  /* RG-100 : ce que le fichier de l'année sait déjà, pour remplir « Achats liés ». Travaux : l'opération entière, toutes années (R. 2121-5). Le reste : l'année de l'achat préparé (R. 2121-7).
     L'outil propose des totaux ; l'agent dit si c'est le même besoin. L'achat préparé, s'il est déjà dans la liste, ne se compte pas deux fois. */
  const sorteDe = n => (n === 'travaux' ? 'travaux' : 'fournitures'), cleDe = x => sorteDe(x.nature) + '|' + (x.groupe.trim() ? plie(x.groupe) : 'seul|' + plie(x.objet) + '|' + x.date + '|' + x.montant), singulier = m => plie(m).replace(/[sx]$/, '');
  function semblables(achats, a, suivi, mots) {
    if (!NATURES.includes(a.nature) || !D.bonne(a.date)) return [];
    const sorte = sorteDe(a.nature), annee = a.date.slice(0, 4), s = suivi || {}, cherches = (mots || []).map(singulier).filter(Boolean), m = new Map();
    const lui = x => plie(x.objet) === plie(a.objet) && (x.date + '|' + x.montant === a.ajoute || ([a.date, s.notification].includes(x.date) && [Number(a.montant), Number(s.montant)].includes(x.montant)));
    for (const x of achats) {
      const nom = x.groupe.trim(), an = x.date.slice(0, 4);
      if (!x.nature || sorteDe(x.nature) !== sorte || !(x.montant > 0) || !an || lui(x) || (an !== annee && !(sorte === 'travaux' && nom))) continue;
      const cle = cleDe(x); if (!m.has(cle)) m.set(cle, { cle, nom: nom || x.objet, sansGroupe: !nom, achats: [], total: 0, depuis: an, proche: false });
      const g = m.get(cle); g.achats.push(x); g.total = arrondi(g.total + x.montant); if (an < g.depuis) g.depuis = an;
      if (plie(nom + ' ' + x.objet).split(' ').some(t => cherches.includes(singulier(t)))) g.proche = true;
    }
    return [...m.values()].map(g => ({ ...g, depuis: g.depuis < annee ? g.depuis : '' })).sort((x, y) => y.proche - x.proche || y.total - x.total);
  }
  // Le nom du groupe choisi, pour ranger l'achat signé au même endroit. Un achat sans groupe n'en a pas.
  const nomGroupe = (achats, cle) => { const x = cle && achats.find(y => y.nature && y.groupe.trim() && cleDe(y) === cle); return x ? x.groupe.trim() : ''; };
  // « avance » : combien de mois avant la fin l'agent veut commencer à préparer la suite. Aucun texte ne le fixe.
  function fins(achats, aujourdhui) {
    return achats.filter(x => x.fin && x.fin >= D.plusMois(aujourdhui, -1)).map(x => { const preparer = x.avance ? D.plusMois(x.fin, -x.avance) : ''; return { ...x, preparer, jours: D.ecart(aujourdhui, x.fin), etat: x.fin < aujourdhui ? 'fini' : preparer && preparer <= aujourdhui ? 'maintenant' : 'plus-tard' }; }).sort((a, b) => a.fin.localeCompare(b.fin));
  }
  // R. 2196-1 : dès 40 000 €, ou dès 25 000 € pour un achat fait sans mise en concurrence.
  const aPublier = (achats, annee) => achats.filter(x => x.date.startsWith(String(annee)) && x.montant >= G.n(x.concurrence === 'oui' ? 'donnees' : 'donneesSansConcurrence'));

  // RG-55 : une cellule qui commence par un signe de calcul serait exécutée par un tableur.
  const cellule = x => { let t = String(x == null ? '' : x).replace(/\r?\n/g, ' '); if (/^[=+\-@\t\r]/.test(t)) t = "'" + t; return /[;"]/.test(t) ? '"' + t.replace(/"/g, '""') + '"' : t; };
  function csv(achats) {
    const fr = d => (d ? d.split('-').reverse().join('/') : ''), l = [['Date', 'Objet', 'Nature', 'Groupe', 'Montant HT', 'Entreprise', 'Fin du contrat', 'Mise en concurrence']].concat(achats.map(x => [fr(x.date), x.objet, x.nature, x.groupe, String(x.montant).replace('.', ','), x.entreprise, fr(x.fin), x.concurrence]));
    return '\ufeff' + l.map(r => r.map(cellule).join(';')).join('\r\n') + '\r\n';
  }
  function lire(texte) {
    let x; try { x = JSON.parse(texte); } catch (e) { return null; }
    if (!x || x.format !== 'achat-juste-annee' || !Array.isArray(x.achats)) return null;
    return { annee: /^\d{4}$/.test(String(x.annee)) ? String(x.annee) : '', acheteurId: String(x.acheteurId || '').slice(0, 20), achats: x.achats.slice(0, 2000).map(propre) };
  }
  const api = { NATURES, propre, groupes, semblables, nomGroupe, fins, aPublier, csv, lire };
  racine.AJ = Object.assign(racine.AJ || {}, { annee: api });
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);

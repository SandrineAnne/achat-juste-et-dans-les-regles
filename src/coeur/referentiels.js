/* Achat juste — qui achète, où, sous quel code, et ce que les autres ont déjà acheté (RG-27 à RG-38).
   Cœur pur : les données viennent de src/referentiels/referentiels.zip, construit par build/referentiels.py à partir de sources officielles.
   Une information absente de la source reste vide : l'outil la demande, il ne la devine pas. */
(function (racine) {
  'use strict';
  let lire = () => { throw new Error('référentiels non branchés'); };
  const memoire = {};
  const une = (nom, fabrique) => (memoire[nom] = memoire[nom] || fabrique());
  const lignes = nom => { const t = lire(nom); return t ? t.split('\n').map(l => l.split('\t')) : []; };
  const brancher = f => { lire = f; for (const k of Object.keys(memoire)) delete memoire[k]; };

  const plier = s => String(s || '').toLowerCase().replace(/œ/g, 'oe').replace(/æ/g, 'ae').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();

  // ——— Tables ———
  const T = {
    communes: () => une('communes', () => lignes('communes')), groupements: () => une('groupements', () => lignes('groupements')), services: () => une('services', () => lignes('services')),
    departements: () => une('departements', () => new Map(lignes('departements').map(l => [l[0], l]))), competences: () => une('competences', () => lignes('competences').map(l => l[0])),
    cpv: () => une('cpv', () => lignes('cpv')), index: () => une('index', () => lignes('index')),
    rangCommune: () => une('rangCommune', () => new Map(T.communes().map((c, i) => [c[0], i]))), rangGroupement: () => une('rangGroupement', () => new Map(T.groupements().map((g, i) => [g[0], i]))),
  };
  // Colonnes, dans l'ordre écrit par build/referentiels.py
  const C = { insee: 0, nom: 1, article: 2, cp: 3, siret: 4, pop: 5, lat: 6, lon: 7, voie: 8, cpMairie: 9, ville: 10, tel: 11, mail: 12, comptables: 13, sousPref: 14, ccas: 15, site: 16 };
  const G = { siren: 0, siret: 1, nom: 2, nature: 3, dep: 4, voie: 5, cp: 6, ville: 7, tel: 8, mail: 9, siege: 10, carte: 11, competences: 12, communes: 13, groupements: 14 };

  /* genre : le mot employé dans les documents. Hors commune et communauté, « la personne publique » reste exact pour tous les établissements. */
  const NATURES = { CC: ['Communauté de communes', 'communauté de communes'], CA: ['Communauté d’agglomération', 'communauté d’agglomération'], CU: ['Communauté urbaine', 'communauté urbaine'], METRO: ['Métropole', 'métropole'], MET69: ['Métropole', 'métropole'],
    SIVU: ['Syndicat à vocation unique', 'personne publique'], SIVOM: ['Syndicat à vocation multiple', 'personne publique'], SMF: ['Syndicat mixte fermé', 'personne publique'], SMO: ['Syndicat mixte ouvert', 'personne publique'], PETR: ['Pôle d’équilibre territorial et rural', 'personne publique'], POLEM: ['Pôle métropolitain', 'personne publique'], EPT: ['Établissement public territorial', 'personne publique'] };
  const ABREGES = [[/^CC (?=d|l|\p{Lu}|\d)/u, 'Communauté de communes '], [/^CA (?=d|l|\p{Lu}|\d)/u, 'Communauté d’agglomération '], [/^CU (?=d|l|\p{Lu}|\d)/u, 'Communauté urbaine '], [/^SI /, 'Syndicat intercommunal '], [/^SM /, 'Syndicat mixte ']];
  const nomGroupement = g => ABREGES.reduce((n, [re, x]) => n.replace(re, x), g[G.nom]).replace(/'/g, '’');
  // Article officiel du nom (« type de nom en clair » de l'Insee) : 0 de, 1 d', 2 du, 3 de la, 4 des, 5 de l'…
  function nomCommune(c) {
    const n = c[C.nom].replace(/'/g, '’'), t = c[C.article];
    const sans = n.replace(/^(Le|La|Les|Aux|Las|Los) |^L’/, '');
    return 'Commune ' + ({ 1: 'd’' + n, 2: 'du ' + sans, 3: 'de La ' + sans, 4: 'des ' + sans, 5: 'de L’' + sans }[t] || 'de ' + n);
  }

  const service = i => { const s = i === '' || i == null ? null : T.services()[Number(i)]; return s ? { nom: s[0], voie: s[1], cp: s[2], ville: s[3], tel: s[4], mail: s[5] } : null; };
  const joindre = (voie, cp, ville) => [voie, [cp, ville].filter(Boolean).join(' ')].filter(Boolean).join(', ').replace(/'/g, '’');
  function rattachements(dep, communeSiege) {
    const d = T.departements().get(dep), c = communeSiege;
    if (!d) return {};
    return { departement: d[1], tribunal: 'Tribunal administratif ' + (/^[AEIOUÉÈÊÎ]/.test(d[2]) ? 'd’' : 'de ') + d[2], serviceTribunal: service(d[3]), prefecture: service((c && c[C.sousPref]) || d[4]), patrimoine: service(d[5]), comptables: c && c[C.comptables] ? c[C.comptables].split(',').map(service) : [] };
  }
  /* RG-27 : « c45234 » pour une commune (code Insee), « g244500427 » pour un groupement (SIREN), « a45234 » pour le CCAS d'une commune. */
  function acheteur(id) {
    const type = String(id || '')[0], cle = String(id || '').slice(1);
    if (type === 'g') {
      const i = T.rangGroupement().get(cle); if (i == null) return null;
      const g = T.groupements()[i], c = g[G.siege] === '' ? null : T.communes()[Number(g[G.siege])];
      return { id, type: 'groupement', rang: 'g' + i, nature: g[G.nature], natureNom: (NATURES[g[G.nature]] || ['Groupement'])[0], genre: (NATURES[g[G.nature]] || ['', 'personne publique'])[1], nom: nomGroupement(g), court: g[G.nom], siren: g[G.siren], siret: g[G.siret], voie: g[G.voie], adresse: joindre(g[G.voie], g[G.cp], g[G.ville]), tel: g[G.tel], mail: g[G.mail], insee: '', dep: g[G.dep], lat: c ? Number(c[C.lat]) : null, lon: c ? Number(c[C.lon]) : null, membres: decoder(g[G.communes]).length, population: null, ...rattachements(g[G.dep], c) };
    }
    const i = T.rangCommune().get(cle); if (i == null || !'ca'.includes(type)) return null;
    const c = T.communes()[i], dep = /^97/.test(cle) ? cle.slice(0, 3) : cle.slice(0, 2), cp = c[C.cpMairie] || c[C.cp].split(' ')[0], commun = { insee: cle, dep, cp, lat: Number(c[C.lat]), lon: Number(c[C.lon]), population: Number(c[C.pop]), commune: c[C.nom], ...rattachements(dep, c) };
    if (type === 'a') return { id, type: 'ccas', rang: '', nature: 'CCAS', natureNom: 'Centre communal d’action sociale', genre: 'personne publique', nom: 'Centre communal d’action sociale ' + nomCommune(c).slice(8), court: 'CCAS ' + c[C.nom], siren: c[C.ccas].slice(0, 9), siret: c[C.ccas], voie: '', adresse: '', tel: '', mail: '', ...commun };
    return { id, type: 'commune', rang: String(i), nature: 'COM', natureNom: 'Commune', genre: 'commune', nom: nomCommune(c), court: c[C.nom], siren: c[C.siret].slice(0, 9), siret: c[C.siret], voie: c[C.voie], adresse: joindre(c[C.voie], c[C.voie] ? cp : '', c[C.voie] ? c[C.ville] || c[C.nom] : ''), tel: c[C.tel], mail: c[C.mail], ccas: c[C.ccas] ? 'a' + cle : '', ...commun };
  }
  const parRang = r => { if (r[0] === 'g') { const g = T.groupements()[Number(r.slice(1))]; return g ? acheteur('g' + g[0]) : null; } const c = T.communes()[Number(r)]; return c ? acheteur('c' + c[0]) : null; };
  // Listes de communes écrites en écarts successifs.
  const decoder = t => { let n = 0; return t ? t.split(',').map(x => (n += Number(x))) : []; };

  // ——— Recherche d'un acheteur : nom, ancien nom, code postal ———
  const repertoire = () => une('repertoire', () => {
    const r = T.communes().map((c, i) => ({ plie: plier(c[C.nom]), cp: c[C.cp], poids: Number(c[C.pop]), i, type: 'c' }));
    for (const [n, insee] of lignes('anciens')) { const i = T.rangCommune().get(insee); if (i != null) r.push({ plie: plier(n), cp: '', poids: 0, i, type: 'c', ancien: n }); }
    T.groupements().forEach((g, i) => { const nature = (NATURES[g[G.nature]] || [''])[0]; r.push({ plie: plier(g[G.nom] + ' ' + nomGroupement(g) + ' ' + nature), debut: plier(g[G.nom]), cp: g[G.cp], poids: g[G.communes].length, i, type: 'g' }); });
    return r;
  });
  const VIDES = new Set('de du des d la le les l a au aux en et sur sous pour par un une avec dans commune mairie ville'.split(' '));
  function chercherAcheteur(saisie, { communesSeules = false, max = 8 } = {}) {
    const q = plier(saisie); if (q.length < 2) return [];
    const chiffres = /^\d+$/.test(q.replace(/ /g, '')) ? q.replace(/ /g, '') : '', mots = q.split(' ').map(m => (m === 'st' ? 'saint' : m === 'ste' ? 'sainte' : m)), entier = mots.join(' '), utiles = mots.filter(m => !VIDES.has(m)), cherche = utiles.length ? utiles : mots;
    const r = [];
    for (const x of repertoire()) {
      if (communesSeules && x.type !== 'c') continue;
      let note = 0;
      if (chiffres) { if (x.cp && x.cp.split(' ').some(c => c.startsWith(chiffres))) note = 50; } else if (x.plie === entier || x.debut === entier) note = 100;
      else if (x.plie.startsWith(entier) || (x.debut || '').startsWith(entier)) note = 80;
      else { const m = ' ' + x.plie; if (cherche.every(w => m.includes(' ' + w))) note = 60; }
      if (note) r.push([note - (x.ancien ? 5 : 0) - (x.type === 'g' && !/^(cc|ca|cu|si|sm|syndicat|communaute|metropole|petr|pole|s)/.test(q) ? 10 : 0), x]);
    }
    r.sort((a, b) => b[0] - a[0] || b[1].poids - a[1].poids);
    const vus = new Set(), sortie = [];
    for (const [, x] of r) {
      const id = x.type === 'c' ? 'c' + T.communes()[x.i][0] : 'g' + T.groupements()[x.i][0]; if (vus.has(id)) continue; vus.add(id);
      const a = acheteur(id); sortie.push({ id, nom: a.court.replace(/'/g, '’'), detail: x.type === 'c' ? (x.ancien ? 'comprend ' + x.ancien.replace(/'/g, '’') + ', ' : '') + (T.communes()[x.i][C.cp].split(' ')[0] || '') + ' ' + a.departement : a.natureNom + ', ' + a.departement });
      if (sortie.length >= max) break;
    }
    return sortie;
  }
  // RG-07 : noms des communes desservies par un code postal, pour les retrouver dans une offre à masquer.
  const parCP = () => une('parCP', () => { const m = new Map(); for (const c of T.communes()) for (const cp of c[C.cp].split(' ')) if (cp) m.set(cp, (m.get(cp) || []).concat(c[C.nom])); return m; });
  const communesDuCP = cp => parCP().get(cp) || [];

  // ——— RG-28 : qui exerce la compétence ? ———
  // Le nom exact de chaque compétence vient de la Base nationale sur l'intercommunalité ; ce tableau dit seulement laquelle regarder.
  const A_REGARDER = {
    batiment: [/^Construction, entretien et fonctionnement d'équipements de l'enseignement/, /^Construction, aménagement, entretien et fonctionnement d'équipements culturels et sportifs/, /^Entretien des bâtiments et espaces publics/],
    voirie: [/voirie communale/, /^Eclairage public/, /^Eau \(production/, /^Assainissement collectif/, /^Gestion des eaux pluviales urbaines/, /^Signalisation, abris/, /^Mise en place d'itinéraires cyclables/],
    espacesverts: [/^Entretien des bâtiments et espaces publics/, /^Gestion des sentiers/, /^Création, gestion, extension et translation des cimetières/, /^Gestion forestière/],
    menage: [/^Entretien des bâtiments et espaces publics/, /^Service des écoles/], cantine: [/^Restauration scolaire/, /^Service des écoles/], fournitures: [/^Service des écoles/],
    etude: [/^Etudes et programmation/, /^Plan local d'urbanisme/, /^Schéma de cohérence territoriale/, /^Opération programmée/], autre: [],
  };
  const appartenances = () => une('appartenances', () => { const m = new Map(), n = new Map(); T.groupements().forEach((g, i) => { for (const c of decoder(g[G.communes])) m.set(c, (m.get(c) || []).concat(i)); for (const x of g[G.groupements] ? g[G.groupements].split(',') : []) n.set(Number(x), (n.get(Number(x)) || []).concat(i)); }); return { m, n }; });
  function groupementsDe(insee) {
    const i = T.rangCommune().get(insee); if (i == null) return [];
    const { m, n } = appartenances(), directs = m.get(i) || [], r = directs.map(k => ({ k, par: null }));
    for (const k of directs) for (const j of n.get(k) || []) if (!r.some(x => x.k === j)) r.push({ k: j, par: k });
    return r.map(({ k, par }) => { const g = T.groupements()[k]; return { id: 'g' + g[0], nom: nomGroupement(g), carte: g[G.carte] === '1', par: par == null ? '' : nomGroupement(T.groupements()[par]), competences: g[G.competences] ? g[G.competences].split(',').map(x => ({ i: parseInt(x, 10), nom: T.competences()[parseInt(x, 10)], interet: x.endsWith('i'), delegue: x.endsWith('d') })) : [] }; });
  }
  function competencesConfiees(insee, famille) {
    const motifs = A_REGARDER[famille] || [], r = [];
    if (!motifs.length) return r;
    for (const g of groupementsDe(insee)) for (const c of g.competences) if (motifs.some(m => m.test(c.nom))) r.push({ groupement: g, competence: c });
    return r;
  }

  // ——— RG-35 : monuments historiques et sites patrimoniaux remarquables ———
  const colonnes = nom => une(nom, () => lire(nom).split('\u001e').map(x => x.split('\n')));
  function patrimoine(insee) {
    const i = T.rangCommune().get(insee); if (i == null) return null;
    const [qui, nom, adresse, protection, ref] = colonnes('monuments'), cle = String(i), monuments = [];
    for (let k = qui.indexOf(cle); k >= 0 && qui[k] === cle; k++) monuments.push({ nom: nom[k].replace(/'/g, '’'), adresse: adresse[k].replace(/'/g, '’'), classe: protection[k].includes('C'), inscrit: protection[k].includes('I'), ref: ref[k] });
    return { commune: T.communes()[i][C.nom], site: T.communes()[i][C.site] === '1', monuments };
  }
  // ——— RG-37 : vacances des élèves, dans l'académie du lieu ———
  function vacances(insee, depuis, max = 6) {
    const dep = /^97/.test(insee) ? insee.slice(0, 3) : insee.slice(0, 2), d = T.departements().get(dep); if (!d) return { academie: '', connuAu: '', liste: [] };
    const siennes = lignes('vacances').filter(l => l[0] === d[6]); // connuAu : dernière date publiée pour cette académie (elles ne s'arrêtent pas toutes au même jour)
    return { academie: d[6], connuAu: siennes.reduce((m, l) => l[3] > m ? l[3] : m, ''), liste: siennes.filter(l => l[3] > depuis).slice(0, max).map(l => ({ nom: l[1].replace(/'/g, '’'), debut: l[2], fin: l[3] })) };
  }

  // ——— RG-30 : codes européens et index de prix ———
  // Mots courants des communes et mots des nomenclatures : une aide à la recherche, rien de plus.
  const VOISINS = [['toit', 'toiture', 'couverture', 'tuile', 'ardoise'], ['ecole', 'scolaire', 'enseignement'], ['cantine', 'restauration scolaire', 'repas', 'restaurant scolaire'], ['route', 'rue', 'voirie', 'chaussee', 'enrobe'], ['menage', 'nettoyage', 'entretien des locaux'], ['tonte', 'espaces verts', 'gazon'], ['chaudiere', 'chauffage', 'chaufferie'], ['fenetre', 'menuiserie'], ['mairie', 'hotel de ville'], ['fetes', 'polyvalente', 'foyer rural'], ['luminaire', 'eclairage'], ['photocopieur', 'copieur', 'reprographie'], ['ordinateur', 'informatique', 'materiel informatique'], ['jeux', 'aire de jeux'], ['camion', 'vehicule', 'utilitaire'], ['egout', 'assainissement', 'eaux usees'], ['clim', 'climatisation'], ['bus', 'transport scolaire', 'transports scolaires'], ['arbre', 'elagage'], ['assurances', 'assurance']];
  const racineDe = m => (m.length > 3 ? m.replace(/(?<=[a-z]{3})[sx]$/, '') : m);
  const variantes = m => { const r = racineDe(m), v = VOISINS.find(l => l.some(x => racineDe(x) === r)); return v ? [...new Set([r, ...v.map(racineDe)])] : [r]; };
  // Un mot se retrouve entier, au singulier ou au pluriel : « repas » ne doit pas trouver « réparation ». « debut » accepte un mot en cours de frappe.
  const motif = (liste, debut) => new RegExp(' (?:' + liste.join('|') + ')' + (debut ? '' : '[a-z]{0,2} '));
  const motsDe = (texte, retirer = VIDES) => [...new Set(plier(texte).split(' ').filter(m => m.length > 1 && !retirer.has(m)))];
  const cpvPlies = () => une('cpvPlies', () => T.cpv().map(([, l]) => ' ' + plier(l) + ' '));
  const cleCPV = code => { const k = String(code || '').slice(0, 8), l = T.cpv(); let a = 0, b = l.length - 1; while (a <= b) { const m = (a + b) >> 1, x = l[m][0].slice(0, 8); if (x === k) return l[m]; if (x < k) a = m + 1; else b = m - 1; } return null; };
  const libelleCPV = code => { const x = cleCPV(code); return x ? x[1] : ''; };
  const TROP_LARGES = new Set('travaux refection renovation rehabilitation remplacement realisation achat service services marche lot mise place nouveau nouvelle creation amenagement installation pose acquisition location contrat prestation prestations'.split(' '));
  // Le premier chiffre du code dit la nature : 45 pour les travaux, 50 et plus pour les services, le reste pour les fournitures.
  const natureCPV = code => { const d = Number(code.slice(0, 2)); return d === 45 ? 'travaux' : d >= 50 ? 'services' : 'fournitures'; };
  function chercherCPV(saisie, { nature = '', max = 8, frappe = false } = {}) {
    const c = String(saisie).replace(/[^\d]/g, '');
    if (c.length >= 2 && /^[\d\s-]+$/.test(saisie)) return T.cpv().filter(l => l[0].replace('-', '').startsWith(c)).slice(0, max).map(([code, nom]) => ({ code, nom }));
    let mots = motsDe(saisie); const precis = mots.filter(m => !TROP_LARGES.has(m)); if (precis.length) mots = precis;
    if (!mots.length) return [];
    const v = mots.map((m, k) => { const l = variantes(m), fin = frappe && k === mots.length - 1; return { propre: motif([racineDe(m)], fin), large: motif(l, fin), tete: new RegExp('^ (?:(?:travaux|services|realisation|reparation|entretien) (?:de |d )?)*(?:' + l.join('|') + ')') }; }), r = [];
    cpvPlies().forEach((t, i) => {
      let note = 0, n = 0; v.forEach((x, k) => { if (!x.large.test(t)) return; n++; note += (x.propre.test(t) ? 3 : 2) + (k === 0 ? 2 : 0) + (x.tete.test(t) ? 2 : 0); });
      if (!n) return; const [code, nom] = T.cpv()[i]; if (nature && natureCPV(code) !== nature) return;
      r.push([note * 10 + n * 5 - code.slice(0, 8).replace(/0+$/, '').length - t.length / 30, { code, nom }]);
    });
    return r.sort((a, b) => b[0] - a[0]).slice(0, max).map(x => x[1]);
  }
  function chercherIndex(saisie, max = 8) {
    const mots = motsDe(saisie).filter(m => !TROP_LARGES.has(m)).map((m, i, l) => motif(variantes(m), i === l.length - 1)), tous = T.index().map(([code, nom, id]) => ({ code, nom, id }));
    if (!mots.length) return tous.slice(0, max);
    return tous.map(x => { const t = ' ' + plier(x.code + ' ' + x.nom) + ' '; return [mots.filter(re => re.test(t)).length, x]; }).filter(x => x[0]).sort((a, b) => b[0] - a[0]).slice(0, max).map(x => x[1]);
  }

  // ——— RG-31 : achats déjà publiés par d'autres collectivités ———
  const marches = () => une('marches', () => { const [cpv, qui, montant, date, offres, procedure, objet] = lire('marches').split('\u001e').map(x => x.split('\n')); return { cpv, qui, montant, date, offres, procedure, objet, n: cpv.length }; });
  const marchesPlies = () => une('marchesPlies', () => marches().objet.map(o => ' ' + plier(o) + ' '));
  const jour = d => '20' + d.slice(0, 2) + '-' + d.slice(2, 4) + '-' + d.slice(4, 6);
  const distance = (a, b) => { if (a.lat == null || b.lat == null) return null; const r = Math.PI / 180, x = (b.lon - a.lon) * r * Math.cos((a.lat + b.lat) / 2 * r), y = (b.lat - a.lat) * r; return Math.round(6371 * Math.hypot(x, y)); };
  const fiche = i => { const m = marches(); return { i, cpv: m.cpv[i], montant: Number(m.montant[i]), date: jour(m.date[i]), offres: m.offres[i] ? Number(m.offres[i]) : null, procedure: m.procedure[i], objet: m.objet[i], qui: m.qui[i] }; };
  const quantile = (l, q) => { const p = (l.length - 1) * q, a = Math.floor(p); return l[a] + (l[Math.min(a + 1, l.length - 1)] - l[a]) * (p - a); };
  /* Ressemblance entre deux achats, de 0 à 1 : mots de l'objet (60 %), code d'achat (25 %), taille de la collectivité (15 %).
     Un critère inconnu ne compte pas. Le montant est écarté exprès : trier par prix voisin ferait confirmer à l'estimation ce qu'elle suppose déjà. */
  const POIDS = { mots: 0.6, code: 0.25, taille: 0.15 };
  function ressemblance({ objet, cpv, acheteur: a }, textes, codes, qui) {
    const code = String(cpv || '').slice(0, 8), mots = motsDe(objet).slice(0, 12).map(m => { const large = motif(variantes(m)), n = textes.reduce((k, t) => k + large.test(t), 0); return { propre: motif([racineDe(m)]), large, poids: Math.log(1 + textes.length / (1 + n)) }; });
    const total = mots.reduce((s, m) => s + m.poids, 0) || 1, taille = q => (q[0] === 'g' ? null : Number(T.communes()[Number(q)][C.pop]));
    return i => {
      const t = textes[i]; let vu = 0, trouves = 0; for (const m of mots) if (m.propre.test(t)) { vu += m.poids; trouves++; } else if (m.large.test(t)) { vu += m.poids * 0.85; trouves++; }
      // Un objet bref et précis ressemble plus qu'un long intitulé où les mêmes mots sont noyés.
      const longueur = Math.max(1, t.trim().split(' ').filter(m => m.length > 1 && !VIDES.has(m) && !/^\d+$/.test(m)).length), parts = [[POIDS.mots, 0.7 * vu / total + 0.3 * Math.min(1, trouves / longueur)]], raisons = [];
      if (code && codes[i]) { let n = 0; while (n < 8 && codes[i][n] === code[n]) n++; parts.push([POIDS.code, n >= 5 ? 1 : n === 4 ? 0.8 : n === 3 ? 0.45 : n === 2 ? 0.15 : 0]); if (n >= 4) raisons.push(n === 8 ? 'même code d’achat' : 'même famille d’achat'); }
      if (a && a.type) { const p = taille(qui[i]); if (p != null && a.population) { const e = Math.abs(Math.log10(Math.max(p, 1) / Math.max(a.population, 1))); parts.push([POIDS.taille, Math.max(0, 1 - e / 1.5)]); if (e <= 0.18) raisons.push('commune de taille voisine'); } else parts.push([POIDS.taille, (p == null) === (a.type === 'groupement') ? 0.7 : 0.2]); }
      return { note: parts.reduce((s, [w, x]) => s + w * x, 0) / parts.reduce((s, [w]) => s + w, 0), raisons };
    };
  }
  /* Tous les mots cherchés doivent se retrouver dans l'objet publié. tri : « besoin » (les plus ressemblants, partout en France) ou « distance ». */
  function comparables({ mots, objet, cpv, acheteur: a, max = 12, tri = 'besoin' }) {
    const v = motsDe(mots).filter(m => !TROP_LARGES.has(m)).map(m => motif(variantes(m))); if (!v.length) return { total: 0, liste: [], stats: null };
    const m = marches(), t = marchesPlies(), division = String(cpv || '').slice(0, 4), r = [];
    for (let i = 0; i < m.n; i++) { const x = t[i]; if (v.every(re => re.test(x))) r.push(i); }
    const montants = r.map(i => Number(m.montant[i])).sort((x, y) => x - y), nombres = r.map(i => Number(m.offres[i])).filter(Boolean).sort((x, y) => x - y);
    const ici = a && a.lat != null ? a : null, loin = new Map();
    const km = q => { if (!loin.has(q)) { const b = q[0] === 'g' ? T.groupements()[Number(q.slice(1))] : T.communes()[Number(q)], c = q[0] === 'g' ? (b[G.siege] === '' ? null : T.communes()[Number(b[G.siege])]) : b; loin.set(q, ici && c ? distance(ici, { lat: Number(c[C.lat]), lon: Number(c[C.lon]) }) : null); } return loin.get(q); };
    const proche = ressemblance({ objet: objet || mots, cpv, acheteur: a }, t, m.cpv, m.qui), notes = new Map(r.map(i => [i, proche(i)]));
    const parDistance = (x, y) => (x[1] == null) - (y[1] == null) || (x[1] || 0) + x[2] * 40 - (y[1] || 0) - y[2] * 40 || m.date[y[0]].localeCompare(m.date[x[0]]);
    const tries = r.map(i => [i, km(m.qui[i]), division && m.cpv[i].startsWith(division) ? 0 : 1]).sort((x, y) => (tri === 'distance' ? 0 : notes.get(y[0]).note - notes.get(x[0]).note) || parDistance(x, y));
    return { total: r.length, stats: montants.length >= 5 ? { bas: quantile(montants, 0.25), milieu: quantile(montants, 0.5), haut: quantile(montants, 0.75), offres: nombres.length >= 5 ? quantile(nombres, 0.5) : null } : null, liste: regrouper(tries, max, m, t).map(({ i, km: d, autres }) => ({ ...fiche(i), km: d, autres, raisons: notes.get(i).raisons, acheteur: parRang(m.qui[i]) })) };
  }
  // Plusieurs lots du même objet tiennent sur une ligne, et un acheteur n'occupe pas plus de deux lignes : on montre des collectivités différentes.
  function regrouper(tries, max, m, t) {
    const vus = new Map(), parAcheteur = new Map(), publies = new Set(), r = [];
    for (const [i, d] of tries) {
      const cle = m.qui[i] + t[i], deja = vus.get(cle); if (deja) { deja.autres++; continue; }
      // Le même achat est parfois publié deux fois, avec un intitulé un peu différent.
      const double = m.qui[i] + '/' + m.montant[i] + '/' + m.date[i]; if (publies.has(double)) continue; publies.add(double);
      const n = parAcheteur.get(m.qui[i]) || 0; if (n >= 2 || r.length >= max) continue;
      const x = { i, km: d, autres: 0 }; vus.set(cle, x); parAcheteur.set(m.qui[i], n + 1); r.push(x);
    }
    return r;
  }
  // RG-32 : achats semblables du même acheteur, à additionner avant de comparer au seuil.
  function dejaAchetes(a, cpv, depuis) {
    const m = marches(), division = String(cpv || '').slice(0, 4), r = []; if (!a || !a.rang || division.length < 4) return r;
    for (let i = 0; i < m.n; i++) if (m.qui[i] === a.rang && m.cpv[i].startsWith(division) && jour(m.date[i]) >= depuis) r.push(fiche(i));
    return r.sort((x, y) => y.date.localeCompare(x.date));
  }

  // RG-54 : tous les achats publiés par cet acheteur, pour remplir la liste de l'année sans recopier.
  function achatsDe(a, depuis) { const m = marches(), r = []; if (!a || !a.rang) return r; for (let i = 0; i < m.n; i++) if (m.qui[i] === a.rang && jour(m.date[i]) >= depuis) r.push(fiche(i)); return r.sort((x, y) => y.date.localeCompare(x.date)); }

  // ——— RG-38 : avis de procédure adaptée publiés au BOAMP ———
  const avisPlies = () => une('avisPlies', () => colonnes('avis')[8].map(o => ' ' + plier(o) + ' '));
  const PRIX = /^(?:le |les )?(?:crit[eè]re )?(?:prix|co[uû]t|montant|tarif|offre de prix|valeur financi|valeur [ée]conomique)/i;
  function avisSemblables({ mots, objet: cherche, cpv, acheteur: a, max = 5, tri = 'besoin' }) {
    const v = motsDe(mots).filter(m => !TROP_LARGES.has(m)).map(m => motif(variantes(m))), vide = { total: 0, avecCriteres: 0, prix: null, delai: null, liste: [] }; if (!v.length) return vide;
    const [id, qui, date, delai, code, nature, lots, criteres, objet] = colonnes('avis'), t = avisPlies(), division = String(cpv || '').slice(0, 4), r = [];
    for (let i = 0; i < id.length; i++) if (v.every(re => re.test(t[i]))) r.push(i);
    if (!r.length) return vide;
    const lire = i => criteres[i].split('|').filter(Boolean).map(x => { const [nom, points] = x.split('~'); return { nom: nom.replace(/'/g, '’'), points: Number(points), prix: PRIX.test(nom) }; });
    const poids = r.map(i => lire(i).filter(c => c.prix)).filter(l => l.length === 1).map(l => l[0].points).sort((x, y) => x - y), jours = r.map(i => Number(delai[i])).filter(Boolean).sort((x, y) => x - y);
    const ici = a && a.lat != null ? a : null, km = q => { const b = q[0] === 'g' ? T.groupements()[Number(q.slice(1))] : null, c = b ? (b[G.siege] === '' ? null : T.communes()[Number(b[G.siege])]) : T.communes()[Number(q)]; return ici && c ? distance(ici, { lat: Number(c[C.lat]), lon: Number(c[C.lon]) }) : null; };
    const proche = ressemblance({ objet: cherche || mots, cpv, acheteur: a }, t, code, qui), notes = new Map(r.map(i => [i, proche(i)]));
    // D'abord ceux qui montrent leurs critères, puis les plus ressemblants ou les plus proches.
    const tries = r.map(i => [i, km(qui[i]), criteres[i] ? 0 : 1, division && code[i].startsWith(division) ? 0 : 1]).sort((x, y) => x[2] - y[2] || (tri === 'distance' ? 0 : notes.get(y[0]).note - notes.get(x[0]).note) || (x[1] == null) - (y[1] == null) || (x[1] || 0) + x[3] * 40 - (y[1] || 0) - y[3] * 40 || date[y[0]].localeCompare(date[x[0]]));
    const vus = new Set(), liste = []; for (const [i, d] of tries) { if (vus.has(qui[i])) continue; vus.add(qui[i]); liste.push({ id: id[i], acheteur: parRang(qui[i]), km: d, date: jour(date[i]), delai: Number(delai[i]) || null, lots: Number(lots[i]) || null, nature: nature[i], criteres: lire(i), raisons: notes.get(i).raisons, objet: objet[i].replace(/'/g, '’') }); if (liste.length >= max) break; }
    return { total: r.length, avecCriteres: r.filter(i => criteres[i]).length, prix: poids.length >= 5 ? { nombre: poids.length, bas: quantile(poids, 0.25), milieu: quantile(poids, 0.5), haut: quantile(poids, 0.75) } : null, delai: jours.length >= 5 ? { nombre: jours.length, bas: quantile(jours, 0.25), milieu: quantile(jours, 0.5), haut: quantile(jours, 0.75) } : null, liste };
  }

  // ——— RG-87 : les comptes publiés de l'acheteur, budget principal ———
  const rangsComptes = () => une('rangsComptes', () => new Map(colonnes('comptes')[0].map((q, i) => [q, i])));
  function comptes(id) {
    if (!id) return null; const type = String(id || '')[0], cle = String(id || '').slice(1), n = type === 'g' ? T.rangGroupement().get(cle) : T.rangCommune().get(cle);
    const i = n == null || !'cga'.includes(type) ? null : rangsComptes().get((type === 'c' ? '' : type) + n); if (i == null) return null;
    const l = colonnes('comptes').map(c => (c[i] === '' ? null : Number(c[i])));
    return { recettes: l[1], epargnes: [l[2], l[3], l[4]], epargne: l[4], rembourse: l[5], dette: l[6], reserves: l[7], equipement: l[8], annees: l[9] };
  }
  /* Population pour le seuil de l'étude d'impact : celle de la commune, ou la somme des communes d'un groupement de communes.
     Pour un syndicat mixte, le texte renvoie au membre le plus peuplé ; la métropole de Lyon a son propre seuil : l'outil ne tranche pas. */
  function populationDe(id) {
    if (!id) return null; const a = acheteur(id); if (!a) return null; if (a.type === 'commune') return a.population;
    if (!['CC', 'CA', 'CU', 'METRO', 'SIVU', 'SIVOM'].includes(a.nature)) return null;
    const g = T.groupements()[T.rangGroupement().get(String(id).slice(1))]; return decoder(g[G.communes]).reduce((s, i) => s + Number(T.communes()[i][C.pop]), 0) || null;
  }

  const luhn = n => /^\d+$/.test(n) && [...n].reverse().reduce((s, c, i) => { const x = Number(c) * (i % 2 ? 2 : 1); return s + (x > 9 ? x - 9 : x); }, 0) % 10 === 0;
  // La Poste (SIREN 356 000 000) suit une règle propre : la somme des chiffres est un multiple de 5.
  const siretValide = s => { const n = String(s || '').replace(/\D/g, ''); return n.length === 14 && (luhn(n) || (n.startsWith('356000000') && [...n].reduce((t, c) => t + Number(c), 0) % 5 === 0)); };
  const ecrireSiret = s => String(s || '').replace(/\D/g, '').replace(/^(\d{3})(\d{3})(\d{3})(\d{5})$/, '$1 $2 $3 $4');

  const api = { brancher, plier, acheteur, chercherAcheteur, communesDuCP, groupementsDe, competencesConfiees, A_REGARDER, chercherCPV, natureCPV, libelleCPV, cleCPV, chercherIndex, comparables, dejaAchetes, achatsDe, patrimoine, vacances, comptes, populationDe, avisSemblables, motsDe, TROP_LARGES, siretValide, ecrireSiret, distance, nombreMarches: () => marches().n, preparerMarches: () => { marchesPlies(); }, tables: T };
  racine.AJ = Object.assign(racine.AJ || {}, { ref: api });
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);

/* Achat juste — lecture des offres sur le poste : ZIP, PDF, Word, texte (RG-12, RG-13). Les fichiers ne sont jamais modifiés. */
'use strict';
const LIMITES = { fichier: 80e6, total: 400e6, fichiers: 400, pages: 600 };
const extension = nom => (/\.([a-z0-9]+)$/i.exec(nom) || ['', ''])[1].toLowerCase();

async function lirePdf(octets) {
  const tache = BIB.pdfjs.getDocument({ data: octets, isEvalSupported: false, useSystemFonts: false, disableFontFace: true, enableXfa: false, verbosity: 0, stopAtErrors: false });
  const pdf = await tache.promise, pages = [];
  try {
    for (let i = 1; i <= Math.min(pdf.numPages, LIMITES.pages); i++) {
      const page = await pdf.getPage(i), c = await page.getTextContent();
      pages.push(c.items.map(x => (x.str || '') + (x.hasEOL ? '\n' : '')).join(''));
    }
  } finally { await tache.destroy(); }
  return pages;
}
const xmlDe = o => new DOMParser().parseFromString(BIB.strFromU8(o), 'application/xml');
const enfants = (n, nom) => [...n.children].filter(x => x.localName === nom);
function lireWord(octets) {
  const f = BIB.unzipSync(octets, { filter: x => x.name === 'word/document.xml' && x.originalSize < LIMITES.fichier });
  if (!f['word/document.xml']) throw new Error('document Word sans texte');
  // Une ligne de tableau reste sur une ligne : le total et son montant ne se séparent pas.
  const ligne = n => (n.localName === 'Fallback' ? '' : n.localName === 't' ? n.textContent : n.localName === 'tab' ? ' ' : n.localName === 'br' ? '\n' : [...n.children].map(ligne).join(''));
  const bloc = n => (n.localName === 'p' ? [ligne(n)] : n.localName === 'tbl' ? enfants(n, 'tr').map(r => [...r.children].flatMap(c => (c.localName === 'sdt' ? [...c.getElementsByTagName('*')].filter(x => x.localName === 'tc') : [c])).filter(c => c.localName === 'tc').map(c => [...c.children].flatMap(bloc).join(' ').trim()).join(' | ')) : ['pPr', 'rPr', 'sectPr', 'Fallback'].includes(n.localName) ? [] : [...n.children].flatMap(bloc));
  return [bloc(xmlDe(f['word/document.xml']).documentElement).join('\n')];
}
/* RG-84 : tableurs. Un nombre sous « prix », « total », « montant »… porte le signe € : il est donc masqué comme un prix. Sous « quantité », il reste lisible.
   Colonne sans titre clair : deux décimales, donc masqué aussi. Dans le doute, l'outil masque. */
const TITRE_PRIX = /prix|total|montant|tarif|co[uû]t|valeur|(?:^|[^a-z])(?:p\.? ?[ut]\.?|ht|h\.t|ttc|t\.t\.c)(?![a-z])|€|euro/i, TITRE_NOMBRE = /quantit|(?:^|[^a-z])(?:qt[eé]?|q|nb|nbre|nombre|n°|num|rep|réf|ref|lot|poste|article|art|surface|m²|m2|ml|m3|unit[eé]s?|jours?|dur[eé]e|d[eé]lai|ann[eé]e|page|longueur|largeur|hauteur|[eé]paisseur|poids)(?![a-z])/i;
function texteDeTableur(rangs) {
  const titres = [], genre = c => (TITRE_PRIX.test(titres[c] || '') ? 'prix' : TITRE_NOMBRE.test(titres[c] || '') ? 'nombre' : '');
  return rangs.map(l => {
    const debut = l.find(x => typeof x === 'string' && x.trim()) || '', ligneTotal = /total|montant|tva|remise/i.test(debut);
    const t = l.map((x, c) => (typeof x !== 'number' ? String(x || '').replace(/\s+/g, ' ').trim() : genre(c) === 'nombre' && !ligneTotal ? x.toLocaleString('fr-FR', { maximumFractionDigits: 4 }) : x.toLocaleString('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + (genre(c) === 'prix' || ligneTotal ? ' €' : '')));
    l.forEach((x, c) => { if (typeof x === 'string' && x.trim() && x.length < 60) titres[c] = x; });
    return t.filter(Boolean).join(' | ');
  }).filter(Boolean).join('\n');
}
function lireExcel(octets) {
  const f = BIB.unzipSync(octets, { filter: x => /^xl\/(?:sharedStrings|workbook|worksheets\/[^/]+)\.xml$/.test(x.name) && x.originalSize < LIMITES.fichier }), tous = (n, nom) => [...n.getElementsByTagNameNS('*', nom)];
  const mots = f['xl/sharedStrings.xml'] ? tous(xmlDe(f['xl/sharedStrings.xml']), 'si').map(s => tous(s, 't').filter(t => t.parentNode.localName !== 'rPh').map(t => t.textContent).join('')) : [];
  const colonne = r => [...r.replace(/\d/g, '')].reduce((n, c) => n * 26 + c.charCodeAt(0) - 64, 0) - 1;
  const feuilles = Object.keys(f).filter(n => n.includes('worksheets/')).sort((a, b) => a.localeCompare(b, 'fr', { numeric: true })); if (!feuilles.length) throw new Error('classeur sans feuille');
  return feuilles.map(n => texteDeTableur(tous(xmlDe(f[n]), 'row').slice(0, 5000).map(r => { const l = []; for (const c of tous(r, 'c')) { const v = tous(c, 'v')[0], t = c.getAttribute('t'), k = colonne(c.getAttribute('r') || 'A'); if (k > 200) continue; l[k] = t === 's' ? mots[Number(v && v.textContent)] || '' : t === 'inlineStr' ? tous(c, 't').map(x => x.textContent).join('') : t === 'str' || t === 'b' || t === 'e' ? (v ? v.textContent : '') : v ? Number(v.textContent) : ''; } return Array.from(l, x => (x == null ? '' : x)); })));
}
function lireLibre(octets) {
  const f = BIB.unzipSync(octets, { filter: x => x.name === 'content.xml' && x.originalSize < LIMITES.fichier }); if (!f['content.xml']) throw new Error('document sans texte');
  const x = xmlDe(f['content.xml']), tous = (n, nom) => [...n.getElementsByTagNameNS('*', nom)], corps = tous(x, 'spreadsheet')[0], texte = n => [...n.childNodes].map(c => (c.nodeType === 3 ? c.nodeValue : c.localName === 's' || c.localName === 'tab' ? ' ' : c.localName === 'line-break' ? '\n' : c.localName === 'annotation' ? '' : texte(c))).join('');
  const cellules = r => [...r.children].filter(c => c.localName === 'table-cell' || c.localName === 'covered-table-cell').flatMap(c => { const a = nom => [...c.attributes].filter(z => z.localName === nom).map(z => z.value), n = Math.min(Number((a('number-columns-repeated'))[0]) || 1, 50), nombre = a('value-type').some(t => /float|currency/.test(t)), v = nombre ? Number(a('value')[0]) : tous(c, 'p').map(texte).join(' '); return Array(n).fill(v); });
  if (corps) return tous(corps, 'table').map(t => texteDeTableur(tous(t, 'table-row').slice(0, 5000).map(cellules)));
  const bloc = n => (['p', 'h'].includes(n.localName) ? [texte(n)] : n.localName === 'table-row' ? [cellules(n).map(String).join(' | ')] : n.localName === 'tracked-changes' ? [] : [...n.children].flatMap(bloc));
  return [bloc(tous(x, 'text')[0] || x.documentElement).join('\n')];
}
// Un fichier texte venu de Windows n'est pas toujours en UTF-8 : sinon « é » deviendrait illisible.
function texteBrut(o) { try { return new TextDecoder('utf-8', { fatal: true }).decode(o); } catch (e) { return new TextDecoder('windows-1252').decode(o); } }
/* RG-12 : un document sans texte (scan, photo) est signalé, jamais ignoré. */
async function lireDocument(nom, octets) {
  const ext = extension(nom), d = { nom: nom.split('/').pop(), pages: [], etat: 'lu', sansPages: ext !== 'pdf' };
  try {
    if (octets.length > LIMITES.fichier) d.etat = 'trop-gros';
    else if (ext === 'pdf') d.pages = await lirePdf(octets);
    else if (ext === 'docx') d.pages = lireWord(octets);
    else if (['xlsx', 'xlsm'].includes(ext)) d.pages = lireExcel(octets);
    else if (['odt', 'ods'].includes(ext)) d.pages = lireLibre(octets);
    else if (['txt', 'md', 'csv'].includes(ext)) d.pages = [texteBrut(octets)];
    else d.etat = ['jpg', 'jpeg', 'png', 'tif', 'tiff', 'heic'].includes(ext) ? 'scan' : 'format';
  } catch (e) { d.etat = /password/i.test(e.name + e.message) ? 'protege' : 'illisible'; console.warn('Lecture impossible', ext, e.message); }
  d.nbPages = d.pages.length;
  d.pagesVides = d.pages.map((t, i) => (t.replace(/\s/g, '').length < 15 ? i + 1 : 0)).filter(Boolean);
  if (d.etat === 'lu' && d.pagesVides.length === d.pages.length) { d.etat = 'scan'; d.pages = []; }
  return d;
}
const MESSAGES_DOC = { lu: 'Lu', scan: 'Scanné ou sans texte : à lire à l’écran', protege: 'Protégé par un mot de passe : à ouvrir à la main', illisible: 'Fichier abîmé ou illisible', format: 'Format non lu : à ouvrir à la main', 'trop-gros': 'Fichier trop gros' };

/* Seuls les fichiers techniques des systèmes sont laissés de côté ; tout le reste est lu ou signalé (RG-12).
   Une archive rangée dans l'archive est ouverte aussi, sur un niveau. */
const FICHIERS_SYSTEME = /(^|\/)(__MACOSX\/|\.DS_Store$|Thumbs\.db$|desktop\.ini$)/i;
function ouvrirZip(octets, compte = { total: 0, n: 0 }, niveau = 0, dans = '') {
  const f = BIB.unzipSync(octets, { filter: x => {
    if (x.name.endsWith('/') || FICHIERS_SYSTEME.test(x.name)) return false;
    compte.total += x.originalSize; compte.n++;
    if (compte.total > LIMITES.total || compte.n > LIMITES.fichiers) throw new Error('archive trop grosse');
    return true;
  } });
  return Object.entries(f).sort((a, b) => a[0].localeCompare(b[0], 'fr', { numeric: true })).flatMap(([nom, o]) => (extension(nom) === 'zip' && niveau === 0 ? ouvrirZip(o, compte, 1, dans + nom + '/') : [[dans + nom, o]]));
}
/* RG-85 : la plateforme d'achat livre souvent un seul ZIP avec tous les plis. Chaque dossier est peut-être une entreprise : l'outil demande, il ne tranche pas. */
const DOSSIER_DE_PIECES = /^[\d\s._-]*(?:candidatures?|offres?|administratif|techniques?|financ\w*|prix|annexes?|photos?|plans?|devis|r[ée]f[ée]rences?|assurances?|attestations?|m[ée]moires?|fiches?|documents?|pi[èe]ces?|dossiers?|lots?|certificats?|qualifications?|sous-?traitan\w*|planning|signatures?|dc\d|kbis|rib|cv)(?![\p{L}])/iu;
function groupesDe(chemins) {
  const p = chemins.map(c => c.split('/')); while (p.length && p.every(x => x.length > 1 && x[0] === p[0][0])) p.forEach(x => x.shift());
  const noms = [...new Set(p.filter(x => x.length > 1).map(x => x[0]))]; if (noms.length < 2 || noms.every(n => DOSSIER_DE_PIECES.test(n))) return null;
  return p.map(x => (x.length > 1 ? x[0] : ''));
}
// « 1_Offre_SARL_Toits_2027.zip » → « SARL Toits » : le nom sert à masquer, il doit ressembler à celui de l'offre.
function nomDeFichier(nom) {
  const nu = nom.replace(/\.[a-z0-9]{2,5}$/i, '').replace(/[_]+/g, ' ').replace(/(?<=\p{L})-+(?=\d)|(?<=\d)-+(?=\p{L})|\s-+|-+\s/gu, ' ');
  const net = nu.replace(/(?<![\p{L}\d])(?:offres?|plis?|devis|r[ée]ponses?|dossiers?|candidatures?|propositions?|dce|dpgf|bpu|consultation|march[ée]|lots?|sign[ée]e?s?|final[e]?|version|v\d+|copie|entreprise|n°|\(\d+\)|\d{1,8})(?![\p{L}\d])/giu, ' ').replace(/\s+/g, ' ').replace(/^(?:de|du|des|la|le|d['’])\s+/i, '').trim();
  return net.replace(/[^\p{L}]/gu, '').length > 2 ? net : nu.replace(/\s+/g, ' ').trim();
}
// Deux « Devis.pdf » dans la même offre se distinguent par leur dossier : un constat doit mener au bon document.
function nomsUniques(documents) {
  const vus = new Set();
  for (const d of documents) { const c = (d.chemin || d.nom).split('/').filter(Boolean); let nom = c[c.length - 1], k = 2; for (let i = c.length - 2; vus.has(nom) && i >= 0; i--) nom = c.slice(i).join(' / '); const base = nom; while (vus.has(nom)) nom = base + ' (' + k++ + ')'; vus.add(nom); d.nom = nom; }
  return documents;
}
/* RG-06 : une archive = une entreprise ; un fichier seul = une entreprise. Codes dans l'ordre de dépôt. */
async function importerFichiers(fichiers, suivre) {
  const recus = [], refus = [];
  for (const f of fichiers) {
    suivre('Lecture de « ' + f.name + ' »…');
    try {
      const dossier = Array.isArray(f.contenus), contenus = dossier ? f.contenus : [], documents = [];
      if (!dossier) { const octets = new Uint8Array(await f.arrayBuffer()); contenus.push(...(extension(f.name) === 'zip' ? ouvrirZip(octets) : [[f.name, octets]])); }
      if (!contenus.length) throw new Error('vide');
      for (const [nom, o] of contenus) { suivre('Lecture de « ' + nom.split('/').pop() + ' »…'); const d = await lireDocument(nom, o instanceof Uint8Array ? o : new Uint8Array(await o.arrayBuffer())); d.chemin = nom; documents.push(d); }
      const groupes = groupesDe(contenus.map(x => x[0])); if (groupes) documents.forEach((d, i) => { d.groupe = groupes[i]; });
      recus.push({ nom: nomDeFichier(f.name), source: f.name, documents: nomsUniques(documents), groupes: groupes ? [...new Set(groupes)].filter(Boolean) : [] });
    } catch (e) { console.warn('Fichier refusé', e.message); refus.push(f.name); }
  }
  return { recus, refus };
}
/* Un dossier glissé depuis l'explorateur vaut un ZIP : ses fichiers sont lus, sous-dossiers compris. */
async function fichiersGlisses(transfert) {
  const entrees = [...(transfert.items || [])].map(i => (i.webkitGetAsEntry ? i.webkitGetAsEntry() : null)).filter(Boolean); if (!entrees.some(e => e.isDirectory)) return [...transfert.files];
  const lireTout = async (e, chemin) => {
    if (e.isFile) return FICHIERS_SYSTEME.test(e.name) ? [] : [[chemin + e.name, await new Promise((ok, ko) => e.file(ok, ko))]];
    const l = e.createReader(), r = []; for (;;) { const x = await new Promise((ok, ko) => l.readEntries(ok, ko)); if (!x.length) break; r.push(...x); if (r.length > LIMITES.fichiers) throw new Error('trop de fichiers'); }
    const t = []; for (const y of r) t.push(...await lireTout(y, chemin + e.name + '/')); return t;
  };
  const sortie = []; for (const e of entrees) { const l = await lireTout(e, ''); if (e.isDirectory) sortie.push({ name: e.name, contenus: l }); else sortie.push(l[0][1]); } return sortie;
}

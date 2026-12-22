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
function lireWord(octets) {
  const f = BIB.unzipSync(octets, { filter: x => x.name === 'word/document.xml' && x.originalSize < LIMITES.fichier });
  if (!f['word/document.xml']) throw new Error('document Word sans texte');
  const xml = new DOMParser().parseFromString(BIB.strFromU8(f['word/document.xml']), 'application/xml');
  const W = 'http://schemas.openxmlformats.org/wordprocessingml/2006/main'; // identifiant du format Word, jamais appelé
  const texte = [...xml.getElementsByTagNameNS(W, 'p')].map(p => [...p.getElementsByTagNameNS(W, '*')].map(n => (n.localName === 't' ? n.textContent : n.localName === 'tab' ? ' ' : n.localName === 'br' ? '\n' : '')).join('')).join('\n');
  return [texte];
}
/* RG-12 : un document sans texte (scan, photo) est signalé, jamais ignoré. */
async function lireDocument(nom, octets) {
  const ext = extension(nom), d = { nom: nom.split('/').pop(), pages: [], etat: 'lu', sansPages: ext !== 'pdf' };
  try {
    if (octets.length > LIMITES.fichier) d.etat = 'trop-gros';
    else if (ext === 'pdf') d.pages = await lirePdf(octets);
    else if (ext === 'docx') d.pages = lireWord(octets);
    else if (['txt', 'md', 'csv'].includes(ext)) d.pages = [BIB.strFromU8(octets)];
    else d.etat = ['jpg', 'jpeg', 'png', 'tif', 'tiff', 'heic'].includes(ext) ? 'scan' : 'format';
  } catch (e) { d.etat = /password/i.test(e.name + e.message) ? 'protege' : 'illisible'; console.warn('Lecture impossible', ext, e.message); }
  d.nbPages = d.pages.length;
  d.pagesVides = d.pages.map((t, i) => (t.replace(/\s/g, '').length < 15 ? i + 1 : 0)).filter(Boolean);
  if (d.etat === 'lu' && d.pagesVides.length === d.pages.length) { d.etat = 'scan'; d.pages = []; }
  return d;
}
const MESSAGES_DOC = { lu: 'Lu', scan: 'Scanné ou sans texte : à lire à l’écran', protege: 'Protégé par un mot de passe : à ouvrir à la main', illisible: 'Fichier abîmé ou illisible', format: 'Format non lu : à ouvrir vous-même', 'trop-gros': 'Fichier trop gros' };

/* Seuls les fichiers techniques des systèmes sont laissés de côté ; tout le reste est lu ou signalé (RG-12).
   Une archive rangée dans l'archive est ouverte aussi, sur un niveau. */
const FICHIERS_SYSTEME = /(^|\/)(__MACOSX\/|\.DS_Store$|Thumbs\.db$|desktop\.ini$)/i;
function ouvrirZip(octets, compte = { total: 0, n: 0 }, niveau = 0) {
  const f = BIB.unzipSync(octets, { filter: x => {
    if (x.name.endsWith('/') || FICHIERS_SYSTEME.test(x.name)) return false;
    compte.total += x.originalSize; compte.n++;
    if (compte.total > LIMITES.total || compte.n > LIMITES.fichiers) throw new Error('archive trop grosse');
    return true;
  } });
  return Object.entries(f).sort((a, b) => a[0].localeCompare(b[0], 'fr', { numeric: true })).flatMap(([nom, o]) => (extension(nom) === 'zip' && niveau === 0 ? ouvrirZip(o, compte, 1) : [[nom, o]]));
}
/* RG-06 : une archive = une entreprise ; un fichier seul = une entreprise. Codes dans l'ordre de dépôt. */
async function importerFichiers(fichiers, suivre) {
  const recus = [], refus = [];
  for (const f of fichiers) {
    suivre('Lecture de « ' + f.name + ' »…');
    const octets = new Uint8Array(await f.arrayBuffer()), base = f.name.replace(/\.[a-z0-9]+$/i, '').replace(/[_-]+/g, ' ').trim();
    try {
      const contenus = extension(f.name) === 'zip' ? ouvrirZip(octets) : [[f.name, octets]], documents = [];
      if (!contenus.length) throw new Error('archive vide');
      for (const [nom, o] of contenus) { suivre('Lecture de « ' + nom.split('/').pop() + ' »…'); documents.push(await lireDocument(nom, o)); }
      recus.push({ nom: base, source: f.name, documents });
    } catch (e) { console.warn('Archive refusée', e.message); refus.push(f.name); }
  }
  return { recus, refus };
}

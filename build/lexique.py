#!/usr/bin/env python3
"""Construit src/coeur/lexique.js : les prénoms donnés en France et les mots ordinaires des achats publics (RG-79).
Ils servent seulement à reconnaître un nom de personne dans une offre. À refaire une fois par an, sans urgence.
Usage : python3 -I build/lexique.py <prenoms-AAAA-nat.csv de l'Insee> <dossier des fichiers decp-*.json> <AAAA-MM-JJ de téléchargement>"""
import collections, csv, glob, json, pathlib, re, sys, unicodedata
fichier, dossier, date = sys.argv[1:4]
DEPUIS, NAISSANCES, EMPLOIS = 1945, 1000, 5  # un prénom porté par 1 000 personnes au moins ; un mot lu 5 fois au moins
def plier(s): return unicodedata.normalize('NFD', s.lower().replace('œ', 'oe').replace('æ', 'ae')).encode('ascii', 'ignore').decode()
n = collections.Counter()
for l in csv.DictReader(open(fichier, encoding='utf-8-sig'), delimiter=';'):
    if l['periode'].isdigit() and int(l['periode']) >= DEPUIS: n[plier(l['prenom'])] += int(float(l['valeur']))
prenoms = sorted(p for p, c in n.items() if c >= NAISSANCES and re.fullmatch(r'[a-z]{3,}', p))
m = collections.Counter()
for f in sorted(glob.glob(dossier + '/decp-2*.json')):
    # Objets des marchés publiés : seuls les mots écrits en minuscules, au milieu d'une phrase, sont des mots ordinaires.
    for o in re.findall(r'"objet"\s*:\s*"([^"]{5,400})', open(f, encoding='utf8', errors='ignore').read()):
        for x in re.findall(r'(?<=[a-zà-ÿ,] )[a-zà-ÿœ]{3,}(?!\w)', o): m[plier(x)] += 1
mots = sorted(w for w, c in m.items() if c >= EMPLOIS)
if len(prenoms) < 2500 or len(mots) < 9000: sys.exit(f'REFUSÉ : fichier incomplet ({len(prenoms)} prénoms, {len(mots)} mots)')
annee = re.search(r'20\d\d', pathlib.Path(fichier).name).group()
js = f"""/* Achat juste — prénoms et mots ordinaires, pour reconnaître un nom de personne (RG-79). Fichier fabriqué par build/lexique.py : ne pas modifier à la main.
   Prénoms : Insee, fichier des prénoms, naissances jusqu'en {annee} (Licence Ouverte 2.0). Mots : objets des marchés publiés, données essentielles de la commande publique. Téléchargés le {date}. */
(function (racine) {{
  'use strict';
  const PRENOMS = new Set('{' '.join(prenoms)}'.split(' '));
  const MOTS = new Set('{' '.join(mots)}'.split(' '));
  const api = {{ PRENOMS, MOTS, EDITION: '{annee}' }};
  racine.AJ = Object.assign(racine.AJ || {{}}, {{ lexique: api }});
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
}})(typeof window !== 'undefined' ? window : globalThis);
"""
s = pathlib.Path(__file__).resolve().parent.parent / 'src/coeur/lexique.js'; s.write_text(js, encoding='utf8')
print(len(prenoms), 'prénoms,', len(mots), 'mots,', len(js) // 1024, 'Ko')

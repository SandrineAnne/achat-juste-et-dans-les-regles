#!/usr/bin/env python3
"""Liste ce qui a changé entre deux bases de textes. Usage : python3 build/comparer_sources.py <ancien textes.js> <nouveau textes.js>"""
import difflib, json, re, sys
def lire(chemin):
    t = open(chemin, encoding='utf8').read(); m = re.search(r'const TEXTES = (\[.*?\n\]);', t, re.S)
    if not m: sys.exit(f'Arrêt : base illisible dans {chemin}')
    return {(x['code'], x['ref']): x for x in json.loads(m[1])}
a, b = lire(sys.argv[1]), lire(sys.argv[2])
for k in sorted(a.keys() - b.keys()): print('DISPARU', *k)
for k in sorted(b.keys() - a.keys()): print('NOUVEAU', *k, b[k]['lien'])
n = 0
for k in sorted(a.keys() & b.keys()):
    if a[k]['id'] != b[k]['id'] or a[k]['texte'] != b[k]['texte']:
        n += 1; print('MODIFIÉ', *k, 'en vigueur le', b[k]['depuis'], b[k]['lien'])
        print('\n'.join(x for x in difflib.unified_diff(a[k]['texte'].split('\n'), b[k]['texte'].split('\n'), 'avant', 'après', lineterm='', n=0)))
print(n, 'texte(s) modifié(s)')

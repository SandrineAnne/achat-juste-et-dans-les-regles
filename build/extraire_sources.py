#!/usr/bin/env python3
"""Construit src/coeur/textes.js à partir des réponses brutes de Libre justice (données Légifrance de la DILA).
Un article ou une décision absents des réponses brutes ne peuvent pas entrer dans la base : le script s'arrête.
- articles longs : pris tels quels dans la réponse ;
- articles courts (docs/sources/articles-courts.txt) : comparés mot à mot au code publié en 2018 au Journal officiel,
  ou à la vérification de citation (100 % de correspondance avec l'article en vigueur) ;
- décisions (docs/sources/jurisprudence.txt) : numéro, date et adresse comparés à la décision enregistrée ;
- passages de décisions (docs/sources/extraits-decisions.txt) : retrouvés mot à mot dans la décision enregistrée.
Usage : python3 -I build/extraire_sources.py <dossier des réponses JSON> <AAAA-MM-JJ de lecture>"""
import glob, json, os, re, sys

NOMS = {'CCP': 'Code de la commande publique', 'CGCT': 'Code général des collectivités territoriales', 'CT': 'Code du travail',
        'CJA': 'Code de justice administrative', 'CRPA': 'Code des relations entre le public et l’administration', 'CPatr': 'Code du patrimoine', 'CC': 'Code civil', 'CU': 'Code de l’urbanisme', 'CCH': 'Code de la construction et de l’habitation', 'C.com': 'Code de commerce'}
LOIS = {'LOI n°2021-1109': 'Loi n° 2021-1109', 'LOI n°2026-403': 'Loi n° 2026-403', 'LOI n°75-1334': 'Loi n° 75-1334'}  # lois non codifiées, citées par leur numéro
MOIS = {m: i + 1 for i, m in enumerate('janvier février mars avril mai juin juillet août septembre octobre novembre décembre'.split())}
JOURNAL_PARTS = {'JORFTEXT000055298054': ('Décret n° 2026-1213', [(3, 'art. 4'), (4, 'art. 5')]), 'JORFTEXT000055309345': ('Décret n° 2026-1216', [(0, 'art. 1'), (1, 'art. 2')])}  # un article précis d'un décret, par son rang
JOURNAL = ('JORFTEXT000055182842', 'JORFTEXT000053346567', 'JORFTEXT000054695696', 'JORFTEXT000046850496')
# Cahiers officiels, lus dans leur version consolidée (réponse entière). Chaque numéro est pris de son titre au numéro suivant du même rang.
CCAG = {'LEGITEXT000043315621': ('CCAG-Travaux', '1.1 1.2 3.1.1 4.1 8.1.3 12.3.2 12.4.2 12.4.3 12.4.4 13.4 18.2 19.2 28.1 41.1 41.1.2 41.1.3 41.2 41.3 41.6 41.8 44.1 44.2 50.1.2 50.3.2 52.1 52.2'),
        'LEGITEXT000043315327': ('CCAG-Fournitures et services', '1.1 1.2 3.1.1 4.1 9 10.1.1 13.3 14.1 23.2 28.2 30.1 30.2 30.3 30.4.1 33 39.2 41.2 45.1'),
        'LEGITEXT000043319725': ('CCAG-Prestations intellectuelles', '1.1 1.2 3.1.1 4.1 9 13.3 14.1 27 28.2 29 29.2 29.3 29.4.1 30 39.2')}
# Décrets non codifiés, lus dans leur version consolidée (réponse entière) : articles repris, par leur début.
DECRETS = {'LEGITEXT000049185983': ('Décret n° 2024-134', 'relatif aux achats issus du réemploi ou du recyclage', [('art. 2', 'Les catégories de produits et proportions'), ('annexe', 'ANNEXE\nLISTE DES CATÉGORIES')]),
           'LEGITEXT000041554509': ('Loi n° 2020-105', 'du 10 février 2020, contre le gaspillage', [('art. 58', 'I. - A compter du 1er janvier 2021, les biens acquis annuellement')])}
CODE_PUBLIE = ('JORFTEXT000037696277', 'JORFTEXT000037695219')

def nu(s): return re.sub(r'[\W_]+', ' ', s.replace('œ', 'oe').lower()).strip()
def numero(n):
    m = re.match(r'^([LRD])\*?(\d.*)$', n)
    return f'{m[1]}. {m[2]}' if m else n
def nom_loi(titre): return next((v for k, v in LOIS.items() if titre.replace('n° ', 'n°').startswith(k)), None) or arret('loi non prévue : ' + titre)
def arret(message): sys.exit('REFUSÉ : ' + message)

def lire(dossier):
    r = {'decrets': {}, 'articles': {}, 'jo': {}, 'decisions': {}, 'citations': [], 'publie': '', 'ccag': {}, 'parts': {}}
    for f in glob.glob(os.path.join(dossier, '*.txt')):
        try: d = json.load(open(f, encoding='utf8'))
        except ValueError: continue
        if not isinstance(d, dict): continue
        if d.get('celex') == '32016R0679' and d.get('num') == '28' and d.get('etat') == 'VIGUEUR': r['rgpd'] = d
        elif d.get('legiarti') and d.get('texte') and d.get('etat') in ('VIGUEUR', 'VIGUEUR_DIFF'): r['articles'][d['legiarti']] = d
        elif d.get('legitext') in DECRETS and isinstance(d.get('articles'), list) and 'derniere_modification' in d: r['decrets'][d['legitext']] = d
        elif d.get('id') in CODE_PUBLIE: r['publie'] += d['texte']
        elif d.get('legitext') in CCAG and isinstance(d.get('articles'), list) and 'derniere_modification' in d: r['ccag'][d['legitext']] = d
        elif d.get('id') in JOURNAL: r['jo'][d['id']] = d
        elif d.get('id') in JOURNAL_PARTS: r['parts'][d['id']] = d
        elif 'ecli' in d and d.get('id'): r['decisions'][d['id']] = {**d, 'full_text': d.get('full_text') or d.get('texte') or ''}
        elif d.get('source_id') == 'cada': r['decisions'][d['doc_id']] = {**d, 'full_text': d['contenu']}
        elif d.get('source_id') == 'ce_avis': r['decisions'][d['doc_id']] = {**d, 'numero': d['numero_officiel'], 'full_text': max((x for x in d.values() if isinstance(x, str)), key=len)}
        elif d.get('textes_d_origine'):
            r['citations'] += [(nu(d['passage']), t['id']) for t in d['textes_d_origine'] if t['correspondance'] == 100]
    r['publie'] = nu(r['publie'])
    return r

def morceau(d, num, nom):
    """Le texte d'un numéro (« 41.1.2 », ou « 30 » pour un article entier), dans l'article en vigueur qui le contient."""
    racine = num.split('.')[0]
    x = [k for k in d['articles'] if k['num'] == racine and k['etat'] == 'VIGUEUR' and any('nnexe' in s['titre'] or 'CAHIER' in s['titre'].upper() for s in k['sections'])]
    if len(x) != 1: arret(f'{nom}, art. {num} : {len(x)} article(s) trouvé(s)')
    lignes, garde, dedans = x[0]['texte'].split('\n'), [], '.' not in num
    for l in lignes:
        m = re.match(r'(\d+(?:\.\s?\d+)+)[. ]', l); n = m and re.sub(r'\s', '', m[1])
        if '.' not in num:
            if num == '29' and n: break  # seul le début de l'article 29 est commun à toutes les décisions
        elif n == num: dedans = True
        elif dedans and n and not n.startswith(num + '.'): break
        if dedans and l.startswith('Commentaire'): break
        if dedans: garde.append(l)
    corps = '\n'.join(garde).strip()
    if len(corps) < 25 or len(corps) > 6500: arret(f'{nom}, art. {num} : {len(corps)} caractères')
    return x[0], corps

def textes(r):
    sortie = [{'ref': numero(d['num']) if not d['titre_texte'].startswith('LOI') else nom_loi(d['titre_texte']) + ', art. ' + d['num'], 'code': next((n for n in NOMS.values() if n.lower().replace('’', "'") == d['titre_texte'].lower().replace('’', "'")), NOMS.get(d['code'], d['titre_texte'])), 'id': d['legiarti'],
               'depuis': d['date_debut'], 'lien': d['source_url'], 'texte': d['texte'].strip(), 'nota': (d.get('nota') or '').strip()} for d in r['articles'].values()]
    if 'rgpd' in r: d = r['rgpd']; sortie.append({'ref': 'RGPD, art. 28', 'code': 'Règlement général sur la protection des données', 'id': 'CELEX:32016R0679#28', 'depuis': d['date_application'], 'lien': d['source_url'], 'texte': d['texte'].strip(), 'nota': ''})
    for bloc in open('docs/sources/articles-courts.txt', encoding='utf8').read().split('@@ ')[1:]:
        entete, texte = bloc.split('\n', 1)
        code, num, ident, depuis = entete.split('|'); texte = texte.strip()
        if ident in r['articles']: continue  # la réponse complète est là : elle prime sur la copie
        if nu(texte) not in r['publie'] and (nu(texte), ident) not in r['citations']: arret(f'{num} : le texte recopié ne correspond pas à la source')
        sortie.append({'ref': numero(num), 'code': NOMS[code], 'id': ident, 'depuis': depuis, 'lien': f'https://www.legifrance.gouv.fr/codes/article_lc/{ident}/{depuis}', 'texte': texte, 'nota': ''})
    for i, d in r['jo'].items():
        decret = d['nature'] == 'DECRET'
        sortie.append({'ref': ('Décret n° 2026-792, art. 1' if decret else 'Arrêté du 22/12/2022, art. 1' if d['nature'] == 'ARRETE' else 'Avis sur les seuils du ' + '/'.join(reversed(d['date_publi'].split('-')))), 'code': 'Journal officiel', 'id': i,
                       'depuis': d['date_publi'], 'lien': d['source_url'], 'texte': d['articles'][0]['texte'].strip(), 'nota': 'Les arrêtés du 22 décembre 2023 et du 18 mars 2024 ont précisé cet arrêté sans changer la liste des informations.' if d['nature'] == 'ARRETE' else ''})
    for i, (nom, parties) in JOURNAL_PARTS.items():
        d = r['parts'].get(i) or arret(nom + ' : réponse absente')
        for rang, num in parties: sortie.append({'ref': f'{nom}, {num}', 'code': 'Journal officiel', 'id': f'{i}#{num}', 'depuis': d['date_publi'], 'lien': d['source_url'], 'texte': d['articles'][rang]['texte'].strip(), 'nota': ''})
    for i, (nom, sujet, parties) in DECRETS.items():
        d = r['decrets'].get(i) or arret(nom + ' : réponse absente')
        for num, debut in parties:
            x = next((k for k in d['articles'] if k.get('etat') == 'VIGUEUR' and k['texte'].strip().startswith(debut)), None) or arret(f'{nom}, {num} : introuvable ou plus en vigueur')
            sortie.append({'ref': f'{nom}, {num}', 'code': f'{nom}, {sujet}', 'id': x['legiarti'], 'depuis': x['date_debut'], 'lien': f'https://www.legifrance.gouv.fr/loda/id/{i}', 'texte': x['texte'].strip(), 'nota': ''})
    for i, (nom, numeros) in CCAG.items():
        d = r['ccag'].get(i) or arret(nom + ' : réponse absente')
        for num in numeros.split():
            x, corps = morceau(d, num, nom)
            sortie.append({'ref': f'{nom}, art. {num}', 'code': 'Cahiers des clauses administratives générales, version à jour', 'id': f"{x['legiarti']}#{num}", 'depuis': x['date_debut'], 'lien': f"https://www.legifrance.gouv.fr/loda/article_lc/{x['legiarti']}", 'texte': corps, 'nota': ''})
    vus = [x['id'] for x in sortie]
    if len(vus) != len(set(vus)): arret('un texte est présent deux fois')
    return sorted(sortie, key=lambda x: (x['code'] != NOMS['CCP'], x['code'], x['ref']))

def jurisprudence(r):
    sortie, espaces, passages = [], (lambda x: re.sub(r'\s+', ' ', x)), {}
    for bloc in open('docs/sources/extraits-decisions.txt', encoding='utf8').read().split('@@ ')[1:]:
        ident, *lignes = bloc.strip().split('\n'); passages[ident] = lignes
    for ligne in open('docs/sources/jurisprudence.txt', encoding='utf8'):
        sujet, nom, lien, dit, regle = ligne.rstrip('\n').split('|')
        ident = lien.rstrip('/').rsplit('/', 1)[1].rsplit('%7C', 1)[-1]; d = r['decisions'].get(ident)
        if not d: arret(f'{nom} : décision jamais lue')
        j, m, a = re.search(r', (\d+)\w* (\w+) (\d{4}), n° ', nom).groups()
        date = f'{a}-{MOIS[m]:02d}-{int(j):02d}'; num = nom.split('n° ')[1]
        if date != (d.get('date') or d.get('date_lecture'))[:10] or num not in str(d.get('numero') or d.get('numero_dossier')): arret(f'{nom} : date ou numéro différents de la source')
        extraits = passages.pop(ident, None) or arret(f'{nom} : aucun passage recopié')
        for x in extraits:
            if x not in espaces(d['full_text']): arret(f'{nom} : passage introuvable dans la décision : {x[:80]}')
        sortie.append({'sujet': sujet, 'decision': nom, 'lien': lien, 'dit': dit, 'regle': regle, 'extraits': extraits})
    if passages: arret('passages sans décision : ' + ', '.join(passages))
    return sortie

r = lire(sys.argv[1]); t = textes(r); j = jurisprudence(r)
with open('src/coeur/textes.js', 'w', encoding='utf8') as f:
    f.write("/* Achat juste — base juridique recopiée par programme (build/extraire_sources.py). NE PAS MODIFIER À LA MAIN. */\n(function (racine) {\n  'use strict';\n"
            f"  const VERIFIE_LE = '{sys.argv[2]}'; // nodate : date de lecture des textes\n  const TEXTES = {json.dumps(t, ensure_ascii=False, indent=1)}; // nodate : textes officiels\n"
            f"  const JURISPRUDENCE = {json.dumps(j, ensure_ascii=False, indent=1)}; // nodate : décisions datées\n"
            "  const api = { VERIFIE_LE, TEXTES, JURISPRUDENCE, parRef: ref => TEXTES.find(x => x.ref === ref) || null };\n  racine.AJ = Object.assign(racine.AJ || {}, { textes: api });\n"
            "  if (typeof module !== 'undefined' && module.exports) module.exports = api;\n})(typeof window !== 'undefined' ? window : globalThis);\n")
print(len(t), 'textes et', len(j), 'décisions contrôlés')

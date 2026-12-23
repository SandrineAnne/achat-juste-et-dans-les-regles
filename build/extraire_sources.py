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
JOURNAL = ('JORFTEXT000055182842', 'JORFTEXT000053346567', 'JORFTEXT000054695696', 'JORFTEXT000046850496')
CCAG = {'JORFTEXT000043310421': ('CCAG-Travaux', [('1.1', '1.1. Les stipulations du présent', '\n1.2.'), ('1.2', '1.2. Ces marchés', '\n\n'), ('3.1.1', '3.1.1. La notification', '\n3.1.2.'), ('4.1', '4.1. Ordre de priorité', '\nCommentaires'), ('8.1.3', '8.1.3. Attestations', '\n8.2.'), ('19.2', '19.2. Pénalités de retard et retenues', '\n19.2.5'),
        ('12.4.2', '12.4.2. Le maître d\'ouvrage valide', '\n12.4.3.'), ('12.4.3', '12.4.3. Dans un délai de trente jours', '\n12.4.4.'), ('12.4.4', '12.4.4. Si le maître d\'ouvrage ne notifie pas', '\nLe représentant du pouvoir adjudicateur notifie'), ('41.1.2', '41.1.2. Dans le cas où', '\nCommentaires'), ('12.3.2', '12.3.2. Le titulaire notifie', '\n12.3.3.'), ('13.4', '13.4. L\'ordre de service', '\n13.6.'), ('18.2', '18.2. Prolongation des délais d\'exécution', '\nCommentaires'), ('28.1', '28.1. Période de préparation', '\n28.2.'), ('41.1', '41.1. Le titulaire avise', '\n41.1.1.'), ('41.2', '41.2. Les opérations préalables', '\n41.3.'), ('41.3', '41.3. Au vu du procès-verbal', '\n41.4.'), ('41.6', '41.6. Lorsque la réception', '\n41.8.'), ('41.8', '41.8. Toute prise de possession', '\n\nArticle 42'), ('44.2', '44.2. Prolongation du délai de garantie', '\n\n'), ('44.1', '44.1. Délai de garantie', '\nCommentaires'), ('50.1.2', '50.1.2. Sauvegarde', '\n50.1. 3.'), ('50.3.2', '50.3.2. Sauf dans les cas', '\n50.3.3.'), ('52.1', '52.1. A l\'exception', '\n52.3.')]),
        'JORFTEXT000043310341': ('CCAG-Fournitures et services', [('1.1', '1.1. Les stipulations du présent', '\n1.2.'), ('1.2', '1.2. Ces marchés', '\n\n'), ('3.1.1', '3.1.1. La notification', '\n3.1.2.'), ('4.1', '4.1. Ordre de priorité', '\n4.2.'), ('9', '9.1. Le titulaire', '\nArticle 10'), ('10.1.1', '10.1.1. Les prix', '\n10.1.2'), ('14.1', '14.1. Pénalités pour retard', '\n14.2.'), ('33', '33.1. Les prestations', '\n33.3'),
        ('13.3', '13.3. Prolongation du délai', '\n\nArticle 14'), ('23.2', '23.2. Lorsque le marché', '\n23.4.'), ('28.2', '28.2. Les opérations de vérification autres', '\n28.3.'), ('30.1', '30.1. Admission', '\n30.2.'), ('30.2', '30.2. Ajournement', '\n30.3.'), ('30.3', '30.3. Réfaction', '\n30.5.'), ('39.2', '39.2. Sauvegarde', '\n39.3.'), ('41.2', '41.2. Sauf dans les cas', '\n41.3.'), ('45.1', '45.1. L\'acheteur peut', '\n45.2.')]),
        'JORFTEXT000043310613': ('CCAG-Prestations intellectuelles', [('1.1', '1.1. Les stipulations du présent', '\n1.2.'), ('1.2', '1.2. Ces marchés', '\n\n'), ('4.1', '4.1. Ordre de priorité', '\n4.2.'), ('14.1', '14.1. Pénalités pour retard', '\n14.2.')])}
# Décrets non codifiés, lus dans leur version consolidée (réponse entière) : articles repris, par leur début.
DECRETS = {'LEGITEXT000049185983': ('Décret n° 2024-134', 'relatif aux achats issus du réemploi ou du recyclage', [('art. 2', 'Les catégories de produits et proportions'), ('annexe', 'ANNEXE\nLISTE DES CATÉGORIES')]),
           'LEGITEXT000041554509': ('Loi n° 2020-105', 'du 10 février 2020, contre le gaspillage', [('art. 58', 'I. - A compter du 1er janvier 2021, les biens acquis annuellement')])}
RECTIFIES = {('CCAG-Travaux', '12.4.3'): ('représentant du pouvoir adjudicateur', 'maître d\'ouvrage', 'Texte publié en 2021. Les mots « maître d\'ouvrage » du quatrième alinéa viennent de l\'arrêté du 30 septembre 2021, article 1, 5°.')}
CODE_PUBLIE = ('JORFTEXT000037696277', 'JORFTEXT000037695219')

def nu(s): return re.sub(r'[\W_]+', ' ', s.replace('œ', 'oe').lower()).strip()
def numero(n):
    m = re.match(r'^([LRD])\*?(\d.*)$', n)
    return f'{m[1]}. {m[2]}' if m else n
def nom_loi(titre): return next((v for k, v in LOIS.items() if titre.replace('n° ', 'n°').startswith(k)), None) or arret('loi non prévue : ' + titre)
def arret(message): sys.exit('REFUSÉ : ' + message)

def lire(dossier):
    r = {'decrets': {}, 'articles': {}, 'jo': {}, 'decisions': {}, 'citations': [], 'publie': '', 'ccag': {}}
    for f in glob.glob(os.path.join(dossier, '*.txt')):
        try: d = json.load(open(f, encoding='utf8'))
        except ValueError: continue
        if not isinstance(d, dict): continue
        if d.get('legiarti') and d.get('texte') and d.get('etat') == 'VIGUEUR': r['articles'][d['legiarti']] = d
        elif d.get('legitext') in DECRETS and isinstance(d.get('articles'), list) and 'derniere_modification' in d: r['decrets'][d['legitext']] = d
        elif d.get('id') in CODE_PUBLIE: r['publie'] += d['texte']
        elif d.get('id') in CCAG and d.get('pagination'): r['ccag'].setdefault(d['id'], {})[d['pagination']['offset']] = d['texte']
        elif d.get('id') in JOURNAL: r['jo'][d['id']] = d
        elif 'ecli' in d and d.get('id'): r['decisions'][d['id']] = {**d, 'full_text': d.get('full_text') or d.get('texte') or ''}
        elif d.get('source_id') == 'ce_avis': r['decisions'][d['doc_id']] = {**d, 'numero': d['numero_officiel'], 'full_text': max((x for x in d.values() if isinstance(x, str)), key=len)}
        elif d.get('textes_d_origine'):
            r['citations'] += [(nu(d['passage']), t['id']) for t in d['textes_d_origine'] if t['correspondance'] == 100]
    r['publie'] = nu(r['publie'])
    return r

def textes(r):
    sortie = [{'ref': numero(d['num']) if not d['titre_texte'].startswith('LOI') else nom_loi(d['titre_texte']) + ', art. ' + d['num'], 'code': NOMS.get(d['code'], d['titre_texte']), 'id': d['legiarti'],
               'depuis': d['date_debut'], 'lien': d['source_url'], 'texte': d['texte'].strip(), 'nota': (d.get('nota') or '').strip()} for d in r['articles'].values()]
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
    for i, (nom, sujet, parties) in DECRETS.items():
        d = r['decrets'].get(i) or arret(nom + ' : réponse absente')
        for num, debut in parties:
            x = next((k for k in d['articles'] if k.get('etat') == 'VIGUEUR' and k['texte'].strip().startswith(debut)), None) or arret(f'{nom}, {num} : introuvable ou plus en vigueur')
            sortie.append({'ref': f'{nom}, {num}', 'code': f'{nom}, {sujet}', 'id': x['legiarti'], 'depuis': x['date_debut'], 'lien': f'https://www.legifrance.gouv.fr/loda/id/{i}', 'texte': x['texte'].strip(), 'nota': ''})
    for i, (nom, morceaux) in CCAG.items():
        t = ''.join(r['ccag'][i][k] for k in sorted(r['ccag'][i]))
        for num, debut, fin in morceaux:
            a = t.find(debut); b = t.find(fin, a)
            if a < 0 or b < 0 or b - a > 6000: arret(f'{nom}, art. {num} : extrait introuvable')
            corps, nota = t[a:b].strip(), 'Texte publié en 2021. Les arrêtés du 21 avril 2021, du 30 septembre 2021 et du 29 décembre 2022 ne modifient pas cet article.'
            if (nom, num) in RECTIFIES:  # modification reportée ici, avec l'arrêté qui l'a faite
                avant, apres, nota = RECTIFIES[(nom, num)]; corps.count(avant) == 1 or arret(f'{nom}, art. {num} : mots à remplacer introuvables'); corps = corps.replace(avant, apres)
            sortie.append({'ref': f'{nom}, art. {num}', 'code': 'Cahiers des clauses administratives générales (arrêtés du 30 mars 2021)', 'id': f'{i}#{num}', 'depuis': '2021-04-01', 'lien': f'https://www.legifrance.gouv.fr/jorf/id/{i}', 'texte': corps, 'nota': nota})
    vus = [x['id'] for x in sortie]
    if len(vus) != len(set(vus)): arret('un texte est présent deux fois')
    return sorted(sortie, key=lambda x: (x['code'] != NOMS['CCP'], x['code'], x['ref']))

def jurisprudence(r):
    sortie, espaces, passages = [], (lambda x: re.sub(r'\s+', ' ', x)), {}
    for bloc in open('docs/sources/extraits-decisions.txt', encoding='utf8').read().split('@@ ')[1:]:
        ident, *lignes = bloc.strip().split('\n'); passages[ident] = lignes
    for ligne in open('docs/sources/jurisprudence.txt', encoding='utf8'):
        sujet, nom, lien, dit, regle = ligne.rstrip('\n').split('|')
        ident = lien.rsplit('/', 1)[1].rsplit('%7C', 1)[-1]; d = r['decisions'].get(ident)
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

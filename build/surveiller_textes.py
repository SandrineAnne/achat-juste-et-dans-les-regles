#!/usr/bin/env python3
"""Surveille les textes officiels de l'outil dans les fichiers ouverts de la DILA (LEGI et Journal officiel).
Compare chaque article de src/coeur/textes.js aux mises à jour quotidiennes, liste les textes récents sur la commande publique,
et prépare le nouveau texte des articles réécrits. Il ne décide de rien : une personne relit, corrige les règles, puis publie.
Usage : python3 build/surveiller_textes.py <rapport.md> [--depuis AAAA-MM-JJ] [--proposer]
Codes de sortie : 0 rien à signaler, 3 quelque chose à lire, 1 surveillance impossible."""
import datetime, html, io, json, os, re, subprocess, sys, tarfile

BASE, SUIVI, TEXTES = os.environ.get('SOURCE_DILA', 'https://echanges.dila.gouv.fr/OPENDATA/'), 'docs/sources/surveillance.json', 'src/coeur/textes.js'
SUJET = re.compile(r'march[ée]s?\s+publics?|commande publique|seuils? de proc[ée]dure|proc[ée]dures? formalis[ée]e|donn[ée]es essentielles|cahiers? des clauses administratives g[ée]n[ée]rales|r[ée]cip[ée]rocit[ée]|contrats? de concession|^loi.{0,40}de finances pour \d{4}', re.I)
NATURES = {'LOI', 'ORDONNANCE', 'DECRET', 'DECRET_LOI', 'ARRETE', 'AVIS', 'CIRCULAIRE', 'RAPPORT'}
def arret(m): print('SURVEILLANCE IMPOSSIBLE :', m); sys.exit(1)
def prendre(u):
    r = subprocess.run(['curl', '-sfL', '--retry', '3', '--max-time', '600', u], capture_output=True)
    if r.returncode: arret('adresse injoignable : ' + u)
    return r.stdout
def balise(x, n):
    m = re.search(rf'<{n}(?:\s[^>]*)?>(.*?)</{n}>', x, re.S); return m[1].strip() if m else ''
def en_clair(x):
    x = re.sub(r'<br\s*/?>|</p>|</div>|</tr>', '\n', x); x = html.unescape(re.sub(r'<[^>]+>', '', x)).replace('\xa0', ' ')
    return '\n'.join(l for l in (re.sub(r'[ \t]+', ' ', l).strip() for l in x.split('\n')) if l)
nu = lambda s: re.sub(r'[\W_]+', ' ', s.replace('œ', 'oe').lower()).strip()
def lots(famille, depuis):
    """Fichiers quotidiens publiés depuis la date, elle comprise. S'arrête si la DILA a déjà retiré ceux du début : rien n'est sauté en silence."""
    page = prendre(BASE + famille + '/').decode('utf8', 'replace'); noms = sorted(set(re.findall(rf'href="({famille}_(\d{{8}})-\d{{6}}\.tar\.gz)"', page)))
    if not noms: arret(famille + ' : aucun fichier')
    limite = depuis.replace('-', '')
    # Le fichier du jour paraît le soir, après le passage du robot : le jour du dernier passage est donc repris.
    return [n for n, d in noms if d >= limite], noms[0][1] > limite
def lire(nom, famille, garder, utile=lambda chemin, octets: True):
    with tarfile.open(fileobj=io.BytesIO(prendre(BASE + famille + '/' + nom)), mode='r:gz') as t:
        for m in t:
            if m.isfile() and m.name.endswith('.xml') and garder(m.name):
                b = t.extractfile(m).read()
                if utile(m.name, b): yield m.name, b.decode('utf8', 'replace')

source = open(TEXTES, encoding='utf8').read(); debut = source.index('const TEXTES = ') + 15; fin = source.index('; // nodate : textes officiels', debut)
textes = json.loads(source[debut:fin]); lu_le = re.search(r"VERIFIE_LE = '([\d-]+)'", source)[1]
try: suivi = json.load(open(SUIVI, encoding='utf8'))
except FileNotFoundError: suivi = {'jusquau': lu_le}
args = sys.argv[1:]; depuis = args[args.index('--depuis') + 1] if '--depuis' in args else suivi['jusquau']; aujourd = datetime.date.today().isoformat()
# Un identifiant suivi de « # » désigne un extrait (CCAG, décret) : plusieurs extraits peuvent venir du même article.
socle = lambda t: t['id'].split('#')[0]
extraits, articles, blocs = {}, {t['id']: t for t in textes if t['id'].startswith('LEGIARTI') and '#' not in t['id']}, {}
for t in textes:
    if '#' in t['id'] and t['id'].startswith('LEGIARTI'): extraits.setdefault(socle(t), []).append(t)
    elif t['id'].startswith('JORFTEXT'): blocs.setdefault(socle(t), []).append(t['ref'])
# Un article ajouté ou changé ailleurs dans un cahier peut changer le sens d'un extrait : le cahier entier est suivi.
for i, nom in {'LEGITEXT000043315621': 'CCAG-Travaux', 'LEGITEXT000043315327': 'CCAG-Fournitures et services', 'LEGITEXT000043319725': 'CCAG-Prestations intellectuelles'}.items():
    if any(t['ref'].startswith(nom) for t in textes): blocs[i] = [nom]

legi, trou1 = lots('LEGI', depuis); jorf, trou2 = lots('JORF', depuis)
vus, nouveaux, voisins, recents = {}, {}, {}, {}
IDENTIFIANTS = {i.encode() for i in (*articles, *extraits)}; NUMERO = re.compile(rb'LEGIARTI\d{12}')
def concerne(chemin, octets): return any(b in chemin for b in blocs) or not IDENTIFIANTS.isdisjoint(NUMERO.findall(octets))
for n in legi:
    for chemin, x in lire(n, 'LEGI', lambda c: '/article/' in c, concerne):
        i = balise(x, 'ID')
        # Une nouvelle rédaction porte un autre identifiant, mais cite toutes les précédentes dans <VERSIONS>.
        anciens = set(re.findall(r'<LIEN_ART[^>]*\bid="(LEGIARTI\d+)"', balise(x, 'VERSIONS'))) & (set(articles) | set(extraits))
        if i in articles or i in extraits: vus[i] = x
        for a in anciens - {i}: nouveaux.setdefault(a, {})[i] = x
        for b in blocs:
            if b in chemin and lu_le < balise(x, 'DATE_DEBUT') < '2999' and balise(x, 'ETAT'): voisins.setdefault(b, set()).add((balise(x, 'NUM'), balise(x, 'DATE_DEBUT'), balise(x, 'ETAT')))
for n in jorf:
    for _, x in lire(n, 'JORF', lambda c: '/texte/version/' in c):
        titre = en_clair(balise(x, 'TITREFULL')); nature = balise(x, 'NATURE')
        if SUJET.search(titre) and (nature in NATURES or not nature) and depuis <= balise(x, 'DATE_PUBLI') < '2999' and not re.search(r'nomination|d[ée]l[ée]gation de signature|concours', titre, re.I): recents[balise(x, 'ID')] = (balise(x, 'DATE_PUBLI'), titre)

changes, avenir, propose, EN_VIGUEUR = [], [], [], ('VIGUEUR', 'VIGUEUR_DIFF') # publié, applicable à la date déjà connue
for i, t in articles.items():
    suites = {k: x for k, x in nouveaux.get(i, {}).items() if balise(x, 'DATE_DEBUT') > t['depuis']}
    x = vus.get(i); finie = balise(x, 'DATE_FIN') if x else ''; statut = balise(x, 'ETAT') if x else ''
    corrige = bool(x) and statut == 'VIGUEUR' and nu(en_clair(balise(balise(x, 'BLOC_TEXTUEL'), 'CONTENU'))) != nu(t['texte'])
    for k, y in sorted(suites.items(), key=lambda z: balise(z[1], 'DATE_DEBUT')):
        d = balise(y, 'DATE_DEBUT'); (changes if d <= aujourd else avenir).append((t, d, balise(y, 'ETAT'), k, en_clair(balise(balise(y, 'BLOC_TEXTUEL'), 'CONTENU')), en_clair(balise(balise(y, 'NOTA'), 'CONTENU'))))
    if not suites and x and (statut not in EN_VIGUEUR or not finie.startswith('2999')): (changes if statut not in EN_VIGUEUR or finie <= aujourd else avenir).append((t, finie, statut, '', '', ''))
    elif corrige: changes.append((t, balise(x, 'DATE_DEBUT'), 'texte corrigé', i, en_clair(balise(balise(x, 'BLOC_TEXTUEL'), 'CONTENU')), en_clair(balise(balise(x, 'NOTA'), 'CONTENU'))))

for i, l in extraits.items(): # le passage est cherché dans l'article entier ; rien n'est proposé d'office, l'extrait se redécoupe avec build/extraire_sources.py
    x = vus.get(i); suites = sorted(((balise(y, 'DATE_DEBUT'), k, y) for k, y in nouveaux.get(i, {}).items() if balise(y, 'DATE_DEBUT') > l[0]['depuis']))
    for t in l:
        for d, k, y in suites:
            neuf = en_clair(balise(balise(y, 'BLOC_TEXTUEL'), 'CONTENU')); (changes if d <= aujourd else avenir).append((t, d, balise(y, 'ETAT') + (', passage inchangé' if nu(t['texte']) in nu(neuf) else ''), k, neuf, None))
        if not suites and x and balise(x, 'ETAT') not in EN_VIGUEUR: changes.append((t, balise(x, 'DATE_FIN'), balise(x, 'ETAT'), '', '', None))
        elif not suites and x and nu(t['texte']) not in nu(en_clair(balise(balise(x, 'BLOC_TEXTUEL'), 'CONTENU'))): changes.append((t, balise(x, 'DATE_DEBUT'), 'texte corrigé', i, en_clair(balise(balise(x, 'BLOC_TEXTUEL'), 'CONTENU')), None))

fr = lambda d: '/'.join(reversed(d.split('-'))); L = [f'# Textes officiels : surveillance du {fr(aujourd)}', '', f'{len(articles) + len(extraits)} articles comparés aux fichiers ouverts de la DILA, du {fr(depuis)} au {fr(aujourd)} ({len(legi)} fichiers LEGI, {len(jorf)} fichiers du Journal officiel).', '']
if trou1 or trou2: L += ['**Attention : des fichiers quotidiens de cette période ont déjà été retirés par la DILA. Les textes doivent être relus à la main sur Légifrance.**', '']
def concernees(ref):
    """Les phrases de l'outil qui s'appuient sur ce texte : ce sont elles qu'il faut relire (RG-62)."""
    outil = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'affirmations.js')
    try: r = subprocess.run(['node', outil, ref], capture_output=True, text=True, timeout=120)
    except (OSError, subprocess.TimeoutExpired): return ['- Phrases concernées : liste indisponible, chercher la référence dans `docs/relecture/`.']
    l = [x for x in r.stdout.split('\n') if x]; return [f'- Phrases de l’outil à relire : {len(l)}'] + ['  - ' + x for x in l[:60]] if not r.returncode else ['- Phrases concernées : liste indisponible.']
def bloc(titre, liste):
    if not liste: return
    L.extend([f'## {titre}', ''])
    for t, d, e, k, neuf, _ in liste: L.extend([f"### {t['ref']}, {t['code']}", '', f"- À compter du {fr(d) if d else 'date inconnue'}, état « {e.lower() or 'inconnu'} ».", f"- Texte embarqué : {t['lien']}", *concernees(t['ref'])] + ([f"- Nouvelle rédaction : https://www.legifrance.gouv.fr/{'loda' if '#' in t['id'] else 'codes'}/article_lc/{k}/{d}", '', '<details><summary>Ancien et nouveau texte</summary>', '', '**Ancien**', '', *('> ' + l for l in t['texte'].split('\n')), '', '**Nouveau**', '', *('> ' + l for l in neuf.split('\n')), '', '</details>'] if k else ['- Aucune nouvelle rédaction trouvée : article peut-être abrogé.']) + [''])
bloc('Articles changés', changes); bloc('Articles qui vont changer', avenir)
if voisins: L += ['## Cahiers et arrêtés cités : articles modifiés dans le même texte', ''] + [f"- {', '.join(blocs[b])} : " + '; '.join(f'article {n} au {fr(d)} ({e.lower()})' for n, d, e in sorted(v)) for b, v in voisins.items()] + ['']
if recents: L += ['## Journal officiel : textes récents à lire', '', 'Une loi peut créer un seuil sans modifier l’article du code. Ces textes sont trouvés par leur titre : la liste peut en oublier.', ''] + [f'- {fr(d)} : [{t}](https://www.legifrance.gouv.fr/jorf/id/{i})' for i, (d, t) in sorted(recents.items(), key=lambda z: z[1])] + ['']
L += ['## Avant de publier', '', '- [ ] Relire chaque texte sur Légifrance.', '- [ ] Dire si une règle, un seuil ou un modèle doit changer (`src/coeur/seuils.js`, `familles.js`, `trames.js`).', '- [ ] Relire les phrases concernées, corriger les passages recopiés, puis noter la relecture (`node build/relire.js`).', '- [ ] Ajouter un test pour chaque règle changée.', '- [ ] Faire valider par un juriste ou un acheteur nommé.', '']
a_lire = bool(changes or avenir or voisins or recents or trou1 or trou2)
if not a_lire: L = L[:4] + ['Rien à signaler.', '']
open(args[0], 'w', encoding='utf8').write('\n'.join(L)); print('\n'.join(L)[:3000])
if '--proposer' in args:
    for t, d, e, k, neuf, nota in changes:
        if not k or not neuf or nota is None: continue
        t.update({'id': k, 'depuis': d, 'texte': neuf, 'nota': nota, 'lien': f'https://www.legifrance.gouv.fr/codes/article_lc/{k}/{d}'}); propose.append(t['ref'])
    if propose: open(TEXTES, 'w', encoding='utf8').write((source[:debut] + json.dumps(textes, ensure_ascii=False, indent=1) + source[fin:]).replace(f"VERIFIE_LE = '{lu_le}'", f"VERIFIE_LE = '{aujourd}'")); print('Nouveau texte proposé pour :', ', '.join(propose))
json.dump({'jusquau': aujourd}, open(SUIVI, 'w', encoding='utf8')); sys.exit(3 if a_lire else 0)

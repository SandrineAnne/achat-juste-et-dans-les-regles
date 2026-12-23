#!/usr/bin/env python3
"""Construit src/referentiels/referentiels.zip : communes, groupements, adresses, services de l'État, codes d'achat, index de prix, marchés et avis publiés, monuments protégés, vacances scolaires, comptes des collectivités.
Tout vient de fichiers officiels. Une donnée absente reste vide ; un recoupement qui échoue arrête la fabrication.
Usage : python3 build/referentiels.py telecharger <dossier>          (environ 6 Go, connexion nécessaire)
        python3 build/referentiels.py construire <dossier> <AAAA-MM-JJ de téléchargement>
        python3 build/referentiels.py comptes <dossier>               (refait seulement les comptes, environ 110 Mo)
Dépendance de fabrication : duckdb (lecture des fichiers Sirene)."""
import collections, csv, datetime, glob, html, json, os, re, subprocess, sys, unicodedata, urllib.parse, xml.etree.ElementTree as ET, zipfile, zoneinfo
csv.field_size_limit(10 ** 8)

MILLESIME = 2026  # nodate : millésime du code officiel géographique, à changer chaque année
INSEE = 'https://www.insee.fr/fr/statistiques/fichier/8740222/'
SOURCES = {
    'annuaire.tar.bz2': 'https://lecomarquage.service-public.gouv.fr/donnees_locales_v4/all_latest.tar.bz2',
    'communes_geoapi.json': 'https://geo.api.gouv.fr/communes?fields=nom,code,codesPostaux,siren,codeEpci,population,codeDepartement,codeRegion,type,zone,centre&type=commune-actuelle',
    'banatic.xlsx': 'https://www.banatic.interieur.gouv.fr/consultation/api/export/pregenere/telecharger/France',
    'cpv.gc': 'https://raw.githubusercontent.com/OP-TED/eForms-SDK/main/codelists/cpv.gc',
    'reglement_cpv.xhtml': 'http://publications.europa.eu/resource/celex/32008R0213',
    'index_insee.xml': 'https://api.insee.fr/series/BDM/data/INDEX-BT-TP-DIV-IM-2010?lastNObservations=1',
    f'v_commune_{MILLESIME}.csv': INSEE + f'v_commune_{MILLESIME}.csv', f'v_departement_{MILLESIME}.csv': INSEE + f'v_departement_{MILLESIME}.csv', f'v_mvt_commune_{MILLESIME}.csv': INSEE + f'v_mvt_commune_{MILLESIME}.csv',
    'merimee.csv': 'https://ministere-culture.s3.sbg.io.cloud.ovh.net/POP/merimee.csv',
    'spr.csv': 'https://ministere-culture.s3.sbg.io.cloud.ovh.net/SPR/liste_sites_patrimoniaux_remarquables.csv',
    'vacances.csv': 'https://data.education.gouv.fr/api/explore/v2.1/catalog/datasets/fr-en-calendrier-scolaire/exports/csv?delimiter=%3B',
    'academies.json': 'https://data.education.gouv.fr/api/explore/v2.1/catalog/datasets/fr-en-annuaire-education/records?limit=200&group_by=code_departement%2C%20libelle_academie&select=count(*)%20as%20n',
}
BOAMP = 'https://boamp-datadila.opendatasoft.com/api/explore/v2.1/catalog/datasets/boamp/exports/jsonl?'
MOIS_AVIS = 15  # avis des quinze derniers mois
OFGL = 'https://data.ofgl.fr/api/explore/v2.1/catalog/datasets/'
# Comptes du budget principal : le jeu, et la colonne qui désigne la collectivité. « com_code » suit les fusions de communes.
COMPTES = {'ofgl-base-communes': 'com_code', 'ofgl-base-gfp': 'siren', 'ofgl-base-syndicats': 'siren', 'ofgl-base-ccas-cias': 'siren'}
RF, DF, EB, REMB, DETTE, FDR, EQUIP = AGREGATS = ['Recettes de fonctionnement', 'Dépenses de fonctionnement', 'Epargne brute', "Remboursements d'emprunts hors GAD", 'Encours de dette', 'Fonds de roulement', "Dépenses d'équipement"]
# Jeux dont l'adresse change à chaque mise à jour : retrouvés par leur titre dans le catalogue data.gouv.fr.
CATALOGUE = {'base-sirene-des-entreprises-et-de-leurs-etablissements-siren-siret': [(r'^Sirene : Fichier StockUniteLegale - .*parquet', 'unites.parquet'), (r'^Sirene : Fichier StockEtablissement - .*parquet', 'etablissements.parquet')],
             '5cd57bf68b4c4179299eb0e9': [(rf'^decp-{a}\.json$', f'decp-{a}.json') for a in (MILLESIME - 1, MILLESIME)]}
DROM = {'971': 'Guadeloupe', '972': 'Martinique', '973': 'Guyane', '974': 'La Réunion', '976': 'Mayotte'}
TYPES = {'mairie', 'epci', 'prefecture', 'sous_pref', 'ta', 'tresorerie', 'sdac'}
NATURES_JURIDIQUES = (7210, 7229, 7340, 7343, 7344, 7345, 7346, 7348, 7349, 7353, 7354, 7355, 7361)

def arret(m): sys.exit('REFUSÉ : ' + m)
def plier(s): return re.sub(r'[^a-z0-9]+', ' ', unicodedata.normalize('NFD', s.lower().replace('œ', 'oe').replace('æ', 'ae')).encode('ascii', 'ignore').decode()).strip()
def net(x): return re.sub(r'\s+', ' ', str(x or '')).strip()
def luhn(n): return sum(sum(divmod(int(c) * (1 + i % 2), 10)) for i, c in enumerate(reversed(n))) % 10 == 0
def telephone(x):
    n = re.sub(r'\D', '', net(x)); return ' '.join(re.findall('..', n)) if len(n) == 10 else net(x) if n else ''

def telecharger_comptes(d):
    os.makedirs(os.path.join(d, 'comptes'), exist_ok=True)
    for jeu, cle in COMPTES.items():
        q = {'delimiter': ';', 'select': f'exer,{cle} as qui,agregat,montant', 'where': f"exer>=date'{MILLESIME - 5}' and type_de_budget=\"Budget principal\" and agregat in (" + ','.join(f'"{a}"' for a in AGREGATS) + ')'}
        subprocess.run(['curl', '-sfL', '--compressed', '--retry', '3', '-o', os.path.join(d, 'comptes', jeu + '.csv'), OFGL + jeu + '/exports/csv?' + urllib.parse.urlencode(q)], check=True)

def telecharger(d):
    os.makedirs(d, exist_ok=True); telecharger_comptes(d)
    prendre = lambda u, f, *o: subprocess.run(['curl', '-sfL', '--compressed', '--retry', '3', *o, '-o', os.path.join(d, f), u], check=True)
    for f, u in SOURCES.items(): prendre(u, f, *(['-H', 'Accept: application/xhtml+xml', '-H', 'Accept-Language: fra'] if 'europa' in u else []))
    for jeu, attendus in CATALOGUE.items():
        r = json.loads(subprocess.run(['curl', '-sfL', f'https://www.data.gouv.fr/api/1/datasets/{jeu}/'], check=True, capture_output=True).stdout)['resources']
        for motif, f in attendus:
            trouve = [x['url'] for x in r if re.search(motif, x['title'])]
            if not trouve: arret(f'{jeu} : aucun fichier « {motif} »')
            prendre(trouve[0], f)
    os.makedirs(os.path.join(d, 'boamp'), exist_ok=True); j = datetime.date.today()
    for k in range(MOIS_AVIS):
        a, m = divmod(j.year * 12 + j.month - 1 - k, 12); fin = divmod(j.year * 12 + j.month - k, 12); mois = f'{a}-{m + 1:02d}'
        prendre(BOAMP + urllib.parse.urlencode({'select': 'idweb,objet,famille,nomacheteur,dateparution,datelimitereponse,donnees', 'where': f"dateparution>=date'{mois}-01' and dateparution<date'{fin[0]}-{fin[1] + 1:02d}-01' and nature='APPEL_OFFRE' and (famille='FNS' or famille='MAPA')"}), f'boamp/{mois}.jsonl')
    subprocess.run(['tar', '-xjf', os.path.join(d, 'annuaire.tar.bz2'), '-C', d, '--no-same-owner'], check=True)

# ——— Lecture de chaque source ———
def lire_annuaire(d):
    services = {}
    for s in json.load(open(glob.glob(d + '/**/*local.json', recursive=True)[0], encoding='utf8'))['service']:
        types = {p['type_service_local'] for p in s.get('pivot') or []} & TYPES
        if types: services[s['id']] = {**s, 'types': types}
    competents = {}
    with zipfile.ZipFile(glob.glob(d + '/**/*commune.zip', recursive=True)[0]) as z:
        for n in z.namelist():
            for c in json.loads(z.read(n))['commune']: competents[c['code_insee_commune']] = {t['code_type_service_local']: t['organisme'] for t in c['type_service_local'] if t['code_type_service_local'] in TYPES}
    return services, competents
def coordonnees(s):
    """Adresse, code postal, ville, téléphone, courriel."""
    a = [x for x in s.get('adresse') or [] if net(x.get('numero_voie')) or net(x.get('service_distribution'))] or (s.get('adresse') or [])
    a = a[0] if a else {}
    return [', '.join(filter(None, (net(a.get(k)) for k in ('complement1', 'complement2', 'numero_voie', 'service_distribution')))), net(a.get('code_postal')), net(a.get('nom_commune')), telephone(((s.get('telephone') or [{}])[0]).get('valeur')), net((s.get('adresse_courriel') or [''])[0])]

CELLULE = re.compile(rb'<c r="([A-Z]+)\d+"[^>]*?(?:/>|>(.*?)</c>)', re.S)
def lire_banatic(d):
    p = subprocess.Popen(['unzip', '-p', d + '/banatic.xlsx', 'xl/worksheets/sheet1.xml'], stdout=subprocess.PIPE)
    propre = lambda b: net(html.unescape(re.sub(rb'<[^>]+>', b'', b or b'').decode()))
    un = lambda r, c: propre((re.search(rb'<c r="' + c + rb'\d+"[^>]*>(.*?)</c>', r, re.S) or [b'', b''])[1])
    tampon, tete, g = b'', None, {}
    while bloc := p.stdout.read(1 << 22):
        lignes = (tampon + bloc).split(b'</row>'); tampon = lignes.pop()
        for r in lignes:
            if tete is None:
                tete = {a.decode(): propre(b) for a, b in CELLULE.findall(r)}; col = {n: a.encode() for a, n in tete.items()}; continue
            s = un(r, col['N° SIREN'])
            if s not in g: g[s] = {**{tete[a.decode()]: propre(b) for a, b in CELLULE.findall(r)}, 'membres': []}
            g[s]['membres'].append(un(r, col['Siren membre']))
    noms = list(tete.values()); return g, noms[noms.index('Nombre de compétences exercées') + 1:noms.index('Autres') + 1]

def lire_sirene(d):
    import duckdb
    sql = f"""select u.siren, u.siren||u.nicSiegeUniteLegale siret, u.categorieJuridiqueUniteLegale j, e.codeCommuneEtablissement insee,
      concat_ws(' ', e.numeroVoieEtablissement, e.indiceRepetitionEtablissement, e.typeVoieEtablissement, e.libelleVoieEtablissement) voie, e.codePostalEtablissement cp, e.libelleCommuneEtablissement ville
      from '{d}/unites.parquet' u join '{d}/etablissements.parquet' e on e.siret = u.siren||u.nicSiegeUniteLegale
      where u.etatAdministratifUniteLegale='A' and u.categorieJuridiqueUniteLegale in {NATURES_JURIDIQUES}"""
    r = duckdb.connect().sql(sql); k = [x[0] for x in r.description]; return {x['siren']: x for x in (dict(zip(k, y)) for y in r.fetchall())}

def lire_cpv(d):
    codes = {}
    for r in ET.parse(d + '/cpv.gc').iter('Row'):
        v = {x.get('ColumnRef'): x.findtext('SimpleValue') or '' for x in r.findall('Value')}; codes[v['code']] = net(v['fra_label'])
    cles = collections.defaultdict(collections.Counter)
    for a, b in re.findall(r'(?<!\d)(\d{8})-(\d)(?!\d)', open(d + '/reglement_cpv.xhtml', encoding='utf8').read()): cles[a][b] += 1
    absents = [c for c in codes if c not in cles]
    if len(codes) != 9454 or absents: arret(f'codes européens : {len(codes)} codes, {len(absents)} sans clé dans le règlement')
    return [[c + '-' + cles[c].most_common(1)[0][0], codes[c]] for c in sorted(codes)]
def lire_index(d):
    sortie = []
    for s in ET.parse(d + '/index_insee.xml').iter():
        t = net(s.get('TITLE_FR')).replace('–', '-') if s.tag.endswith('Series') else ''
        m = re.match(r'^Index (?:du bâtiment|Travaux Publics|divers de la construction) - ([A-Za-z]+\d*[a-z]?) - (.+?) - Base 2010$', t)
        if m and s.get('SERIE_ARRETEE') != 'TRUE' and not m[2].startswith('Poste '): sortie.append([m[1], m[2].strip(' -'), s.get('IDBANK')])
    if len(sortie) < 60: arret(f'index de prix : {len(sortie)} seulement')
    return sorted(sortie)

def tribunaux(services, departements):
    """Ressorts lus dans l'article R. 221-3 du code de justice administrative, déjà présent dans la base juridique."""
    texte = re.search(r'"ref": "R\. 221-3".*?"texte": "((?:[^"\\]|\\.)*)"', open('src/coeur/textes.js', encoding='utf8').read(), re.S)
    if not texte: arret('article R. 221-3 absent de la base juridique')
    noms = {plier(n): c for c, n in departements.items()}; noms.update({'nord pas de calais': None, 'ville de paris': '75', 'reunion': '974'}); r = {}
    for siege, liste in re.findall(r'^([^:\n]+) : (.+?) ?[;.]$', json.loads('"' + texte[1] + '"'), re.M):
        for x in (['Nord', 'Pas-de-Calais'] if plier(liste) == 'nord pas de calais' else liste.split(',')):
            if plier(x) in noms: r[noms[plier(x)]] = siege.strip()
    manque = set(departements) - set(r)
    if manque: arret(f'départements sans tribunal : {sorted(manque)}')
    outre = {'Basse-Terre': 'Guadeloupe', 'Cayenne': 'Guyane', 'Mamoudzou': 'Mayotte', 'Saint-Denis': 'La Réunion', 'Schœlcher': 'Martinique'}
    par_nom = {s['nom'].split(' - ', 1)[1]: s['id'] for s in services.values() if 'ta' in s['types']}
    return {d: (v, par_nom[outre.get(v, v)]) for d, v in r.items()}

def un_par_un(chemin):
    """Lit la liste des marchés sans charger le fichier entier (jusqu'à 1 Go)."""
    lecteur = json.JSONDecoder()
    with open(chemin, encoding='utf8') as f:
        t = f.read(1 << 20); t = t[t.index('[', t.index('"marches"')) + 1:]; i = 0
        while True:
            while i < len(t) and t[i] in ' \n\r\t,': i += 1
            if i < len(t) and t[i] == ']': return
            try: x, i = lecteur.raw_decode(t, i)
            except ValueError:
                suite = f.read(1 << 22)
                if not suite: arret(f'{chemin} : fichier incomplet')
                t = t[i:] + suite; i = 0; continue
            yield x

def marches(d, acheteurs, codes, jusque):
    """Marchés publiés, sans accord-cadre ni bon de commande : leur montant est un maximum estimé, pas un prix."""
    vus, r, rejets = set(), [], collections.Counter()
    for f in sorted(glob.glob(d + '/decp-*.json')):
        for x in un_par_un(f):
            liste = lambda a, b: (x.get(a) or {}).get(b) or []
            siren = str((x.get('acheteur') or {}).get('id') or '')[:9]; objet = net(x.get('objet')).replace('\t', ' '); montant = x.get('montant'); date = str(x.get('dateNotification') or ''); cpv = str(x.get('codeCPV') or '')[:8]
            motif = ('hors périmètre' if siren not in acheteurs else 'accord-cadre' if 'Accord-cadre' in liste('techniques', 'technique') or {'Bons de commande', 'Marchés subséquents'} & set(liste('modalitesExecution', 'modaliteExecution'))
                     else 'montant' if not isinstance(montant, (int, float)) or not 5000 <= montant <= 1000000 else 'date' if not f'{MILLESIME - 1}-01-01' <= date <= jusque else 'code' if cpv not in codes else 'objet' if len(objet) < 12 else '')
            cle = (siren, plier(objet), round(montant or 0), date) if not motif else None
            if motif or cle in vus: rejets[motif or 'doublon'] += 1; continue
            vus.add(cle); n = x.get('offresRecues'); p = str(x.get('procedure') or '')
            r.append([cpv, acheteurs[siren], str(round(montant)), date[2:].replace('-', ''), str(n) if isinstance(n, int) and 0 < n < 200 else '', 'S' if p.startswith('Marché passé sans') else 'A' if p == 'Procédure adaptée' else 'F', objet[:120] + ('…' if len(objet) > 120 else '')])
    print('marchés gardés', len(r), dict(rejets)); return sorted(r)

def successeurs(d, actuels):
    """Ancien code de commune → code actuel, par la liste officielle des changements (fusions, changements de code). Une commune partagée en plusieurs est écartée."""
    suite = collections.defaultdict(set)
    for r in csv.DictReader(open(f'{d}/v_mvt_commune_{MILLESIME}.csv', encoding='utf-8-sig')):
        if r['TYPECOM_AP'] == 'COM' and r['COM_AV'] != r['COM_AP']: suite[r['COM_AV']].add(r['COM_AP'])
    for r in csv.DictReader(open(f'{d}/v_commune_{MILLESIME}.csv', encoding='utf-8-sig')):
        if r['TYPECOM'] == 'ARM': suite[r['COM']] = {r['COMPARENT']}  # arrondissements de Paris, Lyon et Marseille
    def trouver(c, vus=()):
        if c in actuels: return c
        r = {trouver(x, (*vus, c)) for x in suite.get(c, ()) if x not in vus} - {None}
        return r.pop() if len(r) == 1 else None
    return trouver
def monuments(d, no_com, geo):
    """Immeubles protégés au titre des monuments historiques et sites patrimoniaux remarquables, ramenés à la commune actuelle."""
    trouver = successeurs(d, no_com); par_nom = collections.defaultdict(set)
    for c in geo: par_nom[c['codeDepartement'], plier(c['nom'])].add(c['code'])
    sortie, perdus = [], []
    for x in csv.DictReader(open(d + '/merimee.csv', encoding='utf-8-sig'), delimiter='|'):
        codes = {trouver(c) for c in re.findall(r'\b(?:\d{5}|2[AB]\d{3})\b', x['COG_Insee_lors_de_la_protection'])} - {None}
        if not codes:
            m = par_nom.get((x['Departement_format_numerique'], plier(x['Commune_forme_editoriale'])), set()); codes = m if len(m) == 1 else set()
        if not codes: perdus.append(x['Reference']); continue
        t = plier(x['Typologie_de_la_protection'] + ' ' + x['Date_et_typologie_de_la_protection']); p = ('C' if 'classe' in t else '') + ('I' if 'inscri' in t else '')
        nom = net(x['Titre_editorial_de_la_notice']) or net(x['Denomination_de_l_edifice'])
        if not nom: arret(x['Reference'] + ' : monument sans nom')
        for c in codes: sortie.append([no_com[c], nom[:110] + ('…' if len(nom) > 110 else ''), net(x['Adresse_forme_editoriale'])[:80], p, x['Reference']])
    # Les lignes sans numéro sont des projets « à l’étude » : elles ne sont pas encore protégées.
    sites = {trouver(x['code_insee']) for x in csv.DictReader(open(d + '/spr.csv', encoding='utf-8-sig'), delimiter=';') if x['numero_du_spr'].strip()} - {None}
    print('monuments', len(sortie), 'sans commune actuelle', len(perdus), '| communes avec un site patrimonial remarquable', len(sites))
    if len(sortie) < 45000 or len(perdus) > 200 or len(sites) < 700: arret('liste des monuments incomplète')
    sortie.sort(key=lambda l: (l[0], plier(l[1]), l[4])); return [[str(l[0])] + l[1:] for l in sortie], sorted(sites)
def calendrier_connu(conges):
    """Date médiane de fin du calendrier. Les académies ne publient pas toutes aussi loin : le maximum (Mayotte, 2029) cacherait un calendrier presque épuisé ailleurs."""
    fin = {}
    for x in conges: fin[x[0]] = max(fin.get(x[0], ''), x[3])
    return sorted(fin.values())[len(fin) // 2]
def vacances(d, departements, date):
    """Vacances des élèves par académie, dates de Paris. Le premier jour suit la classe ; le dernier est celui de la reprise."""
    memes = {'La Réunion': 'Réunion', 'Polynésie Française': 'Polynésie'}
    aca = {(x['code_departement'][1:] if x['code_departement'][0] == '0' else x['code_departement']): memes.get(x['libelle_academie'], x['libelle_academie']) for x in json.load(open(d + '/academies.json', encoding='utf8'))['results']}
    jour = lambda t, zone: datetime.datetime.fromisoformat(t).astimezone(zoneinfo.ZoneInfo(zone)).date().isoformat(); utiles = {aca[c] for c in departements}; r = set()
    for x in csv.DictReader(open(d + '/vacances.csv', encoding='utf-8-sig'), delimiter=';'):
        if x['location'] not in utiles or x['population'] not in ('-', 'Élèves', 'Élèves du premier degré') or 'acances' not in x['description']: continue
        if not x['end_date'] or x['end_date'][:10] == x['start_date'][:10]: continue
        a, b = jour(x['start_date'], 'Europe/Paris'), jour(x['end_date'], 'Europe/Paris')
        r.add((x['location'], net(x['description']), a, b))
    manque = utiles - {x[0] for x in r}; derniere = {q: max(b for l, _, _, b in r if l == q) for q in utiles - manque}
    # Calendrier épuisé (la Martinique dès avril 2027) : la dernière période est gardée, pour que l'écran dise où il s'arrête.
    r = {x for x in r if x[3] >= date or x[3] == derniere[x[0]]}; finis = sorted(q for q, b in derniere.items() if b < date)
    if finis: print('Vacances : calendrier terminé pour', ', '.join(finis))
    if manque: arret(f'académies sans vacances : {sorted(manque)}')
    if any(not 4 <= (datetime.date.fromisoformat(b) - datetime.date.fromisoformat(a)).days <= 80 for _, _, a, b in r): arret('durée de vacances invraisemblable')
    return sorted(map(list, r), key=lambda l: (l[0], l[2])), aca
POIDS = re.compile(r'^(.{2,60}?)\s*[:=(–-]?\s*(\d{1,3})(?:[.,]0+)?\s*(?:%|points?|pts?|sur 100|/\s*100)\)?\s*[.;,]?$', re.I)
def criteres_publies(o, i):
    """Critères et poids, seulement s'ils sont écrits clairement et font exactement 100."""
    brut, r = (i.get('procedure') or {}).get('criteresAttrib') if 'criteresAttrib' in (i.get('procedure') or {}) else None, []
    c = i.get('criteres') if isinstance(i.get('criteres'), dict) else {}
    if c.get('criterePondere'):
        l = c['criterePondere']; r = [(net(x.get('critere')), net(x.get('criterePCT'))) for x in (l if isinstance(l, list) else [l])]
    else:
        libre = c.get('critereLibre') or brut or ''
        for ligne in (libre if isinstance(libre, list) else re.split(r'[\n;]', str(libre))):
            m = POIDS.match(re.sub(r'^[\s•*\-–]*(?:crit[èe]res?\s+)?(?:n°\s*)?\d{0,2}\s*[.):°-]*\s*', '', net(ligne), flags=re.I))
            if m: r.append((re.sub(r'[\s:,(–-]*(?:pond[ée]r[ée]e?s?|notations?|not[ée]e?s?|pond[ée]ration)?(?: [àa]| sur)?[\s:,(–-]*$', '', m[1], flags=re.I), m[2]))
    r = [(re.sub(r'^(?:[–—•-]|o(?= ))\s*', '', n), p) for n, p in r]
    # Un chiffre dans le nom d’un critère trahit un sous-critère mal découpé : on préfère ne rien reprendre.
    if any(re.search(r'\d', n) for n, _ in r): return ''
    if not 2 <= len(r) <= 8 or not all(re.fullmatch(r'\d{1,3}([.,]0+)?', p) and re.search(r'[^\W\d]{3}', n) for n, p in r) or sum(int(float(p.replace(',', '.'))) for _, p in r) != 100: return ''
    return '|'.join((n[0].upper() + (n[1:].lower() if n.isupper() else n[1:]))[:60].replace('|', ' ').replace('~', ' ') + '~' + str(int(float(p.replace(',', '.')))) for n, p in r)
def avis(d, acheteurs, geo, no_com, codes):
    """Avis de procédure adaptée publiés au BOAMP par des communes et groupements. Aucun nom ni coordonnée de contact n'est repris."""
    par_cp = {(cp, plier(c['nom'])): str(no_com[c['code']]) for c in geo for cp in c['codesPostaux']}; vus, r, rejets = {}, [], collections.Counter()
    for f in sorted(glob.glob(d + '/boamp/*.jsonl')):
        for ligne in open(f, encoding='utf8'):
            x = json.loads(ligne); D = x['donnees'] if isinstance(x['donnees'], dict) else json.loads(x['donnees']); forme = next(iter(D)); o = D[forme]; i = o.get('initial') or {}; org = o.get('organisme') or {}
            if forme == 'FNSimple':
                qui = acheteurs.get(re.sub(r'\D', '', str(org.get('codeIdentificationNational') or ''))[:9]); m = i.get('natureMarche') or {}; nature = m.get('natureMarche') or {}
                cpv = str((((m.get('codeCPV') or {}).get('objetPrincipal') or {}).get('classPrincipale')) or '')[:8]; adaptee = any(k.startswith('procedureAdaptee') for k in i.get('procedure') or {})
            else:
                a = org.get('adr') or {}; nom = re.sub(r'^(?:mairie|commune|ville)(?: (?:de|d|du|des))? ', '', plier(net(org.get('acheteurPublic'))) + ' ').strip()
                qui = par_cp.get((net(a.get('cp')), nom)) or (par_cp.get((net(a.get('cp')), plier(net(a.get('ville'))))) if nom in ('', 'mairie', 'commune', 'ville') else None)
                nature = i.get('natureMarche') or {}; cpv = ''; adaptee = 'procedureAdaptee' in (i.get('procedure') or {}); m = {}
            n = next((c for k, c in (('travaux', 'T'), ('fournitures', 'F'), ('services', 'S')) if isinstance(nature, dict) and k in nature), ''); objet = net(x['objet']).replace('\t', ' ')
            motif = ('hors périmètre' if not qui else 'procédure' if not adaptee else 'nature' if not n else 'concession' if re.search(r'delegation de service|concession', plier(objet)) else 'objet' if len(objet) < 12 else '')
            if motif: rejets[motif] += 1; continue
            fin = str(x.get('datelimitereponse') or '')[:10]; delai = (datetime.date.fromisoformat(fin) - datetime.date.fromisoformat(x['dateparution'])).days if fin else 0
            lots = (i.get('lots') or {}).get('lot') if isinstance(i.get('lots'), dict) else None; nl = len(lots) if isinstance(lots, list) else 1 if lots else 0
            cle = (qui, plier(objet)); rejets['republié'] += cle in vus
            vus[cle] = [x['idweb'], qui, x['dateparution'][2:].replace('-', ''), str(delai) if 3 <= delai <= 120 else '', cpv if cpv in codes else '', n, str(nl) if nl > 1 else '', criteres_publies(o, i), objet[:120] + ('…' if len(objet) > 120 else '')]
    r = sorted(vus.values(), key=lambda l: (l[4], l[0])); print('avis gardés', len(r), dict(rejets), 'avec critères chiffrés', sum(1 for l in r if l[7]))
    if len(r) < 10000: arret('trop peu d’avis')
    return r

def comptes(d, communes, groupements):
    """Une ligne par acheteur : recettes, épargne brute de trois années, emprunts remboursés, dette, réserves, équipement moyen, nombre d'années de la moyenne.
    L'exercice retenu est le dernier dont presque toutes les communes sont publiées. Un compte absent n'a pas de ligne : l'outil le dit et demande les chiffres."""
    lus = {}
    for jeu in COMPTES:
        x = lus[jeu] = collections.defaultdict(dict)
        with open(os.path.join(d, 'comptes', jeu + '.csv'), encoding='utf-8-sig', newline='') as f:
            for r in csv.DictReader(f, delimiter=';'):
                k = (int(r['exer'][:4]), r['agregat']); x[r['qui']][k] = x[r['qui']].get(k, 0) + float(r['montant'] or 0)
    nb = {a: sum(1 for x in lus['ofgl-base-communes'].values() if (a, RF) in x) for a in range(MILLESIME - 5, MILLESIME + 1)}
    complets = [a for a, n in nb.items() if n >= .97 * len(communes)]
    if not complets: arret(f'comptes : aucune année complète ({nb})')
    y = max(complets); entier = lambda v: str(round(v)); sortie, refus = [], []
    def ligne(qui, x):
        if (y, RF) not in x or (y, FDR) not in x: return
        if abs(x[y, RF] - x[y, DF] - x[y, EB]) > 1: refus.append(qui)  # recettes moins dépenses : l'épargne publiée doit s'y retrouver
        equip = [x[a, EQUIP] for a in range(y - 4, y + 1) if (a, EQUIP) in x]
        sortie.append([qui, entier(x[y, RF]), *(entier(x[a, EB]) if (a, EB) in x else '' for a in (y - 2, y - 1, y)), entier(x[y, REMB]), entier(x[y, DETTE]), entier(x[y, FDR]), entier(sum(equip) / len(equip)), str(len(equip))])
    ens = {**lus['ofgl-base-syndicats'], **lus['ofgl-base-gfp']}
    for i, c in enumerate(communes): ligne(str(i), lus['ofgl-base-communes'].get(c[0], {}))
    n_com = len(sortie)
    for i, g in enumerate(groupements): ligne('g' + str(i), ens.get(g[0], {}))
    n_gro = len(sortie) - n_com
    for i, c in enumerate(communes):
        if c[15]: ligne('a' + str(i), lus['ofgl-base-ccas-cias'].get(c[15][:9], {}))
    if refus: arret(f'comptes : épargne incohérente pour {refus[:5]}')
    if n_com < .97 * len(communes) or n_gro < .9 * len(groupements): arret(f'comptes : {n_com} communes et {n_gro} groupements seulement')
    return sortie, {'comptes': y, 'comptesCommunes': n_com, 'comptesGroupements': n_gro, 'comptesCcas': len(sortie) - n_com - n_gro}

EN_COLONNES = ('marches', 'avis', 'monuments', 'comptes')
def ecrire(nom, t): return ('\x1e'.join('\n'.join(l[k] for l in t) for k in range(len(t[0]))) if nom in EN_COLONNES else '\n'.join('\t'.join(l) for l in t)).encode()
def enfermer(fichiers):
    with zipfile.ZipFile('src/referentiels/referentiels.zip', 'w', zipfile.ZIP_DEFLATED, compresslevel=9) as z:
        for n, t in fichiers.items(): i = zipfile.ZipInfo(n, (1980, 1, 1, 0, 0, 0)); i.compress_type = zipfile.ZIP_DEFLATED; z.writestr(i, t, compresslevel=9)

def seulement_comptes(d):
    """Refait les comptes sans toucher aux autres listes."""
    telecharger_comptes(d)
    with zipfile.ZipFile('src/referentiels/referentiels.zip') as z: f = {n: z.read(n) for n in z.namelist()}
    lignes = lambda n: [l.split('\t') for l in f[n].decode().split('\n')]
    c, bilan = comptes(d, lignes('communes'), lignes('groupements')); f['comptes'] = ecrire('comptes', c); enfermer(f)
    etat = json.load(open('src/referentiels/etat.json', encoding='utf8')); etat.update(bilan, comptesLe=str(datetime.date.today()))
    json.dump(etat, open('src/referentiels/etat.json', 'w', encoding='utf8'), ensure_ascii=False, indent=1); print(bilan, os.path.getsize('src/referentiels/referentiels.zip') // 1024, 'Ko')

def construire(d, date):
    geo = sorted((c for c in json.load(open(d + '/communes_geoapi.json', encoding='utf8')) if c['zone'] != 'com'), key=lambda c: c['code'])
    cog = list(csv.DictReader(open(f'{d}/v_commune_{MILLESIME}.csv', encoding='utf-8-sig')))
    officiels = {r['COM']: r['LIBELLE'] for r in cog if r['TYPECOM'] == 'COM'}
    if {c['code'] for c in geo} != set(officiels) or any(officiels[c['code']] != c['nom'] for c in geo): arret('la liste des communes ne correspond pas au code officiel géographique')
    article = {r['COM']: r['TNCC'] for r in cog if r['TYPECOM'] == 'COM'}  # type de nom en clair : donne « de », « d’ », « du », « de la »…
    departements = {r['DEP']: r['LIBELLE'] for r in csv.DictReader(open(f'{d}/v_departement_{MILLESIME}.csv', encoding='utf-8-sig'))}
    services, competents = lire_annuaire(d); sirene = lire_sirene(d); banatic, noms_comp = lire_banatic(d); cpv = lire_cpv(d); index = lire_index(d); ta = tribunaux(services, departements)
    par_type = lambda code, t: [i for i in competents.get(code, {}).get(t, []) if i in services]
    # L'annuaire donne les tribunaux de toute la cour d'appel, sans dire lequel est compétent : l'article R. 221-3 fait foi, l'annuaire sert de contrôle.
    ecarts = {c['codeDepartement'] for c in geo if par_type(c['code'], 'ta') and ta[c['codeDepartement']][1] not in par_type(c['code'], 'ta')}
    print('tribunal de l’article R. 221-3 non cité par l’annuaire :', sorted(ecarts))

    utiles, rang = [], {}
    def service(i):
        if i not in rang: rang[i] = len(utiles); utiles.append([re.sub(r'^Unité départementale de l.architecture et du patrimoine \(UDAP\)', 'UDAP', net(services[i]['nom']))] + coordonnees(services[i]))
        return str(rang[i])
    deps = []
    for c, n in departements.items():
        prefs = {i for x in geo if x['codeDepartement'] == c for i in par_type(x['code'], 'prefecture') if services[i]['nom'].startswith('Préfecture - ')}
        p = [i for i in prefs if plier(services[i]['nom'].split(' - ', 1)[1]) == plier(n)] or sorted(prefs)
        u = collections.Counter(i for x in geo if x['codeDepartement'] == c for i in par_type(x['code'], 'sdac')).most_common(1)
        deps.append([c, n, ta[c][0], service(ta[c][1]), service(p[0]) if p else '', service(u[0][0]) if u else ''])
    mairies = collections.defaultdict(list)
    for s in services.values():
        if 'mairie' in s['types']:
            for p in s['pivot']:
                for c in p.get('code_insee_commune') or []: mairies[c].append(s)
    ccas = collections.defaultdict(list)
    for x in sirene.values():
        if x['j'] == 7361: ccas[x['insee']].append(x['siret'])
    communes, sans_mairie = [], []
    for c in geo:
        l = mairies[c['code']]; exact = [s for s in l if plier(s['nom']) == 'mairie ' + plier(c['nom'])] or [s for s in l if (s.get('siret') or '')[:9] == c['siren'] and plier(s['nom']).startswith('mairie ') and 'deleguee' not in plier(s['nom'])]
        x = sirene.get(c['siren']) or arret(f"{c['nom']} : SIREN absent de Sirene")
        if not luhn(x['siret']): arret(f"{c['nom']} : SIRET invalide")
        if exact: co = coordonnees(exact[0])
        else: co = ['', '', '', '', '']; sans_mairie.append(c['nom'])
        if not co[0] and c.get('population'): co[:3] = [net(x['voie']), x['cp'] or '', net(x['ville'])]
        sgc = [service(i) for i in par_type(c['code'], 'tresorerie') if services[i]['nom'].startswith('Service de gestion comptable')]
        sp = par_type(c['code'], 'sous_pref')
        lon, lat = c['centre']['coordinates']
        communes.append([c['code'], c['nom'], article[c['code']], ' '.join(c['codesPostaux']), x['siret'], str(c.get('population') or 0), f'{lat:.3f}', f'{lon:.3f}', co[0], co[1] if co[1] != (c['codesPostaux'] or [''])[0] else '', co[2] if plier(co[2]) != plier(c['nom']) else '', *co[3:], ','.join(sgc), service(sp[0]) if sp else '', ccas[c['code']][0] if len(ccas[c['code']]) == 1 else ''])
    anciens = sorted([r['LIBELLE'], r['COMPARENT']] for r in cog if r['TYPECOM'] in ('COMD', 'COMA') and r['COMPARENT'] in officiels and r['LIBELLE'] != officiels[r['COMPARENT']])

    par_siren = {c['siren']: i for i, c in enumerate(geo)}; no_com = {c['code']: i for i, c in enumerate(geo)}; sirens = sorted(banatic); no_gro = {s: i for i, s in enumerate(sirens)}
    epci = {}
    for s in services.values():
        if 'epci' in s['types']: epci[(s.get('siret') or s.get('siren') or '')[:9]] = s
    groupements, perdus = [], 0
    for s in sirens:
        b = banatic[s]; co = coordonnees(epci[s]) if s in epci else [''] * 5
        voie = lambda n: ', '.join(filter(None, (b.get(k) for k in ((f'Numéro et libellé de la voie {n}'), (f"Complément d'adresse {n}"), (f'Distribution spéciale {n}')))))
        siege = voie('du siège')
        adr = [siege, b.get('Code postal du siège', ''), b.get('Ville du siège', '')] if siege and b.get('Code postal du siège') else co[:3]
        comp = ','.join(str(i) + {'OUI': '', 'avec intérêt communautaire': 'i', 'délégué': 'd'}[b[n]] for i, n in enumerate(noms_comp) if b.get(n) not in ('NON', '', None))
        mc = sorted({par_siren[m] for m in b['membres'] if m in par_siren}); mg = sorted({no_gro[m] for m in b['membres'] if m in no_gro})
        perdus += sum(1 for m in b['membres'] if m and m not in par_siren and m not in no_gro)
        delta = ','.join(str(x - y) for x, y in zip(mc, [0] + mc))
        siret = sirene.get(s, {}).get('siret', '')
        groupements.append([s, siret, b['Nom du groupement'], b['Nature juridique'], b['Département'].split(' - ')[0], *adr, telephone(b.get('Téléphone du siège')) or co[3], b.get('Courriel du siège') or co[4], b.get('Commune siège', '')[:9] and str(par_siren.get(b['Commune siège'][:9], '')), '1' if b.get('Syndicat à la carte') == 'OUI' else '', comp, delta, ','.join(map(str, mg))])
    acheteurs = {**{s: 'g' + str(i) for s, i in no_gro.items()}, **{s: str(i) for s, i in par_siren.items()}}
    codes = {c[0][:8] for c in cpv}; m = marches(d, acheteurs, codes, date); a = avis(d, acheteurs, geo, no_com, codes)
    mh, sites = monuments(d, no_com, geo); conges, academie = vacances(d, departements, date)
    for x in deps: x.append(academie[x[0]])
    for c in sites: communes[no_com[c]].append('1')
    for x in communes:
        if len(x) == 16: x.append('')
    fichiers = {'communes': communes, 'anciens': anciens, 'departements': deps, 'services': utiles, 'groupements': groupements, 'competences': [[n] for n in noms_comp], 'cpv': cpv, 'index': index, 'monuments': mh, 'vacances': conges}
    interdits = [(n, l) for n, t in {**fichiers, 'marches': m, 'avis': a}.items() for l in t for x in l if '\t' in x or '\n' in x or '\x1e' in x]
    if interdits: arret(f'caractère interdit : {interdits[0]}')
    cp, bilan = comptes(d, communes, groupements)
    # Une colonne après l'autre : le fichier se comprime beaucoup mieux.
    enfermer({n: ecrire(n, x) for n, x in {**fichiers, 'marches': m, 'avis': a, 'comptes': cp}.items()})
    etat = {'date': date, 'millesime': MILLESIME, 'communes': len(communes), 'groupements': len(groupements), 'fiscalitePropre': sum(1 for g in groupements if g[3] in ('CC', 'CA', 'CU', 'METRO', 'MET69')), 'services': len(utiles), 'cpv': len(cpv), 'index': len(index), 'marches': len(m), 'monuments': len(mh), 'sites': len(sites), 'vacancesAu': calendrier_connu(conges), 'avis': len(a), 'avisCriteres': sum(1 for x in a if x[7]), 'avisDu': '20' + '-'.join(re.findall('..', min(x[2] for x in a))), 'avisAu': '20' + '-'.join(re.findall('..', max(x[2] for x in a))), 'marchesDu': '20' + '-'.join(re.findall('..', min(x[3] for x in m))), 'marchesAu': '20' + '-'.join(re.findall('..', max(x[3] for x in m))), **bilan, 'comptesLe': date}
    json.dump(etat, open('src/referentiels/etat.json', 'w', encoding='utf8'), ensure_ascii=False, indent=1)
    print(etat, os.path.getsize('src/referentiels/referentiels.zip') // 1024, 'Ko'); print('sans mairie dans l’annuaire :', sans_mairie)
    vide = lambda t, k: sum(1 for l in t if not l[k])
    print('communes : sans adresse', vide(communes, 8), 'téléphone', vide(communes, 11), 'courriel', vide(communes, 12), 'comptable', vide(communes, 13), 'CCAS connu', len(communes) - vide(communes, 15), '| anciens noms', len(anciens))
    print('groupements : sans SIRET', vide(groupements, 1), 'adresse', vide(groupements, 5), 'téléphone', vide(groupements, 8), 'courriel', vide(groupements, 9), '| membres hors communes et groupements', perdus)

if __name__ == '__main__':
    if len(sys.argv) == 3 and sys.argv[1] == 'telecharger': telecharger(sys.argv[2])
    elif len(sys.argv) == 3 and sys.argv[1] == 'comptes': seulement_comptes(sys.argv[2])
    elif len(sys.argv) == 4 and sys.argv[1] == 'construire': construire(sys.argv[2], sys.argv[3])
    else: sys.exit(__doc__)

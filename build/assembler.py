#!/usr/bin/env python3
"""Assemble l'outil en un seul fichier HTML hors ligne : dist-page/Achat-juste.html.
Usage : python3 build/assembler.py [dossier du module de prise en main, src/prise-en-main par défaut]"""
import base64, json, pathlib, sys
R = pathlib.Path(__file__).resolve().parent.parent
lire = lambda p: (R / p).read_text(encoding='utf-8')
MODULES = ['src/coeur/textes.js', 'src/coeur/preuves.js', 'src/coeur/regles.js', 'src/coeur/dates.js', 'src/coeur/referentiels.js', 'src/coeur/seuils.js', 'src/coeur/familles.js', 'src/coeur/controles.js', 'src/coeur/prix.js', 'src/coeur/lexique.js', 'src/coeur/masquage.js', 'src/coeur/trames.js', 'src/coeur/mieux.js', 'src/coeur/exemples.js', 'src/coeur/pratiques.js', 'src/coeur/trace.js', 'src/coeur/suivi.js', 'src/coeur/calendrier.js', 'src/coeur/courriers.js', 'src/coeur/soutenir.js', 'src/coeur/deliberation.js', 'src/coeur/situations.js', 'src/coeur/phrase.js', 'src/coeur/annee.js', 'src/coeur/donnees.js', 'src/coeur/ia.js', 'src/coeur/word.js', 'src/briques/tracabilite.js',
           'src/ecrans/commun.js', 'src/ecrans/acheteur.js', 'src/ecrans/reperes.js', 'src/ecrans/preparer.js', 'src/ecrans/lecture.js', 'src/ecrans/comparer.js', 'src/ecrans/choix.js', 'src/ecrans/calendrier.js', 'src/ecrans/suivre.js', 'src/ecrans/aider.js', 'src/ecrans/annee.js', 'src/ecrans/mieux.js', 'src/ecrans/soutenir.js', 'src/ecrans/premiere.js', 'src/ecrans/ouverture.js', 'src/ecrans/pratiques.js', 'src/ecrans/application.js', 'src/aide.js']
module = pathlib.Path(sys.argv[1]) if len(sys.argv) > 1 else R / 'src/prise-en-main'
def script(t, nom):
    if '</script' in t.lower(): sys.exit(f'Arrêt : {nom} contient « </script ».')
    return f'<script data-module="{nom}">\n{t}\n</script>'
exemple = json.loads(lire('tests/donnees/exemple.json'))
offres = [{'nom': z.name, 'zip': base64.b64encode(z.read_bytes()).decode()} for z in sorted((R / 'tests/donnees/offres').glob('*.zip'))]
donnees = json.dumps({'travail': exemple, 'offres': offres}, ensure_ascii=False).replace('<', '\\u003c')
police = lambda nom, fichier, poids, style='normal': f"@font-face{{font-family:'{nom}';font-style:{style};font-weight:{poids};font-display:swap;src:url(data:font/woff2;base64,{base64.b64encode((R / 'src/polices' / fichier).read_bytes()).decode()}) format('woff2')}}"
polices = '\n'.join([police('Figtree', 'figtree.woff2', '300 900'), police('Literata', 'literata.woff2', '200 900')])
referentiels = '<script type="application/octet-stream" id="donnees-ref">' + base64.b64encode((R / 'src/referentiels/referentiels.zip').read_bytes()).decode() + '</script>\n<script type="application/json" id="etat-ref">' + lire('src/referentiels/etat.json').replace('<', '\\u003c') + '</script>\n'
page = lire('src/index.html').replace('__VERSION__', lire('VERSION').strip())   # le lien « Vérifier si cette version est à jour »
publication = 'const PUBLICATION = ' + json.dumps(json.loads(lire('src/publication.json'))) + ';'
# RG-61 : l'outil dit lui-même qui a relu ses règles, et quand. Les chiffres viennent du registre, jamais d'une phrase écrite à la main.
relues = json.loads(lire('docs/relecture/registre.json'))['relues'].values(); dates = sorted(x['ia'] for x in relues if 'ia' in x)
publication += '\nconst RELECTURE = ' + json.dumps({'total': len(relues), 'ia': len(dates), 'le': dates[-1] if dates else '', 'juriste': sum('juriste' in x for x in relues)}) + ';'
page = page.replace('<link rel="stylesheet" href="prise-en-main.css">', '<style data-module="prise-en-main">\n' + (module / 'prise-en-main.css').read_text(encoding='utf-8') + '\n</style>')
page = page.replace('<script src="prise-en-main.js"></script>', script((module / 'prise-en-main.js').read_text(encoding='utf-8'), 'prise-en-main'))
page = page.replace('<!-- STYLE -->', '<style>\n' + lire('src/style.css').replace('/* POLICES */', polices) + '\n</style>')
page = page.replace('<!-- SCRIPTS -->', referentiels + '<script type="application/json" id="donnees-exemple">' + donnees + '</script>\n' + script(publication, 'publication') + '\n' + script(lire('src/bibliotheques/lecture.js'), 'lecture') + '\n' + '\n'.join(script(lire(m), m) for m in MODULES))
sortie = R / 'page/Achat-juste.html'; sortie.parent.mkdir(exist_ok=True); sortie.write_text(page, encoding='utf-8')
print(sortie, len(page) // 1024, 'Ko')

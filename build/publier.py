#!/usr/bin/env python3
"""Prépare le dossier site/ à publier : la page installable, sa copie hors ligne à télécharger et la page des versions.
Usage : python3 build/publier.py            (après python3 build/assembler.py)"""
import hashlib, html, json, pathlib, re, shutil, subprocess, sys
R = pathlib.Path(__file__).resolve().parent.parent
lire = lambda p: (R / p).read_text(encoding='utf-8')
def une(texte, avant, apres):
    if texte.count(avant) != 1: sys.exit('REFUSÉ : repère absent ou répété : ' + avant[:60])
    return texte.replace(avant, apres)
version, etat, adresses = lire('VERSION').strip(), json.loads(lire('src/referentiels/etat.json')), json.loads(lire('src/publication.json'))
jour = lambda d: '/'.join(reversed(d.split('-'))); libelle = f"{version}, listes du {jour(etat['date'])}"
page = lire('page/Achat-juste.html'); site = R / 'site'; shutil.rmtree(site, ignore_errors=True); site.mkdir()
if f"APP_VERSION = '{version}'" not in page: sys.exit('REFUSÉ : la page assemblée ne porte pas la version ' + version)
# La page publiée accepte en plus son propre fichier de mise à jour, son manifeste et ses icônes. Elle ne peut toujours appeler personne (connect-src 'none').
p = une(page, "img-src data: blob:; font-src data:; connect-src 'none'", "img-src 'self' data: blob:; font-src data:; connect-src 'none'; worker-src 'self'; manifest-src 'self'")
p = une(p, '<title>', '<link rel="manifest" href="manifest.webmanifest">\n<link rel="icon" href="icone-192.png">\n<meta name="theme-color" content="#1f2268">\n<title>')
p = une(p, '<p id="installation">', '<p id="installation" data-site="1">')
p = une(p, '</body>', '<script data-module="installation">\n' + lire('src/site/installation.js') + '\n</script>\n</body>')
(site / 'index.html').write_text(p, encoding='utf-8'); (site / 'Achat-juste.html').write_text(page, encoding='utf-8')
for f in ('manifest.webmanifest', 'icone-192.png', 'icone-512.png'): shutil.copy(R / 'src/site' / f, site / f)
empreinte = hashlib.sha256(b''.join((site / f).read_bytes() for f in ('index.html', 'manifest.webmanifest', 'icone-192.png', 'icone-512.png')) + lire('src/site/sw.js').encode()).hexdigest()
(site / 'sw.js').write_text(lire('src/site/sw.js').replace('__EMPREINTE__', empreinte[:16]).replace('__LIBELLE__', libelle), encoding='utf-8')
# Page des versions : le CHANGELOG, mis en page. Aucun script.
corps, ouvert = [], False
def fermer():
    global ouvert
    if ouvert: corps.append('</ul>'); ouvert = False
gras = lambda t: re.sub(r'`([^`]+)`', r'<code>\1</code>', re.sub(r'\*\*(.+?)\*\*', r'<strong>\1</strong>', html.escape(t)))
for l in lire('CHANGELOG.md').split('\n')[1:]:
    if l.startswith('- '):
        if not ouvert: corps.append('<ul>'); ouvert = True
        corps.append('<li>' + gras(l[2:]) + '</li>')
    elif l.startswith('#'): fermer(); n = min(len(l) - len(l.lstrip('#')), 4); corps.append(f'<h{n}>{gras(l.lstrip("# "))}</h{n}>')
    elif l.strip(): fermer(); corps.append('<p>' + gras(l) + '</p>')
fermer(); ko = (site / 'Achat-juste.html').stat().st_size / 1e6
gabarit = lire('src/site/versions.html')
for k, x in {'LIBELLE': html.escape(libelle), 'TEXTES': jour(re.search(r"VERIFIE_LE = '(\d{4}-\d\d-\d\d)'", lire('src/coeur/textes.js'))[1]), 'TAILLE': f'{ko:.0f} Mo', 'EMPREINTE': hashlib.sha256((site / 'Achat-juste.html').read_bytes()).hexdigest(), 'DEPOT': html.escape(adresses['depot'], quote=True), 'NOUVEAUTES': '\n'.join(corps)}.items(): gabarit = gabarit.replace('__' + k + '__', x)
(site / 'versions.html').write_text(gabarit, encoding='utf-8'); (site / '.nojekyll').write_text('')
subprocess.run([sys.executable, str(R / 'build/guide.py'), 'site'], check=True)
print('site/ prêt :', libelle, empreinte[:16], sum(f.stat().st_size for f in site.rglob('*') if f.is_file()) // 1024, 'Ko')

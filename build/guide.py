#!/usr/bin/env python3
"""« Achat juste en images » : un parcours par page, à lire en ligne ou à envoyer en PDF.
Usage : python3 build/guide.py site            écrit site/decouvrir.html (appelé par build/publier.py)
        python3 build/guide.py pdf             refait docs/Achat-juste-en-images.pdf (demande Playwright)"""
import base64, html, json, pathlib, re, sys
R = pathlib.Path(__file__).resolve().parent.parent
E = lambda t: html.escape(t, quote=True).replace(' :', '\u00a0:').replace(' ?', '\u00a0?').replace('… ?', '…\u00a0?')
OUTIL = 'https://sandrineanne.github.io/achat-juste-et-dans-les-regles/'


def legendes():
    """Le texte de chaque image est celui du README : une seule version à tenir."""
    return {m[2]: m[1] for m in re.finditer(r'!\[([^\]]+)\]\(images/([^)]+)\)', (R / 'README.md').read_text('utf-8'))}


def page(pdf=False):
    L, alt = json.loads((R / 'docs/guide/guide.json').read_text('utf-8')), legendes()
    manque = [x['image'] for x in L if x['image'] not in alt or not (R / 'images' / x['image']).exists()]
    if manque: sys.exit('REFUSÉ : image absente ou sans texte dans le README : ' + ', '.join(manque))
    b64 = lambda f: base64.b64encode((R / f).read_bytes()).decode()
    img = lambda f: (R / 'images' / f).as_uri() if pdf else 'images/' + f
    police = f"@font-face{{font-family:Figtree;src:url(data:font/woff2;base64,{b64('src/polices/figtree.woff2')}) format('woff2');font-weight:300 900}}"
    corps = '\n'.join(f'<section class="parcours" id="{x["id"]}"><div class="dedans"><div><span class="ou">{E(x["ou"])}</span><h2>{E(x["titre"])}</h2><p class="dit">{E(x["texte"])}</p></div><div class="vue"><img src="{img(x["image"])}" alt="{html.escape(alt[x["image"]], quote=True)}"{"" if i < 2 or pdf else " loading=" + chr(34) + "lazy" + chr(34)}></div></div></section>' for i, x in enumerate(L))
    lien_pdf = '' if pdf else '<a class="bouton second sans-papier" href="Achat-juste-en-images.pdf" download>Télécharger en PDF</a>'
    return f'''<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; font-src data:; img-src 'self' file:; base-uri 'none'; form-action 'none'">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Achat juste, en images</title>
<meta name="description" content="Tous les parcours de l’outil, en images : préparer un achat, comparer les offres, suivre le contrat.">
<link rel="icon" href="icone-192.png">
<style>{police}
{(R / 'docs/guide/guide.css').read_text('utf-8')}</style>
</head>
<body>
<header class="une"><div class="dedans"><h1>Achat juste, en images</h1><p class="pour">Un peu acheteur, un peu juriste, pour les petites et moyennes collectivités.</p><p class="libre">Gratuit. Rien ne quitte l’ordinateur. Les entreprises des exemples sont inventées\u00a0; les données publiques sont réelles.</p><div class="gestes"><a class="bouton" href="{OUTIL if pdf else "./"}">Ouvrir l’outil</a>{lien_pdf}</div></div></header>
<main>
{corps}
<section class="vrai"><div class="dedans"><h2>Une première version, à tester, à critiquer, à améliorer.</h2><p>Construite avec l’IA et l’expérience d’une fonctionnaire, plus de 24 ans en collectivité. Elle ne remplace ni un expert en marchés, ni un juriste, et aucun juriste ne l’a encore relue\u00a0: tout se relit avant de s’en servir.</p><div class="gestes"><a class="bouton" href="{OUTIL if pdf else "./"}">Ouvrir l’outil</a></div><p>{OUTIL.replace("https://", "").rstrip("/")}</p></div></section>
</main>
</body>
</html>
'''


if __name__ == '__main__':
    quoi = sys.argv[1] if len(sys.argv) > 1 else 'site'
    if quoi == 'pdf':
        from playwright.sync_api import sync_playwright
        import tempfile
        f = pathlib.Path(tempfile.mkdtemp()) / 'guide.html'; f.write_text(page(True), 'utf-8')
        with sync_playwright() as p:
            b = p.chromium.launch(); g = b.new_page(viewport={'width': 1440, 'height': 900}); g.goto(f.as_uri()); g.wait_for_timeout(800)
            g.pdf(path=str(R / 'docs/Achat-juste-en-images.pdf'), prefer_css_page_size=True, print_background=True, tagged=True, outline=True); b.close()
        print('PDF prêt', (R / 'docs/Achat-juste-en-images.pdf').stat().st_size // 1024, 'Ko')
    else:
        import shutil
        site = R / 'site'; (site / 'images').mkdir(exist_ok=True); (site / 'decouvrir.html').write_text(page(), 'utf-8')
        for x in json.loads((R / 'docs/guide/guide.json').read_text('utf-8')): shutil.copy(R / 'images' / x['image'], site / 'images' / x['image'])
        shutil.copy(R / 'docs/Achat-juste-en-images.pdf', site / 'Achat-juste-en-images.pdf'); print('site/decouvrir.html prêt')

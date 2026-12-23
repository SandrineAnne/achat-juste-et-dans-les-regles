#!/usr/bin/env python3
"""« Achat juste en images » : un parcours par page, à lire en ligne ou à envoyer en PDF.
Usage : python3 build/guide.py site            écrit site/decouvrir.html (appelé par build/publier.py)
        python3 build/guide.py pdf             refait docs/Achat-juste-en-images.pdf (demande Playwright)"""
import base64, html, json, pathlib, re, sys
R = pathlib.Path(__file__).resolve().parent.parent
E = lambda t: html.escape(t, quote=True).replace(' :', '\u00a0:').replace(' ?', '\u00a0?').replace('… ?', '…\u00a0?')
OUTIL = 'https://sandrineanne.github.io/achat-juste-et-dans-les-regles/'


FILM = """<section class="film" id="film"><div class="dedans"><h2>Le film, en 1 min 42</h2><p class="dit">Du toit qui fuit au toit neuf. Tout se comprend aussi sans le son.</p>
<video controls preload="metadata" playsinline poster="images/20-film-affiche.webp" width="1280" height="720" aria-label="Le film d’Achat juste, 1 minute 42"><source src="film/achat-juste.mp4" type="video/mp4"><a href="film/achat-juste.mp4">Télécharger le film</a></video>
<details><summary>Lire le film en texte</summary><ol>
<li>Il pleut. Le toit de l’école fuit. À la mairie d’acheter, dans les règles.</li>
<li>Une phrase suffit : « Refaire le toit de l’école, environ 240 000 € ». L’outil a compris des travaux sur un bâtiment, 240 000 € hors taxes.</li>
<li>Une balance compare l’achat au seuil de 2027, 140 000 €. Il faut une consultation (loi n° 2026-403, art. 13).</li>
<li>Le contrat et la lettre de consultation s’écrivent. Ce qui manque reste en jaune.</li>
<li>On remonte le temps : la rentrée le 1er septembre, les travaux le 18 mai, commencer le 4 mars.</li>
<li>Les offres arrivent ensemble. Trois entreprises inventées reçoivent les lettres A, B et C.</li>
<li>Les noms et les prix se cachent, ici, sur l’ordinateur. Le document est relu en entier.</li>
<li>La demande est prête : relever des faits, ne pas noter, ne pas classer, ne jamais inventer. On la colle dans l’IA autorisée. L’outil n’appelle aucune IA.</li>
<li>L’IA répond en codes, puis les noms reviennent. Elle annonce 6 semaines, l’offre dit 8 : l’outil signale que ce nombre n’est pas dans le passage.</li>
<li>L’outil compare. La commune choisit.</li>
<li>Mais l’entreprise ne vient plus. La mise en demeure s’écrit : reprendre le chantier dans un délai de 15 jours (CCAG-Travaux, art. 52.1).</li>
<li>Toit neuf. Garantie notée.</li>
<li>Une première version, construite avec l’IA et l’expérience d’une fonctionnaire, plus de 24 ans en collectivité. Elle ne remplace ni un expert en marchés, ni un juriste. À tester, à critiquer, à améliorer.</li>
</ol></details></div></section>
""".replace(' :', '\u00a0:').replace('« ', '«\u00a0').replace(' »', '\u00a0»').replace(' €', '\u00a0€')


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
    film = '' if pdf else FILM
    lien_pdf = '' if pdf else '<a class="bouton second sans-papier" href="Achat-juste-en-images.pdf" download>Télécharger en PDF</a>'
    return f'''<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; font-src data:; img-src 'self' file:; media-src 'self'; base-uri 'none'; form-action 'none'">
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
{film}{corps}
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
        (site / 'film').mkdir(exist_ok=True); shutil.copy(R / 'film/achat-juste.mp4', site / 'film/achat-juste.mp4'); shutil.copy(R / 'images/20-film-affiche.webp', site / 'images/20-film-affiche.webp')
        shutil.copy(R / 'docs/Achat-juste-en-images.pdf', site / 'Achat-juste-en-images.pdf'); print('site/decouvrir.html prêt')

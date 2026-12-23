"""Surveillance des textes et contrôle des listes : essais avec de faux fichiers de la DILA (textes inventés). Usage : python3 tests/test_surveillance.py"""
import functools, http.server, io, json, os, pathlib, shutil, subprocess, sys, tarfile, tempfile, threading
R = pathlib.Path(__file__).resolve().parent.parent

class Muet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
def article(i, num, etat, debut, fin, texte, versions): return f'<ARTICLE><ID>{i}</ID><NUM>{num}</NUM><ETAT>{etat}</ETAT><DATE_DEBUT>{debut}</DATE_DEBUT><DATE_FIN>{fin}</DATE_FIN><VERSIONS>' + ''.join(f'<LIEN_ART id="{v}" num="{num}"/>' for v in versions) + f'</VERSIONS><NOTA><CONTENU/></NOTA><BLOC_TEXTUEL><CONTENU>{texte}</CONTENU></BLOC_TEXTUEL></ARTICLE>'
def monde(fichiers_legi, fichiers_jorf, jour='20261223'):
    d = pathlib.Path(tempfile.mkdtemp()); (d / 'projet/src/coeur').mkdir(parents=True); (d / 'projet/docs/sources').mkdir(parents=True); shutil.copy(R / 'src/coeur/textes.js', d / 'projet/src/coeur/textes.js')
    for famille, fichiers in (('LEGI', fichiers_legi), ('JORF', fichiers_jorf)):
        (d / famille).mkdir(); nom = f'{famille}_{jour}-210000.tar.gz'
        with tarfile.open(d / famille / nom, 'w:gz') as t:
            for chemin, x in fichiers.items(): b = x.encode(); m = tarfile.TarInfo(chemin); m.size = len(b); t.addfile(m, io.BytesIO(b))
        (d / famille / 'index.html').write_text(f'<a href="{famille}_20261101-210000.tar.gz">x</a><a href="{nom}">x</a>')
    return d
def lancer(d, *args):
    s = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Muet, directory=str(d))); threading.Thread(target=s.serve_forever, daemon=True).start()
    r = subprocess.run([sys.executable, str(R / 'build/surveiller_textes.py'), 'rapport.md', '--depuis', '2026-12-22', *args], cwd=d / 'projet', capture_output=True, text=True, env={**os.environ, 'SOURCE_DILA': f'http://127.0.0.1:{s.server_port}/', 'no_proxy': '127.0.0.1'}); s.shutdown()
    return r.returncode, (d / 'projet/rapport.md').read_text() if (d / 'projet/rapport.md').exists() else r.stderr
def base(d): t = (d / 'projet/src/coeur/textes.js').read_text(); return {x['id']: x for x in json.loads(t[t.index('const TEXTES = ') + 15:t.index('; // nodate : textes officiels')])}
def un(): return next(x for x in base_du_projet().values() if x['ref'] == 'R. 2122-8')
def base_du_projet(): t = (R / 'src/coeur/textes.js').read_text(); return {x['id']: x for x in json.loads(t[t.index('const TEXTES = ') + 15:t.index('; // nodate : textes officiels')])}
N = 'LEGIARTI000099999999'

def test_rien_a_signaler():
    a = un(); d = monde({'x/article/a.xml': article(a['id'], 'R2122-8', 'VIGUEUR', a['depuis'], '2999-01-01', a['texte'], [a['id']])}, {}); code, r = lancer(d); assert code == 0 and 'Rien à signaler' in r, r
def test_article_reecrit_signale_et_propose_sans_toucher_au_reste():
    a = un(); d = monde({'x/article/a.xml': article(N, 'R2122-8', 'VIGUEUR', '2026-12-22', '2999-01-01', 'Texte inventé &amp; nouveau.<br/>Second alinéa.', [a['id'], N])}, {}); avant = base(d); code, r = lancer(d, '--proposer')
    assert code == 3 and 'Articles changés' in r and 'Texte inventé & nouveau.' in r, r; apres = base(d); assert apres[N]['texte'] == 'Texte inventé & nouveau.\nSecond alinéa.' and apres[N]['ref'] == 'R. 2122-8'
    assert {k: v for k, v in avant.items() if k != a['id']} == {k: v for k, v in apres.items() if k != N}
def test_sans_proposer_rien_ne_change():
    a = un(); d = monde({'x/article/a.xml': article(N, 'R2122-8', 'VIGUEUR', '2026-12-22', '2999-01-01', 'Autre.', [a['id'], N])}, {}); lancer(d); assert a['id'] in base(d)
def test_changement_futur_et_abrogation():
    a = un(); d = monde({'x/article/a.xml': article(N, 'R2122-8', 'VIGUEUR_DIFF', '2099-01-01', '2999-01-01', 'Plus tard.', [a['id'], N])}, {}); code, r = lancer(d, '--proposer'); assert code == 3 and 'qui vont changer' in r and a['id'] in base(d), r
    d = monde({'x/article/a.xml': article(a['id'], 'R2122-8', 'ABROGE', a['depuis'], '2026-12-22', a['texte'], [a['id']])}, {}); code, r = lancer(d); assert code == 3 and 'abrog' in r, r
def test_le_fichier_du_soir_n_est_pas_saute(): # le robot passe le matin, la DILA publie le soir du même jour
    a = un(); d = monde({'x/article/a.xml': article(N, 'R2122-8', 'VIGUEUR', '2026-12-22', '2999-01-01', 'Autre.', [a['id'], N])}, {}, '20261222'); code, r = lancer(d); assert code == 3 and 'Articles changés' in r, r
def test_un_cahier_change(): # CCAG : l'outil n'en garde que des extraits, plusieurs par article
    l = [x for x in base_du_projet().values() if x['ref'] in ('CCAG-Travaux, art. 52.1', 'CCAG-Travaux, art. 52.2')]; i = l[0]['id'].split('#')[0]; assert len(l) == 2 and all(x['id'].startswith(i + '#') for x in l)
    entier = 'Article 52. ' + ' '.join(x['texte'] for x in l); d = monde({'x/article/a.xml': article(i, '52', 'VIGUEUR', '2021-04-01', '2999-01-01', entier, [i])}, {}); code, r = lancer(d); assert code == 0, r
    d = monde({'x/article/a.xml': article(N, '52', 'VIGUEUR', '2026-12-22', '2999-01-01', l[0]['texte'] + ' Suite inventée.', [i, N])}, {}); avant = base(d); code, r = lancer(d, '--proposer'); assert code == 3 and 'CCAG-Travaux, art. 52.1' in r and 'CCAG-Travaux, art. 52.2' in r and 'passage inchangé' in r and base(d) == avant, r
    d = monde({'legi/TNC/LEGITEXT000043315621/article/b.xml': article(N, '60', 'VIGUEUR', '2099-01-01', '2999-01-01', 'Article ajouté, inventé.', [N])}, {}); code, r = lancer(d); assert code == 3 and 'CCAG-Travaux' in r and 'article 60' in r, r
def test_texte_publie_mais_pas_encore_applicable(): # déjà connu de l'outil : rien à signaler
    a = next(x for x in base_du_projet().values() if x['ref'] == 'L. 8222-1-1'); d = monde({'x/article/a.xml': article(a['id'], 'L8222-1-1', 'VIGUEUR_DIFF', a['depuis'], '2999-01-01', a['texte'], [a['id']])}, {}); code, r = lancer(d); assert code == 0, r
def test_journal_officiel():
    x = lambda t: f'<T><ID>JORFTEXT000099999999</ID><NATURE>AVIS</NATURE><DATE_PUBLI>2026-12-23</DATE_PUBLI><TITREFULL>{t}</TITREFULL></T>'
    code, r = lancer(monde({}, {'x/texte/version/a.xml': x('Avis relatif aux seuils de procédure (inventé)')})); assert code == 3 and 'seuils de procédure (inventé)' in r, r
    code, r = lancer(monde({}, {'x/texte/version/a.xml': x('Arrêté relatif aux concours de pêche (inventé)')})); assert code == 0, r
def test_fichiers_deja_retires_par_la_dila():
    d = monde({}, {}); (d / 'LEGI/index.html').write_text('<a href="LEGI_20261223-210000.tar.gz">x</a>'); code, r = lancer(d); assert code == 3 and 'relus à la main' in r, r
def test_listes_controlees():
    e = json.loads((R / 'src/referentiels/etat.json').read_text()); d = pathlib.Path(tempfile.mkdtemp()); (d / 'a.json').write_text(json.dumps(e))
    def essai(**k): (d / 'b.json').write_text(json.dumps({**e, 'date': '2027-01-05', **k})); return subprocess.run([sys.executable, str(R / 'build/controler_listes.py'), str(d / 'a.json'), str(d / 'b.json')], capture_output=True, text=True)
    assert essai().returncode == 0, essai().stdout; assert essai(communes=30000).returncode == 1 and essai(marches=10).returncode == 1 and essai(date='2026-01-01').returncode == 1 and essai(vacancesAu='2027-02-01').returncode == 1

if __name__ == '__main__':
    ko = 0
    for n, f in sorted(globals().items()):
        if n.startswith('test_'):
            try: f(); print('ok   ' + n)
            except Exception as x: ko += 1; print('ÉCHEC', n, ':', str(x)[:900] or type(x).__name__)
    sys.exit(1 if ko else 0)

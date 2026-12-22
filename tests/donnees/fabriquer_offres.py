#!/usr/bin/env python3
"""Fabrique trois offres ENTIÈREMENT INVENTÉES (entreprises, personnes, adresses, prix) pour l'exemple et les essais."""
import io, pathlib, zipfile
from docx import Document
from PIL import Image, ImageDraw, ImageFont
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import getSampleStyleSheet
from reportlab.platypus import SimpleDocTemplate, Paragraph, Table, TableStyle, Spacer, PageBreak
S = getSampleStyleSheet(); ICI = pathlib.Path(__file__).parent / 'offres'; ICI.mkdir(exist_ok=True)
def pdf(blocs):
    b = io.BytesIO(); s = []
    for x in blocs:
        if x == '---': s.append(PageBreak())
        elif isinstance(x, list): t = Table(x, colWidths=[230, 50, 60, 80, 90]); t.setStyle(TableStyle([('GRID', (0, 0), (-1, -1), .5, '#888888'), ('FONTSIZE', (0, 0), (-1, -1), 9)])); s += [t, Spacer(1, 10)]
        else: s += [Paragraph(x[2:], S['Heading2']) if x.startswith('# ') else Paragraph(x, S['BodyText']), Spacer(1, 4)]
    SimpleDocTemplate(b, pagesize=A4, title='Document inventé', author='Exemple').build(s); return b.getvalue()
def word(blocs):
    d = Document(); [d.add_heading(x[2:], 1) if x.startswith('# ') else d.add_paragraph(x) for x in blocs]; b = io.BytesIO(); d.save(b); return b.getvalue()
def scan(lignes):
    im = Image.new('L', (1240, 1754), 250); d = ImageDraw.Draw(im); f = ImageFont.load_default(34)
    for i, l in enumerate(lignes): d.text((120, 160 + i * 70), l, fill=40, font=f)
    b = io.BytesIO(); im.rotate(.6, fillcolor=250).save(b, 'PDF', resolution=150); return b.getvalue()
eur = lambda n: f'{n:,.2f}'.replace(',', ' ').replace('.', ',')
def devis(tete, pied, prix):
    q = [('Dépose de la couverture', 'm²', 420), ('Couverture neuve en tuiles', 'm²', 420), ('Isolation sous toiture', 'm²', 420), ('Gouttières', 'm', 64)]
    total = sum(a[2] * p for a, p in zip(q, prix))
    lignes = [['Désignation', 'Unité', 'Quantité', 'Prix unitaire', 'Total HT']] + [[a, u, str(n), eur(p), eur(n * p)] for (a, u, n), p in zip(q, prix)]
    return pdf([*tete, '# Devis : toit de l’école', lignes, f'Total HT : {eur(total)} €', f'TVA 20 % : {eur(total * .2)} €', f'Total TTC : {eur(total * 1.2)} €', *pied])
def ecrire(nom, fichiers):
    with zipfile.ZipFile(ICI / nom, 'w', zipfile.ZIP_DEFLATED) as z:
        for n, o in fichiers.items(): i = zipfile.ZipInfo(n, (2027, 1, 15, 9, 0, 0)); i.compress_type = zipfile.ZIP_DEFLATED; z.writestr(i, o)
ecrire('Toitures Imaginaires.zip', {
    'devis.pdf': devis(['SARL Toitures Imaginaires', '12 rue des Essais, 00000 Clairbois-sur-Test', 'Tél. 01 99 00 11 22, contact@toitures-imaginaires.invalid', 'SIRET : 123 456 789 00000'], ['Prix valable 90 jours. Interlocutrice : Mme Jeanne EXEMPLE, gérante.'], [38, 104, 62, 71]),
    'memoire technique.pdf': pdf(['# Mémoire technique', 'Toitures Imaginaires compte 11 salariés. Le chantier sera suivi par Mme Jeanne EXEMPLE.', '# Méthode proposée', 'Nous travaillons par demi-versant : le toit n’est jamais ouvert sur plus de 60 m². Une bâche est posée chaque soir.', 'Le délai d’exécution est de 7 semaines, préparation comprise.', '---', '# Sécurité de l’école', 'Un filet et un passage couvert protègent la cour. Les travaux bruyants ont lieu le mercredi et pendant les vacances.', '# Environnement', 'Les tuiles déposées sont triées et concassées à la plateforme de Clairbois, à 14 km. Un bordereau est remis pour chaque enlèvement.', 'Les tuiles neuves sont fabriquées à moins de 200 km.', '# Références', 'Réfection du toit de la mairie de Montfictif en 2024, 380 m². École Jules-Essai en 2025, 510 m².'])})
ecrire('Couvertures Exemple.zip', {
    'devis.pdf': devis(['SAS COUVERTURES EXEMPLE', '4 avenue du Modèle, 00000 Montfictif', 'Tél. 01 99 00 33 44, devis@couvertures-exemple.invalid', 'SIRET : 987 654 321 00000'], ['Validité de l’offre : 60 jours. Contact : M. Paul FICTIF, conducteur de travaux.'], [44, 118, 70, 82]),
    'memoire technique.docx': word(['# Notre réponse', 'Couvertures Exemple intervient avec une équipe de cinq couvreurs, encadrée par M. Paul FICTIF.', '# Méthode', 'Un échafaudage complet entoure le bâtiment. Le délai d’exécution est de 6 semaines à partir de l’ordre de démarrage.', '# Sécurité', 'La cour reste accessible grâce à une clôture de chantier de 2 mètres. Un plan de circulation est remis à la directrice.', '# Environnement', 'Les déchets sont triés en quatre bennes. Nous remettons un bilan des quantités à la fin du chantier.'])})
ecrire('Atelier du Toit Fictif.zip', {
    'devis.pdf': devis(['EURL Atelier du Toit Fictif', '27 chemin de la Maquette, 00000 Valmorin-sur-Test', 'Tél. 01 99 00 55 66, atelier@toit-fictif.invalid', 'SIRET : 555 444 333 00000'], ['Offre valable 45 jours. Gérant : M. Luc MODELE.'], [24, 66, 39, 48]),
    'memoire technique.pdf': pdf(['# Présentation', 'L’Atelier du Toit Fictif est une entreprise de trois personnes dirigée par M. Luc MODELE.', '# Organisation', 'Les travaux durent environ 10 semaines. Ils commencent par le versant nord.', 'Les matériaux arrivent par la cour, à partir de 8 h 30.']),
    'attestation decennale.pdf': scan(['ATTESTATION D ASSURANCE (EXEMPLE INVENTE)', 'Atelier du Toit Fictif', 'Garantie decennale', 'Document scanne sans texte'])})
print([p.name for p in ICI.glob('*.zip')])

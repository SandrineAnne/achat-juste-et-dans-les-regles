#!/usr/bin/env python3
"""Compare les nouvelles listes aux précédentes avant de les publier. Un écart anormal arrête tout : les anciennes listes restent en ligne.
Usage : python3 build/controler_listes.py <ancien etat.json> <nouvel etat.json>"""
import datetime, json, sys
a, n = (json.load(open(f, encoding='utf8')) for f in sys.argv[1:3])
# Part d'écart acceptée d'un mois à l'autre, dans chaque sens. Les achats et les avis suivent une fenêtre qui avance : la baisse tolérée est plus large.
ECARTS = {'communes': (.01, .01), 'groupements': (.05, .05), 'fiscalitePropre': (.05, .05), 'services': (.1, .1), 'cpv': (0, 0), 'index': (.1, .1), 'monuments': (.02, .05), 'sites': (.05, .2), 'marches': (.25, .6), 'avis': (.25, .4), 'avisCriteres': (.4, .8), 'comptesCommunes': (.03, .03), 'comptesGroupements': (.06, .06), 'comptesCcas': (.15, .15)}
refus = [f'{k} : {a[k]} puis {n[k]}' for k, (moins, plus) in ECARTS.items() if not a[k] * (1 - moins) <= n[k] <= a[k] * (1 + plus)]
jour = datetime.date.fromisoformat
if n['comptes'] < a['comptes']: refus.append(f"comptes : exercice {a['comptes']} puis {n['comptes']}")
if jour(n['date']) < jour(a['date']): refus.append('les nouvelles listes sont plus anciennes')
if (jour(n['date']) - jour(n['avisAu'])).days > 20: refus.append('avis : le dernier date du ' + n['avisAu'])
if (jour(n['vacancesAu']) - jour(n['date'])).days < 120: refus.append('vacances : calendrier connu seulement jusqu’au ' + n['vacancesAu'])
print('\n'.join(f'{k} : {a[k]} → {n[k]}' for k in ECARTS)); print('REFUSÉ\n' + '\n'.join(refus) if refus else 'Listes acceptées.'); sys.exit(1 if refus else 0)

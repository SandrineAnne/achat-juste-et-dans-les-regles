# Composants — Achat juste

Version documentée : 0.6.1

| Composant | Version | Rôle et licence | Fin de support | Source vérifiée |
|---|---|---|---|---|
| pdf.js (pdfjs-dist, « legacy ») | 6.5.438 (01/11/2026) | Lire le texte des PDF ; Apache-2.0 | Sans date annoncée | registre npm, lu le 22/12/2026 |
| fflate | 0.8.4 (07/12/2026) | Ouvrir et créer les archives ZIP et Word ; MIT | Sans date annoncée | registre npm, lu le 22/12/2026 |
| esbuild | 0.28.2 | Fabrication seulement : réunit les deux bibliothèques dans `src/bibliotheques/lecture.js` ; MIT | Sans date annoncée | registre npm, lu le 22/12/2026 |
| Figtree (@fontsource-variable) | 5.3.1 | Police de l'outil ; SIL Open Font License 1.1 | Sans date annoncée | registre npm, lu le 22/12/2026 |
| Literata (@fontsource-variable) | 5.3.1 | Police des textes officiels ; SIL Open Font License 1.1 | Sans date annoncée | registre npm, lu le 22/12/2026 |
| duckdb | 2.0.1 | Fabrication seulement : lit les fichiers Sirene ; MIT | Sans date annoncée | registre PyPI, lu le 22/12/2026 |
| Actions GitHub | checkout 7.0.1, setup-node 7.2.0, setup-python 7.1.0, configure-pages 6.0.0, upload-pages-artifact 5.0.1, deploy-pages 5.0.1 | Publication seulement, figées par leur empreinte ; MIT | Sans date annoncée | dépôts github.com/actions, lus le 22/12/2026 |
| Module prise en main | 1.3.2 | Visite, guide, assistant ; EUPL-1.2 | Maintenu avec la skill « Fabrique d'outils » | github.com/SandrineAnne/skills-collectivites |

`src/bibliotheques/lecture.js` est une bibliothèque embarquée : les adresses et les accès réseau ou fichiers qu'elle contient ne servent pas, et la balise de sécurité (`connect-src 'none'`) bloque tout appel.

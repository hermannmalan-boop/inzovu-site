# Rapport de tests de sécurité — inzovuafrica.com

Exécution : `node docs/securite/tests/run.mjs` (Node ≥ 20). Le script importe le **vrai** `worker.js` avec des bindings simulés (ASSETS, AI, Email) : aucun test ne touche la production, aucune donnée réelle.

| # | Test | Résultat | Preuve |
|---|---|---|---|
| T1 | CSP, HSTS, X-Frame-Options, nosniff, Referrer-Policy sur les pages | PASS | 7 en-têtes présents, `frame-ancestors 'none'` |
| T2 | POST `/api/contact` sans Origin et `/api/chat` depuis origine tierce | PASS | 403 / 403 |
| T3 | Prospect légitime : accepté, e-mail construit avec Reply-To | PASS | 200, 1 e-mail |
| T4 | Injection CRLF (`\r\nBcc:`) dans le champ nom | PASS | aucun en-tête injecté (corps base64) |
| T5 | E-mail invalide / consentement absent | PASS | 400 / 400 |
| T6 | Rate limit `/api/contact` (5 / 10 min / IP) | PASS | 5×200 puis 3×429 |
| T7 | Rate limit `/api/chat` (30 / 10 min / IP) | PASS | 30×200 puis 429 |
| T8 | Abus de quota IA : 50 messages de 10 000 car. | PASS | tronqué à 10 msgs ≤ 2000 car. |
| T9 | Exception interne de l'IA | PASS | message générique, détail masqué |
| T10 | Méthode non autorisée | PASS | 405 |

Vérifications statiques complémentaires : 0 script inline, 0 gestionnaire `on*=`, 0 ressource externe dans les 5 pages (la CSP ne casse rien) ; 0 secret dans 45 commits ; 0 dépendance.

**Non exécutés et pourquoi** : OWASP ZAP / Semgrep / Trivy / npm audit — sans dépendance ni conteneur ni serveur applicatif, ces outils n'ont pas de cible ; le test dynamique maison couvre les deux seuls endpoints. Test de restauration de sauvegarde : N/A (aucune donnée ; le dépôt GitHub est la sauvegarde, et un `git clone` complet a été vérifié).

Non-régression : rendu des 5 pages et préselection du formulaire validés en headless lors des lots précédents ; le patch ne touche que `worker.js`.

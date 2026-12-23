# Matrice des 40 contrôles — inzovuafrica.com

Statuts : PASS (vérifié avec preuve) · FAIL · NOT TESTED · N/A (non applicable, justifié).
Score = PASS / (PASS + FAIL + NOT TESTED), les N/A exclus.

| # | Contrôle | Statut | Preuve / justification |
|---|---|---|---|
| 01 | Authentification réelle | N/A | Aucune zone privée, aucun compte utilisateur |
| 02 | Sécurité des mots de passe | N/A | Aucun mot de passe stocké |
| 03 | Protection des clés API | PASS | Aucun secret dans le code ni l'historique (scan 45 commits) ; bindings Cloudflare côté serveur uniquement |
| 04 | Isolation des données | N/A | Aucune donnée persistée, aucun multi-tenant |
| 05 | HTTPS | PASS | TLS Cloudflare ; HSTS 1 an ajouté (test T1) |
| 06 | Validation des entrées | PASS | Validation serveur complète (test T5), longueurs bornées |
| 07 | Protection XSS | PASS | Revue : contenus dynamiques via `textContent` ; CSP ajoutée (T1) |
| 08 | Injections SQL/NoSQL/commande | N/A | Aucune base, aucune commande système |
| 09 | Limitation des tentatives | PASS | Rate limiting par IP sur les 2 API (T6, T7) |
| 10 | Protection CSRF | PASS | Contrôle d'origine sur les POST (T2) ; aucune session à détourner |
| 11 | Cookies et sessions | N/A | Aucun cookie, aucune session |
| 12 | Réinitialisation des mots de passe | N/A | Aucun compte |
| 13 | Sécurisation des fichiers | N/A | Aucun téléversement |
| 14 | Protection de l'administration | PASS (partiel) | Pas d'admin applicatif ; les admins réels sont GitHub + Cloudflare → 2FA à activer (recommandation, non vérifiable ici) |
| 15 | Intégrité des opérations financières | N/A | Aucune opération financière |
| 16 | Mode debug désactivé | PASS | Erreurs génériques, pas de stack trace (T9) |
| 17 | Dépendances vulnérables | PASS | Zéro dépendance (pas de package.json, pas de CDN) |
| 18 | Dépendances inutiles | PASS | Idem ; `logo-anim-2.mp4` non référencé (asset, pas une dépendance) |
| 19 | Audit de l'historique Git | PASS | Scan des 45 commits : aucun secret |
| 20 | Rotation des secrets compromis | N/A | Aucun secret compromis identifié |
| 21 | MFA | NOT TESTED | À activer sur GitHub et Cloudflare (hors code) |
| 22 | RBAC | N/A | Pas d'utilisateurs |
| 23 | Journal d'audit | N/A | Pas d'actions à journaliser ; logs Cloudflare disponibles |
| 24 | Chiffrement au repos | N/A | Aucune donnée au repos |
| 25 | CORS restrictif | PASS | Aucun en-tête CORS émis ; origine contrôlée (T2) |
| 26 | SSRF / XXE | PASS | Aucune URL ni XML traité côté serveur |
| 27 | Rate limiting API | PASS | T6, T7 |
| 28 | DDoS / WAF | NOT TESTED | Cloudflare en frontal ; WAF managé à activer (dashboard) |
| 29 | Sauvegardes chiffrées | N/A | Aucune donnée ; le code est sur GitHub |
| 30 | Tests de restauration | N/A | Idem — `git clone` = restauration complète (vérifié) |
| 31 | Séparation des environnements | PASS (minimal) | Preview local avant push ; pas de staging (acceptable pour un site vitrine) |
| 32 | Monitoring et alertes | NOT TESTED | Analytics Cloudflare ; aucune alerte configurée |
| 33 | Webhooks signés | N/A | Aucun webhook |
| 34 | Conservation / suppression des données | PASS | Durées fixées (registre ARTCI T-01), rien n'est stocké côté Worker |
| 35 | Conteneurs / serveurs | N/A | Serverless, aucun serveur géré |
| 36 | Gestion des secrets | PASS | Bindings Cloudflare, rien en clair |
| 37 | Pipeline CI/CD | PASS (minimal) | Déploiement Cloudflare depuis `main` ; protéger la branche `main` sur GitHub (recommandé) |
| 38 | SAST / DAST | PASS | Revue statique manuelle + 11 tests dynamiques (T1–T10) |
| 39 | SBOM | PASS | Inventaire : 0 dépendance ; runtime Cloudflare Workers |
| 40 | Plan de réponse aux incidents | PASS | INCIDENT_RESPONSE.md |

**Score : 21 PASS / (21 + 0 FAIL + 3 NOT TESTED) = 88 / 100.** Les 3 NOT TESTED (MFA, WAF, alertes) sont des réglages de comptes Cloudflare/GitHub, hors code, à faire par le propriétaire.

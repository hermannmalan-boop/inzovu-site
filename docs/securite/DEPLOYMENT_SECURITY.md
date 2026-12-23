# Sécurisation avant déploiement — inzovuafrica.com

Avant chaque push sur `main` (déploiement automatique) :
1. `node docs/securite/tests/run.mjs` → 11/11 PASS.
2. Aucun script inline ni ressource externe ajouté aux pages (sinon la CSP les bloque) : `grep -nE '<script(?![^>]*src)|\son[a-z]+=' *.html` doit être vide.
3. Aucun secret dans le commit : `git diff --cached | grep -iE 'token|secret|password|api[_-]?key'` doit être vide.

Une seule fois, côté comptes (hors code) :
- Cloudflare → Email → Email Routing : vérifier `hermann.malan@inzovuafrica.com` (sinon le formulaire reste en mode repli).
- Cloudflare → Security : activer le WAF managé (règles OWASP) et Bot Fight Mode.
- GitHub : 2FA sur le compte, protection de la branche `main`.
- Cloudflare : 2FA sur le compte.

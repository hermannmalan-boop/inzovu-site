# Règles de développement — site inzovuafrica.com

Site vitrine statique + Worker Cloudflare (`worker.js`). Déploiement automatique : push sur `main` → Cloudflare.

## Sécurité (voir docs/securite/)
- Ne jamais ajouter de script inline, de gestionnaire `on*=` ni de ressource externe (CDN, police, police Google, formulaire tiers) : la CSP `default-src 'self'` les bloque, et la conformité ARTCI interdit les transferts de données hors Côte d'Ivoire.
- Contenu dynamique via `textContent` uniquement ; `innerHTML` réservé aux constantes.
- Toute nouvelle route API dans `worker.js` : passer par `sameOrigin()` et `rateLimited()`, valider et borner chaque champ, renvoyer des erreurs génériques.
- Aucun secret dans le dépôt : bindings / `[vars]` Cloudflare.
- Avant push : `node docs/securite/tests/run.mjs` doit donner 11/11 (ajouter un test pour toute nouvelle route).

## Conformité
- Formulaire de contact : consentement obligatoire, mention d'information, conservation 3 ans (registre ARTCI T-01). Ne pas ajouter de champ sans mettre à jour le registre.
- Ne pas mentionner le Cameroun dans l'offre IMARIPRO.

# Politique de sécurité — inzovuafrica.com

- **Aucun tiers côté client** : pas de CDN, pas de police externe, pas de formulaire tiers, pas de traceur. Toute ressource est servie par le site (contrainte ARTCI et CSP `default-src 'self'`).
- **Toute donnée entrante est validée côté Worker** (types, longueurs, formats) ; le navigateur n'est jamais une source de confiance.
- **Contenu dynamique = `textContent`**, jamais `innerHTML` avec une donnée utilisateur ou IA.
- **Aucun secret dans le dépôt** : bindings et variables Cloudflare uniquement.
- **Les API ne répondent qu'au site** (contrôle d'origine) et sont limitées en débit.
- **Les erreurs internes restent internes** : message générique côté utilisateur.
- **Les deux comptes d'administration (GitHub, Cloudflare) sont sous 2FA.**
- Les tests `docs/securite/tests/run.mjs` passent avant tout déploiement.

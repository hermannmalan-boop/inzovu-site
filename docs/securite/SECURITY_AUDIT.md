# Audit de sécurité — site inzovuafrica.com

Périmètre : site vitrine statique (5 pages HTML, CSS, 2 fichiers JS) + Worker Cloudflare (`worker.js`) exposant `/api/contact` (formulaire → Cloudflare Email) et `/api/chat` (assistant Workers AI). Déploiement : GitHub `main` → Cloudflare Workers (assets statiques via binding ASSETS).
Hors périmètre : les plateformes métiers SIGEFIP / IMIRIMO / IMARIPRO (dépôts distincts).

Référentiels : OWASP Top 10 (2021), OWASP API Security Top 10 (2023), ASVS 4.0 niveau 1.
Méthode : revue manuelle intégrale du code (12 fichiers texte), scan des 45 commits de l'historique Git (motifs de secrets), tests dynamiques du Worker avec bindings simulés (`docs/securite/tests/run.mjs`).

## Caractérisation du risque

L'application ne possède **ni authentification, ni base de données, ni session, ni opération financière, ni téléversement de fichiers**. Les seules données personnelles traitées sont celles du formulaire de contact (transmises par e-mail, non stockées côté Worker) et les messages du chatbot (non persistés). La surface d'attaque se résume donc à : les deux endpoints API, les en-têtes HTTP des pages, le code JavaScript client, et la chaîne de publication GitHub → Cloudflare.

## Vulnérabilités identifiées

| ID | Criticité | Description | Fichier | Statut |
|---|---|---|---|---|
| V-01 | **HIGH** | `/api/chat` appelable depuis n'importe quelle origine et sans limite de débit : abus du quota Workers AI (coût), déni de service (OWASP API4 — consommation de ressources illimitée). | worker.js, handler `/api/chat` | **Corrigé** : contrôle d'origine + 30 req / 10 min / IP |
| V-02 | **MEDIUM** | Aucun en-tête de sécurité HTTP (pas de CSP, HSTS, X-Frame-Options) : clickjacking possible, aucune défense en profondeur contre un XSS futur. | worker.js (réponses ASSETS) | **Corrigé** : en-têtes sur toutes les réponses |
| V-03 | **MEDIUM** | `/api/contact` sans limite quantitative : un robot peut saturer la boîte de réception malgré les filtres de contenu. | worker.js, handler `/api/contact` | **Corrigé** : contrôle d'origine + 5 req / 10 min / IP |
| V-04 | **LOW** | Limitation de débit en mémoire d'isolat (approximative, réinitialisée à chaque redéploiement). | worker.js, `rateLimited()` | **Accepté** — documenté par un `shortcut:` ; migrer vers le binding Rate Limiting natif si abus observé |
| V-05 | **INFO** | Le formulaire reste fonctionnel sans JavaScript mais échoue alors (champ `_t` vide → traité comme robot, réponse `ok` silencieuse). | contact.html / worker.js | Accepté — compromis anti-spam assumé ; alternative : message explicite "activez JavaScript" |
| V-06 | **INFO** | L'adresse de réception du formulaire est lisible dans `wrangler.toml` (public sur GitHub). Ce n'est pas un secret (adresse professionnelle déjà publiée sur le site). | wrangler.toml | Accepté |

Points **vérifiés sains** (preuves dans SECURITY_TEST_REPORT.md) : aucune injection XSS (tous les `innerHTML` reçoivent des constantes ; les contenus utilisateur et IA passent par `textContent`) ; validation serveur complète du formulaire (types, longueurs bornées, e-mail, consentement) ; honeypot ; injection d'en-têtes e-mail impossible (corps encodé base64, sujet encodé RFC 2047) ; erreurs internes masquées ; aucun secret dans l'historique Git ; aucune dépendance tierce (pas de `package.json`, pas de CDN) ; polices, logos et formulaire auto-hébergés (zéro transfert de données vers un tiers, cf. dossier ARTCI).

## Plan de remédiation

1. (fait) V-01, V-02, V-03 — un seul fichier modifié, `worker.js`, aucun changement fonctionnel.
2. (à faire par le propriétaire) Vérifier `hermann.malan@inzovuafrica.com` dans Cloudflare Email Routing — sans cela le formulaire reste en mode repli.
3. (recommandé) Activer sur Cloudflare : WAF managé (règles OWASP gratuites), « Bot Fight Mode », et une règle de débit sur `/api/*` — défense en profondeur sans code.
4. (recommandé) Activer la double authentification sur le compte GitHub et le compte Cloudflare : ce sont les deux seuls « comptes admin » de ce projet, et compromettre l'un d'eux = contrôle total du site.

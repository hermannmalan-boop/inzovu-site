# Modèle de menaces — inzovuafrica.com

## Actifs
1. Disponibilité et intégrité du site vitrine (image de marque).
2. Quota Workers AI (coût) et boîte e-mail commerciale (saturation).
3. Données du formulaire en transit (nom, e-mail, téléphone) — cf. registre ARTCI T-01.
4. Les deux comptes d'administration : GitHub (code) et Cloudflare (déploiement, DNS, e-mail).

## Acteurs et scénarios (STRIDE)
| Menace | Scénario | Contrôle |
|---|---|---|
| Usurpation | Phishing du compte GitHub ou Cloudflare → déface ou vol des messages | 2FA (à activer), protection de branche `main` |
| Altération | Commit malveillant poussé sur `main` → déployé automatiquement | Un seul contributeur, 2FA, revue des commits |
| Répudiation | — | Historique Git + logs Cloudflare |
| Divulgation | Transfert de données du formulaire vers un tiers | Supprimé (FormSubmit, Google Fonts retirés) |
| Déni de service | Flood de `/api/chat` (coût IA) ou `/api/contact` (boîte mail) | Rate limiting + origine ; WAF Cloudflare recommandé |
| Élévation | — | Aucun rôle applicatif |

## Surface d'attaque résiduelle
Les deux endpoints POST et la chaîne GitHub → Cloudflare. Le risque le plus réaliste n'est pas dans le code : c'est la compromission d'un des deux comptes d'administration. D'où la priorité donnée au 2FA.

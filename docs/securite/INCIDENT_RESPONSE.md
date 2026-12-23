# Réponse aux incidents — inzovuafrica.com

**Contact** : servicecommercial@inzovuafrica.com · +225 0708 021 992.

| Symptôme | Action immédiate | Rétablissement |
|---|---|---|
| Site défiguré / contenu inconnu | Cloudflare → Workers → `site-inzovu` → *Deployments* → **Rollback** vers le déploiement précédent (1 min) | Changer le mot de passe GitHub + Cloudflare, activer 2FA, `git log` pour identifier le commit, `git revert` |
| Explosion du quota Workers AI | Cloudflare → Workers AI → couper le binding ou redéployer sans `/api/chat` | Durcir la règle de débit (binding Rate Limiting), activer Bot Fight Mode |
| Vague de spam malgré les filtres | Ajouter une règle WAF Cloudflare sur `/api/contact` (défi managé) | Ajuster les seuils dans `worker.js` (`rateLimited`) |
| Suspicion de fuite d'un compte | Révoquer les sessions GitHub/Cloudflare, régénérer les tokens API, 2FA | Audit des *Deployments* et de l'historique Git |
| Demande d'exercice de droits (ARTCI) | Rechercher les e-mails reçus du formulaire, répondre sous 30 jours | Supprimer les e-mails concernés ; journal dans le registre T-01 |

Tout incident impliquant des données personnelles est consigné dans le registre ARTCI (procédure de notification d'incident, point 12 de la démarche de conformité).

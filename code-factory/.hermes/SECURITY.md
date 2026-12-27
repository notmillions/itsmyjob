# Sécurité du Code Factory

## Secrets

- Stocker les secrets Hermes dans `~/.hermes/.env` ou le mécanisme d’authentification du MCP.
- Ne jamais copier `~/.hermes/.env`, `auth.json` ou une clé dans le dépôt.
- Les fichiers `.env.example` ne contiennent que des noms.
- Masquer toute valeur sensible dans les rapports.

## Profil isolé

Utiliser exclusivement le profil `its-my-job` pour ce projet afin d’isoler :

- configuration ;
- mémoire ;
- sessions ;
- skills ;
- MCP ;
- tâches planifiées.

## MCP

- Commencer en lecture seule.
- Activer les mutations uniquement pour une tâche qui les exige.
- Vérifier l’identité du serveur et son mode d’authentification.
- Ne pas envoyer de données personnelles à un connecteur non approuvé.
- Désactiver les MCP sans rapport avec la mission.

## Terminal

- Demander confirmation avant installation, suppression, migration, commit, push ou déploiement.
- Interdire les commandes destructives larges.
- Ne jamais réutiliser une variable système comme cible.

## Desktop futur

- renderer sandboxé ;
- `contextIsolation` activé ;
- `nodeIntegration` désactivé ;
- IPC validé ;
- permissions locales minimales ;
- aucune page distante avec privilèges système.

## Données utilisateur

Le setup ne doit contenir aucune vraie donnée utilisateur. Utiliser uniquement des fixtures synthétiques explicitement marquées.

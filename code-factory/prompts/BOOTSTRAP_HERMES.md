# Prompt — Bootstrap Hermes

Tu travailles sur le projet **It’s my Job**.

Objectif : rattacher le pack Code Factory au profil Hermes `its-my-job` sans créer de fonctionnalité métier.

## À lire

1. `AGENTS.md`
2. `docs/PROJECT_CONTEXT.md`
3. `.hermes/PROJECT.md`
4. `.hermes/RULES.md`
5. `.hermes/DECISIONS.md`
6. `.hermes/SECURITY.md`
7. `.hermes/MCP_POLICY.md`
8. `.hermes/PROFILE_SETUP.md`

## Mission

1. Vérifier la version d’Hermes.
2. Vérifier que le profil `its-my-job` existe.
3. Vérifier la configuration sans afficher de secret.
4. Lister les MCP du profil.
5. Comparer l’état réel à `mcp/mcp-selection.json`.
6. Tester uniquement les MCP déjà configurés et nécessaires.
7. Proposer les changements de configuration sans les appliquer.
8. Vérifier que la mémoire Hermes ne contient pas de donnée candidat.
9. Produire un rapport.

## Interdictions

- Ne pas afficher ou copier `~/.hermes/.env`.
- Ne pas modifier `auth.json`.
- Ne pas installer de MCP sans validation.
- Ne pas activer Supabase, n8n ou un outil de déploiement.
- Ne pas créer le code du produit.
- Ne pas commit, push ou déployer.

## Rapport

```text
# Bootstrap Hermes — It’s my Job

Version :
Profil :
Configuration :

MCP conformes :
MCP manquants :
MCP inutiles actifs :
Tests de connexion :

Risques :
Modifications proposées :
Décision : prêt | prêt avec réserves | non prêt
```

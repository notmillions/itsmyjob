# It’s my Job — Code Factory Hermes Bootstrap Pack

Ce pack initialise un environnement Code Factory pour **It’s my Job V1** avec Hermes Agent.

Il ne contient aucun secret et ne modifie pas automatiquement `~/.hermes`.

## Ordre de lecture

1. `AGENTS.md`
2. `docs/PROJECT_CONTEXT.md`
3. `.hermes/PROJECT.md`
4. `.hermes/RULES.md`
5. `.hermes/DECISIONS.md`
6. `.hermes/MCP_POLICY.md`
7. `.hermes/SECURITY.md`
8. `.hermes/COMMANDS.md`
9. `.hermes/PROFILE_SETUP.md`

## Prompts

- `prompts/BOOTSTRAP_HERMES.md` : rattacher le pack au profil Hermes.
- `prompts/MASTER_PROMPT_SETUP.md` : créer uniquement le socle technique du projet.
- `prompts/SESSION_START.md` : démarrer une session de travail sans dérive.
- `prompts/SETUP_AUDIT.md` : vérifier le setup après création.

## Configuration

- `mcp/mcp-selection.json` : politique de sélection des MCP.
- `config/hermes.env.example` : noms des variables autorisées, sans valeur.
- `code-factory.manifest.json` : manifeste machine-readable du pack.

## Limite du pack

Le pack couvre :

- la doctrine V1 ;
- le bootstrap Hermes ;
- les MCP ;
- les règles de sécurité ;
- le setup monorepo Web/Desktop/API/Worker ;
- les contrôles de conformité du setup.

Il ne couvre pas :

- l’implémentation des fonctionnalités métier ;
- la création des agents produit ;
- les sprints fonctionnels ;
- le déploiement en production ;
- l’installation silencieuse de logiciels ou connecteurs.

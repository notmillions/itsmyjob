# Bootstrap du profil Hermes

Hermes détecté lors de la création du pack :

```text
Hermes Agent v0.19.0
Profil existant : its-my-job
```

Ne pas recréer le profil s’il existe.

## Vérifications sans mutation

```bash
hermes --version
hermes profile list
hermes --profile its-my-job config check
hermes --profile its-my-job mcp list
```

## MCP cibles

Activer ou conserver, après contrôle :

- `github`
- `linear`
- `figma_desktop`
- `notion` si utilisé
- `docker_gateway` pour l’infrastructure locale
- `vercel` uniquement pour les tâches de déploiement

Garder désactivés sans décision :

- `supabase`
- `n8n`
- `blender`
- `unreal-engine`

## Installation d’un MCP manquant

Toujours consulter le catalogue réel avant d’utiliser un nom :

```bash
hermes --profile its-my-job mcp catalog
hermes --profile its-my-job mcp install <nom-validé>
hermes --profile its-my-job mcp test <nom-validé>
hermes --profile its-my-job mcp configure <nom-validé>
```

Ne jamais inventer une entrée de catalogue.

## Mémoire Hermes

La mémoire Hermes sert au développement du projet. Elle ne doit pas contenir de données de candidats.

Conserver :

- décisions ;
- architecture ;
- commandes validées ;
- conventions ;
- dette connue ;
- résultats de QA.

Exclure :

- CV réels ;
- clés ;
- transcriptions ;
- comptes utilisateurs ;
- données de production.

## Démarrage

Depuis le futur dépôt :

```bash
hermes --profile its-my-job
```

Puis utiliser `prompts/SESSION_START.md`.

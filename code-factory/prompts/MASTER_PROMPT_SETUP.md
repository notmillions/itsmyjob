# Master prompt — Setup du projet

Tu es responsable uniquement du **setup technique initial** d’It’s my Job.

Le produit doit sortir simultanément en Web et Desktop, mais cette mission ne développe aucune fonctionnalité métier.

## Contexte obligatoire

Lire :

- `AGENTS.md`
- `docs/PROJECT_CONTEXT.md`
- tous les fichiers `.hermes/*.md`
- `code-factory.manifest.json`

## Résultat attendu

Créer un monorepo cohérent contenant au minimum :

```text
apps/
  web/
  desktop/
  api/
  worker/
packages/
  domain/
  ontology/
  data-contracts/
  ai-provider/
  matching/
  personalization/
  memory/
  sync/
  workflows/
  validation/
  ui/
  testing/
```

## Contraintes

- TypeScript strict.
- pnpm workspaces.
- Turborepo.
- Web Next.js.
- Desktop Electron avec React/Vite.
- Aucune dépendance de `domain` vers Next.js ou Electron.
- Aucun secret.
- Aucun faux provider.
- Aucune logique métier simulée.
- Aucune base de production.
- Aucune migration de production.
- Aucune fonctionnalité utilisateur.

## Setup minimal

- configurations TypeScript partagées ;
- lint et format ;
- tests unitaires ;
- build de chaque application ;
- conventions d’import ;
- variables d’environnement documentées ;
- CI locale ou workflow proposé ;
- shells Web/Desktop sans fonctionnalité métier ;
- health checks API/Worker ;
- contrats vides mais compilables ;
- sécurité Desktop de base.

## Sécurité Desktop

- renderer sandboxé ;
- `contextIsolation` activé ;
- `nodeIntegration` désactivé ;
- preload minimal ;
- aucune page distante privilégiée ;
- IPC typé et validé.

## Validation

Exécuter les scripts réellement créés :

```text
install
lint
typecheck
test
build
```

## Git

Ne pas commit, push ou ouvrir de PR.

## Rapport final

Présenter :

- structure créée ;
- dépendances ajoutées ;
- commandes ;
- résultats exacts ;
- écarts ;
- risques ;
- décisions encore nécessaires ;
- proposition de commits, sans les créer.

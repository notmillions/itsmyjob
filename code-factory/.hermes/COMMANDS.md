# Commandes de référence

Ce fichier décrit les commandes attendues après création du futur dépôt. Ne pas exécuter une commande absente du projet sans vérifier les scripts disponibles.

## Hermes

```bash
hermes --version
hermes --profile its-my-job config check
hermes --profile its-my-job mcp list
hermes --profile its-my-job mcp test <name>
```

## Monorepo

```bash
pnpm install
pnpm lint
pnpm typecheck
pnpm test
pnpm build
```

## Validations ciblées attendues

```bash
pnpm test:contracts
pnpm test:web
pnpm test:desktop
pnpm test:api
pnpm test:worker
```

## Data

Les commandes exactes doivent être ajoutées lorsque l’ORM et les migrations sont initialisés.

Ne jamais exécuter une migration de production depuis une session de setup.

## Règle

Toute commande nouvellement validée doit être ajoutée ici avec :

- son objectif ;
- son périmètre ;
- ses prérequis ;
- son effet en écriture éventuel.

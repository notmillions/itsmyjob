# Registre des décisions

## Décisions gelées

| ID | Décision | Statut |
|---|---|---|
| D-001 | Produit mission-first et semi-autonome | Gelée |
| D-002 | Web et Desktop publiés simultanément en V1 | Gelée |
| D-003 | Desktop offre les capacités locales complètes | Gelée |
| D-004 | Validation humaine pour toute action sensible | Gelée |
| D-005 | Aucune déduction utilisée avant confirmation | Gelée |
| D-006 | Graphe personnel global avec contextes | Gelée |
| D-007 | Noyau ontologique privé, extension utilisateur modifiable | Gelée |
| D-008 | Architecture data hybride | Gelée |
| D-009 | Accès IA inclus, BYOK, Ollama et LM Studio | Gelée |
| D-010 | Coach vocal V1 sans webcam, feedback après session | Gelée |
| D-011 | Consentements granulaires et révocables | Gelée |
| D-012 | Export ouvert et réimportable | Gelée |
| D-013 | Liquid software V1 limité à l’adaptation contrôlée | Gelée |

## Choix de setup proposés par le pack

Ces choix doivent être confirmés dans le futur dépôt avant implémentation métier :

| ID | Proposition |
|---|---|
| S-001 | Monorepo pnpm + Turborepo |
| S-002 | Web Next.js |
| S-003 | Desktop Electron + React/Vite |
| S-004 | API TypeScript séparée |
| S-005 | Worker TypeScript séparé |
| S-006 | PostgreSQL cloud et SQLite local |

## Format d’une nouvelle décision

```text
ID :
Date :
Contexte :
Décision :
Alternatives rejetées :
Conséquences :
Statut : proposée | gelée | remplacée
Remplace :
```

Ne supprimer aucune décision remplacée. La marquer comme remplacée et créer une nouvelle entrée.

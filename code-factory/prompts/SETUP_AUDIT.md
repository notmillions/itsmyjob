# Prompt — Audit du setup

Audite le setup d’It’s my Job sans corriger pendant la première passe.

## Vérifier

### Structure

- Web, Desktop, API et Worker existent.
- Les packages partagés ont des frontières claires.
- `domain` ne dépend pas des frameworks.
- Les imports ne créent pas de cycles.

### Qualité

- TypeScript strict.
- Lint.
- Tests.
- Builds.
- Scripts documentés.
- Aucun placeholder critique.

### Desktop

- sandbox ;
- isolation du contexte ;
- absence de Node dans le renderer ;
- preload minimal ;
- IPC validé ;
- aucun contenu distant privilégié.

### Sécurité

- aucun secret ;
- `.gitignore` adapté ;
- variables documentées ;
- aucune donnée candidat ;
- aucune configuration de production destructive.

### Hermes et MCP

- profil `its-my-job` ;
- MCP conformes à la politique ;
- outils inutiles désactivés ;
- permissions minimales ;
- mémoire projet sans donnée utilisateur.

## Commandes

Exécuter uniquement les scripts présents dans le dépôt.

## Sortie

```text
# Audit setup — It’s my Job

Verdict : PASS | PASS WITH ISSUES | FAIL

Structure :
Lint :
Typecheck :
Tests :
Build Web :
Build Desktop :
Build API :
Build Worker :

Sécurité Desktop :
Secrets :
Hermes :
MCP :

P0 :
P1 :
P2 :

Décision : setup prêt | corrections nécessaires
```

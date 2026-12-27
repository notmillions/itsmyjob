# Instructions projet — It’s my Job

## Source de vérité

Lire dans cet ordre :

1. `docs/PROJECT_CONTEXT.md`
2. `.hermes/PROJECT.md`
3. `.hermes/RULES.md`
4. `.hermes/DECISIONS.md`
5. `.hermes/SECURITY.md`
6. `.hermes/MCP_POLICY.md`
7. `.hermes/COMMANDS.md`

En cas de contradiction, appliquer l’ordre suivant :

```text
Décision explicite récente du propriétaire
> AGENTS.md
> DECISIONS.md
> RULES.md
> PROJECT.md
> documentation secondaire
> code existant
```

## Doctrine obligatoire

- Le produit est mission-first et semi-autonome.
- Web et Desktop sortent simultanément en V1.
- Desktop porte les capacités locales complètes.
- Aucune déduction n’est utilisée avant confirmation.
- Toute action sensible demande une validation humaine.
- L’IA n’invente aucune expérience, compétence ou preuve.
- Le noyau ontologique reste privé.
- Le graphe personnel global est modifiable par l’utilisateur.
- Les données locales restent locales en mode coffre privé.
- Les embeddings sont dérivés et reconstruisibles.

## Discipline de travail

- Ne pas coder une fonctionnalité non demandée.
- Ne pas remplacer une décision par une préférence technique.
- Inspecter avant de modifier.
- Séparer domaine, UI, données, providers et runtime.
- Ne jamais accéder directement à la base depuis un agent ou une UI.
- Ne jamais exposer de secret dans le dépôt, les logs ou les prompts.
- Ne jamais activer un MCP ou une permission sans besoin démontré.
- Exécuter les validations déclarées dans `.hermes/COMMANDS.md`.
- Produire un rapport factuel ; ne jamais annoncer un succès sans preuve.

## Git

- Aucun commit, push, merge ou ouverture de PR sans demande explicite.
- Ne pas mélanger setup, fonctionnalités et documentation dans un même changement.
- Préserver les modifications préexistantes qui ne font pas partie de la mission.

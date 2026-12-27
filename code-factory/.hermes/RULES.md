# Règles anti-dérive

## Produit

1. Ne pas revenir à un dashboard SaaS générique.
2. Ne pas mettre la génération de CV au centre du produit.
3. Ne pas introduire d’auto-submit.
4. Ne pas utiliser une déduction non confirmée.
5. Ne pas globaliser un apprentissage contextuel sans validation.
6. Ne pas masquer la provenance ou les limites d’un score.
7. Ne pas rendre Desktop dépendant du cloud pour les fonctions locales promises.

## Architecture

1. Le domaine ne dépend ni de Next.js ni d’Electron.
2. Web et Desktop partagent les contrats et règles métier.
3. Le code privilégié Desktop ne s’exécute jamais dans le renderer.
4. Les accès DB passent par des services.
5. Les providers IA implémentent une interface commune.
6. Les embeddings restent dérivés.
7. Les événements ne dupliquent pas les contenus sensibles.
8. Les secrets restent hors du dépôt.

## IA

1. Valider les sorties structurées.
2. Versionner les prompts durables.
3. Rendre explicite tout fallback.
4. Ne jamais basculer du local vers le cloud sans accord.
5. Ne pas journaliser les prompts sensibles.
6. Ne pas entraîner ou évaluer sur les données utilisateur sans consentement adapté.

## Données

1. Conserver propriétaire, provenance, portée, version et statut.
2. Appliquer le contexte minimal nécessaire.
3. Prévoir export, désactivation et effacement.
4. Préserver les archives sans les réinjecter dans l’apprentissage.
5. Ne pas écraser silencieusement un conflit.

## MCP

1. Activer seulement les outils nécessaires à la mission.
2. Préférer la lecture seule pendant l’audit.
3. Ne jamais transmettre un CV, une clé ou une donnée personnelle à un MCP sans autorisation spécifique.
4. Ne jamais utiliser un MCP de déploiement pendant un simple setup.

# Politique MCP

## Principe

Les MCP étendent Hermes mais augmentent la surface de confiance. Leur disponibilité ne justifie pas leur activation.

## Requis pour le Code Factory

### GitHub

Usage :

- inspecter le dépôt ;
- lire les issues et PR ;
- publier uniquement sur demande.

Par défaut :

- lecture autorisée ;
- écriture, commit, push et PR soumis à validation.

### Linear

Usage :

- lire la roadmap ;
- rattacher les tâches au contexte.

Par défaut :

- lecture ;
- création ou modification uniquement sur demande.

### Figma Desktop

Usage :

- lire les designs validés ;
- récupérer les composants et règles UI.

Par défaut :

- lecture ;
- aucune modification silencieuse du fichier source.

## Recommandés mais optionnels

### Notion

Pour les documents produit externes lorsque Notion devient une source déclarée.

### Vercel

Pour inspecter un projet ou un déploiement. Désactivé pendant le setup local sauf besoin explicite.

### Docker Gateway

Pour les services locaux de développement. Les opérations destructives ou touchant des volumes demandent confirmation.

### Navigateur

Utiliser les outils navigateur natifs d’Hermes pour la QA Web. Ne pas ajouter un MCP navigateur redondant sans besoin.

## Désactivés par défaut

### Supabase

Le setup proposé utilise PostgreSQL sans imposer Supabase. Ne l’activer que si une décision remplace ce choix.

### n8n

Hors périmètre du bootstrap. À considérer uniquement pour des automatisations gouvernées futures.

### Blender et Unreal Engine

Sans rapport avec le projet.

## Accès base de données

Ne pas donner à Hermes un MCP PostgreSQL en écriture pour le setup.

Préférer :

- migrations versionnées ;
- fixtures synthétiques ;
- commandes du projet ;
- accès de diagnostic en lecture seule si nécessaire.

## Sélection des outils

Après ajout ou activation d’un MCP :

1. tester la connexion ;
2. inspecter les outils exposés ;
3. désactiver les outils inutiles ;
4. documenter les permissions ;
5. vérifier qu’aucun secret n’est visible.

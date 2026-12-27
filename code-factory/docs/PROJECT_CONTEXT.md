# Contexte canonique — It’s my Job V1

## Vision

It’s my Job est un service de recherche d’emploi semi-autonome qui transforme un objectif professionnel en une boucle continue :

```text
Mission
→ profil
→ veille
→ matching
→ personnalisation
→ validation
→ candidature
→ pipeline
→ entretien vocal
→ feedback
→ apprentissage confirmé
```

## Éditions

### Web

- accès immédiat ;
- compte synchronisé ;
- IA incluse ;
- BYOK cloud chiffré ;
- mission, veille, matching, personnalisation, pipeline et coach vocal.

### Desktop

- toutes les capacités Web ;
- Ollama et LM Studio ;
- BYOK dans le trousseau ;
- coffre privé ;
- graphe et documents locaux ;
- traitements locaux ;
- fonctionnement hors ligne partiel ;
- synchronisation sélective.

Les deux éditions doivent être disponibles simultanément pour la V1.

## Principes produit

- Mission au centre, dashboard secondaire.
- L’utilisateur valide toute action sensible.
- Aucun auto-submit en V1.
- Aucune invention dans les CV ou lettres.
- Aucune connaissance déduite utilisée avant confirmation.
- Les apprentissages restent contextuels avant promotion explicite.
- Le coach V1 utilise le micro et la voix, sans webcam.
- Le feedback d’entretien arrive après la session.

## Ontologie et mémoire

```text
Noyau ontologique privé
↕ règles et validation
Graphe personnel global modifiable
↕ contextes
Mission / candidature / entretien / session
```

Le noyau est hybride, multilingue et versionné.

Provenances :

- déclarée ;
- documentée ;
- observée ;
- importée ;
- déduite puis confirmée.

## Couche data

- relationnel pour les opérations métier ;
- graphe pour les connaissances ;
- stockage documentaire pour CV, lettres, offres, audio et transcriptions ;
- journal d’événements pour l’historique ;
- index textuels et vectoriels reconstruisibles ;
- cache local chiffré sur Desktop.

## Confidentialité

- mode synchronisé standard pour l’accès inclus ;
- coffre privé pour le local ;
- contexte minimal transmis à l’IA ;
- consentements granulaires ;
- désactivation réversible et effacement définitif ;
- export Markdown, JSON-LD, JSON/CSV et documents sélectionnés.

## Liquid software

La V1 adapte recommandations, contenus et préférences. Elle ne réécrit pas son code.

Les workflows composables et extensions fonctionnelles sont reportés aux versions suivantes.

## Hors périmètre V1

- webcam ;
- analyse émotionnelle ;
- avatar ;
- feedback pendant l’entretien ;
- auto-candidature ;
- marketplace d’extensions ;
- code auto-modifiant ;
- partage de données sans consentement.

## Portée de ce fichier

Ce fichier constitue la source canonique compacte du pack de bootstrap.

La doctrine longue qui a servi à le produire reste conservée dans le projet ChatGPT d’origine. Une fois le futur dépôt créé, toute décision supplémentaire devra être enregistrée dans `.hermes/DECISIONS.md` plutôt que déduite d’une ancienne conversation.

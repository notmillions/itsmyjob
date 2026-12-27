# Retour d’expérience · It’s My Job

Le tableau affiche 18 candidatures, 6 correspondances et 14 documents. Ces chiffres viennent du tableau statique de dashboard/page.tsx. Ils illustrent la présentation et ne permettent pas de mesurer l’usage.

## Cinq pourquoi

1. Pourquoi le bilan reste-t-il partiel ? La démonstration du parcours complet manque.
2. Pourquoi la page suffit-elle mal à le vérifier ? Ses valeurs sont fixées dans le composant.
3. Pourquoi consulter la base ? Seule une lecture après reconnexion établirait la persistance.
4. Pourquoi identifier la version ? Le registre cite Neon et la copie utilise SQLite.
5. Pourquoi le rapprochement reste-t-il ouvert ? Le dossier fourni manque d’historique Git permettant de rattacher le résultat annoncé à une révision.

Cette analyse explique la limite des preuves. La cause de l’arrêt reste inconnue.

## AMDEC

| Risque | Effet | Contrôle de reprise |
|---|---|---|
| Compteurs fixes | Activité surestimée | Créer une candidature et vérifier la variation après rechargement |
| Import répété | Relances multiples | Dédupliquer par origine et identifiant |
| Profil enrichi à tort | CV inexact | Faire confirmer chaque nouvelle compétence |

M02 critique les métriques. M06 et M07 dégagent une pratique réutilisable, conserver un scénario anonymisé avec chaque livraison. M13 propose de comparer deux sessions. M16 suit les effets d’un doublon jusqu’à la relance.

## Ce que la fabrique a validé

Le rapport Z Factory consigne la réussite du lint, du contrôle TypeScript, des tests, de la validation Prisma et du build. Le parcours de génération a aussi exécuté une commande ZFlow et produit une proposition de mémoire. Le modèle SaaS demandait encore de construire manuellement la base de l’application.

La validation SQLite a conduit à retirer les énumérations du schéma initial. Cela explique le choix observé dans cette copie. L’authentification Neon décrite en avril relève d’une autre preuve à conserver. Pour une reprise, vérifier les états autorisés d’une candidature sur chaque base et conserver le résultat avec la version concernée.

La demande de reprise par étapes fournit un critère de livraison concret. Après un entretien simulé, une compétence suggérée doit rester limitée à la session jusqu’à confirmation. Un refus doit empêcher sa reprise dans une lettre.

## Vérifier la mémoire en cas de reprise

Une personne indique qu’elle préfère travailler à distance pour une mission. Lors d’un entretien, le coach croit comprendre qu’elle accepte le présentiel. Vérifier que la préférence initiale reste active avant confirmation. Après correction pour cet entretien, ouvrir une seconde mission et contrôler que la préférence générale y reste disponible. Le journal doit permettre de retrouver la proposition, sa portée et la décision.

Pour une offre en anglais et un CV en français, vérifier que les deux libellés d’une même compétence aboutissent à un seul concept et que chaque preuve garde sa langue d’origine. Ce scénario proposé couvre le risque de double comptage dans le score.

## Pourquoi la portée de la V1 a été sous-estimée

La discussion du 24 juillet porte sur la refonte de la doctrine. Évaluer ce travail à partir des pages Web seules a fait disparaître les décisions sur le contrôle de l’apprentissage. Pour examiner la V1, suivre une suggestion du coach jusqu’à sa confirmation, puis vérifier sa portée dans une autre mission.

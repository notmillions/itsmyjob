# It’s My Job · Vision 2026 · 07

**Projet clos.** Le registre classe le projet « clos avec preuves ». Le sprint 1 est déclaré validé. Le socle Next.js a passé les contrôles de la fabrique et présente des données de démonstration.

## Problème et PRD

Le candidat doit retrouver les offres adaptées, justifier ses choix et suivre ses relances. Il définit une mission et son profil. Le service recherche les annonces, explique chaque correspondance et prépare les pièces. Le candidat valide chaque envoi puis suit les réponses et prépare ses entretiens à voix haute.

## Architecture et critères de livraison

Le dossier workspace contient les pages Next.js, une configuration Auth.js, une validation Zod et sept modèles Prisma sous SQLite. User et Resume décrivent le candidat. JobOffer et MatchAnalysis portent la sélection. GeneratedDocument, Application et ApplicationEvent conservent les pièces et le suivi.

M01 et M04 définissent le besoin du candidat. M03 et M08 retracent les données. M05 et M14 donnent priorité à la persistance avant la personnalisation.

[Retour d’expérience](02-post-mortem.md) · [Journal](03-journal-de-bord.md)

## Livrables de la V1

Le projet a produit un dossier de conception Web et Desktop, un pack Code Factory Hermes V1 et un socle Web généré pendant un essai de Z Factory. Le registre conserve séparément la validation déclarée du premier sprint SaaS.

## Architecture cible du pack Hermes

Le monorepo prévu répartit les tâches entre apps/web, apps/desktop, apps/api et apps/worker. Le Web synchronise le compte. Le client Desktop ajoute Ollama ou LM Studio, un coffre local et une synchronisation sélective. La V1 prévoit une livraison simultanée.

La base relationnelle suit les candidatures. Un graphe personnel relie les compétences aux missions et conserve leur provenance. Après un entretien au micro, le coach restitue son analyse en fin de séance. Le candidat confirme une compétence déduite avant sa réutilisation et garde la main sur chaque envoi.

Le pack prépare un profil Hermes isolé, les permissions MCP et un audit du socle. Son manifeste réserve les fonctions métier à une phase ultérieure. Le rapport du sprint 14 atteste les contrôles techniques du socle Web. La livraison conjointe Web et Desktop reste à établir.

## Ontologie et mémoire · doctrine du 30 juillet, sections 8 et 9

Le noyau privé définit les concepts, les relations autorisées et les règles de validation. Le candidat peut modifier les faits et les liens de son graphe personnel. Chaque fait porte un identifiant stable, une version, un propriétaire, une origine, une portée et un état de validation.

Une information peut venir du candidat, d’un document, d’une observation, d’un import ou d’une inférence confirmée. Une déclaration directe suffit. Le système soumet ses déductions au candidat avant usage. Une correction explicite devient active et conserve la trace du conflit.

Le graphe global accepte des règles propres à une mission, une candidature, un entretien ou une session. La règle la plus précise prévaut dans son contexte. L’utilisateur décide explicitement de généraliser un apprentissage.

Les référentiels métiers versionnés fournissent les concepts multilingues. Le produit ajoute les preuves, les écarts, les angles de candidature et les résultats. Plusieurs libellés peuvent désigner le même concept. Une migration qui touche un fait confirmé exige une validation.

Le journal conserve les décisions. Les index de recherche se reconstruisent à partir des données originales. En V1, le logiciel adapte les recommandations, les contenus et les préférences. La V2 prévoit des workflows composables et la V3 une évolution assistée des fonctions.

## Roadmap de référence · section 14

- Sprint 0 — Gel et fondations
- Sprint 1 — Identité, compte et modes IA
- Sprint 2 — Ontologie et data foundation
- Sprint 3 — Mission et profil
- Sprint 4 — Veille et opportunités
- Sprint 5 — Matching et décision
- Sprint 6 — Personnalisation
- Sprint 7 — Validations et pipeline
- Sprint 8 — Coach vocal
- Sprint 9 — Apprentissage
- Sprint 10 — Desktop privé
- Sprint 11 — Synchronisation et portabilité
- Sprint 12 — Release V1 simultanée

## Liquid software · ce que le candidat contrôle

Le candidat fixe la fréquence de veille. Après une séance vocale, il reçoit un retour et choisit les enseignements à conserver. Si le candidat souhaite des réponses plus courtes pour une mission, le coach peut ajuster ses recommandations dans ce contexte. Étendre cette préférence à toutes les missions demande une décision explicite. Le développeur garde la maîtrise des évolutions fonctionnelles.

## Archive du projet 07

Le projet est clos. Le socle Web figure à la racine. Le dossier code-factory contient le pack Hermes V1. La livraison Web et Desktop reste à confirmer.

[Post-mortem](02-post-mortem.md) · [Journal](03-journal-de-bord.md)

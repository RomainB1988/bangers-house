# Revue de code — Bangers House

_Agent : Code Reviewer. Réalisée sur une version fonctionnelle._

## Vue d'ensemble

Architecture en couches respectée (`data → types → lib → stores → components/app`). Logique métier
isolée en fonctions pures et testée. TypeScript strict, aucun `any`, aucun `@ts-ignore`, aucun
`eslint-disable`. `npm run lint`, `npm run typecheck`, `npm run test` verts après revue.

## Points forts

- **Séparation des responsabilités** nette : l'UI ne contient pas de règles métier (frais, minimum,
  estimation, planification, zone) — toutes centralisées dans `src/lib`.
- **Montants en centimes** (entiers) : évite les erreurs de virgule flottante ; formatage FR à part.
- **Store unique** cohérent, sélecteurs dérivés memoïsés (`useOrderContext`) pour limiter les re-renders.
- **Composants réutilisables** : `Modal`, `AddressForm`, `ProductSheet`, `OrderSummaryCard`, `OtpModal`
  servent aussi bien à la création qu'à l'édition (récap), évitant la duplication.
- **Déterminisme temporel** : `now` injecté dans les fonctions de date/estimation → tests stables.

## Points relevés et corrections appliquées

| # | Observation | Action |
| --- | --- | --- |
| CR-1 | `Button` enveloppait un `Link` (bouton natif imbriquant un `<a>`, HTML invalide). | Corrigé : `buttonVariants()` appliqué au `Link`, `Button disabled` sinon. |
| CR-2 | `ScheduleState` défini dans le store mais utilisé par l'UI. | Déplacé dans `types/order.ts` (frontière type propre). |
| CR-3 | Persistance via `localStorage` global (fragile). | Remplacé par `getClientStorage()` (window + fallback SSR noop). |
| CR-4 | Fautes de frappe mineures dans des commentaires. | Corrigées. |
| CR-5 | Navigation par `<a href>` dans le récap. | Remplacé par `next/link`. |

## Complexité

- Composant le plus dense : `RecapScreen` (sections + 3 modales). Responsabilité cohérente (orchestration
  du récap) ; les sous-parties (édition adresse/téléphone, OTP) sont extraites en composants dédiés.
- `MenuScreen` gère recherche + scroll-spy + fiche produit : logique lisible, découpée en helpers.

## Conventions

- Nommage clair et cohérent en français pour le domaine, anglais pour les primitives techniques.
- Interface intégralement en français ; formats FR (devise, dates).

## Verdict

Aucun problème **bloquant**. Le code est lisible, typé et maintenable pour un prototype de démonstration.

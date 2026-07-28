# Journal d'avancement — Bangers House

_Tenu par l'agent principal (Engineering Manager)._

## Phase actuelle

Phase 7 — Livraison. **Terminé.**

## Terminé

- **Phase 0 — Init** : projet `bangers-house`, git init, dépendances installées, configs (TS, Tailwind,
  ESLint, Prettier, Vitest). 12 sous-agents dans `.claude/agents/`, `CLAUDE.md`.
- **Phase 1 — Cadrage** : product-specification, product-requirements, ux-analysis, design-system,
  technical-architecture, test-plan.
- **Phase 2 — Socle** : types, données (restaurant, 14 produits, horaires), logique métier pure
  (currency, date/Paris, validation, order-estimation, scheduling, cart, totals, address, scenarios),
  store Zustand + persistance, hooks. Tests unitaires.
- **Phase 3 — Fonctionnel** : accueil, mode, adresse/table, timing immédiat/programmé, menu, fiche
  produit, panier, coordonnées, OTP, récapitulatif modifiable, paiement simulé, confirmation, reset.
- **Phase 4 — Revue croisée** : rapports QA, accessibilité, sécurité, code-review, performance.
- **Phase 5 — Stabilisation** : lint / typecheck / tests / build tous verts.
- **Phase 6 — Validation UX** : parcours Livraison programmée rejoué au navigateur jusqu'à la confirmation
  + réinitialisation.
- **Phase 7 — Livraison** : README complet, release-report.

## Vérifications exécutées (finales)

- `npm run lint` : ✅ aucune erreur/warning.
- `npm run typecheck` : ✅ 0 erreur.
- `npm run test` : ✅ 60/60 (11 fichiers).
- `npm run build` : ✅ 10/10 routes statiques.
- Test navigateur : ✅ parcours complet Livraison programmée + reset.

## Décisions prises

- Montants en centimes ; heure précise + marge séparée ; placeholders images locaux ; store unique +
  persist ; scénarios via panneau + `?scenario=`.

## Problèmes rencontrés / corrections

- **Binaire natif Rollup bloqué** par une politique Windows (Application Control) → `rollup` remplacé par
  sa build WASM via `overrides`. Vitest fonctionne. (Next SWC signé : OK d'origine.)
- **localStorage** indisponible sous Node 26/jsdom → polyfill mémoire en test ; store ciblant
  `window.localStorage` avec fallback SSR.
- **Button imbriquant Link** (HTML invalide) → `buttonVariants` sur `Link`.
- `ScheduleState` déplacé de `stores` vers `types`.
- Tests OTP/persistance stabilisés (saisie par répartition, storage ciblé).

## Reste (non bloquant)

- Tests E2E Playwright (environnement restreint) ; images réelles ; thème sombre exposé.

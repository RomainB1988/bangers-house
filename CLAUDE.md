# CLAUDE.md — Bangers House

Règles durables du projet. Lire avant toute contribution. La spécification complète est dans
`docs/product-specification.md`.

## Contexte produit

Prototype **local et simulé** d'une expérience de commande en ligne pour un restaurant de burgers
premium fictif, **Bangers House**. Objectif : démontrer des compétences front-end / UX en proposant
une refonte du parcours de commande food-tech. Aucun envoi de commande, paiement ou SMS réel.

Problèmes UX corrigés : créneaux ambigus → heure précise ; adresse non modifiable → modifiable avant
paiement ; téléphone non vérifié → OTP simulé ; mode de commande toujours visible ; modification locale
sans recommencer le parcours ; validation progressive plutôt que découverte tardive des erreurs.

## Architecture

- **Next.js 15** (App Router) · **React 19** · **TypeScript strict**.
- **Tailwind CSS** (design tokens en variables CSS) · primitives UI façon shadcn dans `src/components/ui`.
- **Zustand** (store `src/stores/order-store.ts`) + persistance **localStorage**.
- **React Hook Form** + **Zod** pour les formulaires.
- Logique métier pure et testable dans `src/lib` (aucune dépendance React/DOM).
- Données simulées dans `src/data`. Types dans `src/types`.

Couches : `data` → `types` → `lib` (pur) → `stores` → `components`/`app`. Ne pas remonter les couches.

## Commandes de validation

```bash
npm run lint        # ESLint (next/core-web-vitals + typescript + prettier)
npm run typecheck   # tsc --noEmit (strict)
npm run test        # Vitest (unitaires + composants)
npm run build       # build de production Next.js
```

## Conventions de code

- TypeScript strict, `noUncheckedIndexedAccess`. **Interdit** : `any`, `@ts-ignore`, `eslint-disable`
  massifs, assertions forcées, mocks qui vident un test de son sens.
- Interface **intégralement en français**. Montants au format français (`19,90 €`). Dates en locale
  `fr-FR`, fuseau `Europe/Paris`.
- Composants réutilisables, responsabilités uniques, faible couplage, pas de duplication.
- Accessibilité : labels, focus visible, navigation clavier, ARIA utile, zones tactiles ≥ 44px,
  l'information jamais portée par la seule couleur.

## Critères de qualité (Definition of Done)

Le travail est « terminé » seulement si : les 5 combinaisons de commande fonctionnent ; l'heure est
précise (jamais une plage ambiguë) ; l'adresse est modifiable avant paiement ; le téléphone est validé
et vérifié par OTP simulé ; le panier persiste pendant la navigation ; l'UI est responsive et utilisable
au clavier ; les états d'erreur existent ; **lint + typecheck + tests + build** réussissent ; le README
permet à quelqu'un d'autre de lancer le projet ; les rapports de revue existent et les anomalies majeures
sont corrigées.

## Interdiction des services réels

Aucun backend, base de données, auth, API de paiement, API SMS, secret/token, ni appel à une API
distante obligatoire. Paiement, vérification téléphone et validation de commande **entièrement simulés**.
Code OTP de démonstration : `123456`. Carte de test : `4242 4242 4242 4242`.

## Règles d'autonomie

Prendre les décisions raisonnables sans demander confirmation ; utiliser des défauts professionnels ;
ne jamais simuler l'exécution d'une commande (l'exécuter réellement) ; corriger les erreurs et relancer
les vérifications jusqu'au vert. Ne laisser aucun composant vide ni TODO bloquant.

## Suivi

L'avancement est tenu dans `docs/progress.md`.

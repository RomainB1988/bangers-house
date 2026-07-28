# Architecture technique — Bangers House

_Agent : Tech Lead. Architecture, types, état, structure._

## Stack

Next.js 15 (App Router) · React 19 · TypeScript strict (`noUncheckedIndexedAccess`) · Tailwind CSS 3.4 ·
primitives UI façon shadcn (locales) · Lucide · Zustand 5 + persist localStorage · React Hook Form + Zod ·
Vitest + Testing Library · Playwright (optionnel).

## Couches (dépendances descendantes uniquement)

```
data/  ──►  types/  ──►  lib/ (pur, sans React/DOM)  ──►  stores/  ──►  components/ · app/
```

- `data/` : restaurant, produits, horaires (constantes typées).
- `types/` : modèles métier.
- `lib/` : fonctions pures (devise, dates, validation, estimation, planification, scénarios) — testables.
- `stores/` : état global Zustand (parcours + panier), persistance localStorage, actions.
- `components/` : UI primitives (`ui/`) + composants métier par domaine ; `app/` : routes.

## Structure des dossiers

```
src/
  app/                 # routes App Router : /, /menu, /panier, /coordonnees,
                       #   /recapitulatif, /paiement, /confirmation
  components/
    ui/                # button, card, sheet, dialog, input, badge, label, otp-input, ...
    layout/            # header, mode-bar, stepper, dev-panel, sticky-cart-bar
    order-mode/        # sélection mode + contexte (adresse, table)
    scheduling/        # dès que possible / programmer
    menu/              # catégories, recherche, carte produit
    product/           # fiche produit (sheet), options
    cart/              # lignes, résumé, recommandations
    checkout/          # coordonnées, récapitulatif, sections modifiables
    phone-verification/# OTP
    payment/           # moyens + simulation
    confirmation/      # succès + timeline
  data/                # restaurant.ts, products.ts, opening-hours.ts
  hooks/               # use-hydrated, use-countdown, ...
  lib/                 # currency, date, validation, order-estimation, scheduling, scenarios, utils
  stores/              # order-store.ts
  types/               # product.ts, order.ts
```

## Types métier (résumé)

- `Product`, `ProductOptionGroup`, `ProductOption` (avec `priceDelta`, `required`, `min`/`max`).
- `SelectedOption`, `CartItem` (produit + sélections + quantité + instructions + `lineTotal`).
- `OrderMode = 'delivery' | 'pickup' | 'dine-in'`.
- `ScheduleType = 'asap' | 'scheduled'` + `scheduledSlot`.
- `Address` (rue, complément, étage, bâtiment, code, instructions) + `AddressZoneStatus`.
- `Customer` (prénom, nom, email, téléphone normalisé, `phoneVerified`).
- `OrderSummary` / totals (sous-total, réduction, frais, total, `minimumMet`).
- `RestaurantLoad = 'low' | 'high'`, `PaymentMethod`, `PaymentOutcome`.

## Gestion d'état (Zustand)

Un store unique `useOrderStore` : `mode`, `address`, `tableNumber`, `schedule`, `cart`, `customer`,
`payment`, `scenario`. Actions : `setMode`, `setAddress`, `setTable`, `setSchedule`, `addItem`,
`updateItem`, `removeItem`, `clearCart`, `setCustomer`, `verifyPhone`, `resetDemo`, etc.
Sélecteurs dérivés memoïsés pour totaux et compteurs afin d'éviter les re-render globaux.
Persistance via `persist` (localStorage, clé `bangers-house-order`), avec garde d'hydratation
(`useHydrated`) pour éviter le mismatch SSR.

## Logique métier pure (`src/lib`)

- `currency.ts` : `formatEuros(cents)`, arithmétique en centimes (pas de flottants).
- `date.ts` : formatage `fr-FR` / `Europe/Paris`, arrondi 15 min, addition de minutes.
- `validation.ts` : schémas Zod (coordonnées, téléphone FR, adresse) + `normalizePhone`.
- `order-estimation.ts` : `estimateReadyTime({ mode, now, itemCount, load, schedule })` → heure précise +
  durée + marge.
- `scheduling.ts` : génération des créneaux 15 min sur N jours, statut par créneau (ouvert / fermé /
  capacité / dépassé) à partir des horaires.
- `scenarios.ts` : presets de démonstration (charge, fermé, hors zone, indispo, paiement refusé…).

## Décisions clés

1. **Montants en centimes** (entiers) pour éviter les erreurs de flottants ; formatage FR à l'affichage.
2. **Heure précise** calculée par `order-estimation`; la marge « ± 5 min » est une donnée séparée.
3. **Logique hors React** pour tester sans DOM et garantir le déterminisme (horloge injectable `now`).
4. **Store unique** pour cohérence du parcours + panier et persistance simple.
5. **Placeholders images locaux** (aucune requête réseau) pour rester hors-ligne.
6. Scénarios via **panneau discret + paramètres d'URL** (`?scenario=...`).

## Qualité

`npm run lint && npm run typecheck && npm run test && npm run build` doivent tous réussir. Interdits :
`any`, `@ts-ignore`, `eslint-disable` massifs, assertions forcées, mocks vidant les tests.

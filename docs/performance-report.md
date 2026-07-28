# Rapport de performance — Bangers House

_Agent : Performance Engineer._

## Mesures (build de production Next.js 15)

| Route | Taille route | First Load JS |
| --- | --- | --- |
| `/` (accueil) | 8,7 kB | 154 kB |
| `/menu` | 3,5 kB | 150 kB |
| `/panier` | 3,6 kB | 150 kB |
| `/coordonnees` | 1,7 kB | 155 kB |
| `/recapitulatif` | 5,1 kB | 158 kB |
| `/paiement` | 3,5 kB | 144 kB |
| `/confirmation` | 3,9 kB | 136 kB |
| Shared JS | — | 105 kB |

Toutes les routes sont **prérendues en statique** (`○`). First Load JS ~135–158 kB : correct pour une
application React 19 / Next 15 avec état global et formulaires.

## Analyse

- **Images** : aucun asset binaire, aucune requête réseau — placeholders générés en CSS (`ProductImage`).
  Poids d'images = 0, pas de layout shift lié aux images (dimensions fixes).
- **Imports** : icônes importées nommément depuis `lucide-react` (tree-shaking). Pas de librairie de
  composants lourde (primitives UI locales, pas de Radix).
- **Rendus** : le panier et les totaux passent par `useOrderContext` (sélecteurs + `useMemo`), évitant un
  recalcul global à chaque frappe. `useNow` rafraîchit à 30 s (pas à chaque seconde) pour l'estimation.
- **Chargement initial** : composants d'écran en `'use client'` mais pages prérendues ; l'hydratation est
  gardée par `useHydrated` pour éviter les divergences et le travail inutile avant montage.

## Corrections simples appliquées

- Sélecteurs de store granulaires (un champ par hook) plutôt qu'un abonnement au store entier.
- Memoïsation des dérivés coûteux (totaux, estimation, planification, filtrage menu).

## Non fait volontairement (éviter l'optimisation prématurée)

- Pas de `React.memo` systématique ni de code-splitting manuel : les tailles de route ne le justifient pas.
- Pas de virtualisation de liste : le catalogue (≈14 produits) est trop petit.

## Verdict

Performances adaptées à une démonstration ; aucun goulot d'étranglement identifié.

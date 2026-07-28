# Plan de test — Bangers House

_Agent : QA Engineer._

## Stratégie

- **Unitaire (Vitest)** : logique pure `src/lib` (devise, dates, validation téléphone, estimation,
  planification, frais/minimum, scénarios) + réducteurs du store (panier, reset, persistance).
- **Composant (Testing Library)** : fiche produit (option obligatoire manquante), OTP, sections
  modifiables du récap, barre de minimum.
- **Bout en bout (Playwright, optionnel)** : 5 combinaisons + modification adresse, OTP, paiement, reset.
- **Manuel / QA** : rejouer les 18 scénarios de la Phase 6 dans le navigateur.

## Cas unitaires prioritaires

| Domaine | Cas |
| --- | --- |
| Téléphone | `06 12 34 56 78`, `0612345678`, `+33 6 12 34 56 78` valides et normalisés ; `06 12` invalide ; `01 23 45 67 89` accepté (fixe) mais mobile requis pour OTP |
| Estimation | 2 produits à emporter charge normale ≈ 18 min ; 5 produits livraison forte charge ≈ 42 min ; programmée = heure choisie ; sortie = heure précise + marge |
| Minimum | sous-total 12,50 € en livraison → non atteint, manque 2,50 € ; ≥ 15 € → atteint ; autres modes → pas de minimum |
| Frais | livraison 2,90 € ; à emporter 0 ; sur place 0 |
| Planification | lundi fermé → créneaux désactivés ; créneau passé → dépassé ; hors horaires → fermé ; intervalles de 15 min |
| Panier | ajout, incrément quantité, mise à jour d'options (modif sans recréer), suppression, total de ligne avec suppléments |
| Options | ajout bloqué si groupe obligatoire non satisfait |
| Persistance | store sérialisé/rehydraté depuis localStorage ; `resetDemo` vide tout |
| Adresse | statut de zone : éligible / hors zone / à corriger ; modification recalcule le récap |

## Critères de sortie

- `npm run test` : 100% vert.
- `npm run lint`, `npm run typecheck`, `npm run build` : verts.
- 21 critères d'acceptation couverts ; anomalies majeures corrigées et retestées.

## Registre d'anomalies

Tenu dans `docs/qa-report.md` (ouvert en Phase 4).

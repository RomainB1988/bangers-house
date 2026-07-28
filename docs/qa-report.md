# Rapport QA — Bangers House

_Agent : QA Engineer. État : parcours vérifiés, aucune anomalie majeure ouverte._

## Environnement de test

- Tests automatisés : Vitest 2 (unitaires + composants), **60 tests, 100% verts**.
- Test manuel : parcours joué dans le navigateur sur le serveur de dev (Next 15).
- Vérifications qualité : `lint`, `typecheck`, `build` de production tous verts.

## Couverture des critères d'acceptation (21)

| # | Critère | Statut | Vérifié par |
| --- | --- | --- | --- |
| 1 | Livraison immédiate | ✅ | Estimation heure précise (tests + logique) |
| 2 | Livraison programmée | ✅ | **Rejoué navigateur** (créneau demain 13h15) |
| 3 | À emporter immédiate | ✅ | Logique estimation + UI timing |
| 4 | À emporter programmée | ✅ | Schedule picker |
| 5 | Sur place | ✅ | Sélecteur de table 1–20 |
| 6 | Adresse éligible | ✅ | **Rejoué navigateur** (75011 → éligible) |
| 7 | Adresse hors zone | ✅ | `classifyZone` + scénario `out-of-zone` (tests) |
| 8 | Adresse modifiée avant paiement | ✅ | Modale d'édition au récap |
| 9 | Téléphone invalide | ✅ | Zod + `isFrenchMobile` (tests) |
| 10 | OTP simulé | ✅ | **Rejoué navigateur** (code 123456) |
| 11 | Numéro modifié après vérification | ✅ | `setCustomer` réinitialise la vérif (tests) |
| 12 | Minimum non atteint | ✅ | `computeTotals` + barre de progression |
| 13 | Produit indisponible | ✅ | Smash Végé `available:false`, ajout bloqué |
| 14 | Option obligatoire manquante | ✅ | `validateSelection` (tests composant) |
| 15 | Produit modifié dans le panier | ✅ | Édition via `ProductSheet` (lineId stable, test) |
| 16 | Restaurant fermé | ✅ | **Observé navigateur** (asap désactivé, bannière) |
| 17 | Horaire indisponible | ✅ | Créneaux désactivés (fermé/capacité/dépassé, tests) |
| 18 | Paiement refusé | ✅ | Scénario `payment-declined` (1er essai échoue) |
| 19 | Paiement réussi | ✅ | **Rejoué navigateur** (confirmation BH-xxxxxx) |
| 20 | Retour arrière sans perte | ✅ | Persistance Zustand + localStorage (test) |
| 21 | Réinitialisation complète | ✅ | **Rejoué navigateur** (« Recommencer la démo ») |

## Conditions transverses

- Heure **précise** partout, jamais de plage ambiguë : ✅ (`order-estimation`, affichage « vers 13h15 »).
- Marge « ± 5 min » affichée séparément : ✅ (`EstimationCallout`).
- Mode toujours identifiable : ✅ (`ModeBar` sticky).
- Adresse modifiable : ✅. Téléphone validé + OTP : ✅.
- Panier persistant : ✅. Aucun service réel appelé : ✅ (aucune requête réseau sortante).
- Responsive / clavier / états d'erreur : ✅ (voir `accessibility-report.md`).

## Registre d'anomalies

| ID | Sévérité | Description | Statut |
| --- | --- | --- | --- |
| QA-01 | Majeure | Le store persistait via le global `localStorage` (indispo. sous Node 26 en test) au lieu de `window.localStorage`. | **Corrigé** (fallback SSR + `window.localStorage`) puis retesté ✅ |
| QA-02 | Mineure | Placeholders images générés localement plutôt que photos réelles. | Assumé (contrainte hors-ligne, voir limites) |

Aucune anomalie majeure ouverte. Critères de sortie atteints.

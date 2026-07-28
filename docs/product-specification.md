# Spécification produit — Bangers House

> Document de référence archivé. Résume la spécification fournie au lancement du projet.

## Objectif

Démonstration fonctionnelle **locale** d'une expérience de commande en ligne food-tech, plus simple,
plus rapide, plus compréhensible, moderne et premium, responsive et accessible. Aucun service réel.

## Restaurant fictif

**Bangers House** — burgers premium, smash burgers, loaded fries, boissons, desserts.
Catégories : Les incontournables · Smash burgers · Menus · Loaded fries · Accompagnements · Boissons ·
Desserts.

## Modes de commande

- **Livraison** — adresse détaillée (complément, étage, bâtiment, code, instructions), vérification de
  zone (éligible / hors zone / à corriger), minimum **15,00 €**, frais **2,90 €**.
- **À emporter** — adresse du restaurant, temps de préparation, heure estimée de disponibilité.
- **Sur place** — numéro de table (1–20), aucun frais de livraison.

## Timing

- **Dès que possible** — heure **précise** estimée (« Commande prête vers 19h12 ») + marge « ± 5 min »
  affichée séparément. Jamais de plage ambiguë du type « 19h00 – 19h15 ».
  Durées : à emporter/sur place 15–20 min ; livraison 30–40 min.
- **Programmée** — sélection jour + heure précise par intervalles de 15 min ; créneaux indisponibles
  visibles mais désactivés (fermé / capacité / dépassé).

## Horaires d'ouverture (fictifs)

| Jour | Créneaux |
| --- | --- |
| Lundi | Fermé |
| Mardi–Jeudi | 11h30–14h30 · 18h30–22h30 |
| Vendredi–Samedi | 11h30–14h30 · 18h30–23h00 |
| Dimanche | 18h30–22h30 |

## Parcours

Accueil → choix du mode → adresse/table → immédiat/programmé → menu → fiche produit → panier →
coordonnées → vérification téléphonique (OTP simulé, code `123456`) → récapitulatif modifiable →
paiement simulé → confirmation → réinitialisation de la démo.

## Contraintes clés

Aucun backend / base / auth / paiement / SMS / secret / API distante obligatoire. Données locales,
format français (montants `19,90 €`, dates `fr-FR`, `Europe/Paris`), interface intégralement en français,
carte de test `4242 4242 4242 4242`, OTP `123456`.

## Critères d'acceptation

Voir `product-requirements.md` (section « Critères d'acceptation »), qui reprend les 21 critères et les
21 combinaisons de parcours à couvrir.

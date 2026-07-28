# Product Requirements — Bangers House

_Agent : Product Manager. Traduit la spécification en backlog priorisé et critères d'acceptation._

## Parcours principal (happy path)

Accueil → Mode (Livraison / À emporter / Sur place) → Adresse ou table → Timing (Dès que possible /
Programmer) → Menu → Fiche produit (options) → Panier → Coordonnées → Vérification OTP → Récapitulatif
modifiable → Paiement simulé → Confirmation → Réinitialisation.

## Épics & user stories (MVP)

### E1 — Accueil & choix du mode
- US1.1 : voir l'identité du restaurant (note, statut ouvert/fermé, temps estimé, minimum, frais, adresse).
- US1.2 : choisir un mode très visible ; le mode reste visible et modifiable (barre sticky).

### E2 — Contexte de commande
- US2.1 (Livraison) : saisir une adresse détaillée et voir la vérification de zone (éligible / hors zone / à corriger).
- US2.2 (À emporter) : voir l'adresse du restaurant et l'heure estimée de disponibilité.
- US2.3 (Sur place) : choisir un numéro de table (1–20), aucun frais.
- US2.4 : choisir « Dès que possible » (heure précise) ou « Programmer » (jour + heure précise, pas de plage).

### E3 — Menu & produits
- US3.1 : parcourir des catégories sticky, rechercher, filtrer.
- US3.2 : ajout rapide depuis la carte produit ; badges populaire/nouveauté/épicé ; disponibilité visible.
- US3.3 : ouvrir une fiche produit (options obligatoires/facultatives, suppléments, quantité, instructions, total dynamique).
- US3.4 : bloquer l'ajout si une option obligatoire manque, avec erreur près du champ.

### E4 — Panier
- US4.1 : voir produits, options, quantités, instructions ; modifier/supprimer.
- US4.2 : modifier un produit sans le recréer.
- US4.3 (Livraison) : voir la progression vers le minimum de commande.
- US4.4 : recommandations « Complétez votre commande ».

### E5 — Checkout
- US5.1 : saisir coordonnées (prénom, nom, e-mail, téléphone FR normalisé) validées par Zod.
- US5.2 : vérifier le téléphone par OTP simulé (code `123456`, renvoi, compte à rebours, modification du numéro, erreur/succès, badge « Numéro vérifié »).
- US5.3 : récapitulatif clair avec bouton « Modifier » par section (mode, heure, adresse/table, coordonnées, produits, paiement).
- US5.4 : modifier l'adresse dans une modale sans recommencer ; re-vérifier le téléphone s'il change.

### E6 — Paiement & confirmation
- US6.1 : choisir un moyen de paiement simulé (carte de test préremplie, Apple/Google Pay simulés, sur place selon mode).
- US6.2 : simuler paiement (chargement 1–2 s) avec cas refusé puis réussi.
- US6.3 : confirmation premium (numéro fictif, heure précise, adresse/table, timeline, suivi, recommencer la démo).

### E7 — Transverse
- US7.1 : panier et parcours persistés (Zustand + localStorage), retour arrière sans perte.
- US7.2 : panneau de scénarios de démonstration (charge, fermé, hors zone, indispo, paiement refusé…).
- US7.3 : responsive 320px→desktop ; accessibilité clavier ; états vide/chargement/erreur/succès/indispo.

## Cas limites

Adresse hors zone · adresse à corriger · restaurant fermé · horaire indisponible · minimum non atteint ·
produit indisponible · option obligatoire manquante · téléphone invalide · OTP incorrect · numéro modifié
après vérification · paiement refusé · retour arrière · réinitialisation.

## Priorisation

**P0** (MVP démontrable) : E1, E2, E3, E4, E5, E6, US7.1.
**P1** (valeur démo) : US7.2 (panneau scénarios), recommandations, timeline de suivi.
**P2** (nice-to-have) : tests Playwright de bout en bout.

Hors périmètre : comptes utilisateurs, historique de commandes, back-office, i18n multi-langue,
intégrations réelles.

## Critères d'acceptation (21 parcours)

1. Livraison immédiate · 2. Livraison programmée · 3. À emporter immédiate · 4. À emporter programmée ·
5. Sur place · 6. Adresse éligible · 7. Adresse hors zone · 8. Adresse modifiée avant paiement ·
9. Téléphone invalide · 10. Téléphone vérifié par OTP · 11. Numéro modifié après vérification ·
12. Minimum non atteint · 13. Produit indisponible · 14. Option obligatoire manquante ·
15. Produit modifié dans le panier · 16. Restaurant fermé · 17. Horaire indisponible ·
18. Paiement refusé · 19. Paiement réussi · 20. Retour arrière sans perte · 21. Réinitialisation complète.

Conditions transverses : heure précise (pas de plage) · marge affichée séparément · mode identifiable ·
adresse modifiable · téléphone validé + OTP · panier persistant · aucun service réel · responsive ·
clavier · lint + typecheck + tests + build verts · README suffisant.

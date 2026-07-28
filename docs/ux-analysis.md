# Analyse UX — Bangers House

_Agent : UX Researcher. Anomalies du parcours actuel, besoins utilisateurs, contre-mesures._

## Anomalies du parcours actuel & contre-mesures

| # | Problème observé | Impact utilisateur | Contre-mesure dans le prototype |
| --- | --- | --- | --- |
| 1 | Créneau ambigu « 19h00 – 19h15 » | Incertitude, attente mal calibrée | **Heure précise** « prête vers 19h12 » + marge « ± 5 min » affichée à part |
| 2 | Adresse non modifiable avant paiement | Erreurs de livraison, abandon | Adresse en **carte de lecture éditable** avec « Modifier » (modale), avant paiement |
| 3 | Téléphone non vérifié | Livreur ne joint pas le client | Validation format FR + **OTP simulé** avec badge « Numéro vérifié » |
| 4 | Mode de commande peu visible | Confusion livraison/retrait/sur place | **Barre de mode sticky** persistante et modifiable |
| 5 | Peu de visibilité sur le temps de préparation | Frustration | Temps de préparation + heure estimée affichés dès l'accueil et le récap |
| 6 | Modifier une info = revenir plusieurs écrans | Friction, abandon | **Modification locale** par section au récap, sans recommencer |
| 7 | Erreurs découvertes trop tard | Abandon en fin de parcours | **Validation progressive** (zone, minimum, options, OTP) tôt dans le flux |

## Besoins utilisateurs (par mode)

- **Livraison** — « En tant que client à domicile, je veux savoir tout de suite si je suis dans la zone
  et à quelle heure je serai livré, afin de décider sans surprise. » Besoin : adresse détaillée + code
  d'accès + instructions livreur, tous modifiables.
- **À emporter** — « Je veux savoir à quelle heure aller chercher ma commande et où. » Besoin : adresse
  restaurant claire + heure de disponibilité précise.
- **Sur place** — « Je commande depuis ma table, je veux que ce soit apporté à la bonne table. »
  Besoin : numéro de table explicite, pas de frais, pas de saisie d'adresse inutile.

## Risques de confusion identifiés

- Plage horaire perçue comme une heure de retrait → supprimée au profit d'une heure unique.
- Bouton « Modifier » absent → l'utilisateur croit devoir tout refaire.
- Statut « ouvert/fermé » peu visible → placé dans le hero et respecté par le sélecteur d'horaires.
- Minimum de commande découvert au paiement → barre de progression dans le panier.

## Contrôles de parcours

- Livraison / À emporter / Sur place : chacun a son écran de contexte dédié et cohérent.
- Immédiat / programmé : les deux chemins aboutissent à une **heure précise** au récap.
- Horaires : les créneaux fermés sont visibles mais désactivés avec explication (fermé / capacité /
  dépassé), pour ne pas laisser l'utilisateur deviner.
- Adresse modifiable jusqu'au paiement ; téléphone re-vérifié si modifié.

## Recommandations priorisées

1. Heure précise partout (P0). 2. Barre de mode sticky (P0). 3. Modification par section au récap (P0).
4. OTP simulé lisible et accessible (P0). 5. Barre de minimum de commande (P1).
6. Panneau de scénarios pour la démo (P1).

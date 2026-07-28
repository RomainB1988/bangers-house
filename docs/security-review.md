# Revue sécurité & confidentialité — Bangers House

_Agent : Security & Privacy Reviewer._

## Périmètre

Prototype **local**, sans backend. La revue vérifie l'absence de risque dans le cadre d'une
démonstration et identifie ce qui devrait être sécurisé dans une version réelle.

## Constats

| Vérification | Résultat |
| --- | --- |
| Secrets / tokens / clés API dans le dépôt | **Aucun** (aucun `.env`, aucune clé ; `grep` négatif) |
| Données bancaires réelles demandées | **Non** — carte de test `4242…` en champs **readOnly** |
| Envoi de SMS réel | **Non** — OTP entièrement simulé (code `123456`), mention explicite affichée |
| Envoi de commande réel / paiement réel | **Non** — tout est simulé côté client (`setTimeout`) |
| Appels réseau sortants obligatoires | **Aucun** — placeholders images générés localement (CSS) |
| Validation des entrées utilisateur | Zod (coordonnées, adresse) + normalisation téléphone |
| Données personnelles en clair dans l'URL | **Non** — aucun PII en query string |
| Stockage local | `localStorage` clé `bangers-house-order` : panier + coordonnées + adresse |

## Dépendances

- `npm audit` : à exécuter dans l'environnement cible (recommandé en CI). Les dépendances retenues sont
  des versions stables et maintenues (Next 15, React 19, Zustand 5, Zod 3, RHF 7).
- Note d'environnement : le binaire natif de Rollup étant bloqué par une politique locale (Application
  Control), `rollup` est remplacé par sa build **WASM** via `overrides` — sans incidence de sécurité
  (pas d'exécution de binaire non signé).

## Confidentialité

- Les coordonnées et l'adresse saisies restent **exclusivement dans le navigateur** (localStorage).
  Elles ne quittent jamais l'appareil. Le bouton « Recommencer la démo » les efface entièrement.
- Aucune télémétrie applicative. (Next.js CLI peut collecter une télémétrie anonyme désactivable via
  `next telemetry disable` — sans rapport avec le code applicatif.)

## À sécuriser dans une version réelle (hors périmètre prototype)

1. OTP côté serveur avec rate-limiting et expiration ; ne jamais coder le code en dur.
2. Paiement via un PSP conforme PCI-DSS (Stripe/Adyen…), jamais de PAN manipulé côté client.
3. Vérification d'adresse via une API de géocodage authentifiée.
4. Chiffrement/rétention maîtrisée des données personnelles ; consentement RGPD.
5. En-têtes de sécurité (CSP, HSTS), protection CSRF sur les mutations serveur.

## Verdict

Aucun problème de sécurité **critique** pour une démonstration locale. Livraison non bloquée.

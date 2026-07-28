# Bangers House — Prototype d'expérience de commande food-tech

Étude personnelle de **refonte du parcours de commande en ligne** d'un restaurant, sous la forme d'un
prototype **entièrement local et simulé**. Aucun backend, aucun paiement réel, aucun SMS réel.

> Restaurant fictif · burgers premium, smash burgers, loaded fries. Interface intégralement en français,
> formats FR (montants `19,90 €`, dates locale `fr-FR`, fuseau `Europe/Paris`).

---

## Pourquoi cette démo existe

Le prototype cherche à rendre le parcours de commande **plus fluide, plus compréhensible et moins
générateur d'erreurs**. Il s'attaque à des problèmes concrets rencontrés dans des solutions de commande
existantes :

- des **créneaux ambigus** (« 19h00 – 19h15 ») qui n'indiquent pas clairement quand la commande sera prête ;
- une **adresse non modifiable** juste avant le paiement, source d'erreurs de livraison ;
- un **numéro de téléphone non vérifié** ;
- un **mode de commande peu visible** ;
- l'obligation de **revenir plusieurs écrans en arrière** pour corriger une information ;
- des **erreurs découvertes trop tard** dans le parcours.

## Décisions UX principales

1. **Heure précise plutôt que plage horaire** — « prête vers 19h12 », avec la marge « ± 5 min » affichée
   *séparément*. Jamais de fourchette présentée comme une heure de disponibilité.
2. **Adresse modifiable avant le paiement** — affichée dans une carte de lecture avec un bouton
   « Modifier » qui ouvre une modale, sans recommencer le parcours.
3. **Vérification téléphonique** — validation du format français + **OTP simulé** (badge « Numéro vérifié »).
4. **Mode de commande toujours visible** — barre sticky rappelant mode + horaire + adresse/table, modifiable.
5. **Modification locale des informations** — chaque section du récapitulatif est éditable sur place ;
   modifier le numéro redéclenche la vérification.
6. **Validation progressive** — zone de livraison, minimum de commande, options obligatoires et OTP sont
   validés tôt, pas au dernier moment.

## Compétences techniques démontrées

Architecture front-end en couches · modélisation TypeScript stricte · gestion d'état (Zustand + persistance)
· logique métier pure et testable · formulaires et validation (React Hook Form + Zod) · responsive
mobile-first · accessibilité (clavier, ARIA, focus) · tests (Vitest + Testing Library) · qualité de code
(lint, typecheck, build) · documentation produit et technique.

---

## Stack

- **Next.js 15** (App Router) · **React 19** · **TypeScript strict**
- **Tailwind CSS 3.4** + primitives UI façon shadcn (locales) · **Lucide Icons**
- **Zustand 5** (état global + persistance `localStorage`)
- **React Hook Form 7** + **Zod 3** (formulaires & validation)
- **Vitest 2** + **Testing Library** (tests unitaires & composants)

## Installation

Prérequis : **Node.js ≥ 18.18** (testé sur Node 26) et npm.

```bash
npm install
npm run dev
```

Ouvrir http://localhost:3000.

> Note d'environnement Windows : si une politique de sécurité bloque les binaires natifs, ce dépôt
> remplace déjà le binaire natif de Rollup par sa version **WASM** (`overrides` dans `package.json`), afin
> que `npm test` fonctionne sans binaire non signé.

## Commandes disponibles

| Commande | Rôle |
| --- | --- |
| `npm run dev` | Serveur de développement |
| `npm run build` | Build de production |
| `npm run start` | Sert le build de production |
| `npm run lint` | ESLint (next core-web-vitals + typescript + prettier) |
| `npm run typecheck` | Vérification TypeScript (`tsc --noEmit`) |
| `npm run test` | Tests Vitest (unitaires + composants) |
| `npm run test:watch` | Tests en mode watch |
| `npm run format` | Formatage Prettier |

## Structure

```
src/
  app/                 # routes App Router (/, /menu, /panier, /coordonnees,
                       #   /recapitulatif, /paiement, /confirmation)
  components/
    ui/                # primitives : button, card, modal, input, badge, otp-input, ...
    layout/            # header, mode-bar (sticky), stepper, dev-panel, sticky-cart-bar
    home/ order-mode/ scheduling/ menu/ product/ cart/ checkout/
    phone-verification/ payment/ confirmation/
  data/                # restaurant.ts, products.ts, opening-hours.ts (données simulées)
  hooks/               # use-hydrated, use-now, use-countdown, use-order-context
  lib/                 # currency, date, validation, order-estimation, scheduling,
                       #   cart, totals, address, scenarios, utils (fonctions pures)
  stores/              # order-store.ts (Zustand + persist)
  types/               # product.ts, order.ts
docs/                  # spécification, cadrage produit, design, architecture, rapports de revue
.claude/agents/        # définitions des 12 sous-agents (équipe virtuelle)
```

## Scénarios de démonstration

Un panneau discret (bouton **« Démo »** en bas à gauche) — ou le paramètre d'URL `?scenario=…` — permet
de basculer entre :

| Scénario | `?scenario=` | Effet |
| --- | --- | --- |
| Ouvert · faible charge | `open-low` | Fonctionnement nominal |
| Ouvert · forte charge | `open-high` | Délais rallongés, premiers créneaux pleins |
| Restaurant fermé | `closed` | Commande immédiate désactivée, programmation requise |
| Adresse hors zone | `out-of-zone` | Toute adresse de livraison refusée |
| Paiement refusé | `payment-declined` | 1er paiement échoue, le 2e réussit |
| Commande programmée | `scheduled` | Parcours orienté planification |

Le même panneau propose **« Réinitialiser la démo »**.

### Parcours à essayer

1. **Livraison programmée** : Accueil → Livraison → adresse `75011` (éligible) → Programmer → créneau →
   Menu → ajouter → Panier → Coordonnées → OTP `123456` → Récapitulatif → Paiement → Confirmation.
2. **Sur place** : mode Sur place → table → Dès que possible (si ouvert) → …
3. **Hors zone** : `?scenario=out-of-zone`, saisir une adresse → refus, puis correction au récapitulatif.
4. **Paiement refusé** : `?scenario=payment-declined` → 1er paiement refusé, 2e réussi.
5. **Option obligatoire** : ouvrir un burger, décocher une sauce → l'ajout est bloqué avec message.

Codes de démonstration : **OTP `123456`**, carte de test **`4242 4242 4242 4242` · 12/30 · 123**.

## Limites du prototype (assumées)

- Aucun backend : paiement, OTP, vérification d'adresse et envoi de commande sont **simulés** côté client.
- Images produit = **placeholders élégants générés en CSS** (aucune dépendance réseau, 100% hors-ligne).
- La vérification de zone est simulée à partir du **code postal** (75xxx éligible, 92/93/94 à corriger).
- Le fuseau `Europe/Paris` est géré via `Intl` ; les transitions DST à l'intérieur d'une même fenêtre de
  programmation sont approximées (négligeable pour une démo).
- Tests E2E Playwright non inclus (environnement local restreignant les binaires natifs) ; les parcours
  sont couverts par des tests unitaires/composants et une validation manuelle documentée dans
  `docs/qa-report.md`.

## Évolutions possibles

OTP + paiement serveur (Stripe), géocodage d'adresse réel, comptes & historique de commandes, suivi
temps réel, tests E2E Playwright, internationalisation, thème sombre exposé à l'utilisateur.

## Documentation

Voir `docs/` : spécification produit, exigences, analyse UX, design system, architecture technique, plan
et rapport de test, rapports d'accessibilité, sécurité, revue de code, performance et livraison.

# Rapport d'accessibilité — Bangers House

_Agent : Accessibility Specialist._

## Méthode

Revue du code (JSX + attributs ARIA) et navigation clavier sur le parcours principal.
Cible : bonnes pratiques WCAG 2.1 AA applicables à un prototype front-end.

## Points conformes

- **Labels de formulaire** : chaque champ (`AddressForm`, coordonnées, carte de test) possède un
  `<label htmlFor>` associé. Les erreurs sont liées via `aria-describedby` + `aria-invalid` et annoncées
  par `role="alert"` (`FieldError`).
- **Navigation clavier** : tous les contrôles sont des `<button>`/`<input>`/`<a>` natifs, focalisables et
  activables au clavier. Lien d'évitement « Aller au contenu principal » en tête de page.
- **Focus visible** : anneau de focus global (`:focus-visible`) net et cohérent, décliné sur les
  composants (boutons, champs, options, créneaux).
- **Modales / bottom sheets** (`Modal`) : `role="dialog"`, `aria-modal`, `aria-labelledby`/`describedby`,
  **piège de focus** (Tab/Shift+Tab bouclés), fermeture par **Échap** et clic sur l'overlay, restauration
  du focus à la fermeture, `overflow` du body verrouillé.
- **Groupes de choix** : `radiogroup`/`radio` et `checkbox` avec `aria-checked` pour le mode de commande,
  la table, le timing, les options produit et le paiement.
- **OTP** : chaque champ a un `aria-label` (« Chiffre N »), `inputMode="numeric"`,
  `autocomplete="one-time-code"`, navigation flèches/Backspace, erreur annoncée.
- **Information non portée par la seule couleur** : statuts (zone, vérifié, indisponible, créneau) associent
  **icône + texte** ; les créneaux désactivés portent un texte de raison en plus du style.
- **Zones tactiles** : boutons principaux ≥ 44px de haut (`h-11`), pastilles d'ajout 36–44px.
- **Barre de progression** minimum de commande : `role="progressbar"` avec `aria-valuemin/max/now`.
- **Langue** : `<html lang="fr">`. Images décoratives `aria-hidden`, placeholders produit avec
  `role="img"` + `aria-label`.

## Corrections appliquées pendant la revue

- Ajout de `aria-label` explicites sur les boutons icône-seuls (fermer, quantité, retirer, ajouter).
- Association systématique erreur/champ (`aria-describedby`) dans les formulaires RHF.
- `aria-live="polite"` sur l'affichage de quantité.

## Limites / améliorations possibles

- Le scroll-spy du menu déplace le surlignage de catégorie sans déplacer le focus (comportement visuel).
- Un test automatisé axe-core (jest-axe) pourrait être ajouté dans une itération ultérieure.
- Respect explicite de `prefers-reduced-motion` : les animations sont courtes et non essentielles ;
  une media query dédiée pourrait les neutraliser complètement.

Aucune anomalie d'accessibilité bloquante identifiée sur le parcours principal.

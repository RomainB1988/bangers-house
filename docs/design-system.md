# Design System — Bangers House

_Agent : UX/UI Designer. Fondations visuelles premium et cohérentes._

## Principe

Food-tech premium, chaleureux mais net. Fond clair crème, accent « braise » (rouge-orangé profond),
neutres charbon. Beaucoup de blanc, ombres légères, bordures discrètes, rayons maîtrisés. Pas de dégradés
criards, pas de rendu wireframe, pas de dashboard.

## Tokens (variables CSS — voir `src/app/globals.css`)

- **Couleurs** (HSL) : `--background` crème, `--foreground` charbon, `--primary` braise
  (`14 90% 48%`), `--secondary`/`--muted` neutres chauds, `--success`, `--warning`, `--destructive`,
  `--card`, `--border`, `--ring`. Thème sombre fourni via `.dark`.
- **Rayons** : `--radius: 0.9rem` (lg), md = -2px, sm = -4px. Cartes 16–20px, boutons 12px, sheets 20px.
- **Ombres** : `shadow-soft` (éléments plats), `shadow-card` (cartes), `shadow-lift` (survol / éléments
  flottants sticky).
- **Typo** : `--font-display` (Poppins) pour titres, `--font-sans` (Inter) pour le corps. Échelle :
  hero 32–40px, titres 20–24px, corps 15–16px, légendes 13px.
- **Espacement** : base 4px ; gaps 8/12/16/24 ; padding container 16px mobile, 24px desktop, max 1120px.

## Composants clés & états

| Composant | États |
| --- | --- |
| Button (variants: primary, secondary, outline, ghost, destructive) | default, hover, active, focus-visible (anneau), disabled, loading (spinner) |
| Carte produit | default, hover (lift), indisponible (grisée + badge), ajout (feedback ✓) |
| Product Sheet (bottom sheet mobile / modale desktop) | ouverture (slide-up), erreur d'option (message near-field), total dynamique |
| Badge | populaire, nouveauté, épicé, indisponible, « Numéro vérifié » (icône + texte, jamais couleur seule) |
| Champ de formulaire | default, focus, erreur (`aria-invalid`, message `role="alert"`), succès |
| OTP input | vide, saisie, erreur (secousse + message), succès, compte à rebours de renvoi |
| Sticky mode bar | mode actif + bouton « Modifier » |
| Sticky cart bar (mobile) | masquée si vide, visible dès 1 article (compteur + total + « Voir le panier ») |
| États transverses | vide (illustration + CTA), chargement (skeleton/spinner), erreur (message + action), succès (✓) |

## Layout responsive

- **Mobile-first** dès 320px : une action principale par écran, bottom sheets, panier sticky bas,
  actions au pouce. Zones tactiles ≥ 44px.
- **Tablette** : grille produits 2 colonnes.
- **Desktop** : menu + panier/récap en colonne latérale sticky ; largeur de lecture limitée (max 1120px) ;
  grille produits 2–3 colonnes.

## Animations (courtes et utiles)

`fade-in` 200ms, `slide-up` 250ms, `sheet-up` 300ms, `scale-in` 180ms, `check-pop` 400ms (confirmation).
Respect implicite des préférences de mouvement via des durées faibles et non essentielles.

## Iconographie

Lucide Icons, trait 1.75–2px, taille 18–20px inline. Icônes toujours accompagnées de texte pour les
actions critiques.

## Placeholders images

Pas de dépendance réseau : chaque produit rend un **placeholder dégradé local** dérivé d'une couleur de
catégorie + initiales, via le composant `ProductImage`. Rendu élégant, cohérent, 100% hors-ligne.

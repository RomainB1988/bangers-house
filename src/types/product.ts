export type ProductCategoryId =
  | 'incontournables'
  | 'smash-burgers'
  | 'menus'
  | 'loaded-fries'
  | 'accompagnements'
  | 'boissons'
  | 'desserts';

export interface ProductCategory {
  id: ProductCategoryId;
  label: string;
}

export type ProductBadge = 'populaire' | 'nouveaute' | 'epice';

export type Allergen =
  | 'gluten'
  | 'lait'
  | 'oeuf'
  | 'soja'
  | 'moutarde'
  | 'sesame'
  | 'fruits-a-coque'
  | 'sulfites';

/** Une option sélectionnable au sein d'un groupe (ex. « Double + 3,00 € »). */
export interface ProductOption {
  id: string;
  label: string;
  /** Supplément en centimes (0 si aucun). */
  priceDelta: number;
}

export type OptionSelectionType = 'single' | 'multiple';

/** Un groupe d'options (ex. « Taille », « Cuisson », « Suppléments »). */
export interface ProductOptionGroup {
  id: string;
  label: string;
  type: OptionSelectionType;
  /** Si vrai, au moins `min` option doit être choisie pour ajouter au panier. */
  required: boolean;
  /** Nombre minimum de sélections (par défaut 1 si required, 0 sinon). */
  min: number;
  /** Nombre maximum de sélections (pour `multiple`). */
  max: number;
  options: ProductOption[];
}

export interface Product {
  id: string;
  name: string;
  description: string;
  /** Prix de base en centimes. */
  price: number;
  category: ProductCategoryId;
  allergens: Allergen[];
  available: boolean;
  badge?: ProductBadge;
  optionGroups: ProductOptionGroup[];
  /** Couleur d'accent (teinte HSL) pour le placeholder d'image local. */
  accent: string;
}

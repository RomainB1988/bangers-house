import type {
  Product,
  ProductCategory,
  ProductOptionGroup,
} from '@/types/product';

export const CATEGORIES: ProductCategory[] = [
  { id: 'incontournables', label: 'Les incontournables' },
  { id: 'smash-burgers', label: 'Smash burgers' },
  { id: 'menus', label: 'Menus' },
  { id: 'loaded-fries', label: 'Loaded fries' },
  { id: 'accompagnements', label: 'Accompagnements' },
  { id: 'boissons', label: 'Boissons' },
  { id: 'desserts', label: 'Desserts' },
];

// --- Groupes d'options réutilisables -------------------------------------

const sizeGroup: ProductOptionGroup = {
  id: 'taille',
  label: 'Taille',
  type: 'single',
  required: true,
  min: 1,
  max: 1,
  options: [
    { id: 'simple', label: 'Simple', priceDelta: 0 },
    { id: 'double', label: 'Double', priceDelta: 300 },
  ],
};

const cookingGroup: ProductOptionGroup = {
  id: 'cuisson',
  label: 'Cuisson',
  type: 'single',
  required: true,
  min: 1,
  max: 1,
  options: [
    { id: 'bien-cuit', label: 'Bien cuit', priceDelta: 0 },
    { id: 'a-point', label: 'À point', priceDelta: 0 },
  ],
};

const sauceGroup: ProductOptionGroup = {
  id: 'sauce',
  label: 'Sauce',
  type: 'single',
  required: true,
  min: 1,
  max: 1,
  options: [
    { id: 'burger', label: 'Sauce burger', priceDelta: 0 },
    { id: 'algerienne', label: 'Algérienne', priceDelta: 0 },
    { id: 'barbecue', label: 'Barbecue', priceDelta: 0 },
    { id: 'sans', label: 'Sans sauce', priceDelta: 0 },
  ],
};

const extrasGroup: ProductOptionGroup = {
  id: 'supplements',
  label: 'Suppléments',
  type: 'multiple',
  required: false,
  min: 0,
  max: 5,
  options: [
    { id: 'cheddar', label: 'Cheddar', priceDelta: 100 },
    { id: 'bacon', label: 'Bacon', priceDelta: 150 },
    { id: 'steak', label: 'Steak supplémentaire', priceDelta: 300 },
  ],
};

const drinkSizeGroup: ProductOptionGroup = {
  id: 'contenance',
  label: 'Contenance',
  type: 'single',
  required: true,
  min: 1,
  max: 1,
  options: [
    { id: '33', label: '33 cl', priceDelta: 0 },
    { id: '50', label: '50 cl', priceDelta: 60 },
  ],
};

const menuDrinkGroup: ProductOptionGroup = {
  id: 'boisson-menu',
  label: 'Boisson du menu',
  type: 'single',
  required: true,
  min: 1,
  max: 1,
  options: [
    { id: 'cola', label: 'Cola', priceDelta: 0 },
    { id: 'cola-zero', label: 'Cola zéro', priceDelta: 0 },
    { id: 'limonade', label: 'Limonade artisanale', priceDelta: 0 },
    { id: 'eau', label: 'Eau minérale', priceDelta: 0 },
  ],
};

const burgerOptions = (): ProductOptionGroup[] => [
  { ...sizeGroup },
  { ...cookingGroup },
  { ...sauceGroup },
  { ...extrasGroup },
];

// --- Catalogue ------------------------------------------------------------

export const PRODUCTS: Product[] = [
  {
    id: 'classic-smash',
    name: 'Classic Smash',
    description:
      'Steak smashé, cheddar affiné, oignons caramélisés, cornichons et sauce maison dans un pain brioché.',
    price: 990,
    category: 'incontournables',
    allergens: ['gluten', 'lait', 'oeuf', 'moutarde', 'sesame'],
    available: true,
    badge: 'populaire',
    accent: '14 85% 52%',
    optionGroups: burgerOptions(),
  },
  {
    id: 'double-trouble',
    name: 'Double Trouble',
    description:
      'Deux steaks smashés, double cheddar, bacon croustillant et sauce burger. Pour les grosses faims.',
    price: 1350,
    category: 'incontournables',
    allergens: ['gluten', 'lait', 'oeuf', 'moutarde', 'sesame'],
    available: true,
    badge: 'populaire',
    accent: '8 80% 48%',
    optionGroups: burgerOptions(),
  },
  {
    id: 'truffle-smash',
    name: 'Truffle Smash',
    description:
      'Steak smashé, crème de truffe, champignons poêlés, comté et roquette. Une signature gourmande.',
    price: 1490,
    category: 'smash-burgers',
    allergens: ['gluten', 'lait', 'oeuf', 'sulfites'],
    available: true,
    badge: 'nouveaute',
    accent: '28 45% 40%',
    optionGroups: burgerOptions(),
  },
  {
    id: 'hot-honey-chicken',
    name: 'Hot Honey Chicken',
    description:
      'Poulet croustillant, miel pimenté, cheddar, pickles et coleslaw. Sucré, salé, relevé.',
    price: 1290,
    category: 'smash-burgers',
    allergens: ['gluten', 'lait', 'oeuf', 'soja'],
    available: true,
    badge: 'epice',
    accent: '38 92% 50%',
    optionGroups: [
      { ...sizeGroup },
      { ...sauceGroup },
      { ...extrasGroup },
    ],
  },
  {
    id: 'smash-vege',
    name: 'Smash Végé',
    description:
      'Galette de légumes rôtis, cheddar végétal, oignons rouges, tomate et sauce algérienne.',
    price: 1190,
    category: 'smash-burgers',
    allergens: ['gluten', 'soja', 'moutarde', 'sesame'],
    available: false,
    accent: '96 45% 42%',
    optionGroups: [
      { ...sizeGroup },
      { ...sauceGroup },
      { ...extrasGroup },
    ],
  },
  {
    id: 'menu-classic',
    name: 'Menu Classic Smash',
    description: 'Classic Smash + loaded fries au choix + boisson. Le combo complet.',
    price: 1690,
    category: 'menus',
    allergens: ['gluten', 'lait', 'oeuf', 'moutarde', 'sesame'],
    available: true,
    badge: 'populaire',
    accent: '14 80% 48%',
    optionGroups: [
      { ...cookingGroup },
      { ...sauceGroup },
      { ...menuDrinkGroup },
      { ...extrasGroup },
    ],
  },
  {
    id: 'menu-chicken',
    name: 'Menu Hot Honey',
    description: 'Hot Honey Chicken + cheesy fries + boisson. Le menu qui a du peps.',
    price: 1790,
    category: 'menus',
    allergens: ['gluten', 'lait', 'oeuf', 'soja'],
    available: true,
    accent: '38 88% 48%',
    optionGroups: [
      { ...sauceGroup },
      { ...menuDrinkGroup },
      { ...extrasGroup },
    ],
  },
  {
    id: 'loaded-bacon-fries',
    name: 'Loaded Bacon Fries',
    description:
      'Frites fraîches, cheddar fondu, éclats de bacon, oignons frits et ciboulette.',
    price: 790,
    category: 'loaded-fries',
    allergens: ['lait'],
    available: true,
    badge: 'populaire',
    accent: '40 85% 50%',
    optionGroups: [{ ...extrasGroup }],
  },
  {
    id: 'cheesy-fries',
    name: 'Cheesy Fries',
    description: 'Frites fraîches noyées sous une sauce cheddar maison bien crémeuse.',
    price: 650,
    category: 'loaded-fries',
    allergens: ['lait'],
    available: true,
    accent: '46 90% 52%',
    optionGroups: [{ ...extrasGroup }],
  },
  {
    id: 'frites-maison',
    name: 'Frites maison',
    description: 'Pommes de terre fraîches, double cuisson, fleur de sel.',
    price: 390,
    category: 'accompagnements',
    allergens: [],
    available: true,
    accent: '44 80% 55%',
    optionGroups: [],
  },
  {
    id: 'onion-rings',
    name: 'Onion Rings',
    description: 'Anneaux d’oignon panés et croustillants, sauce burger offerte.',
    price: 490,
    category: 'accompagnements',
    allergens: ['gluten', 'lait'],
    available: true,
    accent: '34 70% 50%',
    optionGroups: [],
  },
  {
    id: 'cola',
    name: 'Cola artisanal',
    description: 'Cola de fabrication artisanale, peu sucré.',
    price: 350,
    category: 'boissons',
    allergens: [],
    available: true,
    accent: '4 40% 35%',
    optionGroups: [{ ...drinkSizeGroup }],
  },
  {
    id: 'limonade',
    name: 'Limonade citron-basilic',
    description: 'Limonade maison, citron pressé et basilic frais.',
    price: 390,
    category: 'boissons',
    allergens: ['sulfites'],
    available: true,
    badge: 'nouveaute',
    accent: '70 60% 55%',
    optionGroups: [{ ...drinkSizeGroup }],
  },
  {
    id: 'cookie-chocolat',
    name: 'Cookie chocolat',
    description: 'Cookie tiède, cœur coulant, éclats de chocolat noir et lait.',
    price: 350,
    category: 'desserts',
    allergens: ['gluten', 'lait', 'oeuf', 'fruits-a-coque'],
    available: true,
    badge: 'populaire',
    accent: '24 55% 38%',
    optionGroups: [],
  },
  {
    id: 'cheesecake-speculoos',
    name: 'Cheesecake spéculoos',
    description: 'Cheesecake crémeux, base spéculoos, coulis caramel beurre salé.',
    price: 450,
    category: 'desserts',
    allergens: ['gluten', 'lait', 'oeuf', 'soja'],
    available: true,
    accent: '30 60% 60%',
    optionGroups: [],
  },
];

export const ALLERGEN_LABELS: Record<string, string> = {
  gluten: 'Gluten',
  lait: 'Lait',
  oeuf: 'Œuf',
  soja: 'Soja',
  moutarde: 'Moutarde',
  sesame: 'Sésame',
  'fruits-a-coque': 'Fruits à coque',
  sulfites: 'Sulfites',
};

export function getProductById(id: string): Product | undefined {
  return PRODUCTS.find((p) => p.id === id);
}

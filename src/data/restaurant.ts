import type { OrderMode } from '@/types/order';

export interface RestaurantInfo {
  name: string;
  tagline: string;
  rating: number;
  reviewCount: number;
  address: string;
  city: string;
  postalCode: string;
  /** Minimum de commande livraison, en centimes. */
  deliveryMinimum: number;
  /** Frais de livraison, en centimes. */
  deliveryFee: number;
  /** Temps de préparation de base par mode, en minutes. */
  prepMinutes: Record<OrderMode, number>;
  /** Minutes de trajet livraison ajoutées à la préparation. */
  deliveryTravelMinutes: number;
  tableCount: number;
}

export const RESTAURANT: RestaurantInfo = {
  name: 'Bangers House',
  tagline: 'Smash burgers & loaded fries, faits maison.',
  rating: 4.8,
  reviewCount: 1247,
  address: '18 rue des Braises',
  city: 'Paris',
  postalCode: '75011',
  deliveryMinimum: 1500,
  deliveryFee: 290,
  prepMinutes: {
    // Bornes basses des fourchettes de la spécification.
    pickup: 15,
    'dine-in': 15,
    delivery: 20,
  },
  deliveryTravelMinutes: 10,
  tableCount: 20,
};

export const ORDER_MODE_LABELS: Record<OrderMode, string> = {
  delivery: 'Livraison',
  pickup: 'À emporter',
  'dine-in': 'Sur place',
};

export const ORDER_MODE_DESCRIPTIONS: Record<OrderMode, string> = {
  delivery: 'Livré à votre adresse',
  pickup: 'À récupérer au restaurant',
  'dine-in': 'Servi directement à votre table',
};

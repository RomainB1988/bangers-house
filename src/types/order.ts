import type { Product } from './product';

export type OrderMode = 'delivery' | 'pickup' | 'dine-in';

export type ScheduleType = 'asap' | 'scheduled';

export type RestaurantLoad = 'low' | 'high';

/** Sélection d'une option au sein d'un groupe, figée dans une ligne de panier. */
export interface SelectedOption {
  groupId: string;
  groupLabel: string;
  optionId: string;
  optionLabel: string;
  priceDelta: number;
}

export interface CartItem {
  /** Identifiant de ligne (permet plusieurs configurations du même produit). */
  lineId: string;
  product: Product;
  quantity: number;
  selectedOptions: SelectedOption[];
  specialInstructions?: string;
  /** Total de la ligne en centimes (base + suppléments) × quantité. */
  lineTotal: number;
}

export type AddressZoneStatus = 'eligible' | 'out-of-zone' | 'needs-correction';

export interface Address {
  street: string;
  complement?: string;
  floor?: string;
  building?: string;
  accessCode?: string;
  courierInstructions?: string;
  city?: string;
  postalCode?: string;
}

export interface ScheduledSlot {
  /** ISO date-time (Europe/Paris) du créneau programmé. */
  iso: string;
  dayLabel: string;
  timeLabel: string;
}

export interface ScheduleState {
  type: ScheduleType;
  slot?: ScheduledSlot;
}

export interface Customer {
  firstName: string;
  lastName: string;
  email: string;
  /** Numéro normalisé (+33…). */
  phone: string;
  phoneVerified: boolean;
}

export type PaymentMethod = 'card' | 'apple-pay' | 'google-pay' | 'on-site';

export type PaymentOutcome = 'idle' | 'processing' | 'declined' | 'succeeded';

export interface OrderTotals {
  /** Sous-total des articles en centimes. */
  subtotal: number;
  discount: number;
  deliveryFee: number;
  total: number;
  minimumRequired: number;
  minimumMet: boolean;
  /** Reste à ajouter pour atteindre le minimum (centimes), 0 si atteint. */
  missingForMinimum: number;
}

export interface OrderEstimation {
  /** Heure précise de disponibilité (ISO). */
  readyAtIso: string;
  /** Libellé « 19h12 ». */
  readyAtLabel: string;
  /** Durée estimée en minutes. */
  durationMinutes: number;
  /** Marge en minutes (± 5). */
  marginMinutes: number;
}

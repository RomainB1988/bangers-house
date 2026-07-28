import { RESTAURANT } from '@/data/restaurant';
import type { CartItem, OrderMode, OrderTotals } from '@/types/order';

/** Frais de livraison selon le mode, en centimes (0 hors livraison). */
export function feeForMode(mode: OrderMode): number {
  return mode === 'delivery' ? RESTAURANT.deliveryFee : 0;
}

/** Minimum de commande selon le mode, en centimes (0 hors livraison). */
export function minimumForMode(mode: OrderMode): number {
  return mode === 'delivery' ? RESTAURANT.deliveryMinimum : 0;
}

export interface TotalsInput {
  cart: CartItem[];
  mode: OrderMode;
  /** Réduction fictive éventuelle, en centimes. */
  discount?: number;
}

/**
 * Calcule les totaux de commande. Le minimum et les frais ne s'appliquent qu'en livraison.
 * Le minimum s'évalue sur le sous-total (avant frais).
 */
export function computeTotals({ cart, mode, discount = 0 }: TotalsInput): OrderTotals {
  const subtotal = cart.reduce((sum, item) => sum + item.lineTotal, 0);
  const minimumRequired = minimumForMode(mode);
  const deliveryFee = feeForMode(mode);

  const minimumMet = subtotal >= minimumRequired;
  const missingForMinimum = minimumMet ? 0 : minimumRequired - subtotal;

  const appliedDiscount = Math.min(discount, subtotal);
  const total = Math.max(0, subtotal - appliedDiscount + deliveryFee);

  return {
    subtotal,
    discount: appliedDiscount,
    deliveryFee,
    total,
    minimumRequired,
    minimumMet,
    missingForMinimum,
  };
}

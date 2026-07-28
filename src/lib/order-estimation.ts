import { RESTAURANT } from '@/data/restaurant';
import type { OrderEstimation, OrderMode, RestaurantLoad } from '@/types/order';
import { addMinutes, formatTimeLabel } from './date';

export interface EstimationInput {
  mode: OrderMode;
  now: Date;
  itemCount: number;
  load: RestaurantLoad;
  /** Créneau programmé (ISO) si commande programmée ; sinon undefined pour « dès que possible ». */
  scheduledIso?: string;
}

const LOAD_EXTRA: Record<RestaurantLoad, number> = {
  low: 3,
  high: 9,
};

const MARGIN_MINUTES = 5;

/**
 * Calcule une estimation déterministe de l'heure de disponibilité.
 *
 * Exemples (charge → durée) :
 *  - 2 produits à emporter, charge normale : 18 min
 *  - 5 produits en livraison, forte charge : 42 min
 *  - commande programmée : l'heure choisie par le client (marge nulle)
 *
 * La sortie contient une **heure précise** ; la marge « ± 5 min » est fournie séparément.
 */
export function estimateReadyTime(input: EstimationInput): OrderEstimation {
  const { mode, now, itemCount, load, scheduledIso } = input;

  // Commande programmée : l'heure est celle choisie, sans marge.
  if (scheduledIso) {
    const readyAt = new Date(scheduledIso);
    const durationMinutes = Math.max(0, Math.round((readyAt.getTime() - now.getTime()) / 60000));
    return {
      readyAtIso: readyAt.toISOString(),
      readyAtLabel: formatTimeLabel(readyAt),
      durationMinutes,
      marginMinutes: 0,
    };
  }

  const base = RESTAURANT.prepMinutes[mode];
  const travel = mode === 'delivery' ? RESTAURANT.deliveryTravelMinutes : 0;
  const loadExtra = LOAD_EXTRA[load];
  // Chaque article au-delà de 2 ajoute 1 minute (plafonné à +8).
  const itemExtra = clamp(itemCount - 2, 0, 8);

  const durationMinutes = base + travel + loadExtra + itemExtra;
  const readyAt = addMinutes(now, durationMinutes);

  return {
    readyAtIso: readyAt.toISOString(),
    readyAtLabel: formatTimeLabel(readyAt),
    durationMinutes,
    marginMinutes: MARGIN_MINUTES,
  };
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

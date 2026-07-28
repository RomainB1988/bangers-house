'use client';

import { useMemo } from 'react';
import { useOrderStore } from '@/stores/order-store';
import { useNow } from './use-now';
import { countItems } from '@/lib/cart';
import { computeTotals } from '@/lib/totals';
import { estimateReadyTime } from '@/lib/order-estimation';
import { getScenario } from '@/lib/scenarios';
import { isRestaurantOpen } from '@/lib/scheduling';
import { ORDER_MODE_LABELS } from '@/data/restaurant';
import type { OrderEstimation, OrderTotals } from '@/types/order';

export interface OrderContext {
  itemCount: number;
  totals: OrderTotals;
  estimation: OrderEstimation | null;
  /** « Prêt vers 19h12 » ou « Programmé · demain 12h15 ». */
  timingLabel: string | null;
  modeLabel: string | null;
  isOpen: boolean;
  now: Date;
}

export function useOrderContext(): OrderContext {
  const now = useNow();
  const mode = useOrderStore((s) => s.mode);
  const cart = useOrderStore((s) => s.cart);
  const schedule = useOrderStore((s) => s.schedule);
  const scenario = useOrderStore((s) => s.scenario);

  return useMemo<OrderContext>(() => {
    const itemCount = countItems(cart);
    const totals = computeTotals({ cart, mode: mode ?? 'pickup' });
    const config = getScenario(scenario);
    const isOpen = config.forceClosed ? false : isRestaurantOpen(now);

    if (!mode) {
      return {
        itemCount,
        totals,
        estimation: null,
        timingLabel: null,
        modeLabel: null,
        isOpen,
        now,
      };
    }

    const scheduledIso =
      schedule.type === 'scheduled' && schedule.slot ? schedule.slot.iso : undefined;

    const estimation = estimateReadyTime({
      mode,
      now,
      itemCount: Math.max(itemCount, 1),
      load: config.load,
      scheduledIso,
    });

    const verb = mode === 'delivery' ? 'Livraison' : mode === 'pickup' ? 'Retrait' : 'Servi';
    let timingLabel: string;
    if (schedule.type === 'scheduled' && schedule.slot) {
      timingLabel = `Programmé · ${schedule.slot.dayLabel.toLowerCase()} ${schedule.slot.timeLabel}`;
    } else {
      timingLabel = `${verb} vers ${estimation.readyAtLabel}`;
    }

    return {
      itemCount,
      totals,
      estimation,
      timingLabel,
      modeLabel: ORDER_MODE_LABELS[mode],
      isOpen,
      now,
    };
  }, [cart, mode, schedule, scenario, now]);
}

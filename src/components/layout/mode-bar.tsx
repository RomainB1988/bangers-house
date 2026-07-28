'use client';

import Link from 'next/link';
import { Bike, Clock, MapPin, ShoppingBag, Utensils } from 'lucide-react';
import { useOrderStore } from '@/stores/order-store';
import { useOrderContext } from '@/hooks/use-order-context';
import { useHydrated } from '@/hooks/use-hydrated';
import type { OrderMode } from '@/types/order';

const MODE_ICON: Record<OrderMode, typeof Bike> = {
  delivery: Bike,
  pickup: ShoppingBag,
  'dine-in': Utensils,
};

/** Barre sticky rappelant le mode et l'heure choisis, toujours modifiable. */
export function ModeBar() {
  const hydrated = useHydrated();
  const mode = useOrderStore((s) => s.mode);
  const tableNumber = useOrderStore((s) => s.tableNumber);
  const address = useOrderStore((s) => s.address);
  const { modeLabel, timingLabel } = useOrderContext();

  if (!hydrated || !mode) return null;

  const Icon = MODE_ICON[mode];
  const contextLine =
    mode === 'dine-in'
      ? tableNumber
        ? `Table ${tableNumber}`
        : 'Table à choisir'
      : mode === 'delivery'
        ? (address?.street ?? 'Adresse à saisir')
        : 'Retrait au restaurant';

  return (
    <div className="border-b border-border/70 bg-accent/40">
      <div className="container flex items-center gap-3 py-2.5">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary/12 text-primary">
          <Icon className="h-5 w-5" aria-hidden="true" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="flex items-center gap-1.5 text-sm font-semibold leading-tight">
            {modeLabel}
            {timingLabel && (
              <span className="inline-flex items-center gap-1 truncate font-normal text-muted-foreground">
                <span aria-hidden="true">·</span>
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                {timingLabel}
              </span>
            )}
          </p>
          <p className="flex items-center gap-1 truncate text-xs text-muted-foreground">
            <MapPin className="h-3 w-3 shrink-0" aria-hidden="true" />
            <span className="truncate">{contextLine}</span>
          </p>
        </div>
        <Link
          href="/"
          className="shrink-0 rounded-lg px-2.5 py-1.5 text-sm font-semibold text-primary transition-colors hover:bg-primary/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          Modifier
        </Link>
      </div>
    </div>
  );
}

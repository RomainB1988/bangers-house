'use client';

import { Bike, Check, ShoppingBag, Utensils } from 'lucide-react';
import type { OrderMode } from '@/types/order';
import { ORDER_MODE_DESCRIPTIONS, ORDER_MODE_LABELS } from '@/data/restaurant';
import { cn } from '@/lib/utils';

const MODES: { mode: OrderMode; icon: typeof Bike }[] = [
  { mode: 'delivery', icon: Bike },
  { mode: 'pickup', icon: ShoppingBag },
  { mode: 'dine-in', icon: Utensils },
];

export function ModeSelector({
  value,
  onChange,
}: {
  value: OrderMode | null;
  onChange: (mode: OrderMode) => void;
}) {
  return (
    <fieldset>
      <legend className="mb-3 font-display text-lg font-semibold tracking-tight">
        Comment souhaitez-vous commander ?
      </legend>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3" role="radiogroup" aria-label="Mode de commande">
        {MODES.map(({ mode, icon: Icon }) => {
          const active = value === mode;
          return (
            <button
              key={mode}
              type="button"
              role="radio"
              aria-checked={active}
              onClick={() => onChange(mode)}
              className={cn(
                'group relative flex items-center gap-3 rounded-2xl border-2 bg-card p-4 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
                'sm:flex-col sm:items-start sm:gap-3',
                active
                  ? 'border-primary shadow-card'
                  : 'border-border hover:border-primary/40 hover:shadow-soft',
              )}
            >
              <span
                className={cn(
                  'flex h-11 w-11 items-center justify-center rounded-xl transition-colors',
                  active ? 'bg-primary text-primary-foreground' : 'bg-secondary text-foreground',
                )}
              >
                <Icon className="h-6 w-6" aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="flex items-center gap-1.5 font-semibold">
                  {ORDER_MODE_LABELS[mode]}
                  {active && (
                    <Check className="h-4 w-4 text-primary sm:hidden" aria-hidden="true" />
                  )}
                </span>
                <span className="block text-sm text-muted-foreground">
                  {ORDER_MODE_DESCRIPTIONS[mode]}
                </span>
              </span>
              {active && (
                <span
                  className="absolute right-3 top-3 hidden h-5 w-5 items-center justify-center rounded-full bg-primary text-primary-foreground sm:flex"
                  aria-hidden="true"
                >
                  <Check className="h-3.5 w-3.5" />
                </span>
              )}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}

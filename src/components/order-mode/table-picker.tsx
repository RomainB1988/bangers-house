'use client';

import { Check, Utensils } from 'lucide-react';
import { RESTAURANT } from '@/data/restaurant';
import { cn } from '@/lib/utils';

export function TablePicker({
  value,
  onChange,
}: {
  value: number | null;
  onChange: (table: number) => void;
}) {
  const tables = Array.from({ length: RESTAURANT.tableCount }, (_, i) => i + 1);

  return (
    <div>
      <div className="mb-3 flex items-start gap-2.5 rounded-xl border border-border bg-accent/40 px-3.5 py-3 text-sm">
        <Utensils className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
        <p className="text-muted-foreground">
          Votre commande sera préparée et <span className="font-medium text-foreground">apportée directement à votre table</span>.
        </p>
      </div>

      <p className="mb-2 text-sm font-medium">Numéro de table</p>
      <div
        className="grid grid-cols-5 gap-2 sm:grid-cols-10"
        role="radiogroup"
        aria-label="Numéro de table"
      >
        {tables.map((n) => {
          const active = value === n;
          return (
            <button
              key={n}
              type="button"
              role="radio"
              aria-checked={active}
              aria-label={`Table ${n}`}
              onClick={() => onChange(n)}
              className={cn(
                'relative flex h-11 items-center justify-center rounded-xl border-2 text-sm font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                active
                  ? 'border-primary bg-primary text-primary-foreground'
                  : 'border-border bg-card hover:border-primary/40',
              )}
            >
              {active ? <Check className="h-4 w-4" aria-hidden="true" /> : n}
            </button>
          );
        })}
      </div>
    </div>
  );
}

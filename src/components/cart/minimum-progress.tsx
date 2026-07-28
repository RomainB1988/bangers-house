import { CheckCircle2 } from 'lucide-react';
import type { OrderTotals } from '@/types/order';
import { formatEuros } from '@/lib/currency';
import { cn } from '@/lib/utils';

/** Progression vers le minimum de commande (livraison uniquement). */
export function MinimumProgress({ totals }: { totals: OrderTotals }) {
  if (totals.minimumRequired === 0) return null;

  const ratio = Math.min(1, totals.subtotal / totals.minimumRequired);
  const met = totals.minimumMet;

  return (
    <div
      className={cn(
        'rounded-xl border px-3.5 py-3',
        met ? 'border-success/30 bg-success/5' : 'border-warning/40 bg-warning/5',
      )}
    >
      <p className="flex items-center gap-1.5 text-sm font-medium">
        {met ? (
          <>
            <CheckCircle2 className="h-4 w-4 text-success" aria-hidden="true" />
            Minimum de commande atteint
          </>
        ) : (
          <>
            Il vous manque{' '}
            <span className="font-semibold text-warning">
              {formatEuros(totals.missingForMinimum)}
            </span>{' '}
            pour atteindre le minimum de {formatEuros(totals.minimumRequired)}.
          </>
        )}
      </p>
      <div
        className="mt-2 h-2 overflow-hidden rounded-full bg-border"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={totals.minimumRequired}
        aria-valuenow={totals.subtotal}
        aria-label="Progression vers le minimum de commande"
      >
        <div
          className={cn('h-full rounded-full transition-all', met ? 'bg-success' : 'bg-warning')}
          style={{ width: `${ratio * 100}%` }}
        />
      </div>
    </div>
  );
}

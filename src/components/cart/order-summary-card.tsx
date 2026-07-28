import type { OrderTotals } from '@/types/order';
import { formatEuros } from '@/lib/currency';

/** Récapitulatif chiffré : sous-total, réduction, frais, total. */
export function OrderSummaryCard({ totals }: { totals: OrderTotals }) {
  return (
    <dl className="flex flex-col gap-2 text-sm">
      <div className="flex items-center justify-between">
        <dt className="text-muted-foreground">Sous-total</dt>
        <dd className="tabular-nums">{formatEuros(totals.subtotal)}</dd>
      </div>
      {totals.discount > 0 && (
        <div className="flex items-center justify-between text-success">
          <dt>Réduction</dt>
          <dd className="tabular-nums">− {formatEuros(totals.discount)}</dd>
        </div>
      )}
      {totals.deliveryFee > 0 && (
        <div className="flex items-center justify-between">
          <dt className="text-muted-foreground">Frais de livraison</dt>
          <dd className="tabular-nums">{formatEuros(totals.deliveryFee)}</dd>
        </div>
      )}
      <div className="mt-1 flex items-center justify-between border-t border-border pt-2.5 text-base font-semibold">
        <dt>Total</dt>
        <dd className="tabular-nums">{formatEuros(totals.total)}</dd>
      </div>
    </dl>
  );
}

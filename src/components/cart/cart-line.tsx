'use client';

import { Pencil, Trash2 } from 'lucide-react';
import type { CartItem } from '@/types/order';
import { ProductImage } from '@/components/ui/product-image';
import { QuantityStepper } from '@/components/ui/quantity-stepper';
import { formatEuros } from '@/lib/currency';

export function CartLine({
  item,
  onEdit,
  onQuantityChange,
  onRemove,
}: {
  item: CartItem;
  onEdit: (item: CartItem) => void;
  onQuantityChange: (lineId: string, quantity: number) => void;
  onRemove: (lineId: string) => void;
}) {
  const optionsSummary = item.selectedOptions.map((o) => o.optionLabel).join(' · ');

  return (
    <div className="flex gap-3 py-4">
      <ProductImage product={item.product} className="h-16 w-16 shrink-0" rounded="rounded-xl" />

      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-semibold leading-tight">{item.product.name}</h3>
          <span className="shrink-0 font-semibold tabular-nums">{formatEuros(item.lineTotal)}</span>
        </div>
        {optionsSummary && (
          <p className="mt-0.5 text-sm text-muted-foreground">{optionsSummary}</p>
        )}
        {item.specialInstructions && (
          <p className="mt-0.5 text-sm italic text-muted-foreground">
            « {item.specialInstructions} »
          </p>
        )}

        <div className="mt-2.5 flex items-center gap-2">
          <QuantityStepper
            value={item.quantity}
            onChange={(q) => onQuantityChange(item.lineId, q)}
            min={1}
            size="sm"
          />
          <button
            type="button"
            onClick={() => onEdit(item)}
            className="flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
            Modifier
          </button>
          <button
            type="button"
            onClick={() => onRemove(item.lineId)}
            className="flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            aria-label={`Retirer ${item.product.name} du panier`}
          >
            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="sr-only sm:not-sr-only">Retirer</span>
          </button>
        </div>
      </div>
    </div>
  );
}

'use client';

import { Plus } from 'lucide-react';
import type { Product } from '@/types/product';
import { PRODUCTS } from '@/data/products';
import { ProductImage } from '@/components/ui/product-image';
import { formatEuros } from '@/lib/currency';

/** Suggestions « Complétez votre commande » : accompagnements/boissons/desserts disponibles. */
export function Recommendations({
  excludeIds,
  onPick,
}: {
  excludeIds: string[];
  onPick: (product: Product) => void;
}) {
  const suggestions = PRODUCTS.filter(
    (p) =>
      p.available &&
      !excludeIds.includes(p.id) &&
      ['accompagnements', 'boissons', 'desserts'].includes(p.category),
  ).slice(0, 3);

  if (suggestions.length === 0) return null;

  return (
    <section aria-label="Suggestions">
      <h2 className="mb-2 font-display text-base font-semibold">Complétez votre commande</h2>
      <div className="flex gap-3 overflow-x-auto no-scrollbar pb-1">
        {suggestions.map((product) => (
          <div
            key={product.id}
            className="flex w-40 shrink-0 flex-col rounded-2xl border border-border bg-card p-2.5 shadow-soft"
          >
            <ProductImage product={product} className="mb-2 h-20 w-full" rounded="rounded-xl" />
            <p className="line-clamp-1 text-sm font-semibold">{product.name}</p>
            <div className="mt-1 flex items-center justify-between">
              <span className="text-sm font-medium">{formatEuros(product.price)}</span>
              <button
                type="button"
                onClick={() => onPick(product)}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                aria-label={`Ajouter ${product.name}`}
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

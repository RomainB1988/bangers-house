'use client';

import { Flame, Plus, Sparkles, TrendingUp } from 'lucide-react';
import type { Product, ProductBadge } from '@/types/product';
import { Badge } from '@/components/ui/badge';
import { ProductImage } from '@/components/ui/product-image';
import { formatEuros } from '@/lib/currency';
import { cn } from '@/lib/utils';

const BADGE_META: Record<ProductBadge, { label: string; variant: 'popular' | 'nouveaute' | 'epice'; icon: typeof Flame }> = {
  populaire: { label: 'Populaire', variant: 'popular', icon: TrendingUp },
  nouveaute: { label: 'Nouveauté', variant: 'nouveaute', icon: Sparkles },
  epice: { label: 'Épicé', variant: 'epice', icon: Flame },
};

export function ProductCard({
  product,
  onOpen,
  onQuickAdd,
}: {
  product: Product;
  onOpen: (product: Product) => void;
  onQuickAdd: (product: Product) => void;
}) {
  const badge = product.badge ? BADGE_META[product.badge] : null;
  const disabled = !product.available;

  return (
    <div
      className={cn(
        'group relative flex gap-3 rounded-2xl border border-border bg-card p-3 shadow-soft transition-all',
        disabled ? 'opacity-70' : 'hover:shadow-card',
      )}
    >
      <button
        type="button"
        onClick={() => onOpen(product)}
        className="min-w-0 flex-1 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-lg"
        aria-label={`Voir ${product.name}`}
      >
        <div className="flex items-center gap-2">
          {badge && (
            <Badge variant={badge.variant} className="gap-1">
              <badge.icon className="h-3 w-3" aria-hidden="true" />
              {badge.label}
            </Badge>
          )}
          {disabled && <Badge variant="neutral">Indisponible</Badge>}
        </div>
        <h3 className="mt-1.5 font-semibold leading-tight">{product.name}</h3>
        <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">{product.description}</p>
        <p className="mt-2 font-display font-bold">{formatEuros(product.price)}</p>
      </button>

      <div className="relative shrink-0">
        <button
          type="button"
          onClick={() => onOpen(product)}
          className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-xl"
          tabIndex={-1}
          aria-hidden="true"
        >
          <ProductImage product={product} className="h-24 w-24 sm:h-28 sm:w-28" />
        </button>
        <button
          type="button"
          onClick={() => (disabled ? undefined : onQuickAdd(product))}
          disabled={disabled}
          className="absolute -bottom-2 -right-2 flex h-9 w-9 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lift transition-transform hover:scale-105 active:scale-95 disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          aria-label={`Ajouter ${product.name} au panier`}
        >
          <Plus className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

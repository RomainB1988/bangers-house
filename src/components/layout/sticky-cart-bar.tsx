'use client';

import Link from 'next/link';
import { ShoppingCart } from 'lucide-react';
import { useOrderStore } from '@/stores/order-store';
import { useOrderContext } from '@/hooks/use-order-context';
import { useHydrated } from '@/hooks/use-hydrated';
import { formatEuros } from '@/lib/currency';

/** Barre panier sticky en bas d'écran, visible dès qu'un article est ajouté. */
export function StickyCartBar({ href = '/panier' }: { href?: string }) {
  const hydrated = useHydrated();
  const cart = useOrderStore((s) => s.cart);
  const { itemCount, totals } = useOrderContext();

  if (!hydrated || cart.length === 0) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-border bg-background/90 backdrop-blur-md safe-bottom animate-slide-up">
      <div className="container py-3">
        <Link
          href={href}
          className="flex h-12 items-center justify-between gap-3 rounded-xl bg-primary px-4 font-semibold text-primary-foreground shadow-soft transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        >
          <span className="flex items-center gap-2">
            <span className="relative flex h-7 w-7 items-center justify-center rounded-full bg-white/20">
              <ShoppingCart className="h-4 w-4" aria-hidden="true" />
            </span>
            <span>
              {itemCount} article{itemCount > 1 ? 's' : ''}
            </span>
          </span>
          <span>Voir le panier</span>
          <span className="tabular-nums">{formatEuros(totals.subtotal)}</span>
        </Link>
      </div>
    </div>
  );
}

'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowRight, ShoppingCart } from 'lucide-react';
import { AppShell } from '@/components/layout/app-shell';
import { Card, CardContent } from '@/components/ui/card';
import { Button, buttonVariants } from '@/components/ui/button';
import { CartLine } from './cart-line';
import { MinimumProgress } from './minimum-progress';
import { OrderSummaryCard } from './order-summary-card';
import { Recommendations } from './recommendations';
import { ProductSheet } from '@/components/product/product-sheet';
import { useOrderStore } from '@/stores/order-store';
import { useOrderContext } from '@/hooks/use-order-context';
import { useHydrated } from '@/hooks/use-hydrated';
import { selectionFromCartItem } from '@/lib/cart';
import type { CartItem } from '@/types/order';
import type { Product } from '@/types/product';
import { cn } from '@/lib/utils';

export function CartScreen() {
  const router = useRouter();
  const hydrated = useHydrated();
  const mode = useOrderStore((s) => s.mode);
  const cart = useOrderStore((s) => s.cart);
  const setItemQuantity = useOrderStore((s) => s.setItemQuantity);
  const removeItem = useOrderStore((s) => s.removeItem);
  const addItem = useOrderStore((s) => s.addItem);
  const { totals } = useOrderContext();

  const [editItem, setEditItem] = useState<CartItem | null>(null);
  const [addProduct, setAddProduct] = useState<Product | null>(null);

  useEffect(() => {
    if (hydrated && !mode) router.replace('/');
  }, [hydrated, mode, router]);

  const canContinue = cart.length > 0 && (mode !== 'delivery' || totals.minimumMet);

  function handleRecommendation(product: Product) {
    if (product.optionGroups.length === 0) {
      addItem(product, [], 1);
    } else {
      setAddProduct(product);
    }
  }

  if (!hydrated) {
    return (
      <AppShell step="panier" backHref="/menu">
        <div className="container py-8 text-sm text-muted-foreground">Chargement…</div>
      </AppShell>
    );
  }

  if (cart.length === 0) {
    return (
      <AppShell step="panier" backHref="/menu">
        <div className="container flex flex-col items-center justify-center gap-4 py-20 text-center">
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-secondary text-muted-foreground">
            <ShoppingCart className="h-8 w-8" aria-hidden="true" />
          </span>
          <div>
            <h1 className="font-display text-xl font-bold">Votre panier est vide</h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Ajoutez quelques plats du menu pour commencer.
            </p>
          </div>
          <Link href="/menu" className={cn(buttonVariants(), 'mt-2')}>
            Parcourir le menu
          </Link>
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell step="panier" backHref="/menu">
      <div className="container grid gap-5 py-5 pb-32 lg:grid-cols-[1fr_360px] lg:items-start">
        <div className="flex flex-col gap-5">
          <Card>
            <CardContent className="pt-5">
              <h1 className="mb-1 font-display text-xl font-bold">Votre panier</h1>
              <div className="divide-y divide-border">
                {cart.map((item) => (
                  <CartLine
                    key={item.lineId}
                    item={item}
                    onEdit={setEditItem}
                    onQuantityChange={setItemQuantity}
                    onRemove={removeItem}
                  />
                ))}
              </div>
            </CardContent>
          </Card>

          <Recommendations
            excludeIds={cart.map((i) => i.product.id)}
            onPick={handleRecommendation}
          />
        </div>

        {/* Colonne récap (sticky desktop) */}
        <div className="flex flex-col gap-4 lg:sticky lg:top-20">
          {mode === 'delivery' && <MinimumProgress totals={totals} />}
          <Card>
            <CardContent className="pt-5">
              <OrderSummaryCard totals={totals} />
            </CardContent>
          </Card>

          <div className="hidden lg:block">
            <ContinueButton canContinue={canContinue} mode={mode} minimumMet={totals.minimumMet} />
          </div>
        </div>
      </div>

      {/* CTA sticky mobile */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-border bg-background/90 backdrop-blur-md safe-bottom lg:hidden">
        <div className="container py-3">
          <ContinueButton canContinue={canContinue} mode={mode} minimumMet={totals.minimumMet} />
        </div>
      </div>

      {editItem && (
        <ProductSheet
          product={editItem.product}
          open={!!editItem}
          onClose={() => setEditItem(null)}
          editLineId={editItem.lineId}
          initialSelection={selectionFromCartItem(editItem)}
          initialQuantity={editItem.quantity}
          initialInstructions={editItem.specialInstructions}
        />
      )}
      {addProduct && (
        <ProductSheet
          product={addProduct}
          open={!!addProduct}
          onClose={() => setAddProduct(null)}
        />
      )}
    </AppShell>
  );
}

function ContinueButton({
  canContinue,
  mode,
  minimumMet,
}: {
  canContinue: boolean;
  mode: string | null;
  minimumMet: boolean;
}) {
  if (canContinue) {
    return (
      <Link href="/coordonnees" className={cn(buttonVariants({ size: 'lg' }), 'w-full')}>
        Continuer
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </Link>
    );
  }
  return (
    <div>
      <Button disabled size="lg" className="w-full">
        Continuer
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </Button>
      {mode === 'delivery' && !minimumMet && (
        <p className="mt-2 text-center text-xs text-muted-foreground">
          Ajoutez des articles pour atteindre le minimum de commande.
        </p>
      )}
    </div>
  );
}

'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { CheckCircle2, MapPin, RotateCcw, Truck, Utensils } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Logo } from '@/components/layout/logo';
import { OrderTimeline } from './order-timeline';
import { useOrderStore } from '@/stores/order-store';
import { useHydrated } from '@/hooks/use-hydrated';
import { RESTAURANT, ORDER_MODE_LABELS } from '@/data/restaurant';
import { formatEuros } from '@/lib/currency';
import { computeTotals } from '@/lib/totals';

export function ConfirmationScreen() {
  const router = useRouter();
  const hydrated = useHydrated();
  const order = useOrderStore((s) => s.order);
  const cart = useOrderStore((s) => s.cart);
  const address = useOrderStore((s) => s.address);
  const tableNumber = useOrderStore((s) => s.tableNumber);
  const resetDemo = useOrderStore((s) => s.resetDemo);

  const [currentStep, setCurrentStep] = useState(1);

  useEffect(() => {
    if (hydrated && !order) router.replace('/');
  }, [hydrated, order, router]);

  if (!hydrated || !order) {
    return <div className="container py-16 text-center text-sm text-muted-foreground">Chargement…</div>;
  }

  const totals = computeTotals({ cart, mode: order.mode });
  const readyVerb =
    order.mode === 'delivery' ? 'Livraison estimée' : order.mode === 'pickup' ? 'Retrait estimé' : 'Servi';

  function handleReset() {
    resetDemo();
    router.push('/');
  }

  return (
    <div className="flex min-h-dvh flex-col">
      <header className="border-b border-border/70 bg-background/85 backdrop-blur-md">
        <div className="container flex h-14 items-center">
          <Logo />
        </div>
      </header>

      <main id="contenu" className="container max-w-xl flex-1 py-8 pb-16">
        <div className="flex flex-col items-center text-center">
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-success/12 text-success">
            <CheckCircle2 className="h-10 w-10 animate-check-pop" aria-hidden="true" />
          </span>
          <h1 className="mt-4 font-display text-2xl font-bold tracking-tight">
            Votre commande est confirmée
          </h1>
          <p className="mt-1 text-muted-foreground">
            {readyVerb} vers <span className="font-semibold text-foreground">{order.estimation.readyAtLabel}</span>
          </p>
          <p className="mt-2 rounded-full bg-secondary px-3 py-1 text-sm font-medium">
            Commande {order.number}
          </p>
        </div>

        <Card className="mt-6">
          <CardContent className="flex flex-col gap-4 pt-5">
            <div className="flex items-start gap-2.5">
              {order.mode === 'delivery' ? (
                <Truck className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
              ) : order.mode === 'dine-in' ? (
                <Utensils className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
              ) : (
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
              )}
              <div className="text-sm">
                <p className="font-semibold">{ORDER_MODE_LABELS[order.mode]}</p>
                {order.mode === 'delivery' && address && (
                  <p className="text-muted-foreground">
                    {address.street}, {address.postalCode} {address.city}
                  </p>
                )}
                {order.mode === 'dine-in' && (
                  <p className="text-muted-foreground">Table {tableNumber}</p>
                )}
                {order.mode === 'pickup' && (
                  <p className="text-muted-foreground">
                    {RESTAURANT.address}, {RESTAURANT.postalCode} {RESTAURANT.city}
                  </p>
                )}
              </div>
            </div>

            <div className="border-t border-border pt-3">
              <h2 className="mb-2 text-sm font-semibold">Suivi de la commande</h2>
              <OrderTimeline mode={order.mode} currentStep={currentStep} />
            </div>

            <div className="border-t border-border pt-3">
              <h2 className="mb-2 text-sm font-semibold">Détail</h2>
              <ul className="flex flex-col gap-1.5 text-sm">
                {cart.map((item) => (
                  <li key={item.lineId} className="flex justify-between gap-3">
                    <span className="text-muted-foreground">
                      {item.quantity}× {item.product.name}
                    </span>
                    <span className="tabular-nums">{formatEuros(item.lineTotal)}</span>
                  </li>
                ))}
                <li className="mt-1 flex justify-between border-t border-border pt-2 font-semibold">
                  <span>Total {order.mode === 'delivery' ? '(livraison incluse)' : ''}</span>
                  <span className="tabular-nums">{formatEuros(totals.total)}</span>
                </li>
              </ul>
            </div>
          </CardContent>
        </Card>

        <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
          <Button
            variant="outline"
            className="flex-1"
            onClick={() => setCurrentStep((s) => Math.min(s + 1, 3))}
            disabled={currentStep >= 3}
          >
            Suivre la commande
          </Button>
          <Button className="flex-1" onClick={handleReset}>
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            Recommencer la démo
          </Button>
        </div>
      </main>
    </div>
  );
}

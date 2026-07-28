'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Apple, CreditCard, Info, Smartphone, Store, XCircle } from 'lucide-react';
import { AppShell } from '@/components/layout/app-shell';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { PaymentMethodOption } from './payment-method-option';
import { OrderSummaryCard } from '@/components/cart/order-summary-card';
import { useOrderStore } from '@/stores/order-store';
import { useOrderContext } from '@/hooks/use-order-context';
import { useHydrated } from '@/hooks/use-hydrated';
import { getScenario } from '@/lib/scenarios';
import { formatEuros } from '@/lib/currency';
import type { PaymentMethod } from '@/types/order';

export function PaymentScreen() {
  const router = useRouter();
  const hydrated = useHydrated();
  const mode = useOrderStore((s) => s.mode);
  const cart = useOrderStore((s) => s.cart);
  const customer = useOrderStore((s) => s.customer);
  const scenario = useOrderStore((s) => s.scenario);
  const payment = useOrderStore((s) => s.payment);
  const setPaymentMethod = useOrderStore((s) => s.setPaymentMethod);
  const setPaymentOutcome = useOrderStore((s) => s.setPaymentOutcome);
  const registerPaymentAttempt = useOrderStore((s) => s.registerPaymentAttempt);
  const placeOrder = useOrderStore((s) => s.placeOrder);
  const { totals, estimation } = useOrderContext();

  const [method, setMethod] = useState<PaymentMethod>(payment.method ?? 'card');

  useEffect(() => {
    if (!hydrated) return;
    if (!mode || cart.length === 0) {
      router.replace('/menu');
    } else if (!customer || !customer.phoneVerified) {
      router.replace('/recapitulatif');
    }
  }, [hydrated, mode, cart.length, customer, router]);

  if (!hydrated || !mode || !customer) {
    return (
      <AppShell step="validation" backHref="/recapitulatif">
        <div className="container py-8 text-sm text-muted-foreground">Chargement…</div>
      </AppShell>
    );
  }

  const onSiteAllowed = mode !== 'delivery';
  const processing = payment.outcome === 'processing';
  const declined = payment.outcome === 'declined';

  function selectMethod(next: PaymentMethod) {
    setMethod(next);
    setPaymentMethod(next);
  }

  function handlePay() {
    const attempt = registerPaymentAttempt();
    const forceDeclined = getScenario(scenario).forcePaymentDeclined && attempt === 1;
    window.setTimeout(() => {
      if (forceDeclined) {
        setPaymentOutcome('declined');
        return;
      }
      if (estimation) placeOrder(estimation);
      setPaymentOutcome('succeeded');
      router.push('/confirmation');
    }, 1500);
  }

  return (
    <AppShell step="validation" backHref="/recapitulatif">
      <div className="container max-w-xl py-5 pb-32">
        <h1 className="mb-1 font-display text-xl font-bold">Paiement</h1>

        <div className="mb-4 flex items-start gap-2 rounded-xl border border-warning/40 bg-warning/5 px-3.5 py-3 text-sm">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-warning" aria-hidden="true" />
          <p>
            <span className="font-semibold">Démonstration :</span> aucun paiement ne sera effectué.
            Les informations bancaires sont fictives.
          </p>
        </div>

        <Card>
          <CardContent className="flex flex-col gap-3 pt-5">
            <div className="flex flex-col gap-2.5" role="radiogroup" aria-label="Moyen de paiement">
              <PaymentMethodOption
                icon={CreditCard}
                label="Carte bancaire"
                hint="Carte de test pré-remplie"
                selected={method === 'card'}
                onSelect={() => selectMethod('card')}
              />
              <PaymentMethodOption
                icon={Apple}
                label="Apple Pay"
                hint="Simulé"
                selected={method === 'apple-pay'}
                onSelect={() => selectMethod('apple-pay')}
              />
              <PaymentMethodOption
                icon={Smartphone}
                label="Google Pay"
                hint="Simulé"
                selected={method === 'google-pay'}
                onSelect={() => selectMethod('google-pay')}
              />
              {onSiteAllowed && (
                <PaymentMethodOption
                  icon={Store}
                  label="Paiement au restaurant"
                  hint="Réglez sur place"
                  selected={method === 'on-site'}
                  onSelect={() => selectMethod('on-site')}
                />
              )}
            </div>

            {method === 'card' && (
              <div className="mt-1 flex flex-col gap-3 rounded-xl border border-border bg-muted/40 p-3.5">
                <div>
                  <Label htmlFor="card-number">Numéro de carte (test)</Label>
                  <Input
                    id="card-number"
                    className="mt-1.5 font-mono"
                    value="4242 4242 4242 4242"
                    readOnly
                    aria-readonly="true"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <Label htmlFor="card-exp">Expiration</Label>
                    <Input id="card-exp" className="mt-1.5 font-mono" value="12/30" readOnly aria-readonly="true" />
                  </div>
                  <div>
                    <Label htmlFor="card-cvc">CVC</Label>
                    <Input id="card-cvc" className="mt-1.5 font-mono" value="123" readOnly aria-readonly="true" />
                  </div>
                </div>
                <p className="text-xs text-muted-foreground">
                  Champs volontairement fictifs et non modifiables pour la démonstration.
                </p>
              </div>
            )}

            {declined && (
              <p
                className="flex items-center gap-2 rounded-xl border border-destructive/30 bg-destructive/5 px-3.5 py-3 text-sm font-medium text-destructive"
                role="alert"
              >
                <XCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                Paiement refusé (simulation). Vous pouvez réessayer, le second essai réussira.
              </p>
            )}

            <div className="mt-2 border-t border-border pt-3">
              <OrderSummaryCard totals={totals} />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-border bg-background/90 backdrop-blur-md safe-bottom">
        <div className="container max-w-xl py-3">
          <Button onClick={handlePay} loading={processing} disabled={processing} size="lg" className="w-full">
            {processing
              ? 'Traitement en cours…'
              : `${method === 'on-site' ? 'Confirmer la commande' : 'Simuler le paiement'} · ${formatEuros(totals.total)}`}
          </Button>
        </div>
      </div>
    </AppShell>
  );
}

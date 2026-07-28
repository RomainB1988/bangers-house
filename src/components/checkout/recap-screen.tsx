'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  AlertTriangle,
  ArrowRight,
  Clock,
  CreditCard,
  MapPin,
  ShieldCheck,
  ShoppingBag,
  User,
  Utensils,
} from 'lucide-react';
import { AppShell } from '@/components/layout/app-shell';
import { Card, CardContent } from '@/components/ui/card';
import { Button, buttonVariants } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { SummarySection } from './summary-section';
import { OrderSummaryCard } from '@/components/cart/order-summary-card';
import { EditAddressModal } from './edit-address-modal';
import { EditPhoneModal } from './edit-phone-modal';
import { OtpModal } from '@/components/phone-verification/otp-modal';
import { ZoneStatus } from '@/components/order-mode/zone-status';
import { useOrderStore } from '@/stores/order-store';
import { useOrderContext } from '@/hooks/use-order-context';
import { useHydrated } from '@/hooks/use-hydrated';
import { RESTAURANT } from '@/data/restaurant';
import { formatEuros } from '@/lib/currency';
import { maskPhone } from '@/lib/validation';
import { cn } from '@/lib/utils';

export function RecapScreen() {
  const router = useRouter();
  const hydrated = useHydrated();
  const mode = useOrderStore((s) => s.mode);
  const cart = useOrderStore((s) => s.cart);
  const address = useOrderStore((s) => s.address);
  const addressZone = useOrderStore((s) => s.addressZone);
  const addressZoneMessage = useOrderStore((s) => s.addressZoneMessage);
  const tableNumber = useOrderStore((s) => s.tableNumber);
  const customer = useOrderStore((s) => s.customer);
  const markPhoneVerified = useOrderStore((s) => s.markPhoneVerified);
  const { modeLabel, timingLabel, estimation, totals } = useOrderContext();

  const [editAddress, setEditAddress] = useState(false);
  const [editPhone, setEditPhone] = useState(false);
  const [otpPhone, setOtpPhone] = useState<string | null>(null);

  useEffect(() => {
    if (!hydrated) return;
    if (!mode || cart.length === 0) {
      router.replace('/menu');
    } else if (!customer) {
      router.replace('/coordonnees');
    }
  }, [hydrated, mode, cart.length, customer, router]);

  if (!hydrated || !mode || !customer) {
    return (
      <AppShell step="informations" backHref="/coordonnees">
        <div className="container py-8 text-sm text-muted-foreground">Chargement…</div>
      </AppShell>
    );
  }

  const phoneVerified = customer.phoneVerified;
  const deliveryBlocked = mode === 'delivery' && addressZone === 'out-of-zone';
  const canPay = phoneVerified && !deliveryBlocked;

  return (
    <AppShell step="informations" backHref="/coordonnees">
      <div className="container grid gap-5 py-5 pb-32 lg:grid-cols-[1fr_360px] lg:items-start">
        <Card>
          <CardContent className="pt-5">
            <h1 className="font-display text-xl font-bold">Récapitulatif</h1>

            {/* Mode & horaire */}
            <SummarySection
              icon={mode === 'dine-in' ? Utensils : Clock}
              title="Mode & horaire"
              onEdit={() => router.push('/')}
            >
              <p className="font-medium">{modeLabel}</p>
              <p className="flex items-center gap-1.5 text-muted-foreground">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                {timingLabel}
                {estimation && estimation.marginMinutes > 0 && (
                  <span className="text-xs">(± {estimation.marginMinutes} min)</span>
                )}
              </p>
            </SummarySection>

            {/* Adresse / Table */}
            {mode === 'delivery' && (
              <SummarySection icon={MapPin} title="Adresse de livraison" onEdit={() => setEditAddress(true)}>
                {address ? (
                  <div className="flex flex-col gap-2">
                    <div className="flex items-start gap-2 rounded-xl border border-border bg-accent/30 px-3 py-2.5">
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                      <div>
                        <p className="font-medium">{address.street}</p>
                        <p className="text-muted-foreground">
                          {address.postalCode} {address.city}
                        </p>
                        {(address.building || address.floor || address.accessCode) && (
                          <p className="text-muted-foreground">
                            {[
                              address.building && `Bât. ${address.building}`,
                              address.floor && `Étage ${address.floor}`,
                              address.accessCode && `Code ${address.accessCode}`,
                            ]
                              .filter(Boolean)
                              .join(' · ')}
                          </p>
                        )}
                        {address.courierInstructions && (
                          <p className="italic text-muted-foreground">
                            « {address.courierInstructions} »
                          </p>
                        )}
                      </div>
                    </div>
                    {addressZone && addressZone !== 'eligible' && addressZoneMessage && (
                      <ZoneStatus status={addressZone} message={addressZoneMessage} />
                    )}
                  </div>
                ) : (
                  <p className="text-muted-foreground">Adresse à renseigner.</p>
                )}
              </SummarySection>
            )}
            {mode === 'dine-in' && (
              <SummarySection icon={Utensils} title="Table" onEdit={() => router.push('/')}>
                <p className="font-medium">Table {tableNumber}</p>
                <p className="text-muted-foreground">Servi directement à votre table.</p>
              </SummarySection>
            )}
            {mode === 'pickup' && (
              <SummarySection icon={MapPin} title="Retrait">
                <p className="font-medium">{RESTAURANT.name}</p>
                <p className="text-muted-foreground">
                  {RESTAURANT.address}, {RESTAURANT.postalCode} {RESTAURANT.city}
                </p>
              </SummarySection>
            )}

            {/* Coordonnées */}
            <SummarySection
              icon={User}
              title="Coordonnées"
              editLabel="Infos"
              onEdit={() => router.push('/coordonnees')}
            >
              <p className="font-medium">
                {customer.firstName} {customer.lastName}
              </p>
              <p className="text-muted-foreground">{customer.email}</p>
              <div className="mt-1.5 flex flex-wrap items-center gap-2">
                <span className="text-muted-foreground">{maskPhone(customer.phone)}</span>
                {phoneVerified ? (
                  <Badge variant="success" className="gap-1">
                    <ShieldCheck className="h-3 w-3" aria-hidden="true" />
                    Vérifié
                  </Badge>
                ) : (
                  <Badge variant="warning">Non vérifié</Badge>
                )}
                <button
                  type="button"
                  onClick={() => setEditPhone(true)}
                  className="rounded-lg px-2 py-1 text-sm font-semibold text-primary transition-colors hover:bg-primary/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  Modifier le numéro
                </button>
              </div>
            </SummarySection>

            {/* Produits */}
            <SummarySection icon={ShoppingBag} title="Produits" onEdit={() => router.push('/panier')}>
              <ul className="flex flex-col gap-2">
                {cart.map((item) => (
                  <li key={item.lineId} className="flex justify-between gap-3">
                    <span>
                      <span className="font-medium">
                        {item.quantity}× {item.product.name}
                      </span>
                      {item.selectedOptions.length > 0 && (
                        <span className="block text-xs text-muted-foreground">
                          {item.selectedOptions.map((o) => o.optionLabel).join(' · ')}
                        </span>
                      )}
                    </span>
                    <span className="shrink-0 tabular-nums">{formatEuros(item.lineTotal)}</span>
                  </li>
                ))}
              </ul>
            </SummarySection>
          </CardContent>
        </Card>

        {/* Colonne paiement */}
        <div className="flex flex-col gap-4 lg:sticky lg:top-20">
          <Card>
            <CardContent className="pt-5">
              <h2 className="mb-3 flex items-center gap-2 font-semibold">
                <CreditCard className="h-4 w-4" aria-hidden="true" />
                Total à payer
              </h2>
              <OrderSummaryCard totals={totals} />
            </CardContent>
          </Card>

          {!phoneVerified && (
            <div className="flex items-start gap-2 rounded-xl border border-warning/40 bg-warning/5 px-3.5 py-3 text-sm">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-warning" aria-hidden="true" />
              <div>
                <p className="font-medium">Numéro non vérifié</p>
                <button
                  type="button"
                  onClick={() => setOtpPhone(customer.phone)}
                  className="mt-0.5 font-semibold text-primary underline-offset-2 hover:underline"
                >
                  Vérifier maintenant
                </button>
              </div>
            </div>
          )}
          {deliveryBlocked && (
            <div className="flex items-start gap-2 rounded-xl border border-destructive/30 bg-destructive/5 px-3.5 py-3 text-sm">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-destructive" aria-hidden="true" />
              <div>
                <p className="font-medium">Adresse hors zone</p>
                <button
                  type="button"
                  onClick={() => setEditAddress(true)}
                  className="mt-0.5 font-semibold text-primary underline-offset-2 hover:underline"
                >
                  Corriger l’adresse
                </button>
              </div>
            </div>
          )}

          <div className="hidden lg:block">
            <PayButton canPay={canPay} />
          </div>
        </div>
      </div>

      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-border bg-background/90 backdrop-blur-md safe-bottom lg:hidden">
        <div className="container py-3">
          <PayButton canPay={canPay} />
        </div>
      </div>

      <EditAddressModal open={editAddress} onClose={() => setEditAddress(false)} />
      <EditPhoneModal
        open={editPhone}
        onClose={() => setEditPhone(false)}
        onRequestOtp={(p) => setOtpPhone(p)}
      />
      <OtpModal
        open={otpPhone !== null}
        phone={otpPhone ?? ''}
        onClose={() => setOtpPhone(null)}
        onVerified={() => {
          markPhoneVerified();
          setOtpPhone(null);
        }}
        onEditNumber={() => {
          setOtpPhone(null);
          setEditPhone(true);
        }}
      />
    </AppShell>
  );
}

function PayButton({ canPay }: { canPay: boolean }) {
  if (canPay) {
    return (
      <Link href="/paiement" className={cn(buttonVariants({ size: 'lg' }), 'w-full')}>
        Aller au paiement
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </Link>
    );
  }
  return (
    <Button disabled size="lg" className="w-full">
      Aller au paiement
      <ArrowRight className="h-4 w-4" aria-hidden="true" />
    </Button>
  );
}

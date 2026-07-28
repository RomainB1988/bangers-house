'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { useOrderStore } from '@/stores/order-store';
import { useOrderContext } from '@/hooks/use-order-context';
import { useHydrated } from '@/hooks/use-hydrated';
import { getScenario } from '@/lib/scenarios';
import { RestaurantHero } from './restaurant-hero';
import { ModeSelector } from '@/components/order-mode/mode-selector';
import { AddressForm } from '@/components/order-mode/address-form';
import { ZoneStatus } from '@/components/order-mode/zone-status';
import { TablePicker } from '@/components/order-mode/table-picker';
import { PickupInfo } from '@/components/order-mode/pickup-info';
import { TimingSelector } from '@/components/scheduling/timing-selector';
import { Card, CardContent } from '@/components/ui/card';
import { Button, buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { DevPanelHint } from './dev-panel-hint';

export function HomeScreen() {
  const hydrated = useHydrated();
  const mode = useOrderStore((s) => s.mode);
  const address = useOrderStore((s) => s.address);
  const addressZone = useOrderStore((s) => s.addressZone);
  const addressZoneMessage = useOrderStore((s) => s.addressZoneMessage);
  const tableNumber = useOrderStore((s) => s.tableNumber);
  const schedule = useOrderStore((s) => s.schedule);
  const scenario = useOrderStore((s) => s.scenario);

  const setMode = useOrderStore((s) => s.setMode);
  const setAddress = useOrderStore((s) => s.setAddress);
  const setTable = useOrderStore((s) => s.setTable);
  const setSchedule = useOrderStore((s) => s.setSchedule);

  const { estimation, isOpen } = useOrderContext();
  const load = getScenario(scenario).load;
  const asapDisabled = !isOpen;

  // Détermine si l'on peut passer au menu.
  const contextReady =
    mode === 'pickup' ||
    (mode === 'delivery' && !!address && addressZone !== 'out-of-zone') ||
    (mode === 'dine-in' && tableNumber != null);
  const timingReady =
    (schedule.type === 'asap' && !asapDisabled) ||
    (schedule.type === 'scheduled' && !!schedule.slot);
  const canContinue = !!mode && contextReady && timingReady;

  if (!hydrated) {
    return (
      <div className="min-h-dvh">
        <RestaurantHero isOpen={true} />
        <div className="container py-8 text-sm text-muted-foreground">Chargement…</div>
      </div>
    );
  }

  return (
    <div className="min-h-dvh pb-28">
      <RestaurantHero isOpen={isOpen} />

      <div className="container -mt-4 flex flex-col gap-5">
        <Card className="animate-slide-up">
          <CardContent className="pt-5">
            <ModeSelector value={mode} onChange={setMode} />
          </CardContent>
        </Card>

        {mode && (
          <Card className="animate-slide-up">
            <CardContent className="pt-5">
              {mode === 'delivery' && (
                <div className="flex flex-col gap-4">
                  <h2 className="font-display text-lg font-semibold tracking-tight">
                    Votre adresse de livraison
                  </h2>
                  {address && addressZone && addressZoneMessage && (
                    <ZoneStatus status={addressZone} message={addressZoneMessage} />
                  )}
                  <AddressForm
                    defaultValues={address ?? undefined}
                    onValidSubmit={setAddress}
                    submitLabel={address ? 'Mettre à jour l’adresse' : 'Vérifier l’adresse'}
                  />
                </div>
              )}

              {mode === 'pickup' && (
                <div className="flex flex-col gap-4">
                  <h2 className="font-display text-lg font-semibold tracking-tight">À emporter</h2>
                  <PickupInfo />
                </div>
              )}

              {mode === 'dine-in' && (
                <div className="flex flex-col gap-4">
                  <h2 className="font-display text-lg font-semibold tracking-tight">Sur place</h2>
                  <TablePicker value={tableNumber} onChange={setTable} />
                </div>
              )}
            </CardContent>
          </Card>
        )}

        {mode && contextReady && (
          <Card className="animate-slide-up">
            <CardContent className="pt-5">
              <h2 className="mb-3 font-display text-lg font-semibold tracking-tight">
                Quand souhaitez-vous être servi ?
              </h2>
              <TimingSelector
                schedule={schedule}
                onChange={setSchedule}
                now={new Date()}
                load={load}
                mode={mode}
                estimation={estimation}
                asapDisabled={asapDisabled}
              />
            </CardContent>
          </Card>
        )}

        <DevPanelHint />
      </div>

      {/* CTA sticky */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-border bg-background/90 backdrop-blur-md safe-bottom">
        <div className="container flex items-center justify-between gap-4 py-3">
          <p className="hidden text-sm text-muted-foreground sm:block">
            {!mode
              ? 'Choisissez un mode de commande pour continuer.'
              : !contextReady
                ? mode === 'delivery'
                  ? 'Renseignez une adresse dans la zone de livraison.'
                  : 'Complétez les informations ci-dessus.'
                : !timingReady
                  ? 'Choisissez un horaire.'
                  : 'Tout est prêt !'}
          </p>
          {canContinue ? (
            <Link
              href="/menu"
              className={cn(buttonVariants({ size: 'lg' }), 'w-full sm:w-auto')}
            >
              Voir le menu
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          ) : (
            <Button disabled className="w-full sm:w-auto" size="lg">
              Voir le menu
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}

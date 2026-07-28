import { Clock, MapPin } from 'lucide-react';
import { RESTAURANT } from '@/data/restaurant';

export function PickupInfo() {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-start gap-2.5 rounded-xl border border-border bg-card px-3.5 py-3">
        <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
        <div className="text-sm">
          <p className="font-semibold">Retrait au restaurant</p>
          <p className="text-muted-foreground">
            {RESTAURANT.address}, {RESTAURANT.postalCode} {RESTAURANT.city}
          </p>
        </div>
      </div>
      <div className="flex items-start gap-2.5 rounded-xl border border-border bg-card px-3.5 py-3">
        <Clock className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
        <div className="text-sm">
          <p className="font-semibold">Temps de préparation</p>
          <p className="text-muted-foreground">
            Environ {RESTAURANT.prepMinutes.pickup}–20 minutes. L’heure exacte de disponibilité est
            calculée selon la charge du restaurant.
          </p>
        </div>
      </div>
    </div>
  );
}

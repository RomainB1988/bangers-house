import { Clock } from 'lucide-react';
import type { OrderEstimation, OrderMode } from '@/types/order';

const VERB: Record<OrderMode, string> = {
  delivery: 'Livraison estimée',
  pickup: 'Commande prête',
  'dine-in': 'Servi',
};

/** Affiche une HEURE PRÉCISE (jamais une plage), avec la marge à part. */
export function EstimationCallout({
  estimation,
  mode,
}: {
  estimation: OrderEstimation;
  mode: OrderMode;
}) {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-primary/20 bg-primary/5 px-4 py-3">
      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/12 text-primary">
        <Clock className="h-5 w-5" aria-hidden="true" />
      </span>
      <div>
        <p className="font-semibold">
          {VERB[mode]} vers <span className="text-primary">{estimation.readyAtLabel}</span>
        </p>
        <p className="text-sm text-muted-foreground">
          Estimation à ± {estimation.marginMinutes} minutes · environ {estimation.durationMinutes} min
        </p>
      </div>
    </div>
  );
}

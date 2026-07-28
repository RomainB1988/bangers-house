import { Check, type LucideIcon } from 'lucide-react';
import { Bike, ChefHat, ClipboardCheck, PackageCheck, Utensils } from 'lucide-react';
import type { OrderMode } from '@/types/order';
import { cn } from '@/lib/utils';

function steps(mode: OrderMode): { label: string; icon: LucideIcon }[] {
  const last =
    mode === 'delivery'
      ? { label: 'En livraison', icon: Bike }
      : mode === 'dine-in'
        ? { label: 'Servi à table', icon: Utensils }
        : { label: 'Prête pour le retrait', icon: PackageCheck };
  return [
    { label: 'Commande confirmée', icon: ClipboardCheck },
    { label: 'En préparation', icon: ChefHat },
    { label: 'Prête', icon: PackageCheck },
    last,
  ];
}

export function OrderTimeline({ mode, currentStep }: { mode: OrderMode; currentStep: number }) {
  const list = steps(mode);
  return (
    <ol className="flex flex-col gap-0">
      {list.map((step, index) => {
        const done = index < currentStep;
        const active = index === currentStep;
        const StepIcon = step.icon;
        return (
          <li key={step.label} className="flex gap-3">
            <div className="flex flex-col items-center">
              <span
                className={cn(
                  'flex h-9 w-9 items-center justify-center rounded-full border-2 transition-colors',
                  done && 'border-success bg-success text-success-foreground',
                  active && 'border-primary bg-primary text-primary-foreground',
                  !done && !active && 'border-border bg-card text-muted-foreground',
                )}
                aria-hidden="true"
              >
                {done ? <Check className="h-4 w-4" /> : <StepIcon className="h-4 w-4" />}
              </span>
              {index < list.length - 1 && (
                <span className={cn('my-0.5 h-6 w-0.5', done ? 'bg-success' : 'bg-border')} aria-hidden="true" />
              )}
            </div>
            <div className="pb-2 pt-1.5">
              <p
                className={cn(
                  'text-sm font-medium',
                  active ? 'text-foreground' : done ? 'text-foreground' : 'text-muted-foreground',
                )}
              >
                {step.label}
                {active && <span className="ml-2 text-xs font-normal text-primary">En cours</span>}
              </p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}

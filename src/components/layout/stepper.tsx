import { Check } from 'lucide-react';
import { cn } from '@/lib/utils';

export type StepKey = 'menu' | 'panier' | 'informations' | 'validation';

const STEPS: { key: StepKey; label: string }[] = [
  { key: 'menu', label: 'Menu' },
  { key: 'panier', label: 'Panier' },
  { key: 'informations', label: 'Informations' },
  { key: 'validation', label: 'Validation' },
];

export function Stepper({ current }: { current: StepKey }) {
  const currentIndex = STEPS.findIndex((s) => s.key === current);

  return (
    <nav aria-label="Progression de la commande" className="container py-3">
      <ol className="flex items-center gap-2">
        {STEPS.map((step, index) => {
          const done = index < currentIndex;
          const active = index === currentIndex;
          return (
            <li key={step.key} className="flex flex-1 items-center gap-2">
              <span
                className={cn(
                  'flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-semibold transition-colors',
                  done && 'bg-success text-success-foreground',
                  active && 'bg-primary text-primary-foreground',
                  !done && !active && 'bg-secondary text-muted-foreground',
                )}
                aria-hidden="true"
              >
                {done ? <Check className="h-3.5 w-3.5" /> : index + 1}
              </span>
              <span
                className={cn(
                  'text-xs font-medium sm:text-sm',
                  active ? 'text-foreground' : 'text-muted-foreground',
                )}
              >
                {step.label}
                {active && <span className="sr-only"> (étape actuelle)</span>}
              </span>
              {index < STEPS.length - 1 && (
                <span
                  className={cn(
                    'ml-1 hidden h-px flex-1 sm:block',
                    done ? 'bg-success' : 'bg-border',
                  )}
                  aria-hidden="true"
                />
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

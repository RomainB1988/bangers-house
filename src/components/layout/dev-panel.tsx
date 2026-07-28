'use client';

import { useState } from 'react';
import { FlaskConical, RotateCcw, X } from 'lucide-react';
import { useOrderStore } from '@/stores/order-store';
import { SCENARIOS, type ScenarioId } from '@/lib/scenarios';
import { useHydrated } from '@/hooks/use-hydrated';
import { cn } from '@/lib/utils';

const SCENARIO_LIST = Object.values(SCENARIOS);

/**
 * Panneau de démonstration discret : bascule les scénarios sans gêner la
 * présentation. Masqué tant que non ouvert (petit bouton flottant).
 */
export function DevPanel() {
  const [open, setOpen] = useState(false);
  const hydrated = useHydrated();
  const scenario = useOrderStore((s) => s.scenario);
  const setScenario = useOrderStore((s) => s.setScenario);
  const resetDemo = useOrderStore((s) => s.resetDemo);

  if (!hydrated) return null;

  return (
    <div className="fixed bottom-4 left-4 z-40 print:hidden">
      {open ? (
        <div className="w-72 rounded-2xl border border-border bg-card p-4 shadow-lift animate-slide-up">
          <div className="mb-3 flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm font-semibold">
              <FlaskConical className="h-4 w-4 text-primary" aria-hidden="true" />
              Scénarios de démo
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="flex h-7 w-7 items-center justify-center rounded-full text-muted-foreground hover:bg-accent"
              aria-label="Fermer le panneau de démonstration"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <ul className="flex flex-col gap-1.5" role="radiogroup" aria-label="Scénario actif">
            {SCENARIO_LIST.map((s) => {
              const active = s.id === scenario;
              return (
                <li key={s.id}>
                  <button
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => setScenario(s.id as ScenarioId)}
                    className={cn(
                      'w-full rounded-xl border px-3 py-2 text-left text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                      active
                        ? 'border-primary bg-primary/10'
                        : 'border-border hover:bg-accent',
                    )}
                  >
                    <span className="block font-medium">{s.label}</span>
                    <span className="mt-0.5 block text-xs text-muted-foreground">
                      {s.description}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>

          <button
            type="button"
            onClick={resetDemo}
            className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl border border-border px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            Réinitialiser la démo
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="flex h-11 items-center gap-2 rounded-full border border-border bg-card px-4 text-sm font-medium text-muted-foreground shadow-lift transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          aria-label="Ouvrir le panneau de scénarios de démonstration"
        >
          <FlaskConical className="h-4 w-4 text-primary" aria-hidden="true" />
          Démo
        </button>
      )}
    </div>
  );
}

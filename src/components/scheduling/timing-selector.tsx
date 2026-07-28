'use client';

import { CalendarClock, Zap } from 'lucide-react';
import type { OrderMode, RestaurantLoad, ScheduleState } from '@/types/order';
import type { OrderEstimation } from '@/types/order';
import { EstimationCallout } from './estimation-callout';
import { SchedulePicker } from './schedule-picker';
import { cn } from '@/lib/utils';

export function TimingSelector({
  schedule,
  onChange,
  now,
  load,
  mode,
  estimation,
  asapDisabled,
}: {
  schedule: ScheduleState;
  onChange: (schedule: ScheduleState) => void;
  now: Date;
  load: RestaurantLoad;
  mode: OrderMode;
  estimation: OrderEstimation | null;
  /** Immédiat impossible (restaurant fermé). */
  asapDisabled: boolean;
}) {
  return (
    <div className="flex flex-col gap-4">
      <div className="grid grid-cols-2 gap-3" role="radiogroup" aria-label="Moment de la commande">
        <button
          type="button"
          role="radio"
          aria-checked={schedule.type === 'asap'}
          disabled={asapDisabled}
          onClick={() => onChange({ type: 'asap' })}
          className={cn(
            'flex items-center gap-2.5 rounded-2xl border-2 p-3.5 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50',
            schedule.type === 'asap' ? 'border-primary bg-primary/5' : 'border-border hover:border-primary/40',
          )}
        >
          <Zap className="h-5 w-5 text-primary" aria-hidden="true" />
          <span>
            <span className="block font-semibold">Dès que possible</span>
            <span className="block text-xs text-muted-foreground">
              {asapDisabled ? 'Indisponible (fermé)' : 'Heure précise estimée'}
            </span>
          </span>
        </button>

        <button
          type="button"
          role="radio"
          aria-checked={schedule.type === 'scheduled'}
          onClick={() => onChange({ type: 'scheduled', slot: schedule.slot })}
          className={cn(
            'flex items-center gap-2.5 rounded-2xl border-2 p-3.5 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
            schedule.type === 'scheduled'
              ? 'border-primary bg-primary/5'
              : 'border-border hover:border-primary/40',
          )}
        >
          <CalendarClock className="h-5 w-5 text-primary" aria-hidden="true" />
          <span>
            <span className="block font-semibold">Programmer</span>
            <span className="block text-xs text-muted-foreground">Jour et heure au choix</span>
          </span>
        </button>
      </div>

      {schedule.type === 'asap' && estimation && !asapDisabled && (
        <EstimationCallout estimation={estimation} mode={mode} />
      )}

      {schedule.type === 'scheduled' && (
        <SchedulePicker
          now={now}
          load={load}
          selectedIso={schedule.slot?.iso}
          onSelect={(slot) => onChange({ type: 'scheduled', slot })}
        />
      )}
    </div>
  );
}

'use client';

import { useMemo, useState } from 'react';
import { generateSchedule } from '@/lib/scheduling';
import type { RestaurantLoad, ScheduledSlot } from '@/types/order';
import { cn } from '@/lib/utils';

export function SchedulePicker({
  now,
  load,
  selectedIso,
  onSelect,
}: {
  now: Date;
  load: RestaurantLoad;
  selectedIso?: string;
  onSelect: (slot: ScheduledSlot) => void;
}) {
  const schedule = useMemo(() => generateSchedule(now, load, 4), [now, load]);
  const [activeDay, setActiveDay] = useState(() => {
    const firstOpen = schedule.findIndex((d) => !d.isClosed && d.slots.some((s) => s.status === 'available'));
    return firstOpen >= 0 ? firstOpen : 0;
  });

  const day = schedule[activeDay];

  return (
    <div>
      {/* Onglets par jour */}
      <div
        className="mb-3 flex gap-2 overflow-x-auto no-scrollbar pb-1"
        role="tablist"
        aria-label="Jour de programmation"
      >
        {schedule.map((d, index) => {
          const active = index === activeDay;
          return (
            <button
              key={d.dateKey}
              role="tab"
              aria-selected={active}
              type="button"
              onClick={() => setActiveDay(index)}
              className={cn(
                'shrink-0 rounded-full border px-3.5 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                active
                  ? 'border-primary bg-primary text-primary-foreground'
                  : 'border-border bg-card hover:bg-accent',
              )}
            >
              {d.dayLabel}
              {d.isClosed && <span className="ml-1 text-xs opacity-70">(fermé)</span>}
            </button>
          );
        })}
      </div>

      {/* Créneaux */}
      {!day || day.isClosed ? (
        <p className="rounded-xl border border-border bg-muted/50 px-4 py-6 text-center text-sm text-muted-foreground">
          Restaurant fermé ce jour. Choisissez un autre jour.
        </p>
      ) : (
        <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
          {day.slots.map((slot) => {
            const disabled = slot.status !== 'available';
            const selected = slot.iso === selectedIso;
            return (
              <button
                key={slot.iso}
                type="button"
                disabled={disabled}
                aria-pressed={selected}
                title={slot.reason}
                onClick={() =>
                  onSelect({ iso: slot.iso, dayLabel: day.dayLabel, timeLabel: slot.timeLabel })
                }
                className={cn(
                  'flex flex-col items-center rounded-xl border-2 px-2 py-2 text-sm font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                  selected && 'border-primary bg-primary text-primary-foreground',
                  !selected && !disabled && 'border-border bg-card hover:border-primary/40',
                  disabled &&
                    'cursor-not-allowed border-dashed border-border bg-muted/40 text-muted-foreground/60',
                )}
              >
                <span className={cn(disabled && 'line-through decoration-1')}>{slot.timeLabel}</span>
                {disabled && slot.reason && (
                  <span className="mt-0.5 text-[10px] font-normal leading-tight">{slot.reason}</span>
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

import { OPENING_HOURS, type WeekdayIndex } from '@/data/opening-hours';
import type { RestaurantLoad } from '@/types/order';
import {
  addMinutes,
  formatHm,
  formatRelativeDayLabel,
  getParisParts,
  parisWallClockToDate,
} from './date';

export type SlotStatus = 'available' | 'closed' | 'full' | 'past';

export interface TimeSlot {
  iso: string;
  timeLabel: string;
  status: SlotStatus;
  /** Explication affichée pour un créneau indisponible. */
  reason?: string;
}

export interface DaySchedule {
  dateKey: string; // AAAA-MM-JJ (Paris)
  dayLabel: string;
  isClosed: boolean;
  slots: TimeSlot[];
}

const STEP_MINUTES = 15;
/** Délai minimal de préparation avant le premier créneau programmable. */
const LEAD_MINUTES = 30;

const REASON: Record<Exclude<SlotStatus, 'available'>, string> = {
  closed: 'Restaurant fermé',
  full: 'Capacité maximale atteinte',
  past: 'Horaire dépassé',
};

/**
 * Génère les créneaux programmables par intervalles de 15 minutes sur `daysAhead` jours.
 * Les créneaux indisponibles restent visibles mais désactivés, avec une explication.
 */
export function generateSchedule(
  now: Date,
  load: RestaurantLoad = 'low',
  daysAhead = 3,
): DaySchedule[] {
  const days: DaySchedule[] = [];
  const earliest = addMinutes(now, LEAD_MINUTES);

  let availableSeen = 0;

  for (let d = 0; d < daysAhead; d++) {
    const dayInstant = addMinutes(now, d * 24 * 60);
    const parts = getParisParts(dayInstant);
    const weekday = parts.weekday as WeekdayIndex;
    const intervals = OPENING_HOURS[weekday];
    const dayLabelInstant = parisWallClockToDate(parts.year, parts.month, parts.day, 12, 0);
    const dayLabel = formatRelativeDayLabel(dayLabelInstant, now);
    const dateKey = `${parts.year}-${pad(parts.month)}-${pad(parts.day)}`;

    if (!intervals || intervals.length === 0) {
      days.push({ dateKey, dayLabel, isClosed: true, slots: [] });
      continue;
    }

    const slots: TimeSlot[] = [];
    for (const interval of intervals) {
      const startMin = interval.startHour * 60 + interval.startMinute;
      const endMin = interval.endHour * 60 + interval.endMinute;
      for (let t = startMin; t < endMin; t += STEP_MINUTES) {
        const hour = Math.floor(t / 60);
        const minute = t % 60;
        const slotDate = parisWallClockToDate(parts.year, parts.month, parts.day, hour, minute);

        let status: SlotStatus = 'available';
        if (slotDate.getTime() < earliest.getTime()) {
          status = 'past';
        } else if (load === 'high' && availableSeen < 3) {
          // Simulation d'une forte charge : les premiers créneaux ouverts sont pleins.
          status = 'full';
          availableSeen++;
        } else if (status === 'available') {
          availableSeen++;
        }

        slots.push({
          iso: slotDate.toISOString(),
          timeLabel: formatHm(hour, minute),
          status,
          reason: status === 'available' ? undefined : REASON[status],
        });
      }
    }

    days.push({ dateKey, dayLabel, isClosed: false, slots });
  }

  return days;
}

/** Vrai si au moins un créneau est réservable dans l'horizon donné. */
export function hasAnyAvailableSlot(schedule: DaySchedule[]): boolean {
  return schedule.some((day) => day.slots.some((slot) => slot.status === 'available'));
}

/** Renvoie l'instant d'ouverture/fermeture courant : le restaurant est-il ouvert à `now` ? */
export function isRestaurantOpen(now: Date): boolean {
  const parts = getParisParts(now);
  const weekday = parts.weekday as WeekdayIndex;
  const intervals = OPENING_HOURS[weekday];
  if (!intervals || intervals.length === 0) return false;
  const minutes = parts.hour * 60 + parts.minute;
  return intervals.some((i) => {
    const start = i.startHour * 60 + i.startMinute;
    const end = i.endHour * 60 + i.endMinute;
    return minutes >= start && minutes < end;
  });
}

function pad(value: number): string {
  return value.toString().padStart(2, '0');
}

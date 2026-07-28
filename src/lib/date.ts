/**
 * Utilitaires de date/heure ancrés sur le fuseau Europe/Paris et la locale fr-FR.
 *
 * Toutes les fonctions raisonnent en « heure murale de Paris » via Intl, afin
 * d'être déterministes quel que soit le fuseau de la machine (utile pour les tests).
 */

const PARIS_TZ = 'Europe/Paris';

export interface ParisParts {
  year: number;
  month: number; // 1-12
  day: number; // 1-31
  hour: number; // 0-23
  minute: number;
  /** 0 = dimanche … 6 = samedi */
  weekday: number;
}

const partsFormatter = new Intl.DateTimeFormat('en-US', {
  timeZone: PARIS_TZ,
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
  hour: '2-digit',
  minute: '2-digit',
  hour12: false,
  weekday: 'short',
});

const WEEKDAY_INDEX: Record<string, number> = {
  Sun: 0,
  Mon: 1,
  Tue: 2,
  Wed: 3,
  Thu: 4,
  Fri: 5,
  Sat: 6,
};

/** Décompose un instant absolu en composantes d'heure murale de Paris. */
export function getParisParts(date: Date): ParisParts {
  const map: Record<string, string> = {};
  for (const part of partsFormatter.formatToParts(date)) {
    map[part.type] = part.value;
  }
  let hour = Number(map.hour);
  // Intl peut renvoyer « 24 » à minuit selon l'implémentation.
  if (hour === 24) hour = 0;
  return {
    year: Number(map.year),
    month: Number(map.month),
    day: Number(map.day),
    hour,
    minute: Number(map.minute),
    weekday: WEEKDAY_INDEX[map.weekday ?? 'Sun'] ?? 0,
  };
}

/** Décalage (en minutes) du fuseau de Paris pour un instant donné (120 en été). */
export function getParisOffsetMinutes(date: Date): number {
  const p = getParisParts(date);
  const asUtc = Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute);
  // Différence entre l'heure murale de Paris (interprétée en UTC) et l'instant réel.
  return Math.round((asUtc - date.getTime()) / 60000);
}

/** Construit un instant absolu à partir d'une heure murale de Paris. */
export function parisWallClockToDate(
  year: number,
  month: number,
  day: number,
  hour: number,
  minute: number,
): Date {
  // Estimation de l'offset au voisinage de la date visée.
  const approx = new Date(Date.UTC(year, month - 1, day, hour, minute));
  const offset = getParisOffsetMinutes(approx);
  return new Date(Date.UTC(year, month - 1, day, hour, minute) - offset * 60000);
}

/** Ajoute des minutes à un instant. */
export function addMinutes(date: Date, minutes: number): Date {
  return new Date(date.getTime() + minutes * 60000);
}

/** Formate l'heure murale de Paris en « 19h05 ». */
export function formatTimeLabel(date: Date): string {
  const p = getParisParts(date);
  return formatHm(p.hour, p.minute);
}

/** Formate des composantes heure/minute en « 19h05 ». */
export function formatHm(hour: number, minute: number): string {
  return `${hour}h${minute.toString().padStart(2, '0')}`;
}

const dayLabelFormatter = new Intl.DateTimeFormat('fr-FR', {
  timeZone: PARIS_TZ,
  weekday: 'long',
  day: 'numeric',
  month: 'long',
});

/** Libellé de jour relatif : « Aujourd'hui », « Demain », sinon « lundi 3 mars ». */
export function formatRelativeDayLabel(date: Date, now: Date): string {
  const target = getParisParts(date);
  const today = getParisParts(now);
  const tomorrow = getParisParts(addMinutes(now, 24 * 60));

  if (
    target.year === today.year &&
    target.month === today.month &&
    target.day === today.day
  ) {
    return "Aujourd'hui";
  }
  if (
    target.year === tomorrow.year &&
    target.month === tomorrow.month &&
    target.day === tomorrow.day
  ) {
    return 'Demain';
  }
  return capitalize(dayLabelFormatter.format(date));
}

function capitalize(value: string): string {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

/** Arrondit un instant au prochain multiple de `stepMinutes` (heure murale de Paris). */
export function roundUpToStep(date: Date, stepMinutes: number): Date {
  const p = getParisParts(date);
  const remainder = p.minute % stepMinutes;
  if (remainder === 0) return date;
  return addMinutes(date, stepMinutes - remainder);
}

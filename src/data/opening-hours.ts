/** Créneau d'ouverture (heures/minutes locales Europe/Paris). */
export interface OpeningInterval {
  startHour: number;
  startMinute: number;
  endHour: number;
  endMinute: number;
}

/** 0 = dimanche … 6 = samedi (aligné sur Date.getDay). */
export type WeekdayIndex = 0 | 1 | 2 | 3 | 4 | 5 | 6;

export const OPENING_HOURS: Record<WeekdayIndex, OpeningInterval[]> = {
  // Lundi : fermé
  1: [],
  // Mardi à jeudi : 11h30–14h30 et 18h30–22h30
  2: [
    { startHour: 11, startMinute: 30, endHour: 14, endMinute: 30 },
    { startHour: 18, startMinute: 30, endHour: 22, endMinute: 30 },
  ],
  3: [
    { startHour: 11, startMinute: 30, endHour: 14, endMinute: 30 },
    { startHour: 18, startMinute: 30, endHour: 22, endMinute: 30 },
  ],
  4: [
    { startHour: 11, startMinute: 30, endHour: 14, endMinute: 30 },
    { startHour: 18, startMinute: 30, endHour: 22, endMinute: 30 },
  ],
  // Vendredi et samedi : 11h30–14h30 et 18h30–23h00
  5: [
    { startHour: 11, startMinute: 30, endHour: 14, endMinute: 30 },
    { startHour: 18, startMinute: 30, endHour: 23, endMinute: 0 },
  ],
  6: [
    { startHour: 11, startMinute: 30, endHour: 14, endMinute: 30 },
    { startHour: 18, startMinute: 30, endHour: 23, endMinute: 0 },
  ],
  // Dimanche : 18h30–22h30
  0: [{ startHour: 18, startMinute: 30, endHour: 22, endMinute: 30 }],
};

export const OPENING_HOURS_LABELS: { day: string; value: string }[] = [
  { day: 'Lundi', value: 'Fermé' },
  { day: 'Mardi', value: '11h30–14h30 · 18h30–22h30' },
  { day: 'Mercredi', value: '11h30–14h30 · 18h30–22h30' },
  { day: 'Jeudi', value: '11h30–14h30 · 18h30–22h30' },
  { day: 'Vendredi', value: '11h30–14h30 · 18h30–23h00' },
  { day: 'Samedi', value: '11h30–14h30 · 18h30–23h00' },
  { day: 'Dimanche', value: '18h30–22h30' },
];

import { describe, expect, it } from 'vitest';
import { generateSchedule, hasAnyAvailableSlot, isRestaurantOpen } from './scheduling';

// Mardi 2026-07-28, 19h00 Paris (17:00 UTC en été).
const TUESDAY_EVENING = new Date('2026-07-28T17:00:00.000Z');
// Dimanche 2026-07-26, 12h00 Paris (10:00 UTC).
const SUNDAY_NOON = new Date('2026-07-26T10:00:00.000Z');

describe('generateSchedule', () => {
  it('génère des créneaux par pas de 15 minutes', () => {
    const schedule = generateSchedule(TUESDAY_EVENING, 'low', 1);
    const today = schedule[0]!;
    expect(today.isClosed).toBe(false);
    // Deux créneaux consécutifs disponibles espacés de 15 min.
    const available = today.slots.filter((s) => s.status === 'available');
    expect(available.length).toBeGreaterThan(1);
  });

  it('désactive les créneaux dépassés', () => {
    const schedule = generateSchedule(TUESDAY_EVENING, 'low', 1);
    const past = schedule[0]!.slots.find((s) => s.timeLabel === '18h30');
    expect(past?.status).toBe('past');
    expect(past?.reason).toBe('Horaire dépassé');
  });

  it('propose des créneaux réservables le soir', () => {
    const schedule = generateSchedule(TUESDAY_EVENING, 'low', 1);
    expect(hasAnyAvailableSlot(schedule)).toBe(true);
    const slot = schedule[0]!.slots.find((s) => s.timeLabel === '20h00');
    expect(slot?.status).toBe('available');
  });

  it('marque le lundi comme fermé', () => {
    const schedule = generateSchedule(SUNDAY_NOON, 'low', 3);
    const monday = schedule[1]!;
    expect(monday.dayLabel).toBe('Demain');
    expect(monday.isClosed).toBe(true);
    expect(monday.slots).toHaveLength(0);
  });

  it('simule des créneaux pleins en forte charge', () => {
    const schedule = generateSchedule(TUESDAY_EVENING, 'high', 1);
    const full = schedule[0]!.slots.filter((s) => s.status === 'full');
    expect(full.length).toBeGreaterThan(0);
    expect(full[0]!.reason).toBe('Capacité maximale atteinte');
  });

  it('étiquette le premier jour « Aujourd’hui »', () => {
    const schedule = generateSchedule(TUESDAY_EVENING, 'low', 1);
    expect(schedule[0]!.dayLabel).toBe("Aujourd'hui");
  });
});

describe('isRestaurantOpen', () => {
  it('ouvert un mardi soir', () => {
    expect(isRestaurantOpen(TUESDAY_EVENING)).toBe(true);
  });

  it('fermé entre les services (mardi 15h)', () => {
    const afternoon = new Date('2026-07-28T13:00:00.000Z'); // 15h Paris
    expect(isRestaurantOpen(afternoon)).toBe(false);
  });

  it('fermé le lundi', () => {
    const monday = new Date('2026-07-27T18:00:00.000Z'); // lundi 20h Paris
    expect(isRestaurantOpen(monday)).toBe(false);
  });
});

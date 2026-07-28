import { describe, expect, it } from 'vitest';
import {
  addMinutes,
  formatHm,
  formatRelativeDayLabel,
  formatTimeLabel,
  getParisParts,
  parisWallClockToDate,
  roundUpToStep,
} from './date';

const NOW = new Date('2026-07-28T17:00:00.000Z'); // mardi 19h00 Paris

describe('getParisParts', () => {
  it('convertit un instant UTC en heure murale de Paris (été)', () => {
    const p = getParisParts(NOW);
    expect(p.hour).toBe(19);
    expect(p.minute).toBe(0);
    expect(p.weekday).toBe(2); // mardi
  });
});

describe('formatTimeLabel / formatHm', () => {
  it('formate en « 19h05 »', () => {
    expect(formatHm(19, 5)).toBe('19h05');
    expect(formatTimeLabel(NOW)).toBe('19h00');
  });
});

describe('addMinutes', () => {
  it('ajoute des minutes en franchissant l’heure', () => {
    expect(formatTimeLabel(addMinutes(NOW, 45))).toBe('19h45');
    expect(formatTimeLabel(addMinutes(NOW, 75))).toBe('20h15');
  });
});

describe('parisWallClockToDate', () => {
  it('reconstruit l’instant depuis une heure murale de Paris', () => {
    const d = parisWallClockToDate(2026, 7, 28, 19, 0);
    expect(d.toISOString()).toBe('2026-07-28T17:00:00.000Z');
  });
});

describe('formatRelativeDayLabel', () => {
  it('libelle aujourd’hui et demain', () => {
    expect(formatRelativeDayLabel(NOW, NOW)).toBe("Aujourd'hui");
    expect(formatRelativeDayLabel(addMinutes(NOW, 24 * 60), NOW)).toBe('Demain');
  });
});

describe('roundUpToStep', () => {
  it('arrondit au prochain quart d’heure', () => {
    const d = new Date('2026-07-28T17:07:00.000Z'); // 19h07 Paris
    expect(formatTimeLabel(roundUpToStep(d, 15))).toBe('19h15');
  });
});

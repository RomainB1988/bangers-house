import { describe, expect, it } from 'vitest';
import { formatEuros, toCents } from './currency';

describe('currency', () => {
  it('formate des centimes au format français', () => {
    const formatted = formatEuros(1990);
    expect(formatted).toContain('19,90');
    expect(formatted).toContain('€');
  });

  it('formate zéro', () => {
    expect(formatEuros(0)).toContain('0,00');
  });

  it('convertit des euros en centimes entiers', () => {
    expect(toCents(19.9)).toBe(1990);
    expect(toCents(2.9)).toBe(290);
    expect(toCents(0.1 + 0.2)).toBe(30);
  });
});

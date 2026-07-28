import { describe, expect, it } from 'vitest';
import {
  customerSchema,
  isFrenchMobile,
  isValidFrenchPhone,
  maskPhone,
  normalizePhone,
} from './validation';

describe('normalizePhone', () => {
  it('normalise les formats mobiles courants vers +33', () => {
    expect(normalizePhone('06 12 34 56 78')).toBe('+33612345678');
    expect(normalizePhone('0612345678')).toBe('+33612345678');
    expect(normalizePhone('+33 6 12 34 56 78')).toBe('+33612345678');
    expect(normalizePhone('06.12.34.56.78')).toBe('+33612345678');
    expect(normalizePhone('0033612345678')).toBe('+33612345678');
  });

  it('accepte un numéro fixe valide', () => {
    expect(normalizePhone('01 23 45 67 89')).toBe('+33123456789');
  });

  it('rejette les numéros invalides', () => {
    expect(normalizePhone('06 12')).toBeNull();
    expect(normalizePhone('12345')).toBeNull();
    expect(normalizePhone('+44 20 7946 0958')).toBeNull();
    expect(normalizePhone('00 12 34 56 78')).toBeNull();
  });
});

describe('isValidFrenchPhone / isFrenchMobile', () => {
  it('distingue mobile et fixe', () => {
    expect(isValidFrenchPhone('01 23 45 67 89')).toBe(true);
    expect(isFrenchMobile('01 23 45 67 89')).toBe(false);
    expect(isFrenchMobile('06 12 34 56 78')).toBe(true);
    expect(isFrenchMobile('07 12 34 56 78')).toBe(true);
  });
});

describe('maskPhone', () => {
  it('masque un numéro normalisé', () => {
    expect(maskPhone('+33612345678')).toBe('06 •• •• 56 78');
  });
});

describe('customerSchema', () => {
  it('valide des coordonnées correctes', () => {
    const result = customerSchema.safeParse({
      firstName: 'Rom',
      lastName: 'Buisine',
      email: 'rom@example.com',
      phone: '06 12 34 56 78',
    });
    expect(result.success).toBe(true);
  });

  it('rejette un mobile manquant', () => {
    const result = customerSchema.safeParse({
      firstName: 'Rom',
      lastName: 'Buisine',
      email: 'rom@example.com',
      phone: '01 23 45 67 89',
    });
    expect(result.success).toBe(false);
  });

  it('rejette un e-mail invalide', () => {
    const result = customerSchema.safeParse({
      firstName: 'Rom',
      lastName: 'Buisine',
      email: 'pas-un-email',
      phone: '06 12 34 56 78',
    });
    expect(result.success).toBe(false);
  });
});

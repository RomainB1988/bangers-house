import { describe, expect, it } from 'vitest';
import { classifyZone } from './address';
import type { Address } from '@/types/order';

function addr(postalCode: string): Address {
  return { street: '18 rue des Braises', city: 'Paris', postalCode };
}

describe('classifyZone', () => {
  it('éligible dans Paris intra-muros', () => {
    expect(classifyZone(addr('75011')).status).toBe('eligible');
  });

  it('à corriger en petite couronne', () => {
    expect(classifyZone(addr('92100')).status).toBe('needs-correction');
  });

  it('hors zone au-delà', () => {
    expect(classifyZone(addr('69001')).status).toBe('out-of-zone');
  });

  it('à corriger si code postal manquant', () => {
    expect(classifyZone(addr('')).status).toBe('needs-correction');
  });

  it('force hors zone via le scénario', () => {
    expect(classifyZone(addr('75011'), true).status).toBe('out-of-zone');
  });
});

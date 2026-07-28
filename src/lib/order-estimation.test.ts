import { describe, expect, it } from 'vitest';
import { estimateReadyTime } from './order-estimation';

// 2026-07-28 17:00 UTC = 19h00 à Paris (heure d'été, +2).
const NOW = new Date('2026-07-28T17:00:00.000Z');

describe('estimateReadyTime', () => {
  it('2 produits à emporter, charge normale ≈ 18 min', () => {
    const est = estimateReadyTime({ mode: 'pickup', now: NOW, itemCount: 2, load: 'low' });
    expect(est.durationMinutes).toBe(18);
    expect(est.readyAtLabel).toBe('19h18');
    expect(est.marginMinutes).toBe(5);
  });

  it('5 produits en livraison, forte charge ≈ 42 min', () => {
    const est = estimateReadyTime({ mode: 'delivery', now: NOW, itemCount: 5, load: 'high' });
    expect(est.durationMinutes).toBe(42);
    expect(est.readyAtLabel).toBe('19h42');
  });

  it('sur place, charge normale, petite commande', () => {
    const est = estimateReadyTime({ mode: 'dine-in', now: NOW, itemCount: 1, load: 'low' });
    expect(est.durationMinutes).toBe(18);
  });

  it('commande programmée : heure choisie, marge nulle', () => {
    const slot = new Date('2026-07-28T18:30:00.000Z'); // 20h30 Paris
    const est = estimateReadyTime({
      mode: 'delivery',
      now: NOW,
      itemCount: 3,
      load: 'low',
      scheduledIso: slot.toISOString(),
    });
    expect(est.readyAtLabel).toBe('20h30');
    expect(est.marginMinutes).toBe(0);
    expect(est.durationMinutes).toBe(90);
  });

  it('produit une heure précise et non une plage', () => {
    const est = estimateReadyTime({ mode: 'pickup', now: NOW, itemCount: 3, load: 'low' });
    expect(est.readyAtLabel).toMatch(/^\d{1,2}h\d{2}$/);
    expect(est.readyAtLabel).not.toContain('–');
  });
});

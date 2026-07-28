import { describe, expect, it } from 'vitest';
import { computeTotals, feeForMode, minimumForMode } from './totals';
import type { CartItem } from '@/types/order';
import { getProductById } from '@/data/products';

function makeItem(productId: string, quantity: number, lineTotal: number): CartItem {
  const product = getProductById(productId)!;
  return { lineId: productId, product, quantity, selectedOptions: [], lineTotal };
}

describe('frais et minimum selon le mode', () => {
  it('frais de livraison uniquement en livraison', () => {
    expect(feeForMode('delivery')).toBe(290);
    expect(feeForMode('pickup')).toBe(0);
    expect(feeForMode('dine-in')).toBe(0);
  });

  it('minimum de commande uniquement en livraison', () => {
    expect(minimumForMode('delivery')).toBe(1500);
    expect(minimumForMode('pickup')).toBe(0);
    expect(minimumForMode('dine-in')).toBe(0);
  });
});

describe('computeTotals', () => {
  it('minimum non atteint en livraison', () => {
    const cart = [makeItem('classic-smash', 1, 1250)];
    const totals = computeTotals({ cart, mode: 'delivery' });
    expect(totals.subtotal).toBe(1250);
    expect(totals.minimumMet).toBe(false);
    expect(totals.missingForMinimum).toBe(250);
    // Total inclut les frais même si le minimum n'est pas atteint (l'UI bloque la validation).
    expect(totals.total).toBe(1250 + 290);
  });

  it('minimum atteint en livraison', () => {
    const cart = [makeItem('classic-smash', 1, 1600)];
    const totals = computeTotals({ cart, mode: 'delivery' });
    expect(totals.minimumMet).toBe(true);
    expect(totals.missingForMinimum).toBe(0);
    expect(totals.deliveryFee).toBe(290);
    expect(totals.total).toBe(1890);
  });

  it('pas de frais ni minimum sur place', () => {
    const cart = [makeItem('classic-smash', 1, 990)];
    const totals = computeTotals({ cart, mode: 'dine-in' });
    expect(totals.deliveryFee).toBe(0);
    expect(totals.minimumMet).toBe(true);
    expect(totals.total).toBe(990);
  });

  it('applique une réduction fictive', () => {
    const cart = [makeItem('classic-smash', 2, 2000)];
    const totals = computeTotals({ cart, mode: 'pickup', discount: 500 });
    expect(totals.discount).toBe(500);
    expect(totals.total).toBe(1500);
  });
});

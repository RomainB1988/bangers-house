import { describe, expect, it } from 'vitest';
import {
  buildSelectedOptions,
  computeLineTotal,
  defaultSelection,
  selectionFromCartItem,
  validateSelection,
} from './cart';
import { getProductById } from '@/data/products';
import type { CartItem } from '@/types/order';

const classic = getProductById('classic-smash')!;

describe('validateSelection', () => {
  it('échoue si un groupe obligatoire est vide', () => {
    const selection = { taille: [], cuisson: ['bien-cuit'], sauce: ['burger'] };
    const result = validateSelection(classic, selection);
    expect(result.valid).toBe(false);
    expect(result.errors.taille).toBeDefined();
  });

  it('réussit quand tous les choix obligatoires sont faits', () => {
    const selection = {
      taille: ['simple'],
      cuisson: ['bien-cuit'],
      sauce: ['burger'],
      supplements: ['cheddar'],
    };
    const result = validateSelection(classic, selection);
    expect(result.valid).toBe(true);
  });

  it('la sélection par défaut satisfait les groupes obligatoires', () => {
    const result = validateSelection(classic, defaultSelection(classic));
    expect(result.valid).toBe(true);
  });
});

describe('computeLineTotal', () => {
  it('additionne base, suppléments et quantité', () => {
    const selection = {
      taille: ['double'], // +300
      cuisson: ['a-point'],
      sauce: ['burger'],
      supplements: ['cheddar', 'bacon'], // +100 +150
    };
    const options = buildSelectedOptions(classic, selection);
    // base 990 + 300 + 100 + 150 = 1540, × 2
    expect(computeLineTotal(classic, options, 2)).toBe(3080);
  });
});

describe('selectionFromCartItem', () => {
  it('reconstruit une sélection éditable depuis une ligne de panier', () => {
    const selection = {
      taille: ['double'],
      cuisson: ['bien-cuit'],
      sauce: ['algerienne'],
      supplements: ['bacon'],
    };
    const options = buildSelectedOptions(classic, selection);
    const item: CartItem = {
      lineId: 'l1',
      product: classic,
      quantity: 1,
      selectedOptions: options,
      lineTotal: computeLineTotal(classic, options, 1),
    };
    const rebuilt = selectionFromCartItem(item);
    expect(rebuilt.taille).toEqual(['double']);
    expect(rebuilt.sauce).toEqual(['algerienne']);
    expect(rebuilt.supplements).toEqual(['bacon']);
  });
});

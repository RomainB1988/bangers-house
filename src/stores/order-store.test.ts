import { beforeEach, describe, expect, it } from 'vitest';
import { useOrderStore } from './order-store';
import { getProductById } from '@/data/products';
import { buildSelectedOptions } from '@/lib/cart';
import type { Address } from '@/types/order';

const classic = getProductById('classic-smash')!;
const fries = getProductById('frites-maison')!;

function reset() {
  useOrderStore.getState().resetDemo();
  useOrderStore.setState({ scenario: 'open-low', verifiedPhone: null });
}

beforeEach(() => {
  reset();
});

describe('panier', () => {
  it('ajoute un article avec total calculé', () => {
    const options = buildSelectedOptions(classic, {
      taille: ['double'],
      cuisson: ['bien-cuit'],
      sauce: ['burger'],
      supplements: ['cheddar'],
    });
    useOrderStore.getState().addItem(classic, options, 1);
    const { cart } = useOrderStore.getState();
    expect(cart).toHaveLength(1);
    // 990 + 300 (double) + 100 (cheddar) = 1390
    expect(cart[0]!.lineTotal).toBe(1390);
  });

  it('modifie une ligne sans la recréer (lineId stable)', () => {
    useOrderStore.getState().addItem(fries, [], 1);
    const lineId = useOrderStore.getState().cart[0]!.lineId;
    useOrderStore.getState().updateItem(lineId, [], 3);
    const { cart } = useOrderStore.getState();
    expect(cart).toHaveLength(1);
    expect(cart[0]!.lineId).toBe(lineId);
    expect(cart[0]!.quantity).toBe(3);
    expect(cart[0]!.lineTotal).toBe(fries.price * 3);
  });

  it('met à zéro une quantité supprime la ligne', () => {
    useOrderStore.getState().addItem(fries, [], 1);
    const lineId = useOrderStore.getState().cart[0]!.lineId;
    useOrderStore.getState().setItemQuantity(lineId, 0);
    expect(useOrderStore.getState().cart).toHaveLength(0);
  });
});

describe('adresse et zone', () => {
  const address: Address = { street: '18 rue des Braises', city: 'Paris', postalCode: '75011' };

  it('classe une adresse parisienne comme éligible', () => {
    useOrderStore.getState().setMode('delivery');
    useOrderStore.getState().setAddress(address);
    expect(useOrderStore.getState().addressZone).toBe('eligible');
  });

  it('re-classe l’adresse selon le scénario hors zone', () => {
    useOrderStore.getState().setAddress(address);
    useOrderStore.getState().setScenario('out-of-zone');
    expect(useOrderStore.getState().addressZone).toBe('out-of-zone');
  });
});

describe('vérification du téléphone', () => {
  it('normalise le numéro et le marque non vérifié', () => {
    useOrderStore.getState().setCustomer({
      firstName: 'Rom',
      lastName: 'B',
      email: 'r@ex.com',
      phone: '06 12 34 56 78',
    });
    const c = useOrderStore.getState().customer!;
    expect(c.phone).toBe('+33612345678');
    expect(c.phoneVerified).toBe(false);
  });

  it('reste vérifié tant que le numéro ne change pas, se réinitialise sinon', () => {
    const store = useOrderStore.getState();
    store.setCustomer({ firstName: 'Rom', lastName: 'B', email: 'r@ex.com', phone: '0612345678' });
    store.markPhoneVerified();
    expect(useOrderStore.getState().customer!.phoneVerified).toBe(true);

    // Même numéro (autre format) : reste vérifié.
    useOrderStore.getState().setCustomer({
      firstName: 'Rom',
      lastName: 'B',
      email: 'r@ex.com',
      phone: '+33 6 12 34 56 78',
    });
    expect(useOrderStore.getState().customer!.phoneVerified).toBe(true);

    // Numéro différent : vérification perdue.
    useOrderStore.getState().setCustomer({
      firstName: 'Rom',
      lastName: 'B',
      email: 'r@ex.com',
      phone: '0700000000',
    });
    expect(useOrderStore.getState().customer!.phoneVerified).toBe(false);
  });
});

describe('réinitialisation', () => {
  it('vide la commande mais conserve le scénario', () => {
    const store = useOrderStore.getState();
    store.setScenario('open-high');
    store.setMode('pickup');
    store.addItem(fries, [], 2);
    store.setCustomer({ firstName: 'A', lastName: 'B', email: 'a@b.com', phone: '0612345678' });

    useOrderStore.getState().resetDemo();
    const s = useOrderStore.getState();
    expect(s.cart).toHaveLength(0);
    expect(s.mode).toBeNull();
    expect(s.customer).toBeNull();
    expect(s.scenario).toBe('open-high');
  });
});

describe('persistance locale', () => {
  it('écrit le panier dans localStorage', () => {
    useOrderStore.getState().setMode('pickup');
    useOrderStore.getState().addItem(fries, [], 1);
    const raw = window.localStorage.getItem('bangers-house-order');
    expect(raw).toBeTruthy();
    const parsed = JSON.parse(raw!);
    expect(parsed.state.cart).toHaveLength(1);
    expect(parsed.state.mode).toBe('pickup');
  });
});

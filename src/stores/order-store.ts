import { create } from 'zustand';
import { persist, createJSONStorage, type StateStorage } from 'zustand/middleware';
import type {
  Address,
  AddressZoneStatus,
  CartItem,
  Customer,
  OrderEstimation,
  OrderMode,
  PaymentMethod,
  PaymentOutcome,
  ScheduleState,
  ScheduleType,
  SelectedOption,
} from '@/types/order';
import type { Product } from '@/types/product';
import { computeLineTotal, countItems, nextLineId } from '@/lib/cart';
import { classifyZone } from '@/lib/address';
import { normalizePhone } from '@/lib/validation';
import { DEFAULT_SCENARIO, getScenario, type ScenarioId } from '@/lib/scenarios';

export interface PlacedOrder {
  number: string;
  placedAtIso: string;
  estimation: OrderEstimation;
  mode: OrderMode;
}

export interface PaymentState {
  method: PaymentMethod | null;
  outcome: PaymentOutcome;
  attempts: number;
}

export interface OrderState {
  scenario: ScenarioId;

  mode: OrderMode | null;
  address: Address | null;
  addressZone: AddressZoneStatus | null;
  addressZoneMessage: string | null;
  tableNumber: number | null;
  schedule: ScheduleState;

  cart: CartItem[];

  customer: Customer | null;
  verifiedPhone: string | null;

  payment: PaymentState;
  order: PlacedOrder | null;

  // actions
  setScenario: (scenario: ScenarioId) => void;
  setMode: (mode: OrderMode) => void;
  setAddress: (address: Address) => void;
  clearAddress: () => void;
  setTable: (table: number) => void;
  setSchedule: (schedule: ScheduleState) => void;

  addItem: (
    product: Product,
    selectedOptions: SelectedOption[],
    quantity: number,
    specialInstructions?: string,
  ) => void;
  updateItem: (
    lineId: string,
    selectedOptions: SelectedOption[],
    quantity: number,
    specialInstructions?: string,
  ) => void;
  setItemQuantity: (lineId: string, quantity: number) => void;
  removeItem: (lineId: string) => void;
  clearCart: () => void;

  setCustomer: (customer: Omit<Customer, 'phoneVerified'>) => void;
  markPhoneVerified: () => void;

  setPaymentMethod: (method: PaymentMethod) => void;
  setPaymentOutcome: (outcome: PaymentOutcome) => void;
  registerPaymentAttempt: () => number;

  placeOrder: (estimation: OrderEstimation) => void;
  resetDemo: () => void;
}

function makeOrderNumber(): string {
  const n = Math.floor(100000 + Math.random() * 900000);
  return `BH-${n}`;
}

// Stockage neutre côté serveur (pas de window). Côté client, on cible
// explicitement window.localStorage plutôt que le global `localStorage`.
const noopStorage: StateStorage = {
  getItem: () => null,
  setItem: () => {},
  removeItem: () => {},
};

function getClientStorage(): StateStorage {
  if (typeof window !== 'undefined' && window.localStorage) {
    return window.localStorage;
  }
  return noopStorage;
}

const initialState = {
  mode: null as OrderMode | null,
  address: null as Address | null,
  addressZone: null as AddressZoneStatus | null,
  addressZoneMessage: null as string | null,
  tableNumber: null as number | null,
  schedule: { type: 'asap' as ScheduleType } as ScheduleState,
  cart: [] as CartItem[],
  customer: null as Customer | null,
  verifiedPhone: null as string | null,
  payment: { method: null, outcome: 'idle', attempts: 0 } as PaymentState,
  order: null as PlacedOrder | null,
};

export const useOrderStore = create<OrderState>()(
  persist(
    (set, get) => ({
      scenario: DEFAULT_SCENARIO,
      ...initialState,

      setScenario: (scenario) => {
        set({ scenario });
        // Re-classifie l'adresse existante selon le nouveau scénario.
        const { address } = get();
        if (address) {
          const zone = classifyZone(address, getScenario(scenario).forceOutOfZone);
          set({ addressZone: zone.status, addressZoneMessage: zone.message });
        }
      },

      setMode: (mode) => set({ mode }),

      setAddress: (address) => {
        const forceOutOfZone = getScenario(get().scenario).forceOutOfZone;
        const zone = classifyZone(address, forceOutOfZone);
        set({ address, addressZone: zone.status, addressZoneMessage: zone.message });
      },

      clearAddress: () =>
        set({ address: null, addressZone: null, addressZoneMessage: null }),

      setTable: (tableNumber) => set({ tableNumber }),

      setSchedule: (schedule) => set({ schedule }),

      addItem: (product, selectedOptions, quantity, specialInstructions) => {
        const item: CartItem = {
          lineId: nextLineId(),
          product,
          quantity,
          selectedOptions,
          specialInstructions,
          lineTotal: computeLineTotal(product, selectedOptions, quantity),
        };
        set({ cart: [...get().cart, item] });
      },

      updateItem: (lineId, selectedOptions, quantity, specialInstructions) => {
        set({
          cart: get().cart.map((item) =>
            item.lineId === lineId
              ? {
                  ...item,
                  selectedOptions,
                  quantity,
                  specialInstructions,
                  lineTotal: computeLineTotal(item.product, selectedOptions, quantity),
                }
              : item,
          ),
        });
      },

      setItemQuantity: (lineId, quantity) => {
        if (quantity <= 0) {
          set({ cart: get().cart.filter((item) => item.lineId !== lineId) });
          return;
        }
        set({
          cart: get().cart.map((item) =>
            item.lineId === lineId
              ? {
                  ...item,
                  quantity,
                  lineTotal: computeLineTotal(item.product, item.selectedOptions, quantity),
                }
              : item,
          ),
        });
      },

      removeItem: (lineId) =>
        set({ cart: get().cart.filter((item) => item.lineId !== lineId) }),

      clearCart: () => set({ cart: [] }),

      setCustomer: (customer) => {
        const normalized = normalizePhone(customer.phone) ?? customer.phone;
        const stillVerified = get().verifiedPhone === normalized;
        set({
          customer: {
            ...customer,
            phone: normalized,
            phoneVerified: stillVerified,
          },
        });
      },

      markPhoneVerified: () => {
        const { customer } = get();
        if (!customer) return;
        set({
          customer: { ...customer, phoneVerified: true },
          verifiedPhone: customer.phone,
        });
      },

      setPaymentMethod: (method) =>
        set({ payment: { ...get().payment, method, outcome: 'idle' } }),

      setPaymentOutcome: (outcome) => set({ payment: { ...get().payment, outcome } }),

      registerPaymentAttempt: () => {
        const attempts = get().payment.attempts + 1;
        set({ payment: { ...get().payment, attempts, outcome: 'processing' } });
        return attempts;
      },

      placeOrder: (estimation) => {
        const { mode } = get();
        if (!mode) return;
        set({
          order: {
            number: makeOrderNumber(),
            placedAtIso: new Date().toISOString(),
            estimation,
            mode,
          },
        });
      },

      resetDemo: () => {
        const { scenario } = get();
        set({ ...initialState, scenario });
      },
    }),
    {
      name: 'bangers-house-order',
      version: 1,
      storage: createJSONStorage(getClientStorage),
      partialize: (state) => ({
        scenario: state.scenario,
        mode: state.mode,
        address: state.address,
        addressZone: state.addressZone,
        addressZoneMessage: state.addressZoneMessage,
        tableNumber: state.tableNumber,
        schedule: state.schedule,
        cart: state.cart,
        customer: state.customer,
        verifiedPhone: state.verifiedPhone,
        payment: { method: state.payment.method, outcome: 'idle', attempts: 0 },
        order: state.order,
      }),
    },
  ),
);

// --- Sélecteurs dérivés ---------------------------------------------------

export function selectItemCount(state: OrderState): number {
  return countItems(state.cart);
}

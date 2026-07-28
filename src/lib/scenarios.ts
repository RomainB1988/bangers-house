import type { RestaurantLoad } from '@/types/order';

export type ScenarioId =
  | 'open-low'
  | 'open-high'
  | 'closed'
  | 'out-of-zone'
  | 'payment-declined'
  | 'scheduled';

export interface ScenarioConfig {
  id: ScenarioId;
  label: string;
  description: string;
  load: RestaurantLoad;
  /** Force le restaurant comme fermé quelle que soit l'heure. */
  forceClosed: boolean;
  /** Force toute adresse comme hors zone de livraison. */
  forceOutOfZone: boolean;
  /** Le premier paiement simulé est systématiquement refusé. */
  forcePaymentDeclined: boolean;
  /** Suggère une commande programmée par défaut. */
  suggestScheduled: boolean;
}

export const SCENARIOS: Record<ScenarioId, ScenarioConfig> = {
  'open-low': {
    id: 'open-low',
    label: 'Ouvert · faible charge',
    description: 'Fonctionnement nominal, estimations rapides.',
    load: 'low',
    forceClosed: false,
    forceOutOfZone: false,
    forcePaymentDeclined: false,
    suggestScheduled: false,
  },
  'open-high': {
    id: 'open-high',
    label: 'Ouvert · forte charge',
    description: 'Délais rallongés, premiers créneaux programmés pleins.',
    load: 'high',
    forceClosed: false,
    forceOutOfZone: false,
    forcePaymentDeclined: false,
    suggestScheduled: false,
  },
  closed: {
    id: 'closed',
    label: 'Restaurant fermé',
    description: 'Commande immédiate indisponible, programmation requise.',
    load: 'low',
    forceClosed: true,
    forceOutOfZone: false,
    forcePaymentDeclined: false,
    suggestScheduled: true,
  },
  'out-of-zone': {
    id: 'out-of-zone',
    label: 'Adresse hors zone',
    description: 'Toute adresse de livraison est refusée.',
    load: 'low',
    forceClosed: false,
    forceOutOfZone: true,
    forcePaymentDeclined: false,
    suggestScheduled: false,
  },
  'payment-declined': {
    id: 'payment-declined',
    label: 'Paiement refusé',
    description: 'Le premier paiement simulé échoue, le second réussit.',
    load: 'low',
    forceClosed: false,
    forceOutOfZone: false,
    forcePaymentDeclined: true,
    suggestScheduled: false,
  },
  scheduled: {
    id: 'scheduled',
    label: 'Commande programmée',
    description: 'Parcours orienté vers une commande planifiée.',
    load: 'low',
    forceClosed: false,
    forceOutOfZone: false,
    forcePaymentDeclined: false,
    suggestScheduled: true,
  },
};

export const DEFAULT_SCENARIO: ScenarioId = 'open-low';

export function isScenarioId(value: string | null | undefined): value is ScenarioId {
  return !!value && value in SCENARIOS;
}

export function getScenario(id: ScenarioId): ScenarioConfig {
  return SCENARIOS[id];
}

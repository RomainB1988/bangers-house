import type { Address, AddressZoneStatus } from '@/types/order';

export interface ZoneResult {
  status: AddressZoneStatus;
  message: string;
}

/**
 * Simule la vérification de zone de livraison à partir du code postal.
 * - Paris intra-muros (75xxx) : éligible.
 * - Petite couronne (92/93/94) : à corriger (préciser l'adresse).
 * - Autres : hors zone.
 * Le scénario `forceOutOfZone` force le refus pour la démonstration.
 */
export function classifyZone(address: Address, forceOutOfZone = false): ZoneResult {
  if (forceOutOfZone) {
    return {
      status: 'out-of-zone',
      message: 'Cette adresse est en dehors de notre zone de livraison.',
    };
  }

  const postal = (address.postalCode ?? '').trim();

  if (/^75\d{3}$/.test(postal)) {
    return { status: 'eligible', message: 'Adresse éligible à la livraison.' };
  }

  if (/^9[234]\d{3}$/.test(postal)) {
    return {
      status: 'needs-correction',
      message: 'Adresse en limite de zone : vérifiez le code postal et le numéro de rue.',
    };
  }

  if (/^\d{5}$/.test(postal)) {
    return {
      status: 'out-of-zone',
      message: 'Cette adresse est en dehors de notre zone de livraison.',
    };
  }

  return {
    status: 'needs-correction',
    message: 'Code postal manquant ou invalide : complétez votre adresse.',
  };
}

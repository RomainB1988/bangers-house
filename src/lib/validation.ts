import { z } from 'zod';

/**
 * Normalise un numéro français vers le format canonique « +33XXXXXXXXX ».
 * Accepte : « 06 12 34 56 78 », « 0612345678 », « +33 6 12 34 56 78 »,
 * ainsi que les séparateurs points/tirets.
 * Renvoie null si le numéro n'est pas un numéro français valide.
 */
export function normalizePhone(input: string): string | null {
  const cleaned = input.replace(/[\s.\-()]/g, '');

  let national: string | null = null;
  if (/^\+33[1-9]\d{8}$/.test(cleaned)) {
    national = '0' + cleaned.slice(3);
  } else if (/^0033[1-9]\d{8}$/.test(cleaned)) {
    national = '0' + cleaned.slice(4);
  } else if (/^0[1-9]\d{8}$/.test(cleaned)) {
    national = cleaned;
  }

  if (!national) return null;
  return '+33' + national.slice(1);
}

/** Vrai si le numéro (quelle que soit sa forme d'entrée) est un numéro français valide. */
export function isValidFrenchPhone(input: string): boolean {
  return normalizePhone(input) !== null;
}

/** Vrai si le numéro normalisé est un mobile (06/07), requis pour la vérification SMS. */
export function isFrenchMobile(input: string): boolean {
  const normalized = normalizePhone(input);
  if (!normalized) return false;
  return normalized.startsWith('+336') || normalized.startsWith('+337');
}

/** Masque un numéro normalisé pour l'écran OTP : « 06 •• •• 56 78 ». */
export function maskPhone(normalized: string): string {
  // normalized : +33 6 12 34 56 78 -> national 0612345678
  if (!/^\+33[1-9]\d{8}$/.test(normalized)) return normalized;
  const national = '0' + normalized.slice(3); // 0612345678
  const a = national.slice(0, 2); // 06
  const d = national.slice(6, 8); // 56
  const e = national.slice(8, 10); // 78
  return `${a} •• •• ${d} ${e}`;
}

// --- Schémas Zod ----------------------------------------------------------

export const customerSchema = z.object({
  firstName: z
    .string()
    .trim()
    .min(2, 'Le prénom doit contenir au moins 2 caractères.'),
  lastName: z.string().trim().min(2, 'Le nom doit contenir au moins 2 caractères.'),
  email: z.string().trim().email('Adresse e-mail invalide.'),
  phone: z
    .string()
    .trim()
    .min(1, 'Le numéro de téléphone est requis.')
    .refine(isValidFrenchPhone, 'Numéro de téléphone français invalide.')
    .refine(isFrenchMobile, 'Un numéro mobile (06 ou 07) est requis pour la vérification.'),
});

export type CustomerFormValues = z.infer<typeof customerSchema>;

export const addressSchema = z.object({
  street: z.string().trim().min(5, 'Adresse trop courte.'),
  postalCode: z
    .string()
    .trim()
    .regex(/^\d{5}$/, 'Code postal invalide (5 chiffres).'),
  city: z.string().trim().min(2, 'Ville requise.'),
  complement: z.string().trim().optional(),
  floor: z.string().trim().optional(),
  building: z.string().trim().optional(),
  accessCode: z.string().trim().optional(),
  courierInstructions: z.string().trim().max(280, 'Instructions trop longues.').optional(),
});

export type AddressFormValues = z.infer<typeof addressSchema>;

/**
 * Toute l'arithmétique monétaire se fait en centimes (entiers) pour éviter les
 * erreurs de virgule flottante. Le formatage en euros n'intervient qu'à l'affichage.
 */

const eurosFormatter = new Intl.NumberFormat('fr-FR', {
  style: 'currency',
  currency: 'EUR',
});

/** Formate un montant en centimes vers une chaîne « 19,90 € ». */
export function formatEuros(cents: number): string {
  return eurosFormatter.format(cents / 100);
}

/** Convertit des euros (nombre) en centimes entiers. */
export function toCents(euros: number): number {
  return Math.round(euros * 100);
}

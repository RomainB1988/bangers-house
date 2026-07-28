import type { Product } from '@/types/product';
import type { CartItem, SelectedOption } from '@/types/order';

/** Sélection d'options d'une fiche produit : optionIds par groupe. */
export type OptionSelection = Record<string, string[]>;

/** Construit les options sélectionnées (figées) à partir d'une sélection brute. */
export function buildSelectedOptions(
  product: Product,
  selection: OptionSelection,
): SelectedOption[] {
  const result: SelectedOption[] = [];
  for (const group of product.optionGroups) {
    const chosen = selection[group.id] ?? [];
    for (const optionId of chosen) {
      const option = group.options.find((o) => o.id === optionId);
      if (!option) continue;
      result.push({
        groupId: group.id,
        groupLabel: group.label,
        optionId: option.id,
        optionLabel: option.label,
        priceDelta: option.priceDelta,
      });
    }
  }
  return result;
}

/** Total d'une ligne (base + suppléments) × quantité, en centimes. */
export function computeLineTotal(
  product: Product,
  selectedOptions: SelectedOption[],
  quantity: number,
): number {
  const extras = selectedOptions.reduce((sum, o) => sum + o.priceDelta, 0);
  return (product.price + extras) * quantity;
}

export interface SelectionValidation {
  valid: boolean;
  /** Message d'erreur par groupe non satisfait. */
  errors: Record<string, string>;
}

/**
 * Valide qu'une sélection respecte les contraintes des groupes obligatoires.
 * Empêche l'ajout au panier tant qu'un choix obligatoire manque.
 */
export function validateSelection(
  product: Product,
  selection: OptionSelection,
): SelectionValidation {
  const errors: Record<string, string> = {};

  for (const group of product.optionGroups) {
    const chosen = selection[group.id] ?? [];
    const min = group.required ? Math.max(group.min, 1) : group.min;

    if (chosen.length < min) {
      errors[group.id] =
        group.type === 'single'
          ? 'Ce choix est obligatoire.'
          : `Choisissez au moins ${min} option${min > 1 ? 's' : ''}.`;
    } else if (chosen.length > group.max) {
      errors[group.id] = `Maximum ${group.max} option${group.max > 1 ? 's' : ''}.`;
    }
  }

  return { valid: Object.keys(errors).length === 0, errors };
}

/** Sélection par défaut : pré-sélectionne la 1re option de chaque groupe à choix unique obligatoire. */
export function defaultSelection(product: Product): OptionSelection {
  const selection: OptionSelection = {};
  for (const group of product.optionGroups) {
    if (group.type === 'single' && group.required && group.options[0]) {
      selection[group.id] = [group.options[0].id];
    } else {
      selection[group.id] = [];
    }
  }
  return selection;
}

let lineCounter = 0;
/** Identifiant de ligne unique et stable au sein d'une session. */
export function nextLineId(): string {
  lineCounter += 1;
  return `line-${Date.now().toString(36)}-${lineCounter}`;
}

/** Nombre total d'articles (somme des quantités). */
export function countItems(cart: CartItem[]): number {
  return cart.reduce((sum, item) => sum + item.quantity, 0);
}

/** Reconstruit une sélection éditable à partir d'une ligne de panier existante. */
export function selectionFromCartItem(item: CartItem): OptionSelection {
  const selection: OptionSelection = {};
  for (const group of item.product.optionGroups) {
    selection[group.id] = item.selectedOptions
      .filter((o) => o.groupId === group.id)
      .map((o) => o.optionId);
  }
  return selection;
}

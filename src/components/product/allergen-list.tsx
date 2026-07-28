import type { Allergen } from '@/types/product';
import { ALLERGEN_LABELS } from '@/data/products';

export function AllergenList({ allergens }: { allergens: Allergen[] }) {
  if (allergens.length === 0) {
    return (
      <p className="text-xs text-muted-foreground">Aucun allergène majeur déclaré.</p>
    );
  }
  return (
    <div>
      <p className="mb-1.5 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
        Allergènes
      </p>
      <ul className="flex flex-wrap gap-1.5">
        {allergens.map((a) => (
          <li
            key={a}
            className="rounded-md bg-secondary px-2 py-0.5 text-xs text-secondary-foreground"
          >
            {ALLERGEN_LABELS[a] ?? a}
          </li>
        ))}
      </ul>
    </div>
  );
}

'use client';

import { useMemo, useState } from 'react';
import { AlertCircle } from 'lucide-react';
import type { Product } from '@/types/product';
import { Modal } from '@/components/ui/modal';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { QuantityStepper } from '@/components/ui/quantity-stepper';
import { ProductImage } from '@/components/ui/product-image';
import { OptionGroupField } from './option-group';
import { AllergenList } from './allergen-list';
import {
  buildSelectedOptions,
  computeLineTotal,
  defaultSelection,
  validateSelection,
  type OptionSelection,
} from '@/lib/cart';
import { formatEuros } from '@/lib/currency';
import { useOrderStore } from '@/stores/order-store';

export interface ProductSheetProps {
  product: Product;
  open: boolean;
  onClose: () => void;
  /** En mode édition : la ligne de panier à mettre à jour. */
  editLineId?: string;
  initialSelection?: OptionSelection;
  initialQuantity?: number;
  initialInstructions?: string;
}

export function ProductSheet({
  product,
  open,
  onClose,
  editLineId,
  initialSelection,
  initialQuantity,
  initialInstructions,
}: ProductSheetProps) {
  const addItem = useOrderStore((s) => s.addItem);
  const updateItem = useOrderStore((s) => s.updateItem);

  const [selection, setSelection] = useState<OptionSelection>(
    () => initialSelection ?? defaultSelection(product),
  );
  const [quantity, setQuantity] = useState(initialQuantity ?? 1);
  const [instructions, setInstructions] = useState(initialInstructions ?? '');
  const [showErrors, setShowErrors] = useState(false);

  const validation = useMemo(() => validateSelection(product, selection), [product, selection]);
  const selectedOptions = useMemo(
    () => buildSelectedOptions(product, selection),
    [product, selection],
  );
  const total = useMemo(
    () => computeLineTotal(product, selectedOptions, quantity),
    [product, selectedOptions, quantity],
  );

  function toggle(groupId: string, optionId: string) {
    const group = product.optionGroups.find((g) => g.id === groupId);
    if (!group) return;
    setSelection((prev) => {
      const current = prev[groupId] ?? [];
      if (group.type === 'single') {
        return { ...prev, [groupId]: [optionId] };
      }
      // multiple
      if (current.includes(optionId)) {
        return { ...prev, [groupId]: current.filter((id) => id !== optionId) };
      }
      if (current.length >= group.max) return prev;
      return { ...prev, [groupId]: [...current, optionId] };
    });
  }

  function handleConfirm() {
    if (!validation.valid) {
      setShowErrors(true);
      // Amène le focus sur le premier groupe en erreur.
      const firstError = Object.keys(validation.errors)[0];
      if (firstError) {
        document.getElementById(`${firstError}-error`)?.scrollIntoView({ block: 'center' });
      }
      return;
    }
    if (editLineId) {
      updateItem(editLineId, selectedOptions, quantity, instructions || undefined);
    } else {
      addItem(product, selectedOptions, quantity, instructions || undefined);
    }
    onClose();
  }

  const footer = (
    <div className="flex items-center gap-3">
      <QuantityStepper value={quantity} onChange={setQuantity} />
      <Button onClick={handleConfirm} className="flex-1" size="lg" disabled={!product.available}>
        {editLineId ? 'Mettre à jour' : 'Ajouter'} · {formatEuros(total)}
      </Button>
    </div>
  );

  return (
    <Modal open={open} onClose={onClose} title={product.name} footer={footer}>
      <div className="flex flex-col gap-5">
        <ProductImage product={product} className="aspect-[16/9] w-full" />

        <div>
          <div className="flex items-start justify-between gap-3">
            <p className="text-sm text-muted-foreground">{product.description}</p>
            <span className="shrink-0 font-display text-lg font-bold">
              {formatEuros(product.price)}
            </span>
          </div>
          {!product.available && (
            <Badge variant="destructive" className="mt-2">
              Actuellement indisponible
            </Badge>
          )}
        </div>

        <AllergenList allergens={product.allergens} />

        {product.optionGroups.map((group) => (
          <OptionGroupField
            key={group.id}
            group={group}
            selected={selection[group.id] ?? []}
            onToggle={(optionId) => toggle(group.id, optionId)}
            error={showErrors ? validation.errors[group.id] : undefined}
          />
        ))}

        <div>
          <Label htmlFor="instructions">Instructions spéciales</Label>
          <Textarea
            id="instructions"
            className="mt-1.5"
            placeholder="Sans oignon, cuisson bien cuite…"
            value={instructions}
            maxLength={200}
            onChange={(e) => setInstructions(e.target.value)}
          />
        </div>

        {showErrors && !validation.valid && (
          <p className="flex items-center gap-2 text-sm font-medium text-destructive" role="alert">
            <AlertCircle className="h-4 w-4" aria-hidden="true" />
            Complétez les choix obligatoires pour ajouter au panier.
          </p>
        )}
      </div>
    </Modal>
  );
}

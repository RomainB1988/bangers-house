'use client';

import { Check } from 'lucide-react';
import type { ProductOptionGroup } from '@/types/product';
import { Badge } from '@/components/ui/badge';
import { FieldError } from '@/components/ui/misc';
import { formatEuros } from '@/lib/currency';
import { cn } from '@/lib/utils';

export function OptionGroupField({
  group,
  selected,
  onToggle,
  error,
}: {
  group: ProductOptionGroup;
  selected: string[];
  onToggle: (optionId: string) => void;
  error?: string;
}) {
  const errorId = `${group.id}-error`;
  return (
    <fieldset aria-describedby={error ? errorId : undefined}>
      <legend className="mb-2 flex w-full items-center justify-between gap-2">
        <span className="font-semibold">{group.label}</span>
        {group.required ? (
          <Badge variant="neutral">Obligatoire</Badge>
        ) : (
          <span className="text-xs text-muted-foreground">Facultatif</span>
        )}
      </legend>

      <div className="flex flex-col gap-2">
        {group.options.map((option) => {
          const isSelected = selected.includes(option.id);
          return (
            <button
              key={option.id}
              type="button"
              role={group.type === 'single' ? 'radio' : 'checkbox'}
              aria-checked={isSelected}
              onClick={() => onToggle(option.id)}
              className={cn(
                'flex items-center justify-between gap-3 rounded-xl border-2 px-3.5 py-3 text-left text-sm transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                isSelected ? 'border-primary bg-primary/5' : 'border-border hover:border-primary/40',
              )}
            >
              <span className="flex items-center gap-2.5">
                <span
                  className={cn(
                    'flex h-5 w-5 items-center justify-center border-2 transition-colors',
                    group.type === 'single' ? 'rounded-full' : 'rounded-md',
                    isSelected ? 'border-primary bg-primary text-primary-foreground' : 'border-border',
                  )}
                  aria-hidden="true"
                >
                  {isSelected && <Check className="h-3.5 w-3.5" />}
                </span>
                <span className="font-medium">{option.label}</span>
              </span>
              {option.priceDelta > 0 && (
                <span className="text-muted-foreground">+ {formatEuros(option.priceDelta)}</span>
              )}
            </button>
          );
        })}
      </div>

      <FieldError id={errorId}>{error}</FieldError>
    </fieldset>
  );
}

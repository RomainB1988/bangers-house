'use client';

import { useEffect, useRef } from 'react';
import type { ProductCategory } from '@/types/product';
import { cn } from '@/lib/utils';

export function CategoryNav({
  categories,
  activeId,
  onSelect,
}: {
  categories: ProductCategory[];
  activeId: string;
  onSelect: (id: string) => void;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const activeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    activeRef.current?.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' });
  }, [activeId]);

  return (
    <div
      ref={containerRef}
      className="flex gap-2 overflow-x-auto no-scrollbar"
      role="tablist"
      aria-label="Catégories du menu"
    >
      {categories.map((category) => {
        const active = category.id === activeId;
        return (
          <button
            key={category.id}
            ref={active ? activeRef : undefined}
            role="tab"
            aria-selected={active}
            type="button"
            onClick={() => onSelect(category.id)}
            className={cn(
              'shrink-0 whitespace-nowrap rounded-full border px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
              active
                ? 'border-primary bg-primary text-primary-foreground'
                : 'border-border bg-card hover:bg-accent',
            )}
          >
            {category.label}
          </button>
        );
      })}
    </div>
  );
}

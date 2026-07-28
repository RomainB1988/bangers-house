import * as React from 'react';
import { cn } from '@/lib/utils';
import type { Product } from '@/types/product';

/** Renvoie les initiales d'un nom de produit (2 lettres max). */
function initials(name: string): string {
  const words = name.split(/\s+/).filter(Boolean);
  if (words.length === 0) return '••';
  if (words.length === 1) return words[0]!.slice(0, 2).toUpperCase();
  return (words[0]![0]! + words[1]![0]!).toUpperCase();
}

/**
 * Placeholder d'image 100% local (aucune requête réseau) : dégradé dérivé de la
 * teinte du produit + initiales. Élégant et cohérent sur tout le catalogue.
 */
export function ProductImage({
  product,
  className,
  rounded = 'rounded-2xl',
}: {
  product: Product;
  className?: string;
  rounded?: string;
}) {
  const hue = product.accent;
  const style: React.CSSProperties = {
    background: `radial-gradient(120% 120% at 20% 0%, hsl(${hue} / 0.95), hsl(${hue} / 0.55) 55%, hsl(${hue} / 0.85))`,
  };
  return (
    <div
      className={cn(
        'relative flex items-center justify-center overflow-hidden text-white',
        rounded,
        className,
      )}
      style={style}
      role="img"
      aria-label={`Illustration de ${product.name}`}
    >
      <span
        aria-hidden="true"
        className="font-display text-2xl font-bold tracking-tight opacity-90 drop-shadow-sm"
      >
        {initials(product.name)}
      </span>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(255,255,255,0.25),transparent_45%)]"
      />
    </div>
  );
}

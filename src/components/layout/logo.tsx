import { Flame } from 'lucide-react';
import { cn } from '@/lib/utils';
import { RESTAURANT } from '@/data/restaurant';

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn('inline-flex items-center gap-2', className)}>
      <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-soft">
        <Flame className="h-5 w-5" aria-hidden="true" />
      </span>
      <span className="font-display text-lg font-bold tracking-tight">{RESTAURANT.name}</span>
    </span>
  );
}

import type { LucideIcon } from 'lucide-react';
import { Pencil } from 'lucide-react';

/** Section de récapitulatif avec un bouton « Modifier » toujours accessible. */
export function SummarySection({
  icon: Icon,
  title,
  onEdit,
  editLabel = 'Modifier',
  children,
}: {
  icon: LucideIcon;
  title: string;
  onEdit?: () => void;
  editLabel?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="border-b border-border py-4 last:border-b-0">
      <div className="mb-1.5 flex items-center justify-between gap-3">
        <h2 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-muted-foreground">
          <Icon className="h-4 w-4" aria-hidden="true" />
          {title}
        </h2>
        {onEdit && (
          <button
            type="button"
            onClick={onEdit}
            className="flex items-center gap-1 rounded-lg px-2 py-1 text-sm font-semibold text-primary transition-colors hover:bg-primary/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
            {editLabel}
          </button>
        )}
      </div>
      <div className="text-sm">{children}</div>
    </section>
  );
}

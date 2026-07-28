import { AlertTriangle, CheckCircle2, XCircle } from 'lucide-react';
import type { AddressZoneStatus } from '@/types/order';
import { cn } from '@/lib/utils';

const CONFIG: Record<
  AddressZoneStatus,
  { icon: typeof CheckCircle2; className: string; title: string }
> = {
  eligible: {
    icon: CheckCircle2,
    className: 'border-success/30 bg-success/10 text-success',
    title: 'Adresse éligible',
  },
  'needs-correction': {
    icon: AlertTriangle,
    className: 'border-warning/40 bg-warning/10 text-warning',
    title: 'Adresse à vérifier',
  },
  'out-of-zone': {
    icon: XCircle,
    className: 'border-destructive/30 bg-destructive/10 text-destructive',
    title: 'Hors zone de livraison',
  },
};

export function ZoneStatus({
  status,
  message,
}: {
  status: AddressZoneStatus;
  message: string;
}) {
  const { icon: Icon, className, title } = CONFIG[status];
  return (
    <div
      className={cn('flex items-start gap-2.5 rounded-xl border px-3.5 py-3 text-sm', className)}
      role="status"
    >
      <Icon className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
      <div>
        <p className="font-semibold">{title}</p>
        <p className="text-foreground/70">{message}</p>
      </div>
    </div>
  );
}

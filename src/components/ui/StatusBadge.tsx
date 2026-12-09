import { statusLabels } from '@/lib/constants';
import type { BookingStatus } from '@/lib/types';
import { cn } from '@/lib/utils';

export function StatusBadge({ status }: { status: BookingStatus }) {
  return (
    <span className={cn(
      'inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.1em]',
      status === 'confirmada' && 'bg-success/10 text-success',
      status === 'pendiente' && 'bg-gold/10 text-gold-dark',
      status === 'cancelada' && 'bg-danger/10 text-danger',
    )}>
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {statusLabels[status]}
    </span>
  );
}

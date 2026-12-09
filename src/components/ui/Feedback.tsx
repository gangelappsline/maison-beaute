import { AlertCircle, CheckCircle2, LoaderCircle } from 'lucide-react';
import { cn } from '@/lib/utils';

export function Spinner({ className, label = 'Cargando' }: { className?: string; label?: string }) {
  return (
    <div className={cn('flex items-center justify-center gap-3 py-16 text-sm text-muted', className)} role="status">
      <LoaderCircle className="animate-spin text-gold" size={22} />
      <span>{label}</span>
    </div>
  );
}

export function Alert({ type = 'error', children }: { type?: 'error' | 'success' | 'info'; children: React.ReactNode }) {
  const styles = {
    error: 'border-danger/20 bg-danger/5 text-danger',
    success: 'border-success/20 bg-success/5 text-success',
    info: 'border-gold/25 bg-gold/5 text-gold-dark',
  };
  const Icon = type === 'success' ? CheckCircle2 : AlertCircle;
  return (
    <div className={cn('flex items-start gap-3 rounded-xl border px-4 py-3 text-sm', styles[type])} role="alert">
      <Icon size={18} className="mt-0.5 shrink-0" />
      <div>{children}</div>
    </div>
  );
}

export function EmptyState({ title, description, action }: { title: string; description: string; action?: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-dashed border-ink/15 bg-white/60 px-6 py-16 text-center">
      <h3 className="font-display text-2xl text-ink">{title}</h3>
      <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-muted">{description}</p>
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}

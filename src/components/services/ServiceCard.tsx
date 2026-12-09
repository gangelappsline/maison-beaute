import { ArrowUpRight, Clock3 } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Service } from '@/lib/types';
import { formatCurrency, formatDuration } from '@/lib/utils';

export function ServiceCard({ service, index = 0 }: { service: Service; index?: number }) {
  return (
    <Link to={`/reservas?servicio=${service.id}`} className="group block overflow-hidden rounded-2xl border border-ink/5 bg-white transition-all duration-500 hover:-translate-y-1 hover:shadow-card">
      <div className="relative aspect-[4/3] overflow-hidden bg-cream">
        <img src={service.imagen_url} alt={service.nombre} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
        <span className="absolute left-4 top-4 rounded-full bg-ivory/90 px-3 py-1.5 text-[8px] font-semibold uppercase tracking-[0.16em] text-graphite backdrop-blur-sm">{service.categoria}</span>
        <span className="absolute bottom-4 right-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-ink transition group-hover:bg-gold group-hover:text-white"><ArrowUpRight size={16} /></span>
      </div>
      <div className="p-5 sm:p-6">
        <div className="flex items-start justify-between gap-4">
          <h3 className="font-display text-2xl text-ink">{service.nombre}</h3>
          <span className="mt-1 shrink-0 text-[10px] text-gold/70">0{index + 1}</span>
        </div>
        <p className="mt-2 line-clamp-2 text-xs leading-6 text-muted">{service.descripcion}</p>
        <div className="mt-5 flex items-center justify-between border-t border-ink/[0.08] pt-4">
          <span className="text-sm font-semibold text-ink">{formatCurrency(service.precio)}</span>
          <span className="flex items-center gap-1.5 text-[10px] text-muted"><Clock3 size={13} /> {formatDuration(service.duracion)}</span>
        </div>
      </div>
    </Link>
  );
}

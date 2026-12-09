import { ArrowUpRight, CalendarDays, Clock3, UsersRound } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Course } from '@/lib/types';
import { formatCurrency, formatDate } from '@/lib/utils';

export function CourseCard({ course }: { course: Course }) {
  return (
    <Link to={`/cursos/${course.id}`} className="group flex h-full flex-col overflow-hidden rounded-2xl border border-ink/5 bg-white transition-all duration-500 hover:-translate-y-1 hover:shadow-card">
      <div className="relative aspect-[16/10] overflow-hidden bg-cream">
        <img src={course.imagen_url} alt={course.titulo} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
        <span className="absolute left-4 top-4 rounded-full bg-ivory/90 px-3 py-1.5 text-[8px] font-semibold uppercase tracking-[0.16em] text-graphite backdrop-blur-sm">{course.nivel}</span>
        {course.cupos_disponibles <= 5 && (
          <span className="absolute bottom-4 left-4 rounded-full bg-ink/85 px-3 py-1.5 text-[8px] font-semibold uppercase tracking-[0.14em] text-ivory backdrop-blur-sm">Últimos {course.cupos_disponibles} lugares</span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-start justify-between gap-4">
          <h3 className="font-display text-2xl leading-tight text-ink">{course.titulo}</h3>
          <ArrowUpRight size={18} className="mt-1 shrink-0 text-gold transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </div>
        <p className="mt-3 line-clamp-2 text-xs leading-6 text-muted">{course.descripcion}</p>
        <div className="mt-5 grid grid-cols-2 gap-3 border-y border-ink/[0.08] py-4 text-[10px] text-muted">
          <span className="flex items-center gap-2"><CalendarDays size={14} className="text-gold-dark" /> {formatDate(course.fecha_inicio, { day: 'numeric', month: 'short', year: 'numeric' })}</span>
          <span className="flex items-center gap-2"><Clock3 size={14} className="text-gold-dark" /> {course.duracion}</span>
          <span className="flex items-center gap-2"><UsersRound size={14} className="text-gold-dark" /> {course.cupos_disponibles} cupos</span>
          <span className="flex items-center gap-2 font-semibold text-ink">{formatCurrency(course.precio)} MXN</span>
        </div>
        <span className="mt-5 inline-flex items-center gap-2 text-[9px] font-semibold uppercase tracking-[0.18em] text-gold-dark">Ver temario <ArrowUpRight size={13} /></span>
      </div>
    </Link>
  );
}

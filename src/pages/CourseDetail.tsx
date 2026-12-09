import { ArrowLeft, ArrowUpRight, CalendarDays, Check, Clock3, GraduationCap, MapPin, UsersRound } from 'lucide-react';
import { useCallback } from 'react';
import { Link, useParams } from 'react-router-dom';
import { EnrollmentButton } from '@/components/courses/EnrollmentButton';
import { Container } from '@/components/ui/Container';
import { Alert, EmptyState, Spinner } from '@/components/ui/Feedback';
import { useAsyncData } from '@/hooks/useAsyncData';
import { getCourse } from '@/lib/data';
import type { Course } from '@/lib/types';
import { formatCurrency, formatDate } from '@/lib/utils';

export default function CourseDetail() {
  const { courseId = '' } = useParams();
  const loader = useCallback(() => getCourse(courseId), [courseId]);
  const { data: course, loading, error } = useAsyncData<Course | null>(loader, null);

  if (loading) return <div className="min-h-screen bg-ivory pt-40"><Spinner label="Cargando el curso…" /></div>;
  if (error) return <div className="min-h-screen bg-ivory pt-40"><Container><Alert>{error}</Alert></Container></div>;
  if (!course) return <div className="min-h-screen bg-ivory pt-40"><Container><EmptyState title="Curso no encontrado" description="Es posible que este curso ya no esté disponible." action={<Link className="text-xs font-semibold uppercase tracking-widest text-gold-dark" to="/cursos">Volver a la academia</Link>} /></Container></div>;

  return (
    <>
      <section className="bg-cream/50 pb-16 pt-32 sm:pt-40">
        <Container>
          <Link to="/cursos" className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-muted transition hover:text-gold-dark"><ArrowLeft size={14} /> Academia</Link>
          <div className="mt-8 grid items-center gap-10 lg:grid-cols-[1fr_0.9fr] lg:gap-16">
            <div>
              <div className="flex flex-wrap items-center gap-3 text-[9px] font-semibold uppercase tracking-[0.16em]">
                <span className="rounded-full bg-ink px-3 py-1.5 text-ivory">{course.nivel}</span>
                <span className="text-gold-dark">Academia Maison</span>
              </div>
              <h1 className="mt-6 font-display text-5xl leading-[1.05] text-ink sm:text-6xl">{course.titulo}</h1>
              <p className="mt-6 max-w-xl text-sm leading-7 text-muted sm:text-base">{course.descripcion}</p>
              <div className="mt-8 grid gap-5 border-y border-ink/10 py-6 sm:grid-cols-2">
                <div className="flex items-center gap-3"><CalendarDays size={19} className="text-gold-dark" strokeWidth={1.4} /><div><p className="text-[9px] uppercase tracking-[0.15em] text-muted">Fecha de inicio</p><p className="mt-1 text-xs font-medium text-ink">{formatDate(course.fecha_inicio)}</p></div></div>
                <div className="flex items-center gap-3"><Clock3 size={19} className="text-gold-dark" strokeWidth={1.4} /><div><p className="text-[9px] uppercase tracking-[0.15em] text-muted">Duración</p><p className="mt-1 text-xs font-medium text-ink">{course.duracion}</p></div></div>
                <div className="flex items-center gap-3"><UsersRound size={19} className="text-gold-dark" strokeWidth={1.4} /><div><p className="text-[9px] uppercase tracking-[0.15em] text-muted">Cupos</p><p className="mt-1 text-xs font-medium text-ink">{course.cupos_disponibles} disponibles</p></div></div>
                <div className="flex items-center gap-3"><MapPin size={19} className="text-gold-dark" strokeWidth={1.4} /><div><p className="text-[9px] uppercase tracking-[0.15em] text-muted">Modalidad</p><p className="mt-1 text-xs font-medium text-ink">Presencial · CDMX</p></div></div>
              </div>
            </div>
            <div className="relative">
              <div className="absolute -inset-3 rounded-t-[180px] rounded-b-2xl border border-gold/30" />
              <img src={course.imagen_url} alt={course.titulo} className="relative aspect-[4/3] w-full rounded-t-[170px] rounded-b-2xl object-cover shadow-soft" />
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-ivory py-16 sm:py-24">
        <Container className="grid gap-12 lg:grid-cols-[1fr_360px] lg:gap-16">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-gold-dark">Lo que aprenderás</p>
            <h2 className="mt-3 font-display text-4xl text-ink">Temario del curso</h2>
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {course.temario.map((topic, index) => (
                <div key={topic} className="flex items-start gap-3 rounded-xl border border-ink/[0.08] bg-white p-4">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-cream text-[10px] font-semibold text-gold-dark">{String(index + 1).padStart(2, '0')}</span>
                  <p className="pt-1 text-xs leading-5 text-graphite">{topic}</p>
                </div>
              ))}
            </div>
            <div className="mt-12 rounded-2xl bg-cream/60 p-6 sm:p-8">
              <GraduationCap size={26} className="text-gold-dark" strokeWidth={1.3} />
              <h3 className="mt-4 font-display text-2xl text-ink">Una formación con sello Maison</h3>
              <p className="mt-3 text-sm leading-7 text-muted">Aprenderás en un entorno profesional real, con práctica supervisada, materiales incluidos y acompañamiento para dar tus primeros pasos en la industria.</p>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {['Diploma de finalización', 'Materiales incluidos', 'Práctica en modelos', 'Orientación profesional'].map((item) => <li key={item} className="flex items-center gap-2 text-xs text-graphite"><Check size={14} className="text-success" /> {item}</li>)}
              </ul>
            </div>
          </div>

          <aside className="h-fit rounded-2xl border border-ink/10 bg-white p-6 shadow-card lg:sticky lg:top-32 sm:p-8">
            <p className="text-[9px] font-semibold uppercase tracking-[0.22em] text-gold-dark">Inversión</p>
            <p className="mt-3 font-display text-5xl text-ink">{formatCurrency(course.precio)}</p>
            <p className="mt-1 text-[11px] text-muted">MXN · Pago único</p>
            <div className="my-6 h-px bg-ink/10" />
            <ul className="space-y-3 text-xs text-graphite">
              <li className="flex items-center gap-2"><Check size={14} className="text-success" /> {course.duracion}</li>
              <li className="flex items-center gap-2"><Check size={14} className="text-success" /> Kit de materiales</li>
              <li className="flex items-center gap-2"><Check size={14} className="text-success" /> Certificado Maison</li>
              <li className="flex items-center gap-2"><Check size={14} className="text-success" /> {course.cupos_disponibles} cupos disponibles</li>
            </ul>
            <div className="mt-7"><EnrollmentButton course={course} /></div>
            <a href={`https://wa.me/525512345678?text=${encodeURIComponent(`Hola, me interesa el curso ${course.titulo}`)}`} target="_blank" rel="noreferrer" className="mt-4 flex items-center justify-center gap-2 text-[10px] font-medium text-muted transition hover:text-gold-dark">¿Tienes dudas? Escríbenos <ArrowUpRight size={13} /></a>
          </aside>
        </Container>
      </section>
    </>
  );
}

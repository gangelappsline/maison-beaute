import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, ButtonLink } from '@/components/ui/Button';
import { Alert } from '@/components/ui/Feedback';
import { useAuth } from '@/context/AuthContext';
import { enrollInCourse } from '@/lib/data';
import type { Course } from '@/lib/types';
import { formatCurrency, formatDate, getErrorMessage } from '@/lib/utils';

export function EnrollmentButton({ course }: { course: Course }) {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const soldOut = course.cupos_disponibles < 1;

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => event.key === 'Escape' && setOpen(false);
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  const handleClick = () => {
    setError(null);
    if (!user) {
      navigate('/login', { state: { from: `/cursos/${course.id}` } });
      return;
    }
    setOpen(true);
  };

  const handleEnroll = async () => {
    setLoading(true);
    setError(null);
    try {
      await enrollInCourse(course.id);
      setSuccess(true);
      window.dispatchEvent(new Event('maison-data-change'));
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Button size="lg" variant="gold" onClick={handleClick} disabled={soldOut} className="w-full sm:w-auto">
        {soldOut ? 'Cupos agotados' : 'Reservar mi lugar'} {!soldOut && <ArrowRight size={16} />}
      </Button>

      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[80] flex items-center justify-center bg-ink/55 p-4 backdrop-blur-sm" onMouseDown={(event) => event.target === event.currentTarget && setOpen(false)}>
            <motion.div initial={{ opacity: 0, y: 20, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 10 }} role="dialog" aria-modal="true" aria-labelledby="enrollment-title" className="relative w-full max-w-lg rounded-2xl bg-ivory p-6 shadow-soft sm:p-8">
              <button type="button" onClick={() => setOpen(false)} aria-label="Cerrar" className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full text-muted hover:bg-ink/5"><X size={18} /></button>
              {success ? (
                <div className="py-5 text-center">
                  <CheckCircle2 size={46} className="mx-auto text-success" strokeWidth={1.2} />
                  <h2 id="enrollment-title" className="mt-5 font-display text-3xl text-ink">¡Tu lugar está reservado!</h2>
                  <p className="mt-3 text-sm leading-7 text-muted">Te has inscrito en <strong>{course.titulo}</strong>. Revisa los detalles en tu cuenta y te contactaremos con los siguientes pasos.</p>
                  <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
                    <ButtonLink to="/cuenta" onClick={() => setOpen(false)}>Ver mi cuenta</ButtonLink>
                    <Button variant="outline" onClick={() => setOpen(false)}>Seguir explorando</Button>
                  </div>
                </div>
              ) : (
                <>
                  <p className="text-[9px] font-semibold uppercase tracking-[0.25em] text-gold-dark">Academia Maison</p>
                  <h2 id="enrollment-title" className="mt-3 pr-8 font-display text-3xl text-ink">Confirma tu inscripción</h2>
                  <p className="mt-3 text-sm leading-7 text-muted">Estás a un paso de comenzar una nueva etapa profesional.</p>
                  <div className="mt-6 rounded-xl border border-ink/10 bg-white p-5">
                    <h3 className="font-display text-xl text-ink">{course.titulo}</h3>
                    <div className="mt-3 grid grid-cols-2 gap-3 text-xs text-muted">
                      <span>Inicio: <strong className="text-ink">{formatDate(course.fecha_inicio)}</strong></span>
                      <span>Duración: <strong className="text-ink">{course.duracion}</strong></span>
                      <span>Nivel: <strong className="text-ink">{course.nivel}</strong></span>
                      <span>Inversión: <strong className="text-ink">{formatCurrency(course.precio)}</strong></span>
                    </div>
                  </div>
                  {error && <div className="mt-5"><Alert>{error}</Alert></div>}
                  <p className="mt-5 text-[11px] leading-5 text-muted">Al confirmar, tu inscripción quedará registrada. El pago y la logística se coordinarán directamente con la academia.</p>
                  <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                    <Button variant="ghost" onClick={() => setOpen(false)}>Cancelar</Button>
                    <Button variant="gold" loading={loading} onClick={handleEnroll}>Confirmar inscripción</Button>
                  </div>
                </>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

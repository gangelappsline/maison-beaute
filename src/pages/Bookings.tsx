import { zodResolver } from '@hookform/resolvers/zod';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, CalendarCheck2, CalendarDays, Check, Clock3, Info, UserRound } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { Button, ButtonLink } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { Alert, Spinner } from '@/components/ui/Feedback';
import { Field, Input, Select, Textarea } from '@/components/ui/Field';
import { PageHero } from '@/components/ui/PageHero';
import { useAuth } from '@/context/AuthContext';
import { useProfessionals, useServices } from '@/hooks/useCatalog';
import { createBooking, getBookedTimes } from '@/lib/data';
import { bookingTimes } from '@/lib/constants';
import type { Booking } from '@/lib/types';
import { bookingSchema, type BookingValues } from '@/schemas/booking';
import { addDaysISO, cn, formatCurrency, formatDate, formatDuration, getErrorMessage, getTodayISO } from '@/lib/utils';

export default function Bookings() {
  const { user } = useAuth();
  const { data: services, loading: servicesLoading, error: servicesError } = useServices();
  const { data: professionals, loading: professionalsLoading } = useProfessionals();
  const [searchParams] = useSearchParams();
  const [bookedTimes, setBookedTimes] = useState<string[]>([]);
  const [availabilityLoading, setAvailabilityLoading] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [success, setSuccess] = useState<Booking | null>(null);

  const { register, handleSubmit, setValue, watch, formState: { errors, isSubmitting } } = useForm<BookingValues>({
    resolver: zodResolver(bookingSchema),
    defaultValues: { serviceId: '', professionalId: '', fecha: addDaysISO(1), hora: '', notas: '' },
  });

  const serviceId = watch('serviceId');
  const professionalId = watch('professionalId');
  const fecha = watch('fecha');
  const hora = watch('hora');
  const selectedService = services.find((service) => service.id === serviceId);
  const selectedProfessional = professionals.find((professional) => professional.id === professionalId);

  useEffect(() => {
    const serviceParam = searchParams.get('servicio');
    if (serviceParam && services.some((service) => service.id === serviceParam)) setValue('serviceId', serviceParam);
  }, [searchParams, services, setValue]);

  const loadAvailability = useCallback(async () => {
    if (!professionalId || !fecha) return;
    setAvailabilityLoading(true);
    try {
      setBookedTimes(await getBookedTimes(professionalId, fecha));
    } catch {
      setBookedTimes([]);
    } finally {
      setAvailabilityLoading(false);
    }
  }, [professionalId, fecha]);

  useEffect(() => { void loadAvailability(); }, [loadAvailability]);
  useEffect(() => { setValue('hora', ''); }, [professionalId, fecha, setValue]);

  const onSubmit = async (values: BookingValues) => {
    if (!user) return;
    setSubmitError(null);
    try {
      await createBooking({
        userId: user.id,
        serviceId: values.serviceId,
        professionalId: values.professionalId,
        fecha: values.fecha,
        hora: values.hora,
        notas: values.notas,
      });
      setSuccess({
        id: 'success',
        user_id: user.id,
        service_id: values.serviceId,
        professional_id: values.professionalId,
        fecha: values.fecha,
        hora: values.hora,
        estado: 'pendiente',
        notas: values.notas || null,
        service: selectedService,
        professional: selectedProfessional,
      });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (error) {
      setSubmitError(getErrorMessage(error));
    }
  };

  if (servicesLoading || professionalsLoading) return <div className="min-h-screen bg-ivory pt-40"><Spinner label="Preparando tu reserva…" /></div>;

  return (
    <>
      <PageHero eyebrow="Reserva Maison" title={<>Tu momento de<br /><em className="font-normal italic text-gold-dark">cuidado empieza aquí.</em></>} description="Elige tu servicio, día y horario. Nosotros nos encargaremos de hacer que cada detalle sea especial." />

      <section className="bg-ivory py-14 sm:py-20">
        <Container>
          <AnimatePresence mode="wait">
            {success ? (
              <motion.div key="success" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="mx-auto max-w-2xl rounded-2xl border border-gold/20 bg-white p-7 text-center shadow-card sm:p-12">
                <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-success/10 text-success"><CalendarCheck2 size={30} strokeWidth={1.3} /></span>
                <p className="mt-6 text-[9px] font-semibold uppercase tracking-[0.25em] text-gold-dark">Solicitud recibida</p>
                <h2 className="mt-3 font-display text-4xl text-ink">Tu cita está en proceso.</h2>
                <p className="mt-3 text-sm leading-7 text-muted">Hemos registrado tu solicitud. El equipo de Maison la confirmará y te contactará para finalizar los detalles.</p>
                <div className="mt-8 rounded-xl bg-cream/50 p-5 text-left">
                  <div className="flex items-start justify-between gap-4 border-b border-ink/10 pb-4">
                    <div><p className="text-[9px] uppercase tracking-[0.15em] text-muted">Servicio</p><p className="mt-1 font-display text-xl text-ink">{success.service?.nombre}</p></div>
                    <span className="rounded-full bg-gold/10 px-3 py-1 text-[9px] font-semibold uppercase tracking-wider text-gold-dark">Pendiente</span>
                  </div>
                  <div className="mt-4 grid gap-4 text-xs text-graphite sm:grid-cols-3">
                    <span className="flex items-center gap-2"><CalendarDays size={15} className="text-gold-dark" /> {formatDate(success.fecha)}</span>
                    <span className="flex items-center gap-2"><Clock3 size={15} className="text-gold-dark" /> {success.hora} h</span>
                    <span className="flex items-center gap-2"><UserRound size={15} className="text-gold-dark" /> {success.professional?.nombre.split(' ')[0]}</span>
                  </div>
                </div>
                <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                  <ButtonLink to="/cuenta">Ver mis reservas <ArrowRight size={15} /></ButtonLink>
                  <Button variant="outline" onClick={() => { setSuccess(null); setValue('hora', ''); }}>Agendar otra cita</Button>
                </div>
              </motion.div>
            ) : (
              <motion.div key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="grid items-start gap-8 lg:grid-cols-[1fr_360px] lg:gap-12">
                <div>
                  {servicesError && <div className="mb-6"><Alert>{servicesError}</Alert></div>}
                  {submitError && <div className="mb-6"><Alert>{submitError}</Alert></div>}
                  <form onSubmit={handleSubmit(onSubmit)} className="space-y-8" noValidate>
                    <section className="rounded-2xl border border-ink/[0.08] bg-white p-5 sm:p-7">
                      <div className="mb-6 flex items-center gap-3"><span className="flex h-8 w-8 items-center justify-center rounded-full bg-ink text-[10px] text-ivory">01</span><div><h2 className="font-display text-2xl text-ink">Tu servicio</h2><p className="text-[11px] text-muted">Selecciona el cuidado que deseas.</p></div></div>
                      <Field label="Servicio" error={errors.serviceId?.message} required>
                        <Select error={!!errors.serviceId} {...register('serviceId')}>
                          <option value="">Elige un servicio</option>
                          {services.map((service) => <option key={service.id} value={service.id}>{service.nombre} — {formatCurrency(service.precio)}</option>)}
                        </Select>
                      </Field>
                      {selectedService && <div className="mt-4 flex items-center gap-4 rounded-xl bg-cream/40 p-3"><img src={selectedService.imagen_url} alt="" className="h-16 w-16 rounded-lg object-cover" /><div><p className="text-xs font-semibold text-ink">{selectedService.nombre}</p><p className="mt-1 text-[11px] text-muted">{formatDuration(selectedService.duracion)} · {selectedService.categoria}</p></div></div>}
                    </section>

                    <section className="rounded-2xl border border-ink/[0.08] bg-white p-5 sm:p-7">
                      <div className="mb-6 flex items-center gap-3"><span className="flex h-8 w-8 items-center justify-center rounded-full bg-ink text-[10px] text-ivory">02</span><div><h2 className="font-display text-2xl text-ink">Tu profesional</h2><p className="text-[11px] text-muted">Elige con quién quieres vivir la experiencia.</p></div></div>
                      <Field label="Profesional" error={errors.professionalId?.message} required>
                        <Select error={!!errors.professionalId} {...register('professionalId')}>
                          <option value="">Sin preferencia</option>
                          {professionals.map((professional) => <option key={professional.id} value={professional.id}>{professional.nombre} — {professional.especialidad}</option>)}
                        </Select>
                      </Field>
                      {!professionalId && <p className="mt-2 text-[10px] text-muted">Selecciona una profesional para consultar horarios disponibles.</p>}
                    </section>

                    <section className="rounded-2xl border border-ink/[0.08] bg-white p-5 sm:p-7">
                      <div className="mb-6 flex items-center gap-3"><span className="flex h-8 w-8 items-center justify-center rounded-full bg-ink text-[10px] text-ivory">03</span><div><h2 className="font-display text-2xl text-ink">Fecha y hora</h2><p className="text-[11px] text-muted">Encuentra el espacio perfecto en tu agenda.</p></div></div>
                      <div className="grid gap-5 sm:grid-cols-2">
                        <Field label="Fecha" error={errors.fecha?.message} required><Input type="date" min={getTodayISO()} error={!!errors.fecha} {...register('fecha')} /></Field>
                        <Field label="Horario" error={errors.hora?.message} required hint={availabilityLoading ? 'Consultando disponibilidad…' : 'Duración aproximada: 1 hora por horario.'}>
                          <Select value={hora} error={!!errors.hora} {...register('hora')} disabled={!professionalId}>
                            <option value="">{professionalId ? 'Elige una hora' : 'Primero elige profesional'}</option>
                            {bookingTimes.map((time) => <option key={time} value={time} disabled={bookedTimes.includes(time)}>{time}:00 h {bookedTimes.includes(time) ? '— Ocupado' : ''}</option>)}
                          </Select>
                        </Field>
                      </div>
                      <div className="mt-5">
                        <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.12em] text-graphite">Disponibilidad del día</p>
                        {!professionalId ? <div className="rounded-xl border border-dashed border-ink/15 p-5 text-center text-xs text-muted">Elige una profesional para ver sus horarios.</div> : (
                          <div className="grid grid-cols-3 gap-2 sm:grid-cols-5">
                            {bookingTimes.map((time) => {
                              const occupied = bookedTimes.includes(time);
                              const isPast = fecha === getTodayISO() && time <= new Date().toTimeString().slice(0, 5);
                              return <button key={time} type="button" disabled={occupied || isPast || availabilityLoading} onClick={() => setValue('hora', time, { shouldValidate: true })} className={cn('rounded-lg border px-2 py-2.5 text-[11px] transition', hora === time ? 'border-ink bg-ink text-ivory' : occupied || isPast ? 'cursor-not-allowed border-ink/5 bg-cream/40 text-muted/40 line-through' : 'border-ink/15 bg-white text-graphite hover:border-gold hover:text-gold-dark')}>{time}</button>;
                            })}
                          </div>
                        )}
                      </div>
                    </section>

                    <section className="rounded-2xl border border-ink/[0.08] bg-white p-5 sm:p-7">
                      <div className="mb-5 flex items-center gap-3"><span className="flex h-8 w-8 items-center justify-center rounded-full bg-ink text-[10px] text-ivory">04</span><div><h2 className="font-display text-2xl text-ink">Un último detalle</h2><p className="text-[11px] text-muted">Cuéntanos si hay algo que debamos saber.</p></div></div>
                      <Field label="Notas para el equipo" error={errors.notas?.message} hint="Opcional · Máximo 500 caracteres"><Textarea placeholder="Preferencias, alergias o alguna indicación especial…" error={!!errors.notas} {...register('notas')} /></Field>
                    </section>

                    <Button type="submit" size="lg" loading={isSubmitting} className="w-full sm:w-auto">Solicitar mi cita <ArrowRight size={16} /></Button>
                    <p className="flex items-start gap-2 text-[10px] leading-5 text-muted"><Info size={13} className="mt-0.5 shrink-0 text-gold-dark" /> La cita quedará pendiente hasta que nuestro equipo la confirme. No se realizará ningún cargo en línea.</p>
                  </form>
                </div>

                <aside className="rounded-2xl border border-ink/10 bg-cream/50 p-6 lg:sticky lg:top-32">
                  <p className="text-[9px] font-semibold uppercase tracking-[0.22em] text-gold-dark">Tu experiencia</p>
                  <h2 className="mt-3 font-display text-2xl text-ink">Resumen de tu cita</h2>
                  <div className="mt-5 border-y border-ink/10 py-5">
                    {selectedService ? <><h3 className="font-display text-xl text-ink">{selectedService.nombre}</h3><p className="mt-1 text-[11px] leading-5 text-muted">{selectedService.descripcion}</p></> : <p className="text-xs leading-6 text-muted">Selecciona un servicio para ver los detalles de tu experiencia.</p>}
                  </div>
                  <dl className="mt-5 space-y-4 text-xs">
                    <div className="flex items-center justify-between gap-4"><dt className="text-muted">Precio</dt><dd className="font-semibold text-ink">{selectedService ? formatCurrency(selectedService.precio) : '—'}</dd></div>
                    <div className="flex items-center justify-between gap-4"><dt className="text-muted">Duración</dt><dd>{selectedService ? formatDuration(selectedService.duracion) : '—'}</dd></div>
                    <div className="flex items-center justify-between gap-4"><dt className="text-muted">Profesional</dt><dd className="text-right">{selectedProfessional?.nombre ?? '—'}</dd></div>
                    <div className="flex items-center justify-between gap-4"><dt className="text-muted">Fecha</dt><dd>{fecha ? formatDate(fecha, { day: 'numeric', month: 'short' }) : '—'}</dd></div>
                    <div className="flex items-center justify-between gap-4"><dt className="text-muted">Hora</dt><dd>{hora ? `${hora} h` : '—'}</dd></div>
                  </dl>
                  <div className="mt-6 rounded-xl bg-white p-4">
                    <p className="flex items-center gap-2 text-[10px] font-semibold text-ink"><Check size={13} className="text-success" /> Atención personalizada</p>
                    <p className="mt-2 flex items-center gap-2 text-[10px] font-semibold text-ink"><Check size={13} className="text-success" /> Productos de alta gama</p>
                    <p className="mt-2 flex items-center gap-2 text-[10px] font-semibold text-ink"><Check size={13} className="text-success" /> Un espacio solo para ti</p>
                  </div>
                  <p className="mt-5 text-center text-[10px] text-muted">¿Necesitas ayuda? <a href="https://wa.me/525512345678" target="_blank" rel="noreferrer" className="font-semibold text-gold-dark hover:underline">Escríbenos por WhatsApp</a></p>
                  <Link to="/servicios" className="mt-4 block text-center text-[10px] text-muted underline underline-offset-4">Volver a ver servicios</Link>
                </aside>
              </motion.div>
            )}
          </AnimatePresence>
        </Container>
      </section>
    </>
  );
}

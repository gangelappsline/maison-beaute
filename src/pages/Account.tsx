import { zodResolver } from '@hookform/resolvers/zod';
import { CalendarDays, Clock3, GraduationCap, LayoutDashboard, LogOut, MapPin, UserRound } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { Button, ButtonLink } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { Alert, EmptyState, Spinner } from '@/components/ui/Feedback';
import { Field, Input } from '@/components/ui/Field';
import { PageHero } from '@/components/ui/PageHero';
import { ConfirmDialog } from '@/components/ui/ConfirmDialog';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { useAuth } from '@/context/AuthContext';
import { useEnrollments, useUserBookings } from '@/hooks/useCatalog';
import { cancelBooking } from '@/lib/data';
import type { Booking } from '@/lib/types';
import { profileSchema, type ProfileFormValues } from '@/schemas/catalog';
import { formatDate, getErrorMessage, getTodayISO } from '@/lib/utils';

export default function Account() {
  const { user, isAdmin, logout, updateProfile } = useAuth();
  const { data: bookings, loading, error, reload } = useUserBookings(user?.id);
  const { data: enrollments, loading: enrollmentsLoading } = useEnrollments(user?.id);
  const [cancelTarget, setCancelTarget] = useState<Booking | null>(null);
  const [canceling, setCanceling] = useState(false);
  const [actionError, setActionError] = useState<string | null>(null);
  const [profileSuccess, setProfileSuccess] = useState(false);
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<ProfileFormValues>({ resolver: zodResolver(profileSchema) });

  useEffect(() => {
    if (user) reset({ nombre: user.nombre, telefono: user.telefono ?? '' });
  }, [user, reset]);

  if (!user) return null;
  const upcoming = bookings.filter((booking) => booking.fecha >= getTodayISO() && booking.estado !== 'cancelada');
  const history = bookings.filter((booking) => booking.fecha < getTodayISO() || booking.estado === 'cancelada');

  const onProfileSubmit = async (values: ProfileFormValues) => {
    setProfileSuccess(false);
    setActionError(null);
    try {
      await updateProfile(values);
      setProfileSuccess(true);
    } catch (err) {
      setActionError(getErrorMessage(err));
    }
  };

  const onCancel = async () => {
    if (!cancelTarget) return;
    setCanceling(true);
    setActionError(null);
    try {
      await cancelBooking(cancelTarget.id);
      setCancelTarget(null);
      reload();
    } catch (err) {
      setActionError(getErrorMessage(err));
    } finally {
      setCanceling(false);
    }
  };

  const renderBooking = (booking: Booking) => (
    <article key={booking.id} className="overflow-hidden rounded-2xl border border-ink/[0.08] bg-white">
      <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <div className="flex gap-4">
          <img src={booking.service?.imagen_url ?? '/images/service-hair.jpg'} alt="" className="h-20 w-20 shrink-0 rounded-xl object-cover" />
          <div>
            <div className="flex flex-wrap items-center gap-3"><h3 className="font-display text-xl text-ink">{booking.service?.nombre ?? 'Servicio Maison'}</h3><StatusBadge status={booking.estado} /></div>
            <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-[11px] text-muted">
              <span className="flex items-center gap-1.5"><CalendarDays size={13} className="text-gold-dark" /> {formatDate(booking.fecha)}</span>
              <span className="flex items-center gap-1.5"><Clock3 size={13} className="text-gold-dark" /> {booking.hora} h</span>
              <span className="flex items-center gap-1.5"><UserRound size={13} className="text-gold-dark" /> {booking.professional?.nombre ?? 'Por asignar'}</span>
            </div>
          </div>
        </div>
        {booking.estado !== 'cancelada' && booking.fecha >= getTodayISO() && <Button variant="ghost" size="sm" onClick={() => setCancelTarget(booking)} className="self-start text-danger sm:self-auto">Cancelar cita</Button>}
      </div>
      {booking.notas && <p className="border-t border-ink/5 bg-cream/30 px-6 py-3 text-[11px] text-muted"><strong className="text-graphite">Nota:</strong> {booking.notas}</p>}
    </article>
  );

  return (
    <>
      <PageHero eyebrow="Mi espacio Maison" title={<>Hola, <em className="font-normal italic text-gold-dark">{user.nombre.split(' ')[0]}.</em></>} description="Tu historia de belleza continúa. Gestiona tus citas, inscripciones y datos personales desde un solo lugar.">
        <div className="flex flex-wrap gap-3">
          <ButtonLink to="/reservas" size="md">Nueva reserva</ButtonLink>
          {isAdmin && <ButtonLink to="/admin" variant="outline" size="md"><LayoutDashboard size={15} /> Ir al panel</ButtonLink>}
          <Button variant="ghost" size="md" onClick={() => void logout()}><LogOut size={15} /> Cerrar sesión</Button>
        </div>
      </PageHero>

      <section className="bg-ivory py-14 sm:py-20">
        <Container className="space-y-14">
          {actionError && <Alert>{actionError}</Alert>}

          <div className="grid gap-8 lg:grid-cols-[360px_1fr] lg:gap-12">
            <div className="h-fit rounded-2xl border border-ink/[0.08] bg-white p-6 sm:p-7">
              <div className="flex items-center gap-3"><span className="flex h-10 w-10 items-center justify-center rounded-full bg-cream text-gold-dark"><UserRound size={18} /></span><h2 className="font-display text-2xl text-ink">Mis datos</h2></div>
              <form onSubmit={handleSubmit(onProfileSubmit)} className="mt-6 space-y-5" noValidate>
                <Field label="Nombre completo" error={errors.nombre?.message} required><Input error={!!errors.nombre} {...register('nombre')} /></Field>
                <Field label="Correo electrónico" hint="El correo no puede modificarse."><Input value={user.email} disabled /></Field>
                <Field label="Teléfono" error={errors.telefono?.message} required><Input type="tel" error={!!errors.telefono} {...register('telefono')} /></Field>
                {profileSuccess && <Alert type="success">Tus datos se actualizaron correctamente.</Alert>}
                <Button type="submit" loading={isSubmitting} className="w-full">Guardar cambios</Button>
              </form>
            </div>

            <div>
              <div className="flex items-center justify-between"><div><p className="text-[9px] font-semibold uppercase tracking-[0.22em] text-gold-dark">Agenda personal</p><h2 className="mt-2 font-display text-3xl text-ink">Mis próximas citas</h2></div><span className="rounded-full bg-cream px-3 py-1 text-[10px] text-muted">{upcoming.length}</span></div>
              {loading ? <Spinner /> : error ? <div className="mt-5"><Alert>{error}</Alert></div> : upcoming.length ? <div className="mt-6 space-y-4">{upcoming.map(renderBooking)}</div> : <div className="mt-6"><EmptyState title="Tu agenda está libre" description="Regálate un momento de cuidado. Descubre nuestros servicios y agenda tu próxima visita." action={<ButtonLink to="/servicios" variant="outline">Explorar servicios</ButtonLink>} /></div>}

              {history.length > 0 && <div className="mt-12"><h2 className="font-display text-2xl text-ink">Historial</h2><div className="mt-5 space-y-4">{history.map(renderBooking)}</div></div>}
            </div>
          </div>

          <div className="border-t border-ink/10 pt-12">
            <div className="flex items-center gap-3"><span className="flex h-10 w-10 items-center justify-center rounded-full bg-cream text-gold-dark"><GraduationCap size={19} /></span><div><p className="text-[9px] font-semibold uppercase tracking-[0.22em] text-gold-dark">Academia</p><h2 className="mt-1 font-display text-3xl text-ink">Mis cursos</h2></div></div>
            {enrollmentsLoading ? <Spinner /> : enrollments.length ? <div className="mt-6 grid gap-5 md:grid-cols-2">{enrollments.map((enrollment) => enrollment.course && <div key={enrollment.id} className="overflow-hidden rounded-2xl border border-ink/[0.08] bg-white"><img src={enrollment.course.imagen_url} alt="" className="aspect-[16/8] w-full object-cover" /><div className="p-5"><h3 className="font-display text-2xl text-ink">{enrollment.course.titulo}</h3><div className="mt-3 flex flex-wrap gap-4 text-[11px] text-muted"><span className="flex items-center gap-1.5"><CalendarDays size={13} className="text-gold-dark" /> Inicio: {formatDate(enrollment.course.fecha_inicio)}</span><span className="flex items-center gap-1.5"><MapPin size={13} className="text-gold-dark" /> Presencial · CDMX</span></div><p className="mt-4 text-[10px] uppercase tracking-wider text-success">Inscripción confirmada</p></div></div>)}</div> : <div className="mt-6"><EmptyState title="Aprende algo nuevo" description="Descubre la Academia Maison y encuentra el curso que impulsará tu talento." action={<ButtonLink to="/cursos" variant="outline">Ver cursos</ButtonLink>} /></div>}
          </div>
        </Container>
      </section>

      <ConfirmDialog open={!!cancelTarget} title="¿Cancelar esta cita?" description="Tu horario quedará libre para otra clienta. Puedes agendar una nueva cita cuando lo desees." confirmLabel="Sí, cancelar" loading={canceling} onConfirm={() => void onCancel()} onClose={() => setCancelTarget(null)} />
    </>
  );
}

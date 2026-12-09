import { zodResolver } from '@hookform/resolvers/zod';
import { AnimatePresence, motion } from 'framer-motion';
import { CalendarDays, Plus, Search, Trash2, X } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Button } from '@/components/ui/Button';
import { Alert, EmptyState, Spinner } from '@/components/ui/Feedback';
import { ConfirmDialog } from '@/components/ui/ConfirmDialog';
import { Field, Input, Select, Textarea } from '@/components/ui/Field';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { useAllBookings, useProfessionals, useProfiles, useServices } from '@/hooks/useCatalog';
import { createBookingForUser, deleteBooking, updateBookingStatus } from '@/lib/data';
import { bookingTimes, statusLabels } from '@/lib/constants';
import type { Booking, BookingStatus } from '@/lib/types';
import { addDaysISO, formatDate, getErrorMessage } from '@/lib/utils';

const adminBookingSchema = z.object({
  userId: z.string().min(1, 'Selecciona una clienta.'),
  serviceId: z.string().min(1, 'Selecciona un servicio.'),
  professionalId: z.string().min(1, 'Selecciona una profesional.'),
  fecha: z.string().min(1, 'Selecciona una fecha.'),
  hora: z.string().min(1, 'Selecciona una hora.'),
  notas: z.string().max(500).optional(),
});
type AdminBookingValues = z.infer<typeof adminBookingSchema>;

function BookingFormModal({ open, onClose, onSaved }: { open: boolean; onClose: () => void; onSaved: () => void }) {
  const { data: profiles } = useProfiles();
  const { data: services } = useServices();
  const { data: professionals } = useProfessionals();
  const [error, setError] = useState<string | null>(null);
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<AdminBookingValues>({ resolver: zodResolver(adminBookingSchema) });

  useEffect(() => {
    if (!open) return;
    setError(null);
    reset({ userId: '', serviceId: '', professionalId: '', fecha: addDaysISO(1), hora: '', notas: '' });
  }, [open, reset]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => event.key === 'Escape' && onClose();
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', onKeyDown); };
  }, [open, onClose]);

  const onSubmit = async (values: AdminBookingValues) => {
    setError(null);
    try { await createBookingForUser(values); onSaved(); onClose(); } catch (err) { setError(getErrorMessage(err)); }
  };

  return (
    <AnimatePresence>
      {open && <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[80] flex items-center justify-center bg-ink/55 p-4 backdrop-blur-sm" onMouseDown={(event) => event.target === event.currentTarget && onClose()}><motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }} role="dialog" aria-modal="true" aria-labelledby="new-booking-title" className="relative max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-ivory p-6 shadow-soft sm:p-8"><button type="button" onClick={onClose} aria-label="Cerrar" className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full text-muted hover:bg-ink/5"><X size={17} /></button><h2 id="new-booking-title" className="font-display text-3xl text-ink">Nueva reserva</h2><p className="mt-1 text-xs text-muted">Registra una cita para una clienta.</p>{error && <div className="mt-5"><Alert>{error}</Alert></div>}<form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-5" noValidate><Field label="Clienta" error={errors.userId?.message} required><Select error={!!errors.userId} {...register('userId')}><option value="">Selecciona una clienta</option>{profiles.map((profile) => <option key={profile.id} value={profile.id}>{profile.nombre} — {profile.email}</option>)}</Select></Field><Field label="Servicio" error={errors.serviceId?.message} required><Select error={!!errors.serviceId} {...register('serviceId')}><option value="">Selecciona un servicio</option>{services.map((service) => <option key={service.id} value={service.id}>{service.nombre}</option>)}</Select></Field><Field label="Profesional" error={errors.professionalId?.message} required><Select error={!!errors.professionalId} {...register('professionalId')}><option value="">Selecciona una profesional</option>{professionals.map((professional) => <option key={professional.id} value={professional.id}>{professional.nombre}</option>)}</Select></Field><div className="grid gap-5 sm:grid-cols-2"><Field label="Fecha" error={errors.fecha?.message} required><Input type="date" error={!!errors.fecha} {...register('fecha')} /></Field><Field label="Hora" error={errors.hora?.message} required><Select error={!!errors.hora} {...register('hora')}><option value="">Elige una hora</option>{bookingTimes.map((time) => <option key={time} value={time}>{time}</option>)}</Select></Field></div><Field label="Notas" error={errors.notas?.message}><Textarea {...register('notas')} /></Field><div className="flex justify-end gap-3 border-t border-ink/[0.08] pt-5"><Button variant="ghost" onClick={onClose}>Cancelar</Button><Button type="submit" loading={isSubmitting}>Crear reserva</Button></div></form></motion.div></motion.div>}
    </AnimatePresence>
  );
}

export default function AdminBookings() {
  const { data, loading, error, reload } = useAllBookings();
  const [status, setStatus] = useState<'todas' | BookingStatus>('todas');
  const [search, setSearch] = useState('');
  const [formOpen, setFormOpen] = useState(false);
  const [deleting, setDeleting] = useState<Booking | null>(null);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [updating, setUpdating] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);

  const filtered = useMemo(() => data.filter((booking) => {
    const matchesStatus = status === 'todas' || booking.estado === status;
    const term = search.toLowerCase();
    return matchesStatus && `${booking.profile?.nombre ?? ''} ${booking.service?.nombre ?? ''} ${booking.professional?.nombre ?? ''}`.toLowerCase().includes(term);
  }), [data, search, status]);

  const onStatusChange = async (booking: Booking, nextStatus: BookingStatus) => {
    setUpdating(booking.id);
    setActionError(null);
    try { await updateBookingStatus(booking.id, nextStatus); reload(); } catch (err) { setActionError(getErrorMessage(err)); } finally { setUpdating(null); }
  };
  const onDelete = async () => {
    if (!deleting) return;
    setDeleteLoading(true);
    setActionError(null);
    try { await deleteBooking(deleting.id); setDeleting(null); reload(); } catch (err) { setActionError(getErrorMessage(err)); } finally { setDeleteLoading(false); }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center"><div><h2 className="font-display text-3xl text-ink">Reservas</h2><p className="mt-1 text-sm text-muted">Confirma, actualiza o cancela las citas del salón.</p></div><Button onClick={() => setFormOpen(true)}><Plus size={15} /> Nueva reserva</Button></div>
      {actionError && <Alert>{actionError}</Alert>}
      <div className="rounded-2xl border border-ink/[0.08] bg-white">
        <div className="flex flex-col gap-3 border-b border-ink/[0.08] p-4 sm:flex-row sm:items-center sm:justify-between sm:px-6"><div className="relative w-full sm:max-w-xs"><Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Buscar clienta o servicio…" className="h-10 w-full rounded-xl border border-ink/10 bg-ivory/50 pl-9 pr-3 text-xs outline-none focus:border-gold" /></div><div className="flex gap-1 overflow-x-auto">{(['todas', 'pendiente', 'confirmada', 'cancelada'] as const).map((item) => <button key={item} type="button" onClick={() => setStatus(item)} className={`whitespace-nowrap rounded-full px-3 py-2 text-[9px] font-medium capitalize transition ${status === item ? 'bg-ink text-ivory' : 'text-muted hover:bg-cream'}`}>{item === 'todas' ? 'Todas' : statusLabels[item]}</button>)}</div></div>
        {loading ? <Spinner /> : error ? <div className="p-6"><Alert>{error}</Alert></div> : filtered.length === 0 ? <div className="p-6"><EmptyState title="No hay reservas" description="Las nuevas solicitudes aparecerán aquí." action={<Button onClick={() => setFormOpen(true)}>Crear reserva</Button>} /></div> : <div className="overflow-x-auto"><table className="w-full min-w-[900px] text-left"><thead className="bg-cream/40 text-[8px] uppercase tracking-[0.15em] text-muted"><tr><th className="px-6 py-3 font-semibold">Clienta</th><th className="px-4 py-3 font-semibold">Servicio</th><th className="px-4 py-3 font-semibold">Profesional</th><th className="px-4 py-3 font-semibold">Fecha y hora</th><th className="px-4 py-3 font-semibold">Estado</th><th className="px-6 py-3 text-right font-semibold">Acciones</th></tr></thead><tbody className="divide-y divide-ink/5">{filtered.map((booking) => <tr key={booking.id} className="text-[11px] transition hover:bg-cream/20"><td className="px-6 py-4"><p className="font-semibold text-ink">{booking.profile?.nombre ?? 'Clienta Maison'}</p><p className="mt-1 text-[9px] text-muted">{booking.profile?.email ?? '—'}</p></td><td className="px-4 py-4 text-graphite">{booking.service?.nombre ?? '—'}</td><td className="px-4 py-4 text-muted">{booking.professional?.nombre ?? '—'}</td><td className="px-4 py-4"><p className="flex items-center gap-1.5 text-graphite"><CalendarDays size={12} className="text-gold-dark" /> {formatDate(booking.fecha, { day: 'numeric', month: 'short' })}</p><p className="mt-1 pl-5 text-[10px] text-muted">{booking.hora} h</p></td><td className="px-4 py-4"><div className="flex flex-col items-start gap-2"><StatusBadge status={booking.estado} /><Select value={booking.estado} disabled={updating === booking.id} onChange={(event) => void onStatusChange(booking, event.target.value as BookingStatus)} className="h-8 min-w-[120px] rounded-lg py-1 text-[9px]">{Object.entries(statusLabels).map(([value, label]) => <option key={value} value={value}>{label}</option>)}</Select></div></td><td className="px-6 py-4"><div className="flex justify-end"><button type="button" onClick={() => setDeleting(booking)} aria-label="Eliminar reserva" className="flex h-8 w-8 items-center justify-center rounded-full text-muted hover:bg-danger/10 hover:text-danger"><Trash2 size={14} /></button></div></td></tr>)}</tbody></table></div>}
      </div>
      <BookingFormModal open={formOpen} onClose={() => setFormOpen(false)} onSaved={reload} />
      <ConfirmDialog open={!!deleting} title="¿Eliminar esta reserva?" description="La cita se eliminará de forma permanente de la agenda." confirmLabel="Eliminar reserva" loading={deleteLoading} onConfirm={() => void onDelete()} onClose={() => setDeleting(null)} />
    </div>
  );
}

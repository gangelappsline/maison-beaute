import { ArrowUpRight, CalendarDays, GraduationCap, Plus, Scissors, UsersRound } from 'lucide-react';
import { Link } from 'react-router-dom';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { Spinner } from '@/components/ui/Feedback';
import { useAllBookings, useCourses, useProfiles, useServices } from '@/hooks/useCatalog';
import { formatDate } from '@/lib/utils';

export default function AdminDashboard() {
  const { data: services } = useServices(true);
  const { data: courses } = useCourses(true);
  const { data: bookings, loading } = useAllBookings();
  const { data: profiles } = useProfiles();

  const stats = [
    { label: 'Servicios activos', value: services.filter((service) => service.activo).length, total: services.length, icon: Scissors, to: '/admin/servicios' },
    { label: 'Cursos publicados', value: courses.filter((course) => course.activo).length, total: courses.length, icon: GraduationCap, to: '/admin/cursos' },
    { label: 'Reservas totales', value: bookings.length, total: bookings.filter((booking) => booking.estado === 'pendiente').length, icon: CalendarDays, to: '/admin/reservas' },
    { label: 'Usuarios', value: profiles.length, total: profiles.filter((profile) => profile.rol === 'admin').length, icon: UsersRound, to: '/admin/usuarios' },
  ];
  const pending = bookings.filter((booking) => booking.estado === 'pendiente').length;
  const confirmed = bookings.filter((booking) => booking.estado === 'confirmada').length;
  const canceled = bookings.filter((booking) => booking.estado === 'cancelada').length;
  const total = Math.max(bookings.length, 1);

  return (
    <div className="space-y-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div><p className="text-[9px] font-semibold uppercase tracking-[0.22em] text-gold-dark">Tu salón, de un vistazo</p><h2 className="mt-2 font-display text-3xl text-ink">Bienvenida al panel Maison</h2><p className="mt-2 text-sm text-muted">Gestiona la operación y mantén todo bajo control.</p></div>
        <Link to="/admin/servicios" className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-ink px-5 text-[10px] font-semibold uppercase tracking-[0.14em] text-ivory transition hover:bg-graphite"><Plus size={14} /> Nuevo servicio</Link>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map(({ label, value, total: secondary, icon: Icon, to }) => (
          <Link key={label} to={to} className="group rounded-2xl border border-ink/[0.08] bg-white p-5 transition hover:-translate-y-0.5 hover:shadow-card">
            <div className="flex items-start justify-between"><span className="flex h-10 w-10 items-center justify-center rounded-xl bg-cream text-gold-dark"><Icon size={18} strokeWidth={1.5} /></span><ArrowUpRight size={15} className="text-muted transition group-hover:text-gold-dark" /></div>
            <p className="mt-5 font-display text-4xl text-ink">{value}</p>
            <p className="mt-1 text-[11px] font-medium text-graphite">{label}</p>
            <p className="mt-2 text-[9px] text-muted">{secondary} {label === 'Reservas totales' ? 'pendientes' : label === 'Usuarios' ? 'administradores' : 'en total'}</p>
          </Link>
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-[1fr_320px]">
        <section className="overflow-hidden rounded-2xl border border-ink/[0.08] bg-white">
          <div className="flex items-center justify-between border-b border-ink/[0.08] px-5 py-5 sm:px-6"><div><h2 className="font-display text-2xl text-ink">Reservas recientes</h2><p className="mt-1 text-[10px] text-muted">Últimas solicitudes recibidas</p></div><Link to="/admin/reservas" className="text-[9px] font-semibold uppercase tracking-wider text-gold-dark hover:underline">Ver todas</Link></div>
          {loading ? <Spinner /> : bookings.length === 0 ? <p className="p-10 text-center text-sm text-muted">Todavía no hay reservas registradas.</p> : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[620px] text-left">
                <thead className="bg-cream/40 text-[8px] uppercase tracking-[0.16em] text-muted"><tr><th className="px-6 py-3 font-semibold">Clienta</th><th className="px-4 py-3 font-semibold">Servicio</th><th className="px-4 py-3 font-semibold">Fecha</th><th className="px-4 py-3 font-semibold">Estado</th></tr></thead>
                <tbody className="divide-y divide-ink/5">{bookings.slice(0, 5).map((booking) => <tr key={booking.id} className="text-[11px]"><td className="px-6 py-4 font-medium text-ink">{booking.profile?.nombre ?? 'Clienta Maison'}</td><td className="px-4 py-4 text-muted">{booking.service?.nombre ?? '—'}</td><td className="px-4 py-4 text-muted">{formatDate(booking.fecha, { day: 'numeric', month: 'short' })} · {booking.hora}</td><td className="px-4 py-4"><StatusBadge status={booking.estado} /></td></tr>)}</tbody>
              </table>
            </div>
          )}
        </section>

        <section className="rounded-2xl border border-ink/[0.08] bg-white p-6">
          <h2 className="font-display text-2xl text-ink">Estado de reservas</h2>
          <p className="mt-1 text-[10px] text-muted">Distribución general</p>
          <div className="mt-7 space-y-5">
            {[{ label: 'Confirmadas', value: confirmed, color: 'bg-success' }, { label: 'Pendientes', value: pending, color: 'bg-gold' }, { label: 'Canceladas', value: canceled, color: 'bg-danger/60' }].map((item) => (
              <div key={item.label}><div className="mb-2 flex justify-between text-[10px]"><span className="text-graphite">{item.label}</span><span className="font-semibold text-ink">{item.value}</span></div><div className="h-2 overflow-hidden rounded-full bg-cream"><div className={cnColor(item.color)} style={{ width: `${(item.value / total) * 100}%` }} /></div></div>
            ))}
          </div>
          <div className="mt-8 rounded-xl bg-cream/50 p-4"><p className="text-[10px] leading-5 text-muted">Las reservas pendientes requieren confirmación del equipo. Mantén la agenda actualizada para evitar cruces de horarios.</p></div>
        </section>
      </div>
    </div>
  );
}

function cnColor(color: string) {
  return `h-full rounded-full ${color}`;
}

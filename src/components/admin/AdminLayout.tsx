import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, CalendarDays, GraduationCap, LayoutDashboard, LogOut, Menu, Scissors, UserRound, UsersRound, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { Logo } from '@/components/ui/Logo';
import { useAuth } from '@/context/AuthContext';
import { cn } from '@/lib/utils';

const navigation = [
  { to: '/admin', label: 'Resumen', icon: LayoutDashboard, end: true },
  { to: '/admin/servicios', label: 'Servicios', icon: Scissors },
  { to: '/admin/cursos', label: 'Cursos', icon: GraduationCap },
  { to: '/admin/reservas', label: 'Reservas', icon: CalendarDays },
  { to: '/admin/usuarios', label: 'Usuarios', icon: UsersRound },
];

const titles: Record<string, string> = {
  '/admin': 'Resumen',
  '/admin/servicios': 'Gestión de servicios',
  '/admin/cursos': 'Gestión de cursos',
  '/admin/reservas': 'Gestión de reservas',
  '/admin/usuarios': 'Gestión de usuarios',
};

function SidebarContent({ onNavigate }: { onNavigate?: () => void }) {
  const { user, logout } = useAuth();
  return (
    <div className="flex h-full flex-col">
      <div className="border-b border-ivory/10 px-6 py-7"><Logo inverted /></div>
      <div className="px-4 py-7">
        <p className="mb-3 px-3 text-[8px] font-semibold uppercase tracking-[0.25em] text-ivory/35">Administración</p>
        <nav className="space-y-1" aria-label="Panel de administración">
          {navigation.map(({ to, label, icon: Icon, end }) => (
            <NavLink key={to} to={to} end={end} onClick={onNavigate} className={({ isActive }) => cn('flex items-center gap-3 rounded-xl px-3 py-3 text-[11px] font-medium transition', isActive ? 'bg-gold text-white' : 'text-ivory/60 hover:bg-ivory/5 hover:text-ivory')}>
              <Icon size={17} strokeWidth={1.5} /> {label}
            </NavLink>
          ))}
        </nav>
      </div>
      <div className="mt-auto space-y-1 border-t border-ivory/10 p-4">
        <Link to="/" onClick={onNavigate} className="flex items-center gap-3 rounded-xl px-3 py-3 text-[11px] text-ivory/60 transition hover:bg-ivory/5 hover:text-ivory"><ArrowUpRight size={17} /> Ver sitio web</Link>
        <Link to="/cuenta" onClick={onNavigate} className="flex items-center gap-3 rounded-xl px-3 py-3 text-[11px] text-ivory/60 transition hover:bg-ivory/5 hover:text-ivory"><UserRound size={17} /> Mi cuenta</Link>
        <button type="button" onClick={() => void logout()} className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-[11px] text-ivory/60 transition hover:bg-ivory/5 hover:text-ivory"><LogOut size={17} /> Cerrar sesión</button>
      </div>
      <div className="border-t border-ivory/10 px-6 py-4">
        <p className="truncate text-[10px] text-ivory/70">{user?.nombre}</p>
        <p className="mt-1 truncate text-[9px] text-ivory/35">{user?.email}</p>
      </div>
    </div>
  );
}

export function AdminLayout() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  return (
    <div className="min-h-screen bg-[#F6F3EE]">
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 bg-ink lg:block"><SidebarContent /></aside>
      <AnimatePresence>
        {open && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(false)} className="fixed inset-0 z-50 bg-ink/50 backdrop-blur-sm lg:hidden" />
            <motion.aside initial={{ x: '-100%' }} animate={{ x: 0 }} exit={{ x: '-100%' }} transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }} className="fixed inset-y-0 left-0 z-[60] w-72 bg-ink lg:hidden">
              <button type="button" onClick={() => setOpen(false)} aria-label="Cerrar menú" className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full text-ivory/70 hover:bg-ivory/10"><X size={19} /></button>
              <SidebarContent onNavigate={() => setOpen(false)} />
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      <div className="lg:pl-64">
        <header className="sticky top-0 z-30 border-b border-ink/[0.08] bg-ivory/95 backdrop-blur-xl">
          <div className="flex h-16 items-center justify-between px-5 sm:h-20 sm:px-8">
            <div className="flex items-center gap-3">
              <button type="button" onClick={() => setOpen(true)} aria-label="Abrir menú" className="flex h-10 w-10 items-center justify-center rounded-full border border-ink/10 lg:hidden"><Menu size={19} /></button>
              <div><p className="text-[8px] font-semibold uppercase tracking-[0.2em] text-gold-dark">Maison admin</p><h1 className="mt-1 font-display text-xl text-ink sm:text-2xl">{titles[location.pathname] ?? 'Administración'}</h1></div>
            </div>
            <Link to="/" className="hidden items-center gap-2 text-[9px] font-semibold uppercase tracking-[0.15em] text-muted transition hover:text-gold-dark sm:flex">Ver sitio <ArrowUpRight size={13} /></Link>
          </div>
        </header>
        <main className="p-5 sm:p-8"><Outlet /></main>
      </div>
    </div>
  );
}

import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Instagram, Menu, UserRound, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ButtonLink } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { Logo } from '@/components/ui/Logo';
import { useAuth } from '@/context/AuthContext';
import { navLinks } from '@/lib/constants';
import { cn } from '@/lib/utils';

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const { user, isAdmin } = useAuth();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setOpen(false), [location.pathname, location.hash]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const onKeyDown = (event: KeyboardEvent) => event.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="flex h-7 items-center justify-center bg-ink px-4 text-[8px] font-medium uppercase tracking-[0.24em] text-ivory/80 sm:text-[9px]">
        <span>Una experiencia de belleza en Ciudad de México</span>
        <span className="mx-3 hidden h-3 w-px bg-gold/60 sm:block" />
        <span className="hidden text-gold-light sm:inline">Agenda abierta</span>
      </div>
      <div className={cn(
        'border-b transition-all duration-500',
        scrolled || open ? 'border-ink/10 bg-ivory/95 shadow-[0_8px_30px_-20px_rgba(25,25,23,0.35)] backdrop-blur-xl' : 'border-transparent bg-ivory/70 backdrop-blur-sm',
      )}>
        <Container className="flex h-[76px] items-center justify-between lg:h-[88px]">
          <Logo compact />

          <nav className="hidden items-center gap-7 lg:flex xl:gap-9" aria-label="Navegación principal">
            {navLinks.map((link) => link.to.includes('#') ? (
              <Link key={link.to} to={link.to} className="relative py-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-graphite transition-colors hover:text-gold-dark">
                {link.label}
              </Link>
            ) : (
              <NavLink key={link.to} to={link.to} end={link.to === '/'} className={({ isActive }) => cn(
                'relative py-2 text-[10px] font-semibold uppercase tracking-[0.16em] transition-colors hover:text-gold-dark',
                isActive ? 'text-gold-dark' : 'text-graphite',
              )}>
                {({ isActive }) => (
                  <>
                    {link.label}
                    <span className={cn('absolute inset-x-0 -bottom-0.5 mx-auto h-px bg-gold transition-all', isActive ? 'w-full' : 'w-0')} />
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            {isAdmin && (
              <Link to="/admin" className="hidden rounded-full px-3 py-2 text-[9px] font-semibold uppercase tracking-[0.14em] text-gold-dark transition hover:bg-gold/10 xl:block">
                Panel
              </Link>
            )}
            <Link to={user ? '/cuenta' : '/login'} aria-label={user ? 'Mi cuenta' : 'Iniciar sesión'} className="flex h-10 w-10 items-center justify-center rounded-full text-ink transition hover:bg-ink/5 hover:text-gold-dark">
              <UserRound size={18} strokeWidth={1.5} />
            </Link>
            <ButtonLink to="/reservas" size="sm" variant="primary" className="hidden sm:inline-flex">
              Reservar cita <ArrowUpRight size={14} />
            </ButtonLink>
            <button type="button" onClick={() => setOpen((value) => !value)} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? 'Cerrar menú' : 'Abrir menú'} className="flex h-10 w-10 items-center justify-center rounded-full text-ink transition hover:bg-ink/5 lg:hidden">
              {open ? <X size={22} strokeWidth={1.5} /> : <Menu size={22} strokeWidth={1.5} />}
            </button>
          </div>
        </Container>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'calc(100dvh - 107px)' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-ink/5 bg-ivory lg:hidden"
          >
            <Container className="flex h-full flex-col py-8">
              <nav className="flex flex-col" aria-label="Navegación móvil">
                {navLinks.map((link, index) => (
                  <motion.div key={link.to} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: index * 0.05 }}>
                    <Link to={link.to} className="flex items-center justify-between border-b border-ink/10 py-5 font-display text-3xl text-ink">
                      {link.label}<ArrowUpRight size={20} className="text-gold" strokeWidth={1.3} />
                    </Link>
                  </motion.div>
                ))}
              </nav>
              <div className="mt-auto space-y-4 pt-8">
                <ButtonLink to="/reservas" variant="gold" size="lg" className="w-full">Reservar mi cita <ArrowUpRight size={16} /></ButtonLink>
                <div className="flex items-center justify-between text-xs text-muted">
                  <Link to={user ? '/cuenta' : '/login'} className="hover:text-gold-dark">{user ? 'Mi cuenta' : 'Iniciar sesión'}</Link>
                  <a href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram size={18} /></a>
                </div>
              </div>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

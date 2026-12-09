import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, GraduationCap, Sparkles } from 'lucide-react';
import { ButtonLink } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';

export function Hero() {
  const reducedMotion = useReducedMotion();
  const reveal = (delay: number) => reducedMotion ? {} : {
    initial: { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.85, delay, ease: [0.22, 1, 0.36, 1] as const },
  };

  return (
    <section className="relative overflow-hidden bg-ivory pb-16 pt-[125px] sm:pb-20 sm:pt-[145px] lg:pb-24 lg:pt-[135px]">
      <div className="pointer-events-none absolute -left-40 top-32 h-[520px] w-[520px] rounded-full bg-cream/70 blur-3xl" />
      <div className="pointer-events-none absolute right-[42%] top-24 hidden h-24 w-24 rounded-full border border-gold/15 lg:block" />
      <Container className="relative">
        <div className="grid items-center gap-14 lg:grid-cols-[1.02fr_0.98fr] lg:gap-12 xl:gap-20">
          <div className="relative z-10 max-w-2xl">
            <motion.div {...reveal(0.05)} className="mb-7 flex items-center gap-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-full border border-gold/30 text-gold-dark">
                <Sparkles size={14} strokeWidth={1.4} />
              </span>
              <span className="text-[9px] font-semibold uppercase tracking-[0.3em] text-gold-dark sm:text-[10px]">Salón de belleza & academia</span>
            </motion.div>

            <motion.h1 {...reveal(0.12)} className="font-display text-[clamp(3.35rem,7.2vw,6.4rem)] leading-[0.98] tracking-[-0.035em] text-ink">
              El arte de<br />
              sentirte <em className="font-normal italic text-gold-dark">bien.</em>
            </motion.h1>

            <motion.p {...reveal(0.2)} className="mt-7 max-w-lg text-sm leading-7 text-muted sm:text-[15px] sm:leading-8">
              Belleza que nace de ti. En MAISON BEAUTÉ combinamos técnica, calidez y atención personalizada para crear una experiencia que va más allá del espejo.
            </motion.p>

            <motion.div {...reveal(0.28)} className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <ButtonLink to="/reservas" size="lg" variant="primary">
                Reservar mi cita <ArrowUpRight size={16} />
              </ButtonLink>
              <ButtonLink to="/cursos" size="lg" variant="outline">
                <GraduationCap size={17} strokeWidth={1.5} /> Explorar academia
              </ButtonLink>
            </motion.div>

            <motion.div {...reveal(0.36)} className="mt-11 flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-ink/10 pt-6 text-[9px] font-medium uppercase tracking-[0.16em] text-muted">
              <span className="flex items-center gap-2"><span className="h-1 w-1 rounded-full bg-gold" /> Atención personalizada</span>
              <span className="flex items-center gap-2"><span className="h-1 w-1 rounded-full bg-gold" /> Productos premium</span>
              <span className="flex items-center gap-2"><span className="h-1 w-1 rounded-full bg-gold" /> Profesionales expertas</span>
            </motion.div>
          </div>

          <motion.div
            initial={reducedMotion ? false : { opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto w-full max-w-[520px] lg:mx-0 lg:ml-auto"
          >
            <div className="absolute -inset-2.5 rounded-t-[280px] rounded-b-[30px] border border-gold/35 sm:-inset-3.5" />
            <div className="relative aspect-[4/5] overflow-hidden rounded-t-[270px] rounded-b-[24px] bg-sand shadow-soft">
              <img src="/images/hero-beauty.jpg" alt="Mujer con belleza natural y maquillaje elegante en el estudio Maison Beauté" className="h-full w-full object-cover object-center" fetchPriority="high" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/15 via-transparent to-transparent" />
            </div>

            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.65 }}
              className="absolute -bottom-7 left-3 w-[172px] border border-ink/5 bg-white/95 p-4 shadow-card backdrop-blur-sm sm:-left-10 sm:bottom-10 sm:w-[205px] sm:p-5"
            >
              <img src="/images/logo-full.webp" alt="MAISON BEAUTÉ — Salón de belleza" className="mx-auto h-auto w-full" />
            </motion.div>

            <motion.div
              initial={reducedMotion ? false : { opacity: 0, rotate: -8 }}
              animate={{ opacity: 1, rotate: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="absolute -right-2 top-12 flex h-[86px] w-[86px] flex-col items-center justify-center rounded-full border border-gold/40 bg-ivory/95 text-center shadow-sm sm:-right-5 sm:top-20 sm:h-24 sm:w-24"
            >
              <span className="font-display text-xl italic text-gold-dark sm:text-2xl">Maison</span>
              <span className="mt-1 text-[6px] font-semibold uppercase tracking-[0.24em] text-muted sm:text-[7px]">Beauty atelier</span>
            </motion.div>
          </motion.div>
        </div>

        <motion.a {...reveal(0.5)} href="#experiencia" className="mt-16 hidden w-fit items-center gap-3 text-[9px] font-semibold uppercase tracking-[0.2em] text-muted transition hover:text-gold-dark lg:flex">
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-ink/15"><ArrowDown size={14} /></span>
          Descubre la experiencia
        </motion.a>
      </Container>
    </section>
  );
}

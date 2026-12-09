import { ArrowUpRight } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { ButtonLink } from '@/components/ui/Button';
import { Reveal } from '@/components/ui/Reveal';

export function CallToAction() {
  return (
    <section className="bg-ivory pb-20 sm:pb-28">
      <Container>
        <Reveal className="relative overflow-hidden rounded-[28px] bg-sand/60 px-6 py-16 text-center sm:px-12 sm:py-20">
          <div className="pointer-events-none absolute -left-16 -top-20 h-64 w-64 rounded-full border border-gold/20" />
          <div className="pointer-events-none absolute -bottom-24 -right-12 h-72 w-72 rounded-full border border-gold/20" />
          <img src="/images/logo-mark.webp" alt="" className="mx-auto h-16 w-14 object-contain opacity-80" />
          <p className="mt-5 text-[9px] font-semibold uppercase tracking-[0.3em] text-gold-dark">Tu momento es ahora</p>
          <h2 className="mx-auto mt-4 max-w-2xl font-display text-4xl leading-tight text-ink sm:text-5xl">Regálate una pausa.<br /><em className="font-normal italic text-gold-dark">Vuelve a ti.</em></h2>
          <p className="mx-auto mt-5 max-w-md text-sm leading-7 text-muted">Agenda tu próxima experiencia en Maison y déjanos cuidar de cada detalle.</p>
          <ButtonLink to="/reservas" size="lg" className="mt-8">Reservar mi cita <ArrowUpRight size={16} /></ButtonLink>
        </Reveal>
      </Container>
    </section>
  );
}

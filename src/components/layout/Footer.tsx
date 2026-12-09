import { ArrowUpRight, Facebook, Instagram, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Container } from '@/components/ui/Container';
import { Logo } from '@/components/ui/Logo';
import { business } from '@/lib/constants';

export function Footer() {
  return (
    <footer id="contacto" className="scroll-mt-28 bg-ink text-ivory">
      <Container className="py-16 sm:py-20">
        <div className="grid gap-12 border-b border-ivory/10 pb-14 md:grid-cols-2 lg:grid-cols-[1.2fr_0.7fr_0.7fr_1fr]">
          <div>
            <Logo inverted />
            <p className="mt-6 max-w-xs text-sm leading-7 text-ivory/55">
              Un espacio donde la belleza, el cuidado y el aprendizaje se encuentran. Descubre la experiencia Maison.
            </p>
            <div className="mt-6 flex gap-3">
              <a href={business.instagram} target="_blank" rel="noreferrer" aria-label="Instagram" className="flex h-10 w-10 items-center justify-center rounded-full border border-ivory/15 text-ivory/70 transition hover:border-gold hover:text-gold-light"><Instagram size={17} strokeWidth={1.5} /></a>
              <a href={business.facebook} target="_blank" rel="noreferrer" aria-label="Facebook" className="flex h-10 w-10 items-center justify-center rounded-full border border-ivory/15 text-ivory/70 transition hover:border-gold hover:text-gold-light"><Facebook size={17} strokeWidth={1.5} /></a>
              <a href={business.whatsapp} target="_blank" rel="noreferrer" aria-label="WhatsApp" className="flex h-10 w-10 items-center justify-center rounded-full border border-ivory/15 text-ivory/70 transition hover:border-gold hover:text-gold-light"><MessageCircle size={17} strokeWidth={1.5} /></a>
            </div>
          </div>

          <div>
            <h3 className="text-[10px] font-semibold uppercase tracking-[0.25em] text-gold-light">Explora</h3>
            <ul className="mt-5 space-y-3 text-sm text-ivory/60">
              <li><Link className="transition hover:text-ivory" to="/servicios">Servicios</Link></li>
              <li><Link className="transition hover:text-ivory" to="/cursos">Academia</Link></li>
              <li><Link className="transition hover:text-ivory" to="/reservas">Reservar cita</Link></li>
              <li><Link className="transition hover:text-ivory" to="/cuenta">Mi cuenta</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-[10px] font-semibold uppercase tracking-[0.25em] text-gold-light">Horarios</h3>
            <ul className="mt-5 space-y-3 text-sm text-ivory/60">
              <li className="flex justify-between gap-4"><span>Lun — Vie</span><span>9:00 — 19:00</span></li>
              <li className="flex justify-between gap-4"><span>Sábado</span><span>9:00 — 17:00</span></li>
              <li className="flex justify-between gap-4"><span>Domingo</span><span>Cerrado</span></li>
            </ul>
          </div>

          <div>
            <h3 className="text-[10px] font-semibold uppercase tracking-[0.25em] text-gold-light">Contacto</h3>
            <ul className="mt-5 space-y-4 text-sm text-ivory/60">
              <li><a href={`mailto:${business.email}`} className="flex items-start gap-3 transition hover:text-ivory"><Mail size={16} className="mt-0.5 shrink-0 text-gold" strokeWidth={1.5} />{business.email}</a></li>
              <li><a href={`tel:${business.phoneHref}`} className="flex items-start gap-3 transition hover:text-ivory"><Phone size={16} className="mt-0.5 shrink-0 text-gold" strokeWidth={1.5} />{business.phone}</a></li>
              <li className="flex items-start gap-3"><MapPin size={16} className="mt-0.5 shrink-0 text-gold" strokeWidth={1.5} />{business.location}</li>
            </ul>
            <Link to="/reservas" className="mt-6 inline-flex items-center gap-2 border-b border-gold/50 pb-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-gold-light transition hover:border-gold-light">
              Agenda tu experiencia <ArrowUpRight size={14} />
            </Link>
          </div>
        </div>
        <div className="flex flex-col gap-3 pt-6 text-[10px] text-ivory/35 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} MAISON BEAUTÉ. Todos los derechos reservados.</p>
          <p className="uppercase tracking-[0.16em]">Belleza con intención · Elegancia en cada detalle</p>
        </div>
      </Container>
    </footer>
  );
}

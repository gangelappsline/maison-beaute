import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Container } from '@/components/ui/Container';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { serviceCategories } from '@/lib/constants';
import { cn } from '@/lib/utils';

const categoryImages: Record<string, string> = {
  Cabello: '/images/service-hair.jpg',
  Uñas: '/images/service-nails.jpg',
  Maquillaje: '/images/service-makeup.jpg',
  Faciales: '/images/service-facial.jpg',
};

const categoryCopy: Record<string, string> = {
  Cabello: 'Corte, color y styling',
  Uñas: 'Cuidado y arte en tus manos',
  Maquillaje: 'Realza tu esencia',
  Faciales: 'Luminosidad y bienestar',
};

export function ServicesPreview() {
  return (
    <section id="experiencia" className="scroll-mt-28 bg-ivory py-20 sm:py-28">
      <Container>
        <Reveal className="flex flex-col gap-7 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading eyebrow="Nuestros servicios" title={<>Un ritual de belleza<br /><em className="font-normal italic text-gold-dark">hecho para ti.</em></>} description="Cada detalle está pensado para consentirte. Descubre nuestros servicios y encuentra tu próximo momento de cuidado." />
          <Link to="/servicios" className="group inline-flex w-fit items-center gap-3 border-b border-ink/20 pb-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-ink transition hover:border-gold hover:text-gold-dark">
            Ver todos los servicios <ArrowUpRight size={15} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {serviceCategories.filter((category) => category !== 'Todos').map((category, index) => (
            <Reveal key={category} delay={index * 0.08}>
              <Link to={`/servicios?categoria=${encodeURIComponent(category)}`} className={cn('group relative block aspect-[3/4] overflow-hidden rounded-2xl bg-cream', index % 2 === 1 && 'sm:mt-8')}>
                <img src={categoryImages[category]} alt={`Servicios de ${category.toLowerCase()} en Maison Beauté`} loading="lazy" className="h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.08]" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/10 to-transparent" />
                <span className="absolute left-5 top-5 text-[10px] tracking-[0.18em] text-white/70">0{index + 1}</span>
                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                  <h3 className="font-display text-3xl text-white">{category}</h3>
                  <p className="mt-1 text-[10px] text-white/65">{categoryCopy[category]}</p>
                  <div className="mt-5 flex items-center justify-between border-t border-white/25 pt-4">
                    <span className="text-[8px] font-semibold uppercase tracking-[0.18em] text-white/80">Descubrir</span>
                    <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/40 text-white transition group-hover:border-gold group-hover:bg-gold"><ArrowUpRight size={14} /></span>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

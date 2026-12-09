import { Award, HeartHandshake, Leaf, Sparkles } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { Reveal } from '@/components/ui/Reveal';

const values = [
  { icon: Sparkles, title: 'Belleza con intención', text: 'Realzamos lo que ya te hace única.' },
  { icon: HeartHandshake, title: 'Cercanía genuina', text: 'Te escuchamos antes de transformar.' },
  { icon: Award, title: 'Excelencia profesional', text: 'Técnica, precisión y productos premium.' },
  { icon: Leaf, title: 'Cuidado consciente', text: 'Experiencias que nutren por dentro y fuera.' },
];

export function AboutPreview() {
  return (
    <section id="nosotros" className="scroll-mt-28 overflow-hidden bg-cream/60 py-20 sm:py-28">
      <Container>
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal className="relative mx-auto w-full max-w-[560px] pb-10 pr-5 sm:pb-14 sm:pr-10">
            <div className="aspect-[5/6] overflow-hidden rounded-t-[220px] rounded-b-2xl">
              <img src="/images/service-facial.jpg" alt="Tratamiento facial en un espacio de bienestar Maison Beauté" loading="lazy" className="h-full w-full object-cover" />
            </div>
            <div className="absolute bottom-0 right-0 w-[46%] overflow-hidden rounded-2xl border-[6px] border-cream/60 bg-cream shadow-card">
              <img src="/images/service-hair.jpg" alt="Detalle de un styling de cabello en Maison Beauté" loading="lazy" className="aspect-square h-full w-full object-cover" />
            </div>
            <div className="absolute -left-3 top-1/2 hidden -translate-y-1/2 rotate-180 text-[8px] font-semibold uppercase tracking-[0.35em] text-gold-dark [writing-mode:vertical-rl] sm:block">The Maison experience</div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-9 bg-gold" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.28em] text-gold-dark">Bienvenida a Maison</span>
            </div>
            <h2 className="font-display text-4xl leading-[1.12] text-ink sm:text-5xl lg:text-6xl">Más que un salón,<br /><em className="font-normal italic text-gold-dark">un espacio para ti.</em></h2>
            <p className="mt-6 max-w-xl text-sm leading-7 text-muted">
              Creemos en una belleza que se siente, no solo se ve. Por eso creamos un refugio de calma y estilo donde cada visita se convierte en un momento para reconectar contigo.
            </p>
            <p className="mt-4 max-w-xl text-sm leading-7 text-muted">
              Nuestro equipo combina experiencia, sensibilidad y las mejores técnicas para acompañarte en cada etapa, sin perder de vista tu esencia.
            </p>
            <div className="mt-9 grid gap-6 sm:grid-cols-2">
              {values.map(({ icon: Icon, title, text }) => (
                <div key={title} className="flex gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold/25 text-gold-dark"><Icon size={17} strokeWidth={1.4} /></span>
                  <div>
                    <h3 className="text-xs font-semibold text-ink">{title}</h3>
                    <p className="mt-1 text-[11px] leading-5 text-muted">{text}</p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

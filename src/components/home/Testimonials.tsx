import { Quote, Star } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { testimonials } from '@/data/demo';

export function Testimonials() {
  return (
    <section className="bg-ivory py-20 sm:py-28">
      <Container>
        <Reveal>
          <SectionHeading eyebrow="Nuestra comunidad" title={<>Historias que nos<br /><em className="font-normal italic text-gold-dark">hacen florecer.</em></>} description="La confianza de nuestras clientas y alumnas es nuestro regalo más valioso." align="center" />
        </Reveal>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <Reveal key={testimonial.id} delay={index * 0.08}>
              <figure className="relative flex h-full flex-col rounded-2xl border border-ink/5 bg-white p-7 sm:p-8">
                <Quote size={30} className="absolute right-7 top-7 text-gold/15" strokeWidth={1} />
                <div className="flex gap-1 text-gold" aria-label={`${testimonial.rating} de 5 estrellas`}>
                  {Array.from({ length: testimonial.rating }).map((_, star) => <Star key={star} size={12} fill="currentColor" strokeWidth={0} />)}
                </div>
                <blockquote className="mt-6 flex-1 font-display text-lg leading-8 text-graphite">“{testimonial.texto}”</blockquote>
                <figcaption className="mt-7 border-t border-ink/[0.08] pt-5">
                  <p className="text-xs font-semibold text-ink">{testimonial.nombre}</p>
                  <p className="mt-1 text-[9px] uppercase tracking-[0.15em] text-gold-dark">{testimonial.servicio}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

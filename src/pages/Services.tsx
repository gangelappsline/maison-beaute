import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, SlidersHorizontal } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ServiceCard } from '@/components/services/ServiceCard';
import { ButtonLink } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { Alert, EmptyState, Spinner } from '@/components/ui/Feedback';
import { PageHero } from '@/components/ui/PageHero';
import { useServices } from '@/hooks/useCatalog';
import { serviceCategories } from '@/lib/constants';
import { cn } from '@/lib/utils';

export default function Services() {
  const { data, loading, error } = useServices();
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get('categoria') ?? 'Todos';
  const [category, setCategory] = useState(serviceCategories.includes(initialCategory) ? initialCategory : 'Todos');

  useEffect(() => setCategory(initialCategory), [initialCategory]);

  const filtered = useMemo(() => category === 'Todos' ? data : data.filter((service) => service.categoria === category), [category, data]);

  const selectCategory = (value: string) => {
    setCategory(value);
    if (value === 'Todos') setSearchParams({});
    else setSearchParams({ categoria: value });
  };

  return (
    <>
      <PageHero eyebrow="Salón Maison" title={<>Nuestros <em className="font-normal italic text-gold-dark">servicios.</em></>} description="Técnica, precisión y cuidado en cada detalle. Encuentra el ritual perfecto para tu estilo y elige el momento que mejor se adapte a ti.">
        <ButtonLink to="/reservas" size="md">Agendar una cita <ArrowUpRight size={15} /></ButtonLink>
      </PageHero>

      <section className="bg-ivory py-16 sm:py-20">
        <Container>
          <div className="flex flex-col gap-6 border-b border-ink/10 pb-7 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-muted"><SlidersHorizontal size={15} className="text-gold-dark" /> Filtrar por categoría</div>
            <div className="flex flex-wrap gap-2">
              {serviceCategories.map((item) => (
                <button key={item} type="button" onClick={() => selectCategory(item)} className={cn(
                  'rounded-full border px-4 py-2.5 text-[10px] font-medium transition-all',
                  category === item ? 'border-ink bg-ink text-ivory' : 'border-ink/15 bg-transparent text-graphite hover:border-gold hover:text-gold-dark',
                )}>{item}</button>
              ))}
            </div>
          </div>

          <div className="mt-8 flex items-center justify-between text-xs text-muted">
            <p>{filtered.length} {filtered.length === 1 ? 'servicio disponible' : 'servicios disponibles'}</p>
            <p className="hidden sm:block">Precios en MXN</p>
          </div>

          {loading ? <Spinner label="Preparando nuestros servicios…" /> : error ? <div className="mt-8"><Alert>{error}</Alert></div> : filtered.length === 0 ? (
            <div className="mt-8"><EmptyState title="Pronto tendremos servicios aquí" description="No encontramos servicios en esta categoría. Explora las demás opciones." action={<ButtonLink to="/reservas" variant="outline">Hablar con nosotros</ButtonLink>} /></div>
          ) : (
            <motion.div layout className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              <AnimatePresence mode="popLayout">
                {filtered.map((service, index) => (
                  <motion.div key={service.id} layout initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.97 }} transition={{ duration: 0.35, delay: Math.min(index * 0.04, 0.2) }}>
                    <ServiceCard service={service} index={index} />
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          )}
        </Container>
      </section>

      <section className="border-t border-ink/5 bg-cream/50 py-14">
        <Container className="flex flex-col items-center justify-between gap-6 text-center sm:flex-row sm:text-left">
          <div>
            <h2 className="font-display text-3xl text-ink">¿No sabes qué elegir?</h2>
            <p className="mt-2 text-sm text-muted">Cuéntanos qué necesitas y te ayudamos a diseñar tu experiencia.</p>
          </div>
          <ButtonLink to="/reservas" variant="outline">Recibir asesoría <ArrowUpRight size={15} /></ButtonLink>
        </Container>
      </section>
    </>
  );
}

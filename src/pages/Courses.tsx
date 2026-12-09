import { ArrowUpRight, BadgeCheck, BookOpen, UsersRound } from 'lucide-react';
import { CourseCard } from '@/components/courses/CourseCard';
import { ButtonLink } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { Alert, EmptyState, Spinner } from '@/components/ui/Feedback';
import { PageHero } from '@/components/ui/PageHero';
import { Reveal } from '@/components/ui/Reveal';
import { useCourses } from '@/hooks/useCatalog';

export default function Courses() {
  const { data, loading, error } = useCourses();

  return (
    <>
      <PageHero eyebrow="Academia Maison" title={<>Aprende. Practica.<br /><em className="font-normal italic text-gold-dark">Inspira.</em></>} description="Formación de belleza con una mirada actual, práctica y profundamente humana. Desarrolla tu talento junto a profesionales que aman lo que hacen.">
        <ButtonLink to="/cursos" variant="outline" className="pointer-events-none hidden">Explorar</ButtonLink>
        <div className="flex flex-wrap gap-x-7 gap-y-3 text-[9px] font-semibold uppercase tracking-[0.16em] text-muted">
          <span className="flex items-center gap-2"><BadgeCheck size={15} className="text-gold-dark" /> Certificación</span>
          <span className="flex items-center gap-2"><BookOpen size={15} className="text-gold-dark" /> Clases prácticas</span>
          <span className="flex items-center gap-2"><UsersRound size={15} className="text-gold-dark" /> Grupos pequeños</span>
        </div>
      </PageHero>

      <section className="bg-ivory py-16 sm:py-24">
        <Container>
          {loading ? <Spinner label="Cargando la academia…" /> : error ? <Alert>{error}</Alert> : data.length === 0 ? (
            <EmptyState title="Nuevos cursos en camino" description="Estamos preparando la próxima generación de experiencias Maison. Muy pronto compartiremos las fechas." />
          ) : (
            <div className="grid gap-7 md:grid-cols-2 xl:grid-cols-3">
              {data.map((course, index) => <Reveal key={course.id} delay={index * 0.07}><CourseCard course={course} /></Reveal>)}
            </div>
          )}

          <Reveal className="mt-16 overflow-hidden rounded-2xl border border-gold/20 bg-cream/50 p-8 sm:p-10">
            <div className="flex flex-col items-start justify-between gap-7 md:flex-row md:items-center">
              <div className="max-w-2xl">
                <p className="text-[9px] font-semibold uppercase tracking-[0.25em] text-gold-dark">Formación a tu medida</p>
                <h2 className="mt-3 font-display text-3xl text-ink sm:text-4xl">¿Buscas algo diferente?</h2>
                <p className="mt-3 text-sm leading-7 text-muted">Cuéntanos tus objetivos y diseñaremos una ruta de aprendizaje personalizada para ti o para tu equipo.</p>
              </div>
              <ButtonLink to="/#contacto" variant="primary">Solicitar información <ArrowUpRight size={15} /></ButtonLink>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}

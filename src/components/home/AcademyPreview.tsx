import { ArrowUpRight, GraduationCap } from 'lucide-react';
import { Link } from 'react-router-dom';
import { CourseCard } from '@/components/courses/CourseCard';
import { Container } from '@/components/ui/Container';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { demoCourses } from '@/data/demo';
import { useCourses } from '@/hooks/useCatalog';

export function AcademyPreview() {
  const { data } = useCourses();
  const courses = data.length ? data.slice(0, 2) : demoCourses.slice(0, 2);

  return (
    <section className="relative overflow-hidden bg-ink py-20 text-ivory sm:py-28">
      <div className="pointer-events-none absolute -right-32 -top-32 h-[420px] w-[420px] rounded-full border border-gold/15" />
      <div className="pointer-events-none absolute -right-16 -top-16 h-[300px] w-[300px] rounded-full border border-gold/10" />
      <Container className="relative">
        <div className="grid items-end gap-10 lg:grid-cols-[1fr_0.7fr]">
          <Reveal>
            <SectionHeading eyebrow="Academia Maison" title={<>Tu próximo capítulo<br /><em className="font-normal italic text-gold-light">empieza aquí.</em></>} description="Aprende de profesionales en activo y desarrolla una carrera que te apasione. Formación práctica, cercana y con certificación." inverted />
          </Reveal>
          <Reveal delay={0.1} className="lg:pb-2">
            <Link to="/cursos" className="group inline-flex items-center gap-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-gold-light">
              <span className="flex h-12 w-12 items-center justify-center rounded-full border border-gold/40 transition group-hover:bg-gold group-hover:text-white"><ArrowUpRight size={18} /></span>
              Conoce todos los cursos
            </Link>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {courses.map((course, index) => (
            <Reveal key={course.id} delay={index * 0.1}><CourseCard course={course} /></Reveal>
          ))}
        </div>

        <Reveal className="mt-10 flex flex-wrap items-center justify-center gap-x-10 gap-y-4 border-t border-ivory/10 pt-8 text-[9px] uppercase tracking-[0.18em] text-ivory/45">
          <span className="flex items-center gap-2"><GraduationCap size={15} className="text-gold" /> Grupos pequeños</span>
          <span>Práctica con modelos</span>
          <span>Certificación de finalización</span>
          <span>Mentoría profesional</span>
        </Reveal>
      </Container>
    </section>
  );
}

import { ArrowLeft } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { ButtonLink } from '@/components/ui/Button';

export default function NotFound() {
  return (
    <section className="flex min-h-[75vh] items-center bg-cream/40 pb-20 pt-36">
      <Container className="text-center">
        <p className="font-display text-8xl text-gold/40">404</p>
        <h1 className="mt-3 font-display text-4xl text-ink sm:text-5xl">Esta página no está aquí.</h1>
        <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-muted">Pero tenemos muchas experiencias esperándote. Regresa al inicio y descubre la esencia Maison.</p>
        <ButtonLink to="/" className="mt-8"><ArrowLeft size={15} /> Volver al inicio</ButtonLink>
      </Container>
    </section>
  );
}

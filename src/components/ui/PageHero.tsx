import { motion } from 'framer-motion';
import { Container } from '@/components/ui/Container';

export function PageHero({ eyebrow, title, description, children }: {
  eyebrow: string;
  title: React.ReactNode;
  description: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="relative overflow-hidden border-b border-ink/5 bg-cream/50 pb-16 pt-36 sm:pb-20 sm:pt-44">
      <div className="pointer-events-none absolute -right-24 -top-32 h-96 w-96 rounded-full border border-gold/15" />
      <div className="pointer-events-none absolute -right-10 -top-20 h-72 w-72 rounded-full border border-gold/10" />
      <Container className="relative">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="max-w-3xl">
          <div className="mb-5 flex items-center gap-3">
            <span className="h-px w-10 bg-gold" />
            <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-gold-dark">{eyebrow}</span>
          </div>
          <h1 className="font-display text-5xl leading-[1.05] text-ink sm:text-6xl lg:text-7xl">{title}</h1>
          <p className="mt-6 max-w-2xl text-sm leading-7 text-muted sm:text-base">{description}</p>
          {children && <div className="mt-8">{children}</div>}
        </motion.div>
      </Container>
    </section>
  );
}

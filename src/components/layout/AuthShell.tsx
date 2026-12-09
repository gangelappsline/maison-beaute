import { ArrowLeft, ShieldCheck, Sparkles } from 'lucide-react';
import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Logo } from '@/components/ui/Logo';

export function AuthShell({ children, title, subtitle }: { children: ReactNode; title: string; subtitle: string }) {
  return (
    <div className="grid min-h-screen bg-ivory lg:grid-cols-[1fr_0.9fr]">
      <div className="flex flex-col px-5 py-6 sm:px-10 lg:px-16 xl:px-24">
        <div className="flex items-center justify-between">
          <Logo compact />
          <Link to="/" className="flex items-center gap-2 text-[9px] font-semibold uppercase tracking-[0.15em] text-muted transition hover:text-gold-dark"><ArrowLeft size={13} /> Volver</Link>
        </div>
        <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center py-12">
          <div className="mb-7 flex h-10 w-10 items-center justify-center rounded-full border border-gold/30 text-gold-dark"><Sparkles size={17} strokeWidth={1.4} /></div>
          <h1 className="font-display text-4xl leading-tight text-ink sm:text-5xl">{title}</h1>
          <p className="mt-3 text-sm leading-7 text-muted">{subtitle}</p>
          <div className="mt-8">{children}</div>
        </div>
        <p className="flex items-center justify-center gap-2 text-center text-[9px] uppercase tracking-[0.15em] text-muted"><ShieldCheck size={13} className="text-gold-dark" /> Tus datos están protegidos</p>
      </div>
      <div className="relative hidden overflow-hidden lg:block">
        <img src="/images/hero-beauty.jpg" alt="La experiencia de belleza Maison Beauté" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/65 via-transparent to-ink/10" />
        <div className="absolute inset-x-0 bottom-0 p-12 xl:p-16">
          <p className="text-[9px] font-semibold uppercase tracking-[0.3em] text-gold-light">The Maison experience</p>
          <p className="mt-4 max-w-md font-display text-4xl leading-tight text-ivory">Un espacio para cuidarte,<br /><em className="font-normal italic text-gold-light">un momento para ti.</em></p>
        </div>
      </div>
    </div>
  );
}

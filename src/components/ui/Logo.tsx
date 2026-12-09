import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';

interface LogoProps {
  className?: string;
  inverted?: boolean;
  compact?: boolean;
}

export function Logo({ className, inverted = false, compact = false }: LogoProps) {
  return (
    <Link to="/" aria-label="MAISON BEAUTÉ — Ir al inicio" className={cn('group flex items-center gap-2.5', className)}>
      <img
        src="/images/logo-mark.webp"
        alt=""
        className={cn('object-contain transition-transform duration-500 group-hover:scale-105', compact ? 'h-10 w-9' : 'h-12 w-11')}
      />
      <span className="flex flex-col">
        <span className={cn('font-display text-[17px] font-semibold leading-none tracking-[0.08em] sm:text-[19px]', inverted ? 'text-ivory' : 'text-ink')}>
          MAISON BEAUTÉ
        </span>
        <span className={cn('mt-1.5 text-[7px] font-medium uppercase tracking-[0.36em] sm:text-[8px]', inverted ? 'text-ivory/65' : 'text-gold-dark')}>
          Salón de belleza
        </span>
      </span>
    </Link>
  );
}

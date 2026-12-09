import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface SectionHeadingProps {
  eyebrow?: string;
  title: ReactNode;
  description?: string;
  align?: 'left' | 'center';
  inverted?: boolean;
  className?: string;
}

export function SectionHeading({ eyebrow, title, description, align = 'left', inverted = false, className }: SectionHeadingProps) {
  return (
    <div className={cn('max-w-2xl', align === 'center' && 'mx-auto text-center', className)}>
      {eyebrow && (
        <div className={cn('mb-4 flex items-center gap-3', align === 'center' && 'justify-center')}>
          <span className="h-px w-8 bg-gold" />
          <span className="text-[10px] font-semibold uppercase tracking-[0.28em] text-gold-dark">{eyebrow}</span>
          {align === 'center' && <span className="h-px w-8 bg-gold" />}
        </div>
      )}
      <h2 className={cn('font-display text-4xl leading-[1.12] sm:text-5xl', inverted ? 'text-ivory' : 'text-ink')}>{title}</h2>
      {description && <p className={cn('mt-5 text-sm leading-7', inverted ? 'text-ivory/65' : 'text-muted')}>{description}</p>}
    </div>
  );
}

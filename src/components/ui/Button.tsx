import { forwardRef, type ButtonHTMLAttributes } from 'react';
import { Link, type LinkProps } from 'react-router-dom';
import { LoaderCircle } from 'lucide-react';
import { cn } from '@/lib/utils';

type Variant = 'primary' | 'gold' | 'outline' | 'light' | 'ghost' | 'danger';
type Size = 'sm' | 'md' | 'lg';

const variants: Record<Variant, string> = {
  primary: 'bg-ink text-ivory hover:bg-graphite border border-ink',
  gold: 'bg-gold text-white hover:bg-gold-dark border border-gold',
  outline: 'border border-ink/25 text-ink hover:border-gold hover:text-gold-dark bg-transparent',
  light: 'border border-ink/10 bg-white text-ink hover:border-gold hover:text-gold-dark',
  ghost: 'border border-transparent text-ink hover:bg-ink/5',
  danger: 'border border-danger/30 text-danger hover:bg-danger hover:text-white',
};

const sizes: Record<Size, string> = {
  sm: 'h-10 px-4 text-[11px]',
  md: 'h-12 px-6 text-[11px]',
  lg: 'h-14 px-8 text-xs',
};

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  loading?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { className, variant = 'primary', size = 'md', loading, children, disabled, type = 'button', ...props },
  ref,
) {
  return (
    <button
      ref={ref}
      type={type}
      disabled={disabled || loading}
      className={cn(
        'group inline-flex items-center justify-center gap-2.5 rounded-full font-medium uppercase tracking-[0.16em] transition-all duration-300 disabled:cursor-not-allowed disabled:opacity-50',
        variants[variant],
        sizes[size],
        className,
      )}
      {...props}
    >
      {loading && <LoaderCircle size={15} className="animate-spin" aria-hidden="true" />}
      {children}
    </button>
  );
});

interface ButtonLinkProps extends LinkProps {
  variant?: Variant;
  size?: Size;
}

export function ButtonLink({ className, variant = 'primary', size = 'md', children, ...props }: ButtonLinkProps) {
  return (
    <Link
      className={cn(
        'group inline-flex items-center justify-center gap-2.5 rounded-full font-medium uppercase tracking-[0.16em] transition-all duration-300',
        variants[variant],
        sizes[size],
        className,
      )}
      {...props}
    >
      {children}
    </Link>
  );
}

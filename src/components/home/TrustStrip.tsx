import { Scissors, Sparkles, Flower2, Palette } from 'lucide-react';
import { Container } from '@/components/ui/Container';

const items = [
  { icon: Scissors, label: 'Cabello' },
  { icon: Flower2, label: 'Uñas' },
  { icon: Palette, label: 'Maquillaje' },
  { icon: Sparkles, label: 'Tratamientos faciales' },
];

export function TrustStrip() {
  return (
    <div className="border-y border-ink/[0.08] bg-white/60">
      <Container className="grid grid-cols-2 divide-x divide-ink/[0.08] py-5 sm:grid-cols-4 sm:py-6">
        {items.map(({ icon: Icon, label }) => (
          <div key={label} className="flex items-center justify-center gap-2.5 px-2 text-[8px] font-semibold uppercase tracking-[0.16em] text-muted sm:gap-3 sm:text-[9px]">
            <Icon size={16} strokeWidth={1.3} className="text-gold-dark" /> {label}
          </div>
        ))}
      </Container>
    </div>
  );
}

import type { ReactNode } from 'react';
import { Container } from './Container';

/** A full-width band with the site's vertical rhythm. `night` is the dark band. */
export function Section({ children, tone = 'light', id, className = '' }: { children: ReactNode; tone?: 'light' | 'night'; id?: string; className?: string }) {
  const style = tone === 'night' ? 'bg-night text-night-ink' : '';
  return (
    <section id={id} className={`py-24 md:py-32 ${style} ${className}`}>
      <Container>{children}</Container>
    </section>
  );
}

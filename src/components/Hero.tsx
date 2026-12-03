import type { ReactNode } from 'react';
import { Button } from './Button';
import { Container } from './Container';
import { Eyebrow } from './Eyebrow';
import type { Cta, Link } from './types';

export type HeroProps = {
  eyebrow?: string;
  heading: string;
  /** Second line, set in the serif italic and the accent colour. */
  headingAccent?: string;
  ctas?: Cta[];
  /** Optional index of links shown beside the heading on wide screens (the services, numbered). */
  index?: { heading: string; links: Link[] };
  /** The lead paragraph(s). */
  children?: ReactNode;
};

/** Page-opening block: eyebrow, the page's single <h1>, lead and calls to action, rising in on load. */
export function Hero({ eyebrow, heading, headingAccent, ctas = [], index, children }: HeroProps) {
  return (
    <section className="border-b border-line">
      <Container className="grid gap-16 py-20 md:py-28 lg:grid-cols-12 lg:gap-10 lg:py-36">
        <div className="lg:col-span-8">
          {eyebrow && <Eyebrow className="motion-safe:animate-rise">{eyebrow}</Eyebrow>}
          <h1 className="mt-8 text-display motion-safe:animate-rise motion-safe:anim-delay-100">
            {heading}
            {headingAccent && (
              <>
                <br />
                <em className="text-accent">{headingAccent}</em>
              </>
            )}
          </h1>
          {children && (
            <div className="mt-8 max-w-measure text-lg leading-relaxed text-ink-soft md:text-xl motion-safe:animate-rise motion-safe:anim-delay-200">
              {children}
            </div>
          )}
          {ctas.length > 0 && (
            <div className="mt-10 flex flex-wrap gap-4 motion-safe:animate-rise motion-safe:anim-delay-300">
              {ctas.map((cta) => (
                <Button key={cta.href} {...cta} />
              ))}
            </div>
          )}
        </div>
        {index && (
          <nav aria-label={index.heading} className="self-end lg:col-span-4 motion-safe:animate-rise motion-safe:anim-delay-400">
            <p className="text-eyebrow font-medium text-ink-muted uppercase">{index.heading}</p>
            <ol className="mt-4 border-t border-line">
              {index.links.map((link, i) => (
                <li key={link.href} className="border-b border-line">
                  <a href={link.href} className="group flex items-baseline gap-4 py-4 text-ink transition-colors duration-200 hover:text-accent">
                    <span className="text-xs text-ink-muted tabular-nums">{String(i + 1).padStart(2, '0')}</span>
                    <span className="font-serif text-lg">{link.label}</span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        )}
      </Container>
    </section>
  );
}

import type { ReactNode } from 'react';
import { Icon } from './Icon';
import type { Link } from './types';

export type SectionHeaderProps = {
  heading: string;
  /** "h1" when the section is the page itself, "h2" when it sits on the home page. */
  level?: 'h1' | 'h2';
  /** When set, the heading links to the section's own page and a "more" link appears. */
  more?: Link;
  tone?: 'light' | 'night';
  /** Type size; defaults to display for a page title and title for a section. */
  size?: 'display' | 'title';
  /** Intro paragraph. */
  children?: ReactNode;
};

/** Heading block that opens a section: title and intro on the left, a link to the full page on the right. */
export function SectionHeader({ heading, level = 'h2', more, tone = 'light', size, children }: SectionHeaderProps) {
  const Heading = level;
  const night = tone === 'night';
  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
      <div className="lg:col-span-8">
        <Heading className={`${(size ?? (level === 'h1' ? 'display' : 'title')) === 'display' ? 'text-display' : 'text-title'} ${night ? 'text-night-ink' : ''}`}>
          {more ? (
            <a href={more.href} className="decoration-1 underline-offset-8 hover:underline">
              {heading}
            </a>
          ) : (
            heading
          )}
        </Heading>
        {children && (
          <div className={`mt-6 max-w-measure text-lg leading-relaxed ${night ? 'text-night-muted' : 'text-ink-muted'}`}>{children}</div>
        )}
      </div>
      {more && (
        <a
          href={more.href}
          className={`group inline-flex items-center gap-2 text-sm font-medium lg:col-span-4 lg:justify-self-end ${night ? 'text-gold' : 'text-accent'}`}
        >
          {more.label}
          <Icon name="arrow-up-right" className="size-4 transition-transform duration-200 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5" />
        </a>
      )}
    </div>
  );
}

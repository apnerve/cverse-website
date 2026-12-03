import type { ReactNode } from 'react';
import { Container } from './Container';
import { Eyebrow } from './Eyebrow';
import { Prose } from './Prose';
import { Tag } from './Tag';
import type { Link } from './types';

export type ArticleLayoutProps = {
  topic: string;
  title: string;
  summary: string;
  tags?: string[];
  facts?: { label: string; value: string }[];
  highlights?: { headline: string; caption: string }[];
  back: Link;
  /** The rendered Markdown body. */
  children: ReactNode;
};

/** One article: header with topic, title and summary; optional highlights; body beside a facts panel. */
export function ArticleLayout({ topic, title, summary, tags = [], facts = [], highlights = [], back, children }: ArticleLayoutProps) {
  return (
    <article>
      <header className="border-b border-line">
        <Container className="py-16 md:py-24">
          <Eyebrow className="motion-safe:animate-rise">{topic}</Eyebrow>
          <h1 className="mt-8 max-w-5xl text-title motion-safe:animate-rise motion-safe:anim-delay-100">{title}</h1>
          <p className="mt-8 max-w-3xl text-lg leading-relaxed text-ink-muted md:text-xl motion-safe:animate-rise motion-safe:anim-delay-200">
            {summary}
          </p>
          {tags.length > 0 && (
            <ul className="mt-8 flex flex-wrap gap-2" aria-label="Tags">
              {tags.map((t) => (
                <li key={t}>
                  <Tag>{t}</Tag>
                </li>
              ))}
            </ul>
          )}
        </Container>
      </header>

      {highlights.length > 0 && (
        <Container className="pt-16">
          <ul className="grid gap-5 md:grid-cols-3" aria-label="Highlights">
            {highlights.map((h) => (
              <li key={h.headline} className="rounded-lg border border-line bg-paper p-8">
                <p className="font-serif text-2xl leading-snug text-ink">{h.headline}</p>
                <p className="mt-3 leading-relaxed text-ink-muted">{h.caption}</p>
              </li>
            ))}
          </ul>
        </Container>
      )}

      <Container className="grid gap-16 py-16 md:py-24 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-8">
          <Prose>{children}</Prose>
          <a href={back.href} className="mt-16 inline-flex text-sm font-medium text-accent underline-offset-8 hover:underline">
            ← {back.label}
          </a>
        </div>
        {facts.length > 0 && (
          <aside className="lg:col-span-4" aria-label="At a glance">
            <dl className="rounded-lg border border-line bg-paper p-8 lg:sticky lg:top-28">
              {facts.map((f) => (
                <div key={f.label} className="border-b border-line py-4 first:pt-0 last:border-0 last:pb-0">
                  <dt className="text-eyebrow font-medium text-ink-muted uppercase">{f.label}</dt>
                  <dd className="mt-1 text-ink">{f.value}</dd>
                </div>
              ))}
            </dl>
          </aside>
        )}
      </Container>
    </article>
  );
}

import { Icon } from './Icon';
import { Tag } from './Tag';
import type { Service } from './types';

export type ServiceCardProps = Service & { number: number; headingLevel?: 'h2' | 'h3' };

/**
 * One service: number, icon, title, summary and tags. When `href` is set the whole card is a link
 * (a stretched link on the title), and it lifts slightly on hover.
 */
export function ServiceCard({ id, title, icon, tags, summary, href, number, headingLevel = 'h3' }: ServiceCardProps) {
  const Heading = headingLevel;
  return (
    <article
      id={id}
      className="group relative flex h-full scroll-mt-28 flex-col rounded-lg border border-line bg-paper p-8 transition duration-300 ease-soft hover:border-line-strong motion-safe:hover:-translate-y-1"
    >
      <div className="flex items-start justify-between">
        <span className="flex size-12 items-center justify-center rounded-md border border-line text-accent transition-colors duration-300 group-hover:border-accent">
          <Icon name={icon} className="size-5" />
        </span>
        <span className="text-xs text-ink-muted tabular-nums">{String(number).padStart(2, '0')}</span>
      </div>
      <Heading className="mt-10 text-2xl leading-tight">
        {href ? (
          <a href={href} className="after:absolute after:inset-0 after:rounded-lg">
            {title}
          </a>
        ) : (
          title
        )}
      </Heading>
      <p className="mt-4 leading-relaxed text-ink-muted">{summary}</p>
      <ul className="mt-auto flex flex-wrap gap-2 pt-8" aria-label="Focus areas">
        {tags.map((tag) => (
          <li key={tag}>
            <Tag>{tag}</Tag>
          </li>
        ))}
      </ul>
    </article>
  );
}

import { Icon } from './Icon';
import { Tag } from './Tag';
import type { ArticleSummary } from './types';

export type ArticleCardProps = ArticleSummary & { headingLevel?: 'h2' | 'h3'; readLabel?: string };

/** An article teaser: topic, title, summary and tags. The whole card links to the article. */
export function ArticleCard({ title, summary, topic, tags, href, headingLevel = 'h3', readLabel = 'Read article' }: ArticleCardProps) {
  const Heading = headingLevel;
  return (
    <article className="group relative flex h-full flex-col rounded-lg border border-line bg-paper p-8 transition duration-300 ease-soft hover:border-line-strong motion-safe:hover:-translate-y-1">
      <p className="text-eyebrow font-medium text-accent uppercase">{topic}</p>
      <Heading className="mt-6 text-2xl leading-snug">
        <a href={href} className="after:absolute after:inset-0 after:rounded-lg">
          {title}
        </a>
      </Heading>
      <p className="mt-4 line-clamp-4 leading-relaxed text-ink-muted">{summary}</p>
      {tags.length > 0 && (
        <ul className="mt-6 flex flex-wrap gap-2" aria-label="Tags">
          {tags.map((tag) => (
            <li key={tag}>
              <Tag>{tag}</Tag>
            </li>
          ))}
        </ul>
      )}
      <p aria-hidden="true" className="mt-auto flex items-center gap-2 pt-8 text-sm font-medium text-accent">
        {readLabel}
        <Icon name="arrow-right" className="size-4 transition-transform duration-200 motion-safe:group-hover:translate-x-0.5" />
      </p>
    </article>
  );
}

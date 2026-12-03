import { ArticleCard } from './ArticleCard';
import type { ArticleSummary } from './types';

export type ArticleListProps = {
  articles: ArticleSummary[];
  /** Group under topic headings (the articles index). Off for a short teaser row. */
  grouped?: boolean;
  /** Message when there is nothing to list. */
  emptyLabel?: string;
};

/** Articles as cards, optionally grouped by topic. Never ordered by date. */
export function ArticleList({ articles, grouped = false, emptyLabel = 'No articles yet.' }: ArticleListProps) {
  if (articles.length === 0) return <p className="text-ink-muted">{emptyLabel}</p>;
  const grid = (items: ArticleSummary[], level: 'h2' | 'h3') => (
    <ul className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
      {items.map((a) => (
        <li key={a.href}>
          <ArticleCard {...a} headingLevel={level} />
        </li>
      ))}
    </ul>
  );
  if (!grouped) return grid(articles, 'h3');
  const topics = [...new Set(articles.map((a) => a.topic))];
  const slug = (t: string) => `topic-${t.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
  return (
    <div className="space-y-20">
      {topics.map((topic) => (
        <section key={topic} aria-labelledby={slug(topic)}>
          <h2 id={slug(topic)} className="border-b border-line pb-4 text-2xl">
            {topic}
          </h2>
          <div className="mt-8">{grid(articles.filter((a) => a.topic === topic), 'h3')}</div>
        </section>
      ))}
    </div>
  );
}

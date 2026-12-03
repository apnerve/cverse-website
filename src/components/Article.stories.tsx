import type { Story } from '@ladle/react';
import { ArticleCard } from './ArticleCard';
import { ArticleLayout } from './ArticleLayout';
import { ArticleList } from './ArticleList';
import { Breadcrumbs } from './Breadcrumbs';
import { Prose } from './Prose';
import { articles } from './fixtures';

export default { title: 'Articles' };

const body = (
  <>
    <h2>The challenge</h2>
    <p>Sample body text. <strong>Bold</strong> and <a href="#">a link</a> inside a paragraph of long-form copy that wraps across lines.</p>
    <ul><li>First point</li><li>Second point</li></ul>
    <h2>The outcome</h2>
    <p>Another paragraph of sample text.</p>
  </>
);

export const Card: Story = () => <div className="max-w-md p-10"><ArticleCard {...articles[0]} /></div>;
export const ListGrouped: Story = () => <div className="p-10"><ArticleList articles={articles} grouped /></div>;
export const ListEmpty: Story = () => <div className="p-10"><ArticleList articles={[]} /></div>;
export const Crumbs: Story = () => <Breadcrumbs items={[{ label: 'Home', href: '#' }, { label: 'Articles', href: '#a' }, { label: 'This article', href: '#b' }]} />;
export const LongForm: Story = () => <div className="p-10"><Prose>{body}</Prose></div>;
export const Layout: Story = () => (
  <ArticleLayout topic="Case study" title={articles[0].title} summary={articles[0].summary} tags={articles[0].tags}
    facts={[{ label: 'Engagement', value: 'Proof of concept' }, { label: 'Duration', value: 'One week' }]}
    highlights={[{ headline: 'One week', caption: 'From first call to a working deployment.' }, { headline: 'GPUs off overnight', caption: 'Capacity stops on a schedule.' }]}
    back={{ label: 'All articles', href: '#' }}>
    {body}
  </ArticleLayout>
);

import type { Story } from '@ladle/react';
import { Hero } from './Hero';
import { services } from './fixtures';

export default { title: 'Sections / Hero' };

const lead = (
  <p>
    CVerse.ai is a premium <strong>AI Native Services</strong> company. We design, engineer, and deploy high-performance custom AI
    systems and agentic workflows, combining advanced deep-tech expertise with battle-tested deployment architectures.
  </p>
);
const ctas = [
  { label: 'Explore Services', href: '#', variant: 'primary' as const },
  { label: 'Enterprise Solutions', href: '#', variant: 'secondary' as const },
];

export const WithIndex: Story = () => (
  <Hero eyebrow="Elite AI Native Services Partner" heading="Architecting AI Systems" headingAccent="at Enterprise Scale" ctas={ctas}
    index={{ heading: 'Services', links: services.map((s) => ({ label: s.title, href: '#' })) }}>
    {lead}
  </Hero>
);
export const Plain: Story = () => (
  <Hero eyebrow="Elite AI Native Services Partner" heading="Architecting AI Systems" headingAccent="at Enterprise Scale" ctas={ctas}>{lead}</Hero>
);

import type { Story } from '@ladle/react';
import { SectionHeader } from './SectionHeader';

export default { title: 'Sections / SectionHeader' };

const intro = <p>We deliver end-to-end bespoke AI services designed to integrate perfectly with the mission-critical systems of forward-thinking enterprises.</p>;

export const OnHomePage: Story = () => (
  <div className="p-10"><SectionHeader heading="Our AI Native Services" more={{ label: 'All services', href: '#' }}>{intro}</SectionHeader></div>
);
export const AsPageTitle: Story = () => (
  <div className="p-10"><SectionHeader heading="Our AI Native Services" level="h1">{intro}</SectionHeader></div>
);
export const Night: Story = () => (
  <div className="bg-night p-10"><SectionHeader heading="Engineered for Enterprise Scale" tone="night" more={{ label: 'Enterprise', href: '#' }} /></div>
);

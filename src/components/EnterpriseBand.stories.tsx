import type { Story } from '@ladle/react';
import { CapabilityItem } from './CapabilityItem';
import { EnterpriseBand } from './EnterpriseBand';
import { IntegrityPanel } from './IntegrityPanel';
import { capabilities } from './fixtures';

export default { title: 'Sections / Enterprise' };

const panel = { title: 'System Integrity', status: 'Real-time monitoring active' };

export const Band: Story = () => (
  <EnterpriseBand heading="Engineered for Enterprise Scale" capabilities={capabilities} panel={panel} more={{ label: 'Enterprise', href: '#' }}>
    <p>We don't just build models; we build systems. Our approach focuses on the rigorous requirements of global enterprises, ensuring reliability, security, and measurable ROI.</p>
  </EnterpriseBand>
);
export const Panel: Story = () => <div className="max-w-md bg-night p-10"><IntegrityPanel {...panel} /></div>;
export const Capability: Story = () => <div className="max-w-xl bg-night p-10"><CapabilityItem {...capabilities[0]} /></div>;

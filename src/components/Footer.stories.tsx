import type { Story } from '@ladle/react';
import { Footer } from './Footer';
import { address, services } from './fixtures';

export default { title: 'Layout / Footer' };

export const Default: Story = () => (
  <Footer homeHref="#" year={2026} legalName="CVERSE Ventures FZCO"
    tagline="The strategic partner for enterprises looking to leverage AI at scale. We build the infrastructure and intelligence that powers the next generation of industry solutions."
    servicesHeading="AI Native Services" services={services.map((s) => ({ label: s.title, href: '#' }))}
    contactHeading="Contact" email="info@cverse.ai" address={address}
    legal={[{ label: 'Privacy Policy', href: '#' }]} />
);

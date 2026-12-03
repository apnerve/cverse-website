import type { Story } from '@ladle/react';
import { ContactBlock } from './ContactBlock';
import { address } from './fixtures';

export default { title: 'Sections / Contact' };

export const Default: Story = () => (
  <div className="p-10">
    <ContactBlock heading="Get in Touch" email="info@cverse.ai" address={address} emailLabel="Email" addressLabel="Address" more={{ label: 'Contact', href: '#' }}>
      <p>The strategic partner for enterprises looking to leverage AI at scale. We build the infrastructure and intelligence that powers the next generation of industry solutions.</p>
    </ContactBlock>
  </div>
);

import type { Story } from '@ladle/react';
import { Header } from './Header';
import { nav, navCta } from './fixtures';

export default { title: 'Layout / Header' };

export const Default: Story = () => <Header homeHref="#" nav={nav} cta={navCta} />;
export const ServicesActive: Story = () => <Header homeHref="#" nav={nav} cta={navCta} currentPath="#services" />;

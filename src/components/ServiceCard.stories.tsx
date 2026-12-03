import type { Story } from '@ladle/react';
import { ServiceCard } from './ServiceCard';
import { ServiceGrid } from './ServiceGrid';
import { services } from './fixtures';

export default { title: 'Sections / Services' };

export const Card: Story = () => <div className="max-w-sm p-10"><ServiceCard {...services[0]} number={1} /></div>;
export const CardWithoutLink: Story = () => <div className="max-w-sm p-10"><ServiceCard {...services[1]} href={undefined} number={2} /></div>;
export const Grid: Story = () => <div className="p-10"><ServiceGrid services={services} /></div>;

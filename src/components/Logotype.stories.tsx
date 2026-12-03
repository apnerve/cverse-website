import type { Story } from '@ladle/react';
import { Logotype } from './Logotype';

export default { title: 'Brand / Logotype' };

export const OnStone: Story = () => <div className="p-10 text-ink"><Logotype className="h-10" /></div>;
export const OnNight: Story = () => <div className="bg-night p-10 text-night-ink"><Logotype className="h-10" tone="night" /></div>;
export const Sizes: Story = () => (
  <div className="flex flex-col gap-6 p-10 text-ink">
    {['h-4', 'h-5', 'h-6', 'h-10', 'h-16'].map((h) => <Logotype key={h} className={h} />)}
  </div>
);

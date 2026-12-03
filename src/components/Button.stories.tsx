import type { Story } from '@ladle/react';
import { Button } from './Button';

export default { title: 'Primitives / Button' };

export const Variants: Story = () => (
  <div className="flex flex-wrap gap-4 p-10">
    <Button label="Explore Services" href="#" />
    <Button label="Enterprise Solutions" href="#" variant="secondary" />
    <Button label="Get in Touch" href="#" variant="secondary" size="sm" />
  </div>
);

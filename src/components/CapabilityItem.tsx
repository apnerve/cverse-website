import { Icon } from './Icon';
import type { Capability } from './types';

/** One enterprise capability: gold icon tile beside a title and a sentence. Sits on the night band. */
export function CapabilityItem({ title, icon, summary, headingLevel = 'h3' }: Capability & { headingLevel?: 'h2' | 'h3' }) {
  const Heading = headingLevel;
  return (
    <div className="flex gap-5 border-t border-night-line py-7">
      <span className="flex size-11 flex-none items-center justify-center rounded-md border border-night-line-strong text-gold">
        <Icon name={icon} className="size-5" />
      </span>
      <div>
        <Heading className="text-xl text-night-ink">{title}</Heading>
        <p className="mt-2 leading-relaxed text-night-muted">{summary}</p>
      </div>
    </div>
  );
}

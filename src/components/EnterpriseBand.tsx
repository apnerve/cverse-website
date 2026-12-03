import type { ReactNode } from 'react';
import { CapabilityItem } from './CapabilityItem';
import { IntegrityPanel, type IntegrityPanelProps } from './IntegrityPanel';
import { Section } from './Section';
import { SectionHeader } from './SectionHeader';
import type { Capability, Link } from './types';

export type EnterpriseBandProps = {
  heading: string;
  level?: 'h1' | 'h2';
  more?: Link;
  capabilities: Capability[];
  panel: IntegrityPanelProps;
  /** Intro paragraph. */
  children?: ReactNode;
};

/** The dark band: heading, intro and capabilities on the left, the status panel on the right. */
export function EnterpriseBand({ heading, level = 'h2', more, capabilities, panel, children }: EnterpriseBandProps) {
  return (
    <Section tone="night">
      <div className="grid gap-16 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-6">
          <SectionHeader heading={heading} level={level} more={more} tone="night" size="title">
            {children}
          </SectionHeader>
          <div className="mt-12 border-b border-night-line">
            {capabilities.map((c) => (
              <CapabilityItem key={c.title} {...c} headingLevel={level === 'h1' ? 'h2' : 'h3'} />
            ))}
          </div>
        </div>
        <div className="lg:col-span-5 lg:col-start-8 lg:self-center">
          <IntegrityPanel {...panel} />
        </div>
      </div>
    </Section>
  );
}

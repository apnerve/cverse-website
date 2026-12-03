import type { ReactNode } from 'react';
import { Icon } from './Icon';
import { SectionHeader } from './SectionHeader';
import type { Link } from './types';

export type ContactBlockProps = {
  heading: string;
  level?: 'h1' | 'h2';
  more?: Link;
  email: string;
  address: string;
  /** Labels for the two cards. */
  emailLabel: string;
  addressLabel: string;
  children?: ReactNode;
};

/** Contact details as two large cards: email (a mailto link) and the office address. */
export function ContactBlock({ heading, level = 'h2', more, email, address, emailLabel, addressLabel, children }: ContactBlockProps) {
  const card = 'flex flex-col gap-10 rounded-lg border border-line bg-paper p-8 md:p-10';
  return (
    <div>
      <SectionHeader heading={heading} level={level} more={more}>
        {children}
      </SectionHeader>
      <div className="mt-14 grid gap-5 md:grid-cols-2">
        <a href={`mailto:${email}`} className={`group ${card} transition duration-300 ease-soft hover:border-accent motion-safe:hover:-translate-y-1`}>
          <span className="flex items-center justify-between text-ink-muted">
            <span className="text-eyebrow font-medium uppercase">{emailLabel}</span>
            <Icon name="mail" className="size-5 text-accent" />
          </span>
          <span className="font-serif text-3xl text-ink group-hover:text-accent md:text-4xl">{email}</span>
        </a>
        <div className={card}>
          <span className="flex items-center justify-between text-ink-muted">
            <span className="text-eyebrow font-medium uppercase">{addressLabel}</span>
            <Icon name="map-pin" className="size-5 text-accent" />
          </span>
          <address className="text-lg leading-relaxed text-ink not-italic">{address}</address>
        </div>
      </div>
    </div>
  );
}

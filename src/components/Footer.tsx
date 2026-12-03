import { Container } from './Container';
import { Icon } from './Icon';
import { Logotype } from './Logotype';
import type { Link } from './types';

export type FooterProps = {
  homeHref: string;
  tagline: string;
  legalName: string;
  year: number;
  servicesHeading: string;
  services: Link[];
  contactHeading: string;
  email: string;
  address: string;
  legal: Link[];
  /** Profiles with a URL; empty ones are left out by the page. */
  social?: Link[];
};

/** Site footer: brand and tagline, service links, contact details, then copyright and legal links. */
export function Footer(props: FooterProps) {
  const { homeHref, tagline, legalName, year, servicesHeading, services, contactHeading, email, address, legal, social = [] } = props;
  const heading = 'text-eyebrow font-medium text-ink uppercase';
  const link = 'text-ink-muted transition-colors duration-200 hover:text-accent';
  return (
    <footer className="border-t border-line bg-paper">
      <Container className="grid gap-12 py-20 md:grid-cols-12 md:gap-10">
        <div className="md:col-span-5">
          <a href={homeHref} aria-label="CVerse.ai home" className="inline-block text-ink">
            <Logotype className="h-6" title="" />
          </a>
          <p className="mt-6 max-w-sm leading-relaxed text-ink-muted">{tagline}</p>
          {social.length > 0 && (
            <ul className="mt-6 flex gap-6 text-sm">
              {social.map((s) => (
                <li key={s.href}>
                  <a href={s.href} className={link} rel="me">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
        <nav aria-label={servicesHeading} className="md:col-span-3">
          <h2 className={`font-sans ${heading}`}>{servicesHeading}</h2>
          <ul className="mt-6 space-y-3">
            {services.map((s) => (
              <li key={s.href}>
                <a href={s.href} className={link}>
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="md:col-span-4">
          <h2 className={`font-sans ${heading}`}>{contactHeading}</h2>
          <ul className="mt-6 space-y-4">
            <li className="flex gap-3">
              <Icon name="mail" className="mt-0.5 size-4 flex-none text-accent" />
              <a href={`mailto:${email}`} className={link}>
                {email}
              </a>
            </li>
            <li className="flex gap-3">
              <Icon name="globe" className="mt-1 size-4 flex-none text-accent" />
              <address className="leading-relaxed text-ink-muted not-italic">{address}</address>
            </li>
          </ul>
        </div>
      </Container>
      <Container>
        <div className="flex flex-col gap-4 border-t border-line py-8 text-sm text-ink-muted md:flex-row md:items-center md:justify-between">
        <p>
          © {year} {legalName}. All rights reserved.
        </p>
        <ul className="flex gap-6">
          {legal.map((l) => (
            <li key={l.href}>
              <a href={l.href} className={link}>
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        </div>
      </Container>
    </footer>
  );
}

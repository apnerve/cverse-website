import { ServiceCard } from './ServiceCard';
import type { Service } from './types';

/** The services as a responsive grid of cards: one, two, then four columns. */
export function ServiceGrid({ services, headingLevel }: { services: Service[]; headingLevel?: 'h2' | 'h3' }) {
  return (
    <ul className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
      {services.map((service, i) => (
        <li key={service.id}>
          <ServiceCard {...service} number={i + 1} headingLevel={headingLevel} />
        </li>
      ))}
    </ul>
  );
}

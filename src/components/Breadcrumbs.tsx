import { Container } from './Container';
import type { Link } from './types';

/** Trail from the home page to the current page. The last item is the current page and is not a link. */
export function Breadcrumbs({ items }: { items: Link[] }) {
  return (
    <Container>
      <nav aria-label="Breadcrumb" className="pt-8 text-sm text-ink-muted">
        <ol className="flex flex-wrap items-center gap-2">
          {items.map((item, i) => {
            const last = i === items.length - 1;
            return (
              <li key={item.href} className="flex items-center gap-2">
                {last ? (
                  <span aria-current="page" className="text-ink">
                    {item.label}
                  </span>
                ) : (
                  <>
                    <a href={item.href} className="transition-colors duration-200 hover:text-accent">
                      {item.label}
                    </a>
                    <span aria-hidden="true" className="text-line-strong">/</span>
                  </>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </Container>
  );
}

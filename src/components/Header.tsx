import { Button } from './Button';
import { Container } from './Container';
import { Icon } from './Icon';
import { Logotype } from './Logotype';
import type { Link } from './types';

export type HeaderProps = {
  homeHref: string;
  nav: Link[];
  cta: Link;
  /** Path of the current page, to mark its nav item. */
  currentPath?: string;
};

/**
 * Sticky top bar. On small screens the nav folds into a <details> menu, so it works without JavaScript.
 */
export function Header({ homeHref, nav, cta, currentPath }: HeaderProps) {
  const current = (href: string) => (currentPath === href ? 'page' : undefined);
  const linkStyle =
    'text-sm text-ink-muted transition-colors duration-200 hover:text-ink current:text-ink current:underline current:decoration-accent current:underline-offset-8';
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-stone/90 backdrop-blur-md">
      <Container className="flex h-18 items-center justify-between gap-8">
        <a href={homeHref} aria-label="CVerse.ai home" className="text-ink">
          <Logotype className="h-5" title="" />
        </a>
        <nav aria-label="Main" className="hidden items-center gap-10 md:flex">
          <ul className="flex items-center gap-8">
            {nav.map((item) => (
              <li key={item.href}>
                <a href={item.href} aria-current={current(item.href)} className={linkStyle}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <Button label={cta.label} href={cta.href} variant="secondary" size="sm" />
        </nav>
        <details className="group relative md:hidden">
          <summary className="flex size-10 cursor-pointer list-none items-center justify-center rounded-md border border-line text-ink">
            <Icon name="menu" className="size-5" />
            <span className="sr-only">Menu</span>
          </summary>
          <nav aria-label="Main" className="absolute right-0 mt-3 w-64 rounded-lg border border-line bg-paper p-2 shadow-lg shadow-ink/5">
            <ul>
              {[...nav, cta].map((item) => (
                <li key={item.href}>
                  <a href={item.href} aria-current={current(item.href)} className="block rounded-md px-4 py-3 text-ink hover:bg-stone">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </details>
      </Container>
    </header>
  );
}

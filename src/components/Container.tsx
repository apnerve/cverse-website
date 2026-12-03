import type { ReactNode } from 'react';

/** The site's 1392px canvas with responsive side padding. */
export function Container({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-site px-6 md:px-10 ${className}`}>{children}</div>;
}

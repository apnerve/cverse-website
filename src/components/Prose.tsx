import type { ReactNode } from 'react';

/** Wraps rendered Markdown in the site's long-form text style (the `prose-site` utility). */
export function Prose({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`prose-site max-w-measure ${className}`}>{children}</div>;
}

import type { GlobalProvider } from '@ladle/react';
import '../src/styles/global.css';

/** Every story renders on the site's stone background with its fonts and tokens. */
export const Provider: GlobalProvider = ({ children }) => <div className="min-h-screen bg-stone font-sans text-ink-soft">{children}</div>;

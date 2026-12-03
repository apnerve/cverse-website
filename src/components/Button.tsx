import { Icon } from './Icon';
import type { Cta } from './types';

const variants = {
  primary: 'bg-accent text-on-accent hover:bg-accent-hover',
  secondary: 'border border-ink/25 text-ink hover:border-ink',
  night: 'bg-gold text-night hover:bg-night-ink',
} as const;

export type ButtonProps = Cta & { tone?: keyof typeof variants; size?: 'md' | 'sm'; className?: string };

/** A link styled as a button. Primary buttons carry an arrow that nudges on hover. */
export function Button({ label, href, variant = 'primary', tone, size = 'md', className = '' }: ButtonProps) {
  const style = variants[tone ?? variant];
  const sizing = size === 'sm' ? 'h-10 px-4 text-sm' : 'h-12 px-6 text-base';
  return (
    <a
      href={href}
      className={`group inline-flex items-center justify-center gap-2 rounded-md font-medium whitespace-nowrap transition-colors duration-200 ${sizing} ${style} ${className}`}
    >
      {label}
      {variant === 'primary' && (
        <Icon name="arrow-right" className="size-4 transition-transform duration-200 motion-safe:group-hover:translate-x-0.5" />
      )}
    </a>
  );
}

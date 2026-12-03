import { Icon } from './Icon';

/** Stagger for the nine cells; literal class names so Tailwind generates them. */
const delays = [
  'motion-safe:anim-delay-0', 'motion-safe:anim-delay-200', 'motion-safe:anim-delay-400',
  'motion-safe:anim-delay-600', 'motion-safe:anim-delay-800', 'motion-safe:anim-delay-1000',
  'motion-safe:anim-delay-1200', 'motion-safe:anim-delay-1400', 'motion-safe:anim-delay-1600',
];

export type IntegrityPanelProps = { title: string; status: string };

/**
 * Decorative status panel for the enterprise band: a 3×3 grid of cells that breathe in sequence,
 * a status line and a sweeping progress bar. Pure CSS; still when reduced motion is requested.
 */
export function IntegrityPanel({ title, status }: IntegrityPanelProps) {
  return (
    <div className="rounded-lg border border-night-line bg-night-card p-8 md:p-10">
      <div aria-hidden="true" className="mx-auto grid max-w-64 grid-cols-3 gap-3">
        {delays.map((delay) => (
          <span key={delay} className={`aspect-square rounded-md bg-gold opacity-20 motion-safe:animate-cell ${delay}`} />
        ))}
      </div>
      <div className="mt-8 flex items-center gap-4 border-t border-night-line pt-8">
        <span className="flex size-11 flex-none items-center justify-center rounded-md bg-gold/10 text-gold">
          <Icon name="shield-check" className="size-5" />
        </span>
        <div>
          <p className="font-serif text-xl text-night-ink">{title}</p>
          <p className="mt-1 flex items-center gap-2 text-sm text-night-muted">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-gold motion-safe:animate-pulse" />
            {status}
          </p>
        </div>
      </div>
      <div aria-hidden="true" className="mt-6 h-0.5 overflow-hidden rounded-full bg-night-line">
        <div className="h-full origin-left bg-gold motion-safe:animate-sweep" />
      </div>
    </div>
  );
}

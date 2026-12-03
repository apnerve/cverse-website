/** The small uppercase label above a heading, with a short rule before it. */
export function Eyebrow({ children, tone = 'light', className = '' }: { children: string; tone?: 'light' | 'night'; className?: string }) {
  const style = tone === 'night' ? 'text-gold' : 'text-accent';
  return (
    <p className={`flex items-center gap-3 text-eyebrow font-medium uppercase ${style} ${className}`}>
      <span aria-hidden="true" className="h-px w-8 bg-current" />
      {children}
    </p>
  );
}

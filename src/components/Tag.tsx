/** A small outlined label, used for the technology tags on service cards. */
export function Tag({ children, tone = 'light' }: { children: string; tone?: 'light' | 'night' }) {
  const style = tone === 'night' ? 'border-night-line-strong text-night-muted' : 'border-line text-ink-muted';
  return <span className={`inline-flex items-center rounded-full border px-3 py-1 text-xs tracking-wide ${style}`}>{children}</span>;
}

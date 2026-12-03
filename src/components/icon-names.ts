/** Icon names content may use. Add a name here and its component in Icon.tsx together. */
export const ICONS = [
  'layers', 'cpu', 'workflow', 'flask-conical', 'globe', 'shield-check', 'cloud-cog',
  'mail', 'map-pin', 'arrow-right', 'arrow-up-right', 'menu',
] as const;

export type IconName = (typeof ICONS)[number];

import {
  ArrowRight, ArrowUpRight, CloudCog, Cpu, FlaskConical, Globe, Layers, MapPin, Mail, Menu, ShieldCheck, Workflow,
  type LucideIcon,
} from 'lucide-react';
import type { IconName } from './icon-names';

const icons: Record<IconName, LucideIcon> = {
  'layers': Layers,
  'cpu': Cpu,
  'workflow': Workflow,
  'flask-conical': FlaskConical,
  'globe': Globe,
  'shield-check': ShieldCheck,
  'cloud-cog': CloudCog,
  'mail': Mail,
  'map-pin': MapPin,
  'arrow-right': ArrowRight,
  'arrow-up-right': ArrowUpRight,
  'menu': Menu,
};

export type IconProps = { name: IconName; className?: string };

/** Decorative Lucide line icon at the site's 1.75 stroke. Size it with utilities ("size-5"). */
export function Icon({ name, className = 'size-5' }: IconProps) {
  const Component = icons[name];
  return <Component className={className} strokeWidth={1.75} aria-hidden="true" focusable="false" />;
}

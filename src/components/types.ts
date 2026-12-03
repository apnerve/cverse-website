/** Plain data shapes components accept. Pages map content entries onto these. */
import type { IconName } from './icon-names';

export type Link = { label: string; href: string };
export type Cta = Link & { variant?: 'primary' | 'secondary' };
export type Service = { id: string; title: string; icon: IconName; tags: string[]; summary: string; href?: string };
export type Capability = { title: string; icon: IconName; summary: string };
export type ArticleSummary = { title: string; summary: string; topic: string; tags: string[]; href: string };

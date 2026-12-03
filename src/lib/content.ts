/**
 * Reads the content collections and shapes them into the plain props components take.
 * Pages call these; components never import content.
 */
import { getCollection, getEntry } from 'astro:content';
import type { Capability, Link, Service } from '../components/types';
import { withBase } from './base';

export async function getSite() {
  const entry = await getEntry('site', 'site');
  if (!entry) throw new Error('src/content/site.yaml is missing its `site` entry');
  return entry.data;
}

export async function getPage(id: 'home' | 'about' | 'services' | 'enterprise' | 'contact' | 'articles' | 'privacy') {
  const entry = await getEntry('pages', id);
  if (!entry) throw new Error(`src/content/pages/${id}.md is missing`);
  return entry;
}

/** Path of a service's card on the services page. */
export const serviceHref = (id: string) => withBase(`/services/#${id}`);

export async function getServices(): Promise<Service[]> {
  const entries = (await getCollection('services')).sort((a, b) => a.data.order - b.data.order);
  return entries.map(({ id, data }) => ({ id, title: data.title, icon: data.icon, tags: data.tags, summary: data.summary }));
}

/** Footer and hero-index links: short service names pointing at their cards. */
export async function getServiceLinks(): Promise<Link[]> {
  const entries = (await getCollection('services')).sort((a, b) => a.data.order - b.data.order);
  return entries.map(({ id, data }) => ({ label: data.shortTitle, href: serviceHref(id) }));
}

export async function getCapabilities(): Promise<Capability[]> {
  const entries = (await getCollection('capabilities')).sort((a, b) => a.data.order - b.data.order);
  return entries.map(({ data }) => ({ title: data.title, icon: data.icon, summary: data.summary }));
}

/** Prefix a content link with the base path. */
export const linkTo = <T extends { href: string }>(l: T): T => ({ ...l, href: withBase(l.href) });

/** Path of an article. */
export const articleHref = (id: string) => withBase(`/articles/${id}/`);

/** Published articles, sorted by topic and then by `order` within it. */
export async function getArticles() {
  const entries = (await getCollection('articles', ({ data }) => !data.draft)).sort(
    (a, b) => a.data.topic.localeCompare(b.data.topic) || a.data.order - b.data.order,
  );
  return entries;
}

/** Card props for an article. */
export const articleCard = (e: Awaited<ReturnType<typeof getArticles>>[number]) => ({
  title: e.data.title,
  summary: e.data.summary,
  topic: e.data.topic,
  tags: e.data.tags,
  href: articleHref(e.id),
});

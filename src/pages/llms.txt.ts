/**
 * /llms.txt: a plain-text summary of the site for AI answer engines (llmstxt.org format),
 * generated from the same content collections as the pages.
 */
import type { APIRoute } from 'astro';
import { getArticles, getCapabilities, getPage, getServices, getSite } from '../lib/content';

export const GET: APIRoute = async () => {
  const site = await getSite();
  const url = (p: string) => new URL(p, site.url).href;
  const pages = await Promise.all((['about', 'services', 'enterprise', 'articles', 'contact', 'privacy'] as const).map(getPage));
  const services = await getServices();
  const capabilities = await getCapabilities();
  const articles = await getArticles();
  const about = pages[0];

  const lines = [
    `# ${site.name}`,
    '',
    `> ${site.seo.description}`,
    '',
    about.body?.trim().replace(/\*\*/g, '') ?? '',
    '',
    `Legal name: ${site.legalName}. Address: ${site.address.street}, ${site.address.locality} ${site.address.postalCode}, UAE. Email: ${site.email}.`,
    '',
    '## Pages',
    '',
    ...pages.map((p) => `- [${p.data.label}](${url(p.id === 'about' ? '/about/' : `/${p.id}/`)}): ${p.data.description}`),
    '',
    '## Services',
    '',
    ...services.map((s) => `- [${s.title}](${url(`/services/#${s.id}`)}): ${s.summary} Focus areas: ${s.tags.join(', ')}.`),
    '',
    '## Enterprise',
    '',
    ...capabilities.map((c) => `- ${c.title}: ${c.summary}`),
    '',
    '## Articles',
    '',
    ...articles.map((a) => `- [${a.data.title}](${url(`/articles/${a.id}/`)}): ${a.data.summary}`),
    '',
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};

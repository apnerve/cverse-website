/**
 * Content collections. All copy lives in src/content as Markdown with YAML frontmatter
 * (plus one YAML file for site-wide settings). Components never import content: pages
 * read these collections and pass plain props in.
 *
 * - pages/        one file per route; frontmatter holds headings, CTAs and SEO fields, the body holds prose
 * - services/     the four service cards, ordered by `order`
 * - capabilities/ the three enterprise capabilities, ordered by `order`
 * - articles/     long-form pieces; evergreen, ordered by topic then `order`, no publication dates shown
 * - site.yaml     company facts, navigation, footer and default SEO
 */
import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { file, glob } from 'astro/loaders';
import { ICONS } from './components/icon-names';


const link = z.object({ label: z.string(), href: z.string() });
const cta = link.extend({ variant: z.enum(['primary', 'secondary']).default('primary') });

const pages = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/pages' }),
  schema: z.object({
    /** <title> and og:title. */
    title: z.string(),
    /** Meta description and og:description. */
    description: z.string(),
    /** schema.org type of the page for JSON-LD. */
    pageType: z.enum(['WebPage', 'AboutPage', 'ContactPage', 'CollectionPage']).default('WebPage'),
    /** Name used in breadcrumbs and the nav. */
    label: z.string(),
    eyebrow: z.string().optional(),
    heading: z.string(),
    /** Second line of the heading, set in the accent italic. */
    headingAccent: z.string().optional(),
    ctas: z.array(cta).default([]),
    /** Link shown beside the section heading when this section appears on the home page. */
    more: link.optional(),
    /** Small print, e.g. the privacy page's last-updated date. */
    updated: z.string().optional(),
    /** Labels for the enterprise status panel. */
    panel: z.object({ title: z.string(), status: z.string() }).optional(),
  }),
});

const services = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/services' }),
  schema: z.object({
    title: z.string(),
    /** Short name used in the footer. */
    shortTitle: z.string(),
    order: z.number(),
    icon: z.enum(ICONS),
    tags: z.array(z.string()),
    /** Card text; also the schema.org Service description. */
    summary: z.string(),
  }),
});

const capabilities = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/capabilities' }),
  schema: z.object({
    title: z.string(),
    order: z.number(),
    icon: z.enum(ICONS),
    summary: z.string(),
  }),
});

const articles = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/articles' }),
  schema: z.object({
    title: z.string(),
    /** One-paragraph lead, shown under the title, on cards and as the meta description. */
    summary: z.string(),
    /** Groups articles on the index, e.g. "Case study", "Guide". */
    topic: z.string(),
    /** Position within its topic. Articles are not listed by date. */
    order: z.number(),
    tags: z.array(z.string()).default([]),
    /** Key facts shown beside the article, e.g. client descriptor, engagement, duration. */
    facts: z.array(z.object({ label: z.string(), value: z.string() })).default([]),
    /** Up to three headline outcomes. */
    highlights: z.array(z.object({ headline: z.string(), caption: z.string() })).max(3).default([]),
    /** Last substantive edit. Used only for search-engine metadata (dateModified), never displayed. */
    updated: z.coerce.date().optional(),
    /** Drafts are not built, linked or listed in the sitemap. */
    draft: z.boolean().default(false),
  }),
});

const site = defineCollection({
  loader: file('./src/content/site.yaml'),
  schema: z.object({
    name: z.string(),
    legalName: z.string(),
    url: z.string().url(),
    email: z.string().email(),
    /** Footer brand paragraph. */
    tagline: z.string(),
    address: z.object({
      /** As printed in the footer. */
      display: z.string(),
      street: z.string(),
      locality: z.string(),
      postalCode: z.string(),
      country: z.string(),
    }),
    nav: z.array(link),
    /** Highlighted last nav item. */
    navCta: link,
    footer: z.object({
      servicesHeading: z.string(),
      contactHeading: z.string(),
      emailLabel: z.string(),
      addressLabel: z.string(),
      legal: z.array(link),
    }),
    /** Leave a URL empty to hide that icon. */
    social: z.object({ linkedin: z.string(), twitter: z.string() }),
    seo: z.object({
      description: z.string(),
      areaServed: z.string(),
      catalogName: z.string(),
      knowsAbout: z.array(z.string()),
    }),
  }),
});

export const collections = { pages, services, capabilities, articles, site };

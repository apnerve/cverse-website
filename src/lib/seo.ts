/**
 * schema.org JSON-LD for search engines and AI answer engines, built from content so it never drifts
 * from what the page says.
 */
import { getSite, getServices } from './content';

type Crumb = { name: string; path: string };

export async function organisation() {
  const site = await getSite();
  const services = await getServices();
  return {
    '@type': 'ProfessionalService',
    '@id': `${site.url}/#organization`,
    name: site.name,
    legalName: site.legalName,
    url: site.url,
    logo: `${site.url}/favicon.svg`,
    image: `${site.url}/og-image.png`,
    email: site.email,
    description: site.seo.description,
    address: {
      '@type': 'PostalAddress',
      streetAddress: site.address.street,
      addressLocality: site.address.locality,
      postalCode: site.address.postalCode,
      addressCountry: site.address.country,
    },
    contactPoint: { '@type': 'ContactPoint', email: site.email, contactType: 'sales', areaServed: site.seo.areaServed },
    areaServed: site.seo.areaServed,
    knowsAbout: site.seo.knowsAbout,
    sameAs: Object.values(site.social).filter(Boolean),
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: site.seo.catalogName,
      itemListElement: services.map((s) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', '@id': `${site.url}/services/#${s.id}`, name: s.title, description: s.summary },
      })),
    },
  };
}

/** The graph for one page: organisation, website, the page itself and, below the home page, breadcrumbs. */
export async function pageGraph(opts: { pageType: string; title: string; description: string; canonical: string; crumbs?: Crumb[]; extra?: object[] }) {
  const site = await getSite();
  const graph: object[] = [
    await organisation(),
    { '@type': 'WebSite', '@id': `${site.url}/#website`, url: site.url, name: site.name, publisher: { '@id': `${site.url}/#organization` }, inLanguage: 'en' },
    {
      '@type': opts.pageType,
      '@id': `${opts.canonical}#webpage`,
      url: opts.canonical,
      name: opts.title,
      description: opts.description,
      isPartOf: { '@id': `${site.url}/#website` },
      about: { '@id': `${site.url}/#organization` },
      inLanguage: 'en',
    },
  ];
  if (opts.crumbs?.length) {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: [{ name: 'Home', path: '/' }, ...opts.crumbs].map((c, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: c.name,
        item: new URL(c.path, site.url).href,
      })),
    });
  }
  graph.push(...(opts.extra ?? []));
  return { '@context': 'https://schema.org', '@graph': graph };
}

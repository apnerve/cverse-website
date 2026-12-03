/** Section pages: each section of the home page also has its own page. */
export const sectionPages = ['/about/', '/services/', '/enterprise/', '/articles/', '/contact/'];
export const landingPages = ['/'];
export const legalPages = ['/privacy/'];
/** Published articles (slugs are hard-coded; tests cannot import astro:content). */
export const articlePages = ['/articles/open-weight-serving-poc/'];
export const allPages = [...landingPages, ...sectionPages, ...legalPages, ...articlePages];

/** Typefaces for headings and body. */
export const headingFont = 'Timeless Serif';
export const bodyFont = 'Timeless Sans';

/** Copy from the previous cverse.ai site that must appear verbatim, and where. */
export const liveCopy: Record<string, string[]> = {
  '/about/': [
    'Elite AI Native Services Partner',
    'Architecting AI Systems',
    'at Enterprise Scale',
    'We design, engineer, and deploy high-performance custom AI systems and agentic workflows, combining advanced deep-tech expertise with battle-tested deployment architectures.',
  ],
  '/services/': [
    'Our AI Native Services',
    'We deliver end-to-end bespoke AI services designed to integrate perfectly with the mission-critical systems of forward-thinking enterprises.',
    'Bespoke engineering of enterprise-grade conversational interfaces and LLM orchestrations.',
    'State-of-the-art predictive modelling and retail optimization services.',
    'We conceptualize and build autonomous, goal-directed AI agents',
    'Core model customization services.',
  ],
  '/enterprise/': [
    'Engineered for Enterprise Scale',
    "We don't just build models; we build systems.",
    'SOC2 compliant architectures with built-in data privacy, PII masking, and robust access controls for sensitive industrial data.',
    'System Integrity',
    'Real-time monitoring active',
  ],
  '/contact/': [
    'The strategic partner for enterprises looking to leverage AI at scale.',
    'info@cverse.ai',
    'Dubai, UAE DDP, Building A1 Dubai Silicon Oasis Dubai 341041, UAE',
  ],
};

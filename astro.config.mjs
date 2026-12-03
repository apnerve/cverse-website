// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import react from '@astrojs/react';

// https://astro.build/config
// Production domain and base path. The GitHub Pages workflow overrides both via env
// so the same code deploys at https://<user>.github.io/<repo>/ and at the root of cverse.ai.
const site = process.env.SITE_URL ?? 'https://cverse.ai';
const base = process.env.BASE_PATH ?? '/';

export default defineConfig({
  site,
  base,
  // React renders the components to static HTML at build time; no page hydrates, so no React reaches the browser.
  integrations: [react(), sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
});

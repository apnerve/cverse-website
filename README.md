# CVerse.ai website

Static brochure site built with [Astro](https://astro.build) 7, Tailwind CSS 4 and React components rendered at
build time (no JavaScript reaches the browser). The copy is the previous cverse.ai site's, verbatim; each of its
sections now also has its own page.

| Route               | Page                                                                                  |
| ------------------- | ------------------------------------------------------------------------------------- |
| `/`                 | Every section stacked: hero, services, enterprise, articles, contact. Each links to its page. |
| `/about/`           | The hero: who CVerse.ai is, with the services index.                                  |
| `/services/`        | The four services. Each card has an id, e.g. `/services/#enterprise-ai-llmops`.        |
| `/enterprise/`      | Engineered for Enterprise Scale: capabilities and the status panel.                  |
| `/articles/`        | Articles grouped by topic. Not a blog: no dates shown, no chronological feed.        |
| `/articles/<slug>/` | One article (Markdown from `src/content/articles/`).                                  |
| `/contact/`         | Email and address.                                                                    |
| `/privacy/`         | Short privacy policy. No terms page.                                                  |
| `/llms.txt`         | Plain-text summary for AI answer engines, generated from content.                    |

## Commands

```sh
npm install
npm run dev          # local dev server
npm run build        # static build to dist/
npm run ladle        # component explorer (Ladle) with a story for every component
npm run ladle:build  # static Ladle build to dist-ladle/
npm test             # Playwright: links, console errors, JSON-LD, fonts, a11y (axe), nav, reduced motion, live copy
npm run spell        # cspell over source and built HTML
npm run og-image     # regenerate public/og-image.png
npx astro check      # type-check
```

If a dev server already holds port 4321, run the tests on another port: `PORT=4398 npm test`.

## Where things live

- `src/content/` holds all copy, as Markdown with YAML frontmatter:
  - `pages/*.md`: one file per route. Frontmatter has the SEO title and description, headings, CTAs and the
    "more" link used on the home page; the body is the intro paragraph (or the whole policy for privacy).
  - `services/*.md`, `capabilities/*.md`: the service cards and enterprise capabilities, ordered by `order`.
    `icon` is a name from `src/components/icon-names.ts`.
  - `articles/*.md`: articles. The file name is the URL slug.
  - `site.yaml`: company facts, navigation, footer labels, social URLs and structured-data fields.
  - `src/content.config.ts` holds the schemas.
- `src/components/*.tsx`: props-only React components. None imports content; pages pass data in. Each has a
  `*.stories.tsx` for Ladle, with sample props in `fixtures.ts`.
- `src/pages/*.astro`: read content through `src/lib/content.ts` and compose components. No `client:*`
  directives, so React only runs at build time.
- `src/layouts/Base.astro`: `<head>` (meta, Open Graph, canonical, font preloads), header, breadcrumbs, footer.
- `src/lib/seo.ts`: JSON-LD graph (ProfessionalService with an offer catalogue, WebSite, the page, breadcrumbs).
- `src/styles/global.css`: the Tailwind config (`@theme`): colours, Timeless fonts, type scale, container width,
  animations, the `current:` variant and the `prose-site` long-form style. Use these tokens; no arbitrary
  values and no `!important`.
- `src/assets/fonts/`: Timeless Serif, Serif Italic and Sans (variable WOFF2). The licence in `LICENSE.txt` must
  stay next to the files.
- `src/assets/wordmark.svg`: the logotype. `src/components/Logotype.tsx` is generated from it; keep them in step.
- `tests/`: Playwright suites. `playwright.config.ts` builds and serves `dist/` automatically.

## Adding an article

1. Add a Markdown file to `src/content/articles/`. Give it `title`, `summary`, `topic` (e.g. "Case study",
   "Guide"), `order` (position within the topic) and `tags`. Optional: `facts` (label/value pairs shown beside
   the article), up to three `highlights`, and `updated` (used only for search-engine metadata, never shown).
2. Set `draft: true` until it is approved; drafts are not built or listed.
3. Keep `CONFIRM` notes as YAML comments in the frontmatter, not HTML comments in the body (those end up in the
   built HTML).
4. When it is published, add its route to `articlePages` in `tests/pages.ts` and any new proper nouns to `cspell.json`.

## Deployment

Live preview: https://labs.apnerve.com/cverse-website/ (repo: https://github.com/apnerve/cverse-website)

Pushes to `main` run `.github/workflows/deploy.yml`, which builds with `BASE_PATH=/<repo>/` and
`SITE_URL=https://<owner>.github.io` and publishes `dist/` to GitHub Pages. For the production domain, build
without those env vars (defaults: `/` and `https://cverse.ai`).

## Before go-live

1. **Article facts.** Review the `CONFIRM` list in the frontmatter of `open-weight-serving-poc.md`.
2. **Social links.** Set `social.linkedin` and `social.twitter` in `src/content/site.yaml`. They are hidden while empty.
3. **Domain.** `url` in `src/content/site.yaml` feeds canonical, Open Graph and JSON-LD URLs; keep it in step with
   `SITE_URL` in `astro.config.mjs`.
4. **Privacy policy** was drafted for review, not by a lawyer. Have it checked before publishing.

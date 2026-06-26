# CalcStudio SEO Architecture

This document describes how SEO is implemented across CalcStudio. All metadata and structured data flow through a small set of reusable utilities — avoid duplicating title/description logic in page components.

## Core modules

| Module | Purpose |
|--------|---------|
| `src/components/SEOHead.tsx` | Renders `<Helmet>` tags: title, description, canonical, robots, OG, Twitter, hreflang, JSON-LD |
| `src/utils/seo.ts` | Schema builders, canonical URLs, calculator-specific title/description helpers |
| `src/data/seo-meta.ts` | Static copy for homepage, category pages, and utility pages |
| `src/data/content-helpers.ts` | `buildContent`, `padFaqs` (ensures 8–15 FAQs per calculator) |
| `scripts/generate-sitemap.ts` | Generates `public/sitemap.xml` — run `npm run sitemap` after adding routes |

## Page-level usage

### Homepage (`/`)
- `STATIC_PAGE_SEO.home` + `HOME_FAQS`
- `includeOrganization` and `includeSearchAction` for Organization + WebSite schema

### Calculator pages (`/:slug`)
- `CalculatorLayout` passes unique title via `buildCalculatorSeoTitle`
- Unique description via `buildCalculatorSeoDescription`
- Schemas: WebPage, WebApplication, BreadcrumbList, FAQPage, HowTo, Article
- Rich content sections in `RichContentSections.tsx`

### Category pages (`/finance`, `/health`, …)
- Copy from `CATEGORY_SEO` in `seo-meta.ts`
- FAQs padded with `padFaqs` for schema eligibility

### Static pages
- Copy from `STATIC_PAGE_SEO`
- 404 uses `noindex, follow`

## Structured data

JSON-LD is emitted by `buildPageSchemas()` in `src/utils/seo.ts`. Types used:

- **WebSite** + **SearchAction** — homepage only
- **Organization** — homepage only
- **WebPage** — all indexable pages
- **WebApplication** — calculator pages
- **BreadcrumbList** — calculators, categories, static pages with breadcrumbs
- **FAQPage** — pages with FAQ arrays
- **HowTo** / **Article** — calculator educational content

Validate with [Google Rich Results Test](https://search.google.com/test/rich-results).

## Sitemaps

- **XML**: `public/sitemap.xml` — regenerate with `npm run sitemap`
- **HTML**: `/sitemap` — human-readable index linked from footer

## robots.txt

Located at `public/robots.txt`. Points crawlers to the XML sitemap.

## Internationalization readiness

- `buildHrefLangLinks()` emits `en` and `x-default` alternate links
- `SEO_DEFAULTS.locale` / `localeAlternate` centralize language tags
- Add locale-prefixed routes later without changing schema helpers

## Adding a new calculator

1. Register in `generic-configs.ts` or `calculators.ts`
2. Provide rich content (overview, steps, formula, examples, FAQs)
3. Run `npm run sitemap`
4. Verify unique title/description in browser devtools or Rich Results Test

## Analytics

Page views are tracked via `src/services/analytics.ts` (vendor-agnostic). Calculator usage, search, and feedback hooks are ready for future integration.

## Checklist before deploy

- [ ] `npm run build` passes
- [ ] `npm run sitemap` run after route/calculator changes
- [ ] No duplicate titles or meta descriptions
- [ ] 404/500 pages use `noindex`
- [ ] Core Web Vitals unchanged (no heavy SEO-only JS)

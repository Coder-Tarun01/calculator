import { writeFileSync } from 'fs'
import { SITE_URL } from '../src/constants/index.ts'

// Run with: npx tsx scripts/generate-sitemap.ts
const staticPages = ['', 'all-calculators', 'guides', 'sitemap', 'about', 'contact', 'privacy', 'terms']
const categories = ['finance', 'health', 'business', 'tax', 'math', 'education', 'time', 'developer']

async function main() {
  const { calculators } = await import('../src/data/calculators.ts')
  const { guides } = await import('../src/data/guides/registry.ts')
  const urls = [
    ...staticPages.map((p) => ({ loc: `${SITE_URL}/${p}`.replace(/\/$/, '/').replace(/([^:]\/)\/+/g, '$1'), priority: p === '' ? '1.0' : '0.8' })),
    ...categories.map((c) => ({ loc: `${SITE_URL}/${c}`, priority: '0.8' })),
    ...calculators.map((c) => ({ loc: `${SITE_URL}/${c.slug}`, priority: '0.9' })),
    ...guides.map((g) => ({ loc: `${SITE_URL}/guides/${g.slug}`, priority: '0.85' })),
  ]

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url><loc>${u.loc}</loc><changefreq>weekly</changefreq><priority>${u.priority}</priority></url>`,
  )
  .join('\n')}
</urlset>
`
  writeFileSync('public/sitemap.xml', xml)
  console.log(`Generated sitemap with ${urls.length} URLs`)
}

main()

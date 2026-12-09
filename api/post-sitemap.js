import fs from 'node:fs'
import path from 'node:path'

const SITE_URL = 'https://inceptivesdigital.com'
const WP_API_BASE = 'https://nextincep.wpenginepowered.com/wp-json/wp/v2'
const WP_TIMEOUT_MS = 6000
const SLUG_REDIRECTS = {
  'how-to-hire-a-mobile-app-development-company': 'how-to-hire-mobile-app-developers',
}

function escapeXml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

function toIsoUtc(gmtStr) {
  if (!gmtStr) return ''
  const normalized = gmtStr.endsWith('Z') ? gmtStr : `${gmtStr}Z`
  const d = new Date(normalized)
  return Number.isNaN(d.getTime()) ? '' : d.toISOString()
}

async function fetchAllPublishedPosts() {
  const posts = []
  for (let page = 1; page <= 20; page++) {
    const res = await fetch(
      `${WP_API_BASE}/posts?categories_exclude=53&per_page=100&page=${page}&status=publish&_fields=slug,modified_gmt,date_gmt`,
      {
        headers: { Accept: 'application/json' },
        signal: AbortSignal.timeout(WP_TIMEOUT_MS),
      }
    )
    if (!res.ok) {
      if (page === 1) throw new Error(`WP API ${res.status}`)
      break
    }
    const batch = await res.json()
    if (!Array.isArray(batch) || batch.length === 0) break
    posts.push(...batch)
    const totalPages = Number(res.headers.get('x-wp-totalpages') || 1)
    if (page >= totalPages) break
  }
  return posts
}

function loadFallbackXml() {
  const candidates = [
    path.join(process.cwd(), 'api', '_post-sitemap-fallback.xml'),
    path.join(process.cwd(), 'public', 'post-sitemap.xml'),
  ]
  for (const p of candidates) {
    try {
      if (fs.existsSync(p)) return fs.readFileSync(p, 'utf8')
    } catch {
      // Try next
    }
  }
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"></urlset>`
}

export default async function handler(req, res) {
  try {
    const posts = await fetchAllPublishedPosts()
    if (!posts.length) throw new Error('No posts returned')

    const seen = new Set()
    const entries = []
    for (const p of posts) {
      const rawSlug = String(p?.slug || '').trim().replace(/^\/+|\/+$/g, '')
      const slug = SLUG_REDIRECTS[rawSlug] || rawSlug
      if (!slug || seen.has(slug)) continue
      seen.add(slug)
      const loc = escapeXml(`${SITE_URL}/blog/${slug}`)
      const lastmod = toIsoUtc(p.modified_gmt || p.date_gmt)
      entries.push(
        lastmod
          ? `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${escapeXml(lastmod)}</lastmod>\n  </url>`
          : `  <url>\n    <loc>${loc}</loc>\n  </url>`
      )
    }

    const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries.join('\n')}\n</urlset>\n`

    res.setHeader('Content-Type', 'application/xml; charset=utf-8')
    res.setHeader('Cache-Control', 'public, s-maxage=900, stale-while-revalidate=86400')
    return res.status(200).send(xml)
  } catch {
    const fallback = loadFallbackXml()
    res.setHeader('Content-Type', 'application/xml; charset=utf-8')
    res.setHeader('Cache-Control', 'public, s-maxage=300, stale-while-revalidate=3600')
    return res.status(200).send(fallback)
  }
}

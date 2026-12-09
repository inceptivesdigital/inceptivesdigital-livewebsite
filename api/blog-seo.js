import fs from 'node:fs'
import path from 'node:path'

const SITE_URL = 'https://inceptivesdigital.com'
const WP_API_BASE = 'https://nextincep.wpenginepowered.com/wp-json/wp/v2'
const WP_TIMEOUT_MS = 8000

const HTML_ENTITIES = {
  '&amp;': '&',
  '&lt;': '<',
  '&gt;': '>',
  '&quot;': '"',
  '&#039;': "'",
  '&#39;': "'",
  '&nbsp;': ' ',
  '&rsquo;': "'",
  '&lsquo;': "'",
  '&rdquo;': '"',
  '&ldquo;': '"',
  '&ndash;': '-',
  '&mdash;': '--',
}

function decodeHtml(str = '') {
  return String(str)
    .replace(
      /&(amp|lt|gt|quot|#039|#39|nbsp|rsquo|lsquo|rdquo|ldquo|ndash|mdash);/g,
      (m) => HTML_ENTITIES[m] || m
    )
    .replace(/&#(\d+);/g, (_, code) => String.fromCharCode(Number(code)))
}

function stripTags(html = '') {
  return decodeHtml(String(html).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim())
}

function escapeHtmlText(str = '') {
  return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
}

function escapeHtmlAttr(str = '') {
  return escapeHtmlText(str).replace(/"/g, '&quot;')
}

let cachedTemplate = ''
const postHtmlCache = new Map()
const POST_CACHE_TTL_MS = 10 * 60 * 1000
const POST_CACHE_MAX_ENTRIES = 200
const EDGE_CACHE_HEADER = 'public, s-maxage=86400, stale-while-revalidate=604800'

function setEdgeCacheHeaders(res) {
  res.setHeader('Cache-Control', EDGE_CACHE_HEADER)
  res.setHeader('CDN-Cache-Control', EDGE_CACHE_HEADER)
}
async function loadBaseHtml() {
  if (cachedTemplate) return cachedTemplate
  const candidates = [
    path.join(process.cwd(), 'dist', 'index.html'),
    path.join(process.cwd(), 'index.html'),
  ]
  for (const filePath of candidates) {
    try {
      if (fs.existsSync(filePath)) {
        const html = fs.readFileSync(filePath, 'utf8')
        if (html.includes('<div id="root">')) {
          cachedTemplate = html
          return html
        }
      }
    } catch {
      // Try next candidate
    }
  }
  const res = await fetch(`${SITE_URL}/index.html`, {
    signal: AbortSignal.timeout(4000),
  })
  if (!res.ok) throw new Error('Unable to load base HTML template')
  const html = await res.text()
  cachedTemplate = html
  return html
}

async function fetchWpJson(endpoint) {
  const res = await fetch(`${WP_API_BASE}${endpoint}`, {
    headers: { Accept: 'application/json' },
    signal: AbortSignal.timeout(WP_TIMEOUT_MS),
  })
  if (!res.ok) throw new Error(`WP API ${res.status}`)
  return res.json()
}

function applySeoAndBody(baseHtml, seo, bodyHtml) {
  const safeTitle = escapeHtmlText(seo.title)
  const safeTitleAttr = escapeHtmlAttr(seo.title)
  const safeDescAttr = escapeHtmlAttr(seo.description)
  const safeCanonical = escapeHtmlAttr(seo.canonical)
  const safeRobots = escapeHtmlAttr(
    seo.robots || 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
  )
  const safeImage = escapeHtmlAttr(seo.image || `${SITE_URL}/assets/ID-logo.jpg`)

  let out = baseHtml
  out = out.replace(/<link\s+rel=["']preload["'][^>]*hero-banner[^>]*>\s*/gi, '')
  out = out.replace(/<title>[\s\S]*?<\/title>/i, `<title>${safeTitle}</title>`)
  out = out.replace(
    /<meta\s+name=["']robots["']\s+content=["'][^"']*["']\s*\/?>/i,
    `<meta name="robots" content="${safeRobots}" />`
  )
  out = out.replace(
    /<meta\s+name=["']description["']\s+content=["'][^"']*["']\s*\/?>/i,
    `<meta name="description" content="${safeDescAttr}" />`
  )
  out = out.replace(
    /<link\s+rel=["']canonical["']\s+href=["'][^"']*["']\s*\/?>/i,
    `<link rel="canonical" href="${safeCanonical}" />`
  )
  out = out.replace(
    /<meta\s+property=["']og:type["']\s+content=["'][^"']*["']\s*\/?>/i,
    `<meta property="og:type" content="${escapeHtmlAttr(seo.ogType || 'article')}" />`
  )
  out = out.replace(
    /<meta\s+property=["']og:title["']\s+content=["'][^"']*["']\s*\/?>/i,
    `<meta property="og:title" content="${safeTitleAttr}" />`
  )
  out = out.replace(
    /<meta\s+property=["']og:description["']\s+content=["'][^"']*["']\s*\/?>/i,
    `<meta property="og:description" content="${safeDescAttr}" />`
  )
  out = out.replace(
    /<meta\s+property=["']og:url["']\s+content=["'][^"']*["']\s*\/?>/i,
    `<meta property="og:url" content="${safeCanonical}" />`
  )
  out = out.replace(
    /<meta\s+property=["']og:image["']\s+content=["'][^"']*["']\s*\/?>/i,
    `<meta property="og:image" content="${safeImage}" />`
  )
  out = out.replace(
    /<meta\s+name=["']twitter:title["']\s+content=["'][^"']*["']\s*\/?>/i,
    `<meta name="twitter:title" content="${safeTitleAttr}" />`
  )
  out = out.replace(
    /<meta\s+name=["']twitter:description["']\s+content=["'][^"']*["']\s*\/?>/i,
    `<meta name="twitter:description" content="${safeDescAttr}" />`
  )
  out = out.replace(
    /<meta\s+name=["']twitter:image["']\s+content=["'][^"']*["']\s*\/?>/i,
    `<meta name="twitter:image" content="${safeImage}" />`
  )

  const preloadUrl = seo.preloadImage || (seo.image && !String(seo.image).includes('/assets/ID-logo.jpg') ? seo.image : '')
  if (preloadUrl) {
    const preloadTag = `<link rel="preload" as="image" href="${escapeHtmlAttr(preloadUrl)}" fetchpriority="high" />\n  </head>`
    out = out.replace(/<\/head>/i, preloadTag)
  }

  if (seo.jsonLd) {
    const ldScript = `<script type="application/ld+json">${JSON.stringify(seo.jsonLd).replace(/</g, '\\u003c')}</script>\n  </head>`
    out = out.replace(/<\/head>/i, ldScript)
  }

  if (seo.initialPost) {
    const postScript = `<script id="__ID_INITIAL_POST__" type="application/json">${JSON.stringify(seo.initialPost).replace(/</g, '\\u003c')}</script>\n  </head>`
    out = out.replace(/<\/head>/i, postScript)
  }

  if (seo.initialFeatured) {
    const featuredScript = `<script id="__ID_INITIAL_FEATURED__" type="application/json">${JSON.stringify(seo.initialFeatured).replace(/</g, '\\u003c')}</script>\n  </head>`
    out = out.replace(/<\/head>/i, featuredScript)
  }

  if (bodyHtml) {
    out = out.replace(
      /<div\s+id=["']root["']\s*><\/div>/i,
      `<div id="root">${bodyHtml}</div>`
    )
  }

  return out
}

export default async function handler(req, res) {
  try {
    const baseHtml = await loadBaseHtml()
    const isAuthor = req.query?.type === 'author'
    const isPressRelease = req.query?.type === 'press-release'
    const basePath = isAuthor ? 'author' : isPressRelease ? 'press-release' : 'blog'
    const rawSlug = typeof req.query?.slug === 'string' ? req.query.slug : ''
    const slug = rawSlug.trim().replace(/^\/+|\/+$/g, '')

    // Author archive: /author/:slug
    if (isAuthor) {
      if (!slug || !/^[a-z0-9_-]+$/i.test(slug)) {
        const notFoundHtml = applySeoAndBody(
          baseHtml,
          {
            title: 'Author Not Found | Inceptives Digital',
            description: 'The requested author profile could not be found.',
            canonical: `${SITE_URL}/author`,
            robots: 'noindex, nofollow',
          },
          '<main><h1>Author Not Found</h1><p><a href="/blog">Browse all articles</a></p></main>'
        )
        res.setHeader('Content-Type', 'text/html; charset=utf-8')
        return res.status(404).send(notFoundHtml)
      }

      const authorCacheKey = `author:${slug.toLowerCase()}`
      const cachedAuthor = postHtmlCache.get(authorCacheKey)
      if (cachedAuthor && cachedAuthor.expiresAt > Date.now()) {
        res.setHeader('Content-Type', 'text/html; charset=utf-8')
        setEdgeCacheHeaders(res)
        return res.status(200).send(cachedAuthor.html)
      }
      if (cachedAuthor) {
        postHtmlCache.delete(authorCacheKey)
      }

      let users = await fetchWpJson(`/users?slug=${encodeURIComponent(slug)}`).catch(() => [])
      let author = Array.isArray(users) ? users[0] : null
      if (!author) {
        const allUsers = await fetchWpJson('/users?per_page=100').catch(() => [])
        const norm = (s = '') => String(s).toLowerCase().replace(/[^a-z0-9]/g, '')
        const targetNorm = norm(slug)
        author = (Array.isArray(allUsers) ? allUsers : []).find((u) => norm(u?.slug) === targetNorm) || null
      }

      if (!author) {
        const notFoundHtml = applySeoAndBody(
          baseHtml,
          {
            title: 'Author Not Found | Inceptives Digital',
            description: 'The requested author profile could not be found.',
            canonical: `${SITE_URL}/author/${slug}`,
            robots: 'noindex, nofollow',
          },
          '<main><h1>Author Not Found</h1><p><a href="/blog">Browse all articles</a></p></main>'
        )
        res.setHeader('Content-Type', 'text/html; charset=utf-8')
        res.setHeader('Cache-Control', 'public, s-maxage=300, stale-while-revalidate=3600')
        return res.status(404).send(notFoundHtml)
      }

      const authorPosts = await fetchWpJson(
        `/posts?author=${encodeURIComponent(author.id)}&per_page=12&status=publish&_fields=slug,title,excerpt,date`
      ).catch(() => [])

      const authorName = stripTags(author.name || slug)
      const authorBio = stripTags(author.description || '') || `${authorName} — Editorial contributor at Inceptives Digital.`
      const authorCanonical = `${SITE_URL}/author/${author.slug || slug}`
      const listItems = (Array.isArray(authorPosts) ? authorPosts : [])
        .map((p) => {
          const postTitle = escapeHtmlText(stripTags(p?.title?.rendered || p?.slug || ''))
          const postExcerpt = escapeHtmlText(stripTags(p?.excerpt?.rendered || '').slice(0, 220))
          const postSlug = encodeURIComponent(String(p?.slug || ''))
          return `<li><a href="/blog/${postSlug}">${postTitle}</a><p>${postExcerpt}</p></li>`
        })
        .join('')

      const bodyHtml = `<main class="seo-ssr-blog"><h1>${escapeHtmlText(authorName)}</h1><p>${escapeHtmlText(authorBio)}</p><ul>${listItems}</ul></main>`
      const yoast = author.yoast_head_json || {}
      const html = applySeoAndBody(
        baseHtml,
        {
          title: decodeHtml(yoast.title || `${authorName} — Author | Inceptives Digital`),
          description: decodeHtml(yoast.description || authorBio).slice(0, 320),
          canonical: authorCanonical,
          robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
          ogType: 'profile',
          image: author.avatar_urls?.['96'] || `${SITE_URL}/assets/ID-logo.jpg`,
          jsonLd: {
            '@context': 'https://schema.org',
            '@type': 'ProfilePage',
            mainEntity: {
              '@type': 'Person',
              name: authorName,
              description: authorBio,
              url: authorCanonical,
            },
          },
        },
        bodyHtml
      )

      if (postHtmlCache.size >= POST_CACHE_MAX_ENTRIES) {
        const oldestKey = postHtmlCache.keys().next().value
        if (oldestKey !== undefined) postHtmlCache.delete(oldestKey)
      }
      postHtmlCache.set(authorCacheKey, {
        html,
        expiresAt: Date.now() + POST_CACHE_TTL_MS,
      })

      res.setHeader('Content-Type', 'text/html; charset=utf-8')
      setEdgeCacheHeaders(res)
      return res.status(200).send(html)
    }

    // Index: /press-release or /blog
    if (!slug) {
      if (isPressRelease) {
        let pressPosts = []
        try {
          pressPosts = await fetchWpJson('/posts?categories=53&per_page=12&status=publish&_fields=slug,title,excerpt,date')
        } catch {
          pressPosts = []
        }

        const listItems = (Array.isArray(pressPosts) ? pressPosts : [])
          .map((p) => {
            const postTitle = escapeHtmlText(stripTags(p?.title?.rendered || p?.slug || ''))
            const postExcerpt = escapeHtmlText(stripTags(p?.excerpt?.rendered || '').slice(0, 220))
            const postSlug = encodeURIComponent(String(p?.slug || ''))
            return `<li><a href="/press-release/${postSlug}">${postTitle}</a><p>${postExcerpt}</p></li>`
          })
          .join('')

        const bodyHtml = `<main class="seo-ssr-blog"><h1>Press Releases &amp; Media Coverage</h1><p>Official press releases, awards, and media announcements from Inceptives Digital.</p><ul>${listItems}</ul></main>`

        const html = applySeoAndBody(
          baseHtml,
          {
            title: 'Press Releases & Media Coverage | Inceptives Digital',
            description:
              'Explore official press releases, industry recognitions, awards, and media coverage for Inceptives Digital.',
            canonical: `${SITE_URL}/press-release`,
            ogType: 'website',
          },
          bodyHtml
        )

        res.setHeader('Content-Type', 'text/html; charset=utf-8')
        setEdgeCacheHeaders(res)
        return res.status(200).send(html)
      }
      const FEATURED_SLUGS = [
        'what-is-mobile-app-development-a-beginners-guide',
        'mobile-app-development-cost',
        'app-development-timeline',
      ]
      const [postsRes, featuredRes] = await Promise.allSettled([
        fetchWpJson('/posts?categories_exclude=53&per_page=12&_fields=slug,title,excerpt,date'),
        fetchWpJson(`/posts?slug=${FEATURED_SLUGS.join(',')}&per_page=3&status=publish&_embed=1`),
      ])

      const posts = postsRes.status === 'fulfilled' && Array.isArray(postsRes.value) ? postsRes.value : []
      const rawFeatured =
        featuredRes.status === 'fulfilled' && Array.isArray(featuredRes.value) ? featuredRes.value : []

      const bySlug = new Map(rawFeatured.map((p) => [p.slug, p]))
      const orderedFeatured = FEATURED_SLUGS.map((s) => bySlug.get(s)).filter(Boolean)
      const heroRaw = orderedFeatured[0]
      const heroMedia = heroRaw?._embedded?.['wp:featuredmedia']?.[0]
      const heroSizes = heroMedia?.media_details?.sizes
      const heroImg =
        heroSizes?.large?.source_url ||
        heroSizes?.medium_large?.source_url ||
        heroMedia?.source_url ||
        ''

      const listItems = posts
        .map((p) => {
          const postTitle = escapeHtmlText(stripTags(p?.title?.rendered || p?.slug || ''))
          const postExcerpt = escapeHtmlText(stripTags(p?.excerpt?.rendered || '').slice(0, 220))
          const postSlug = encodeURIComponent(String(p?.slug || ''))
          return `<li><a href="/blog/${postSlug}">${postTitle}</a><p>${postExcerpt}</p></li>`
        })
        .join('')

      const bodyHtml = `<main class="seo-ssr-blog"><h1>Inceptives Digital Blog</h1><p>Insights on mobile app development, AI engineering, product strategy, and digital transformation.</p><ul>${listItems}</ul></main>`

      const html = applySeoAndBody(
        baseHtml,
        {
          title: 'Blog | Mobile App, AI & Digital Product Insights | Inceptives Digital',
          description:
            'Explore engineering, mobile app development, AI product strategy, and industry guides from Inceptives Digital.',
          canonical: `${SITE_URL}/blog`,
          ogType: 'website',
          preloadImage: heroImg,
          initialFeatured: orderedFeatured.length ? orderedFeatured : undefined,
        },
        bodyHtml
      )

      res.setHeader('Content-Type', 'text/html; charset=utf-8')
      setEdgeCacheHeaders(res)
      return res.status(200).send(html)
    }

    if (!/^[a-z0-9-]+$/i.test(slug)) {
      const notFoundHtml = applySeoAndBody(
        baseHtml,
        {
          title: isPressRelease ? 'Press Release Not Found | Inceptives Digital' : 'Article Not Found | Inceptives Digital',
          description: isPressRelease ? 'The requested press release could not be found.' : 'The requested blog article could not be found.',
          canonical: `${SITE_URL}/${basePath}/${slug}`,
          robots: 'noindex, nofollow',
        },
        isPressRelease
          ? `<main><h1>Press Release Not Found</h1><p><a href="/press-release">Browse all press releases</a></p></main>`
          : `<main><h1>Article Not Found</h1><p><a href="/blog">Browse all articles</a></p></main>`
      )
      res.setHeader('Content-Type', 'text/html; charset=utf-8')
      return res.status(404).send(notFoundHtml)
    }

    const isJsonRequest = req.query?.format === 'json'
    const cacheKey = `${basePath}:${slug.toLowerCase()}`
    if (!isJsonRequest) {
      const cachedEntry = postHtmlCache.get(cacheKey)
      if (cachedEntry && cachedEntry.expiresAt > Date.now()) {
        res.setHeader('Content-Type', 'text/html; charset=utf-8')
        setEdgeCacheHeaders(res)
        return res.status(200).send(cachedEntry.html)
      }
      if (cachedEntry) {
        postHtmlCache.delete(cacheKey)
      }
    }

    let posts = await fetchWpJson(`/posts?slug=${encodeURIComponent(slug)}&_embed=1`)
    if ((!Array.isArray(posts) || posts.length === 0) && slug === 'how-to-hire-mobile-app-developers') {
      posts = await fetchWpJson(`/posts?slug=${encodeURIComponent('how-to-hire-a-mobile-app-development-company')}&_embed=1`)
    }
    const post = Array.isArray(posts) ? posts[0] : null

    if (isJsonRequest) {
      if (!post) {
        return res.status(404).json({ ok: false, error: 'Post not found' })
      }
      setEdgeCacheHeaders(res)
      return res.status(200).json({ ok: true, post })
    }

    if (!post) {
      const notFoundHtml = applySeoAndBody(
        baseHtml,
        {
          title: isPressRelease ? 'Press Release Not Found | Inceptives Digital' : 'Article Not Found | Inceptives Digital',
          description: isPressRelease ? 'The requested press release could not be found.' : 'The requested blog article could not be found.',
          canonical: `${SITE_URL}/${basePath}/${slug}`,
          robots: 'noindex, nofollow',
        },
        isPressRelease
          ? `<main><h1>Press Release Not Found</h1><p><a href="/press-release">Browse all press releases</a></p></main>`
          : `<main><h1>Article Not Found</h1><p><a href="/blog">Browse all articles</a></p></main>`
      )
      res.setHeader('Content-Type', 'text/html; charset=utf-8')
      res.setHeader('Cache-Control', 'public, s-maxage=300, stale-while-revalidate=3600')
      return res.status(404).send(notFoundHtml)
    }

    if (!isPressRelease && Array.isArray(post.categories) && post.categories.includes(53)) {
      res.setHeader('Location', `/press-release/${encodeURIComponent(slug)}`)
      setEdgeCacheHeaders(res)
      return res.status(301).end()
    }

    const yoast = post.yoast_head_json || {}
    const postTitleText = stripTags(post.title?.rendered || slug)
    const seoTitle = decodeHtml(yoast.title || `${postTitleText} | Inceptives Digital`)
    const excerptText = stripTags(post.excerpt?.rendered || '')
    const seoDesc =
      decodeHtml(yoast.description || yoast.og_description || excerptText).slice(0, 320) ||
      postTitleText
    const canonical = `${SITE_URL}/${basePath}/${slug}`
    const featuredImg =
      yoast.og_image?.[0]?.url ||
      post._embedded?.['wp:featuredmedia']?.[0]?.source_url ||
      `${SITE_URL}/assets/ID-logo.jpg`
    const authorName =
      post._embedded?.author?.[0]?.name || yoast.author || 'Inceptives Digital'
    // Always index published posts on inceptivesdigital.com even if headless WP has noindex
    const robots = 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'

    const articleContent = String(post.content?.rendered || `<p>${escapeHtmlText(excerptText)}</p>`)
      .replace(/<script\b[\s\S]*?<\/script>/gi, '')

    const bodyHtml = `<main class="seo-ssr-blog"><article><h1>${escapeHtmlText(postTitleText)}</h1>${articleContent}</article></main>`

    const jsonLd = {
      '@context': 'https://schema.org',
      '@type': isPressRelease ? 'NewsArticle' : 'BlogPosting',
      headline: postTitleText,
      description: seoDesc,
      image: featuredImg,
      datePublished: post.date_gmt ? `${post.date_gmt}Z` : undefined,
      dateModified: post.modified_gmt ? `${post.modified_gmt}Z` : undefined,
      author: {
        '@type': 'Person',
        name: authorName,
      },
      publisher: {
        '@type': 'Organization',
        name: 'Inceptives Digital',
        url: SITE_URL,
      },
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': canonical,
      },
    }

    const html = applySeoAndBody(
      baseHtml,
      {
        title: seoTitle,
        description: seoDesc,
        canonical,
        robots,
        ogType: 'article',
        image: featuredImg,
        jsonLd,
        initialPost: post,
      },
      bodyHtml
    )

    if (postHtmlCache.size >= POST_CACHE_MAX_ENTRIES) {
      const oldestKey = postHtmlCache.keys().next().value
      if (oldestKey !== undefined) {
        postHtmlCache.delete(oldestKey)
      }
    }
    postHtmlCache.set(cacheKey, {
      html,
      expiresAt: Date.now() + POST_CACHE_TTL_MS,
    })

    res.setHeader('Content-Type', 'text/html; charset=utf-8')
    setEdgeCacheHeaders(res)
    return res.status(200).send(html)
  } catch {
    // Fallback to base HTML without wrong homepage canonical if WP API temporarily fails
    try {
      const baseHtml = await loadBaseHtml()
      const isPressRelease = req.query?.type === 'press-release'
      const basePath = isPressRelease ? 'press-release' : 'blog'
      const rawSlug = typeof req.query?.slug === 'string' ? req.query.slug : ''
      const slug = rawSlug.trim().replace(/^\/+|\/+$/g, '')
      const canonical = slug ? `${SITE_URL}/${basePath}/${slug}` : `${SITE_URL}/${basePath}`
      const html = applySeoAndBody(
        baseHtml,
        {
          title: slug
            ? `${slug.replace(/-/g, ' ')} | Inceptives Digital`
            : isPressRelease
              ? 'Press Releases & Media Coverage | Inceptives Digital'
              : 'Blog | Inceptives Digital',
          description: isPressRelease
            ? 'Official press releases and media announcements from Inceptives Digital.'
            : 'Inceptives Digital engineering, mobile app, and AI insights.',
          canonical,
          ogType: slug ? 'article' : 'website',
        },
        ''
      )
      res.setHeader('Content-Type', 'text/html; charset=utf-8')
      return res.status(200).send(html)
    } catch {
      return res.status(500).send('Temporary server error')
    }
  }
}

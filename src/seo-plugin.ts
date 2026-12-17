import type { Plugin } from 'vite'
import { seoMetadata } from './seo-metadata'

const siteOrigin = 'https://lbb00.github.io/lymphatic-health-guide'

export function seoPlugin(): Plugin {
  return {
    name: 'lymphatic-guide-seo',
    transformIndexHtml: {
      order: 'post',
      handler(html, context) {
        const path = context.path.replace(/^\/lymphatic-health-guide/, '').replace(/index\.html$/, '') || '/'
        const en = path.startsWith('/en/')
        const zhPath = en ? path.slice(3) : path
        const enPath = en ? path : `/en${path}`
        const page = seoMetadata[path as keyof typeof seoMetadata]
        if (!page) return html
        const canonical = `${siteOrigin}${path}`
        const jsonLd = {
          '@context': 'https://schema.org',
          '@graph': [
            { '@type': 'WebSite', '@id': `${siteOrigin}/#website`, url: `${siteOrigin}/`, name: '淋巴水肿指南' },
            {
              '@type': 'WebPage', '@id': `${canonical}#webpage`, url: canonical,
              name: page.title, description: page.description, inLanguage: en ? 'en' : 'zh-CN',
              isPartOf: { '@id': `${siteOrigin}/#website` },
            },

          ],
        }
        const tags = [
          `<meta name="description" content="${escapeAttr(page.description)}">
          <link rel="alternate" hreflang="zh-CN" href="${siteOrigin}${zhPath}">
          <link rel="alternate" hreflang="en" href="${siteOrigin}${enPath}">
          <link rel="alternate" hreflang="x-default" href="${siteOrigin}${zhPath}">`,
          `<link rel="canonical" href="${canonical}">`,
          `<meta property="og:type" content="website">`,
          `<meta property="og:site_name" content="淋巴水肿指南">`,
          `<meta property="og:title" content="${escapeAttr(page.title)}">`,
          `<meta property="og:description" content="${escapeAttr(page.description)}">`,
          `<meta property="og:url" content="${canonical}">`,
          `<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>`,
        ].join('\n    ')
        const prefix = en ? '/en' : ''
        const summary = `<main><h1>${escapeHtml(page.heading)}</h1><p>${escapeHtml(page.summary)}</p><p><a href="${siteOrigin}${prefix}/basics/">${en ? 'About lymphedema' : '认识淋巴水肿'}</a> · <a href="${siteOrigin}${prefix}/treatments/">${en ? 'Treatments' : '治疗手段'}</a> · <a href="${siteOrigin}${prefix}/sources/">${en ? 'Sources' : '指南与资料'}</a></p></main>`
        return html.replace(/<html lang="[^"]*"/, `<html lang="${en ? 'en' : 'zh-CN'}"`).replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(page.title)}</title>`).replace(/<meta\s+name="description"\s+content="[^"]*"\s*\/?>/g, '').replace('</head>', `    ${tags}\n  </head>`).replace('<div id="root"></div>', `<div id="root">${summary}</div>`)
      },
    },
    generateBundle() {
      const urls = Object.keys(seoMetadata).map(path => `  <url><loc>${siteOrigin}${path}</loc></url>`).join('\n')
      this.emitFile({
        type: 'asset', fileName: 'sitemap.xml',
        source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
      })
    },
  }
}

function escapeAttr(value: string) { return value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;') }
function escapeHtml(value: string) { return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;') }

import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import path from 'node:path'

const dir = process.env.SEO_BUILD_DIR || 'dist'
const base = 'https://lbb00.github.io/lymphatic-health-guide'
const paths = ['', 'basics/', 'anatomy/', 'cdt/', 'erysipelas/', 'lva/', 'sources/', 'treatments/', 'manual-drainage/', 'vlnt/']

test('all language pages have consistent metadata, readable fallback and sitemap entries', async () => {
  const sitemap = await readFile(path.join(dir, 'sitemap.xml'), 'utf8')
  assert.equal((sitemap.match(/<url>/g) || []).length, 20)
  const titles = new Set()
  for (const section of paths) for (const lang of ['', 'en/']) {
    const route = `${lang}${section}`
    const html = await readFile(path.join(dir, route, 'index.html'), 'utf8')
    const title = html.match(/<title>(.*?)<\/title>/)?.[1]
    assert.ok(title, route)
    assert.ok(!titles.has(title), route)
    titles.add(title)
    assert.equal((html.match(/name="description"/g) || []).length, 1, route)
    assert.ok(html.includes(`<link rel="canonical" href="${base}/${route}">`), route)
    assert.ok(html.includes(`hreflang="zh-CN" href="${base}/${section}"`), route)
    assert.ok(html.includes(`hreflang="en" href="${base}/en/${section}"`), route)
    assert.ok(html.includes(`<html lang="${lang ? 'en' : 'zh-CN'}"`), route)
    assert.match(html, /<div id="root"><main><h1>[^<]+<\/h1><p>[^<]+<\/p>/, route)
    const schema = JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/)?.[1] || 'null')
    const webpage = schema['@graph'].find(entry => entry['@type'] === 'WebPage')
    assert.equal(webpage.url, `${base}/${route}`)
    assert.equal(webpage.inLanguage, lang ? 'en' : 'zh-CN')
    assert.ok(sitemap.includes(`<loc>${base}/${route}</loc>`), route)
  }
})

import assert from 'node:assert/strict'
import { test } from 'node:test'
import { chromium } from 'playwright-core'

const base = process.env.TEST_BASE_URL || 'http://127.0.0.1:5198/lymphatic-health-guide'

test('project subpath supports direct pages, navigation, models and images', { timeout: 120000 }, async () => {
  const browser = await chromium.launch({ executablePath: process.env.BROWSER_EXECUTABLE, headless: true, args: ['--no-sandbox', '--enable-unsafe-swiftshader'] })
  try {
    const page = await browser.newPage({ viewport: { width: 1280, height: 900 } })
    await page.goto(`${base}/basics/`)
    await page.getByRole('heading', { name: '认识淋巴水肿' }).first().waitFor()
    assert.equal(await page.locator('header a[aria-current="page"]').first().getAttribute('href'), '/lymphatic-health-guide/basics/#basics')
    await page.goto(`${base}/lva/`)
    const image = page.locator('img[src*="yang-2021"]')
    await image.waitFor()
    await image.scrollIntoViewIfNeeded()
    await page.waitForFunction(() => { const img = document.querySelector('img[src*="yang-2021"]'); return img && img.complete && img.naturalWidth > 0 })
    await page.goto(`${base}/manual-drainage/`)
    await page.locator('.sld-steps a[href*="uhn.ca"]').first().waitFor()
    assert.equal(await page.locator('.sld-steps a[href*="uhn.ca"]').count(), 11)
    await page.goto(`${base}/`)
    await page.locator('.hero-canvas canvas').waitFor()
    assert.equal(await page.locator('a[href="/lymphatic-health-guide/basics/#basics"]').count() > 0, true)
    const models = await Promise.all(['bodyparts-skin.glb', 'umcg-lymphatic.glb'].map(name => page.request.get(`${base}/models/${name}`)))
    assert.ok(models.every(response => response.ok()))
  } finally { await browser.close() }
})

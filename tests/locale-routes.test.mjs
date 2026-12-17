import assert from 'node:assert/strict'
import { test } from 'node:test'
import { chromium } from 'playwright-core'
const base = process.env.TEST_BASE_URL || 'http://127.0.0.1:5198/lymphatic-health-guide'
const executablePath = process.env.BROWSER_EXECUTABLE

test('localized URLs keep page, language, anchors, navigation and assets', { timeout: 120000 }, async () => {
  const browser = await chromium.launch({ executablePath, headless: true, args: ['--no-sandbox', '--enable-unsafe-swiftshader'] })
  try {
    const page = await browser.newPage({ viewport: { width: 1280, height: 900 } })
    for (const [path, heading] of [['/basics/', '认识淋巴水肿'], ['/en/basics/', 'About lymphedema']]) {
      await page.goto(`${base}${path}`)
      await page.getByRole('heading', { name: heading }).first().waitFor()
      assert.equal(await page.locator('html').getAttribute('lang'), path.startsWith('/en') ? 'en' : 'zh-CN')
    }
    await page.goto(`${base}/en/lva/`)
    await page.getByRole('heading', { name: 'LVA surgery' }).first().waitFor()
    await page.locator('img[src*="yang-2021"]').scrollIntoViewIfNeeded()
    await page.waitForFunction(() => { const i = document.querySelector('img[src*="yang-2021"]'); return i?.complete && i.naturalWidth > 0 })
    assert.match(await page.locator('header a').filter({ hasText: 'About lymphedema' }).getAttribute('href'), /\/en\/basics/)
    await page.locator('select[aria-label="Language"]').selectOption('zh-CN')
    await page.waitForURL(/\/lva\/$/)
    await page.getByRole('heading', { name: 'LVA 手术' }).first().waitFor()
    await page.locator('select[aria-label="语言"]').selectOption('en')
    await page.waitForURL(/\/en\/lva\/$/)
    await page.goto(`${base}/en/#basics`)
    await page.waitForURL(/\/en\/basics\/#basics$/)
    const [model, image] = await Promise.all([page.request.get(`${base}/models/umcg-lymphatic.glb`), page.request.get(`${base}/images/yang-2021-lva-figure1.png`)])
    assert.ok(model.ok()); assert.ok(image.ok())
  } finally { await browser.close() }
})

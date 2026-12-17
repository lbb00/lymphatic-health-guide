import assert from 'node:assert/strict'
import { test } from 'node:test'
import { chromium } from 'playwright-core'

const baseURL = process.env.TEST_BASE_URL || 'http://[::1]:5191'

test('anatomy page offers two attributed models without the local illustration', { timeout: 120000 }, async () => {
  const browser = await chromium.launch({ executablePath: process.env.BROWSER_EXECUTABLE || undefined, headless: true, args: ['--no-sandbox'] })
  try {
    for (const width of [1440, 390]) {
      const page = await browser.newPage({ viewport: { width, height: 900 } })
      try {
        await page.goto(`${baseURL}/anatomy/`)
        for (const locale of ['zh-CN', 'en']) {
          await page.locator('select[aria-label]').selectOption(locale)
          assert.equal(await page.locator('.anatomy-info, .leg-flow-wrap').count(), 0)
          assert.equal(await page.getByRole('heading', { name: /^(淋巴回流路径|Lymphatic drainage pathways)$/ }).count(), 0)
          const viewer = page.locator('.viewer3d')
          const tabs = viewer.getByRole('tab')
          await tabs.first().waitFor()
          assert.equal(await tabs.count(), 2)
          assert.equal(await tabs.first().getAttribute('aria-selected'), 'true')
          assert.equal(await viewer.locator('canvas').count(), 0)
          assert.equal(await viewer.locator('.viewer3d-legend').count(), 0)
          const urls = new Set()
          for (const tab of [tabs.first(), tabs.last()]) {
            await tab.click()
            const frame = viewer.locator('iframe')
            await frame.waitFor()
            const box = await frame.boundingBox()
            assert.ok(box && box.x >= 0 && box.x + box.width <= width)
            const link = viewer.locator('.viewer3d-link')
            assert.match(await link.getAttribute('href'), /^https:\/\/sketchfab\.com\/3d-models\//)
            assert.match(await viewer.locator('.viewer3d-info').innerText(), /CC BY 4\.0/)
            urls.add(await link.getAttribute('href'))
          }
          assert.equal(urls.size, 2)
          assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width)
        }
      } finally { await page.close() }
    }
  } finally { await browser.close() }
})

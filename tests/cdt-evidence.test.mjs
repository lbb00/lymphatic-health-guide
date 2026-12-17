import assert from 'node:assert/strict'
import { test } from 'node:test'
import { chromium } from 'playwright-core'

const baseURL = process.env.TEST_BASE_URL || 'http://[::1]:5191'

test('CDT study presents the result, comparison and study details clearly', { timeout: 120000 }, async () => {
  const browser = await chromium.launch({ executablePath: process.env.BROWSER_EXECUTABLE || undefined, headless: true, args: ['--no-sandbox'] })
  try {
    for (const width of [390, 1440]) {
      const page = await browser.newPage({ viewport: { width, height: 900 } })
      try {
        await page.goto(`${baseURL}/cdt/`)
        for (const locale of ['zh-CN', 'en']) {
          await page.locator('select[aria-label]').selectOption(locale)
          const figure = page.locator('.cdt-evidence')
          await figure.waitFor()
          assert.match(await figure.locator('h3').innerText(), locale === 'en' ? /similar/i : /相近/)
          assert.match(await figure.locator('.cdt-evidence__axis-label').innerText(), locale === 'en' ? /percentage points/i : /百分点/)
          assert.match(await figure.locator('.cdt-evidence__shared').innerText(), locale === 'en' ? /compression/i : /加压/)
          const label = await figure.locator('[role="img"]').getAttribute('aria-label')
          for (const value of ['5.3', '5.2', '5.4']) assert.ok(label.includes(value))
          if (locale === 'zh-CN') assert.doesNotMatch(await figure.innerText(), /\bpp\b/)
          const details = figure.locator('details')
          assert.equal(await details.getAttribute('open'), null)
          await details.locator('summary').click()
          assert.match(await details.innerText(), /194/)
          assert.match(await figure.locator('.cdt-evidence__source a').getAttribute('href'), /35428594/)
          assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width)
        }
      } finally { await page.close() }
    }
  } finally { await browser.close() }
})

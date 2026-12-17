import { test } from 'node:test'
import assert from 'node:assert/strict'
import { chromium } from 'playwright-core'

const baseURL = process.env.TEST_BASE_URL || 'http://[::1]:5191'

test('embedded anatomy models honor reduced motion', { timeout: 120000 }, async () => {
  const browser = await chromium.launch({ executablePath: process.env.BROWSER_EXECUTABLE || undefined, headless: true, args: ['--no-sandbox'] })
  try {
    const page = await browser.newPage({ reducedMotion: 'reduce' })
    await page.goto(`${baseURL}/anatomy/`)
    for (const locale of ['zh-CN', 'en']) {
      await page.locator('select[aria-label]').selectOption(locale)
      const viewer = page.locator('.viewer3d')
      const tabs = viewer.getByRole('tab')
      await tabs.first().waitFor()
      for (const tab of [tabs.first(), tabs.last()]) {
        await tab.click()
        const src = await viewer.locator('iframe').getAttribute('src')
        assert.equal(new URL(src).searchParams.get('autospin'), '0')
      }
    }
    await page.emulateMedia({ reducedMotion: 'no-preference' })
    await page.waitForFunction(() => new URL(document.querySelector('.viewer3d iframe').src).searchParams.get('autospin') === '0.4')
    const src = await page.locator('.viewer3d iframe').getAttribute('src')
    assert.equal(new URL(src).searchParams.get('autospin'), '0.4')
  } finally { await browser.close() }
})

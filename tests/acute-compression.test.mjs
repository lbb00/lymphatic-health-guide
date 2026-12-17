import { test } from 'node:test'
import assert from 'node:assert/strict'
import { chromium } from 'playwright-core'

const baseURL = process.env.TEST_BASE_URL || 'http://127.0.0.1:5197'
const executablePath = process.env.BROWSER_EXECUTABLE || undefined

test('acute infection compression tabs show distinct source-specific advice in both languages', { timeout: 120000 }, async () => {
  const browser = await chromium.launch({ executablePath, headless: true, args: ['--no-sandbox'] })
  try {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 } })
    await page.goto(`${baseURL}/erysipelas/`, { waitUntil: 'domcontentloaded' })
    const component = page.locator('.acute-compression')
    await component.waitFor()
    for (const [lang, tabs, expectations] of [
      ['zh-CN', ['NHS 英国', 'BLS / LSN 2025', 'ALA 澳新 2026'], ['感染好转', '待患处舒适', '证据仍有限']],
      ['en', ['NHS UK', 'BLS / LSN 2025', 'ALA Australasia 2026'], ['until you are better', 'as soon as the affected area is comfortable', 'evidence is limited']],
    ]) {
      await page.locator('select[aria-label]').selectOption(lang)
      for (let i = 0; i < tabs.length; i++) {
        const tab = component.getByRole('tab', { name: tabs[i] })
        if (i === 0) await tab.click()
        else { await component.getByRole('tab', { name: tabs[i - 1] }).focus(); await page.keyboard.press('ArrowRight') }
        assert.equal(await tab.getAttribute('aria-selected'), 'true')
        const panel = component.getByRole('tabpanel')
        await panel.waitFor({ state: 'visible' })
        assert.match(await panel.innerText(), new RegExp(expectations[i], 'i'))
        assert.ok(await panel.locator('a[href]').count())
      }
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), 390)
    }
  } finally { await browser.close() }
})

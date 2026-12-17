import { test } from 'node:test'
import assert from 'node:assert/strict'
import { chromium } from 'playwright-core'

const baseURL = process.env.TEST_BASE_URL || 'http://127.0.0.1:5197'
const executablePath = process.env.BROWSER_EXECUTABLE || undefined

test('compression hosiery tabs switch standards, ranges, and source links in both languages', { timeout: 120000 }, async () => {
  const browser = await chromium.launch({ executablePath, headless: true, args: ['--no-sandbox'] })
  try {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 } })
    await page.goto(`${baseURL}/cdt/`, { waitUntil: 'domcontentloaded' })
    for (const [language, ralTab, britishTab, ralRange, britishRange, sourcePattern] of [
      ['zh-CN', '欧洲标准（RAL）', '英国标准（BS 6612）', '18–21', '14–17', /NHS Norfolk & Waveney ICB 配方手册/],
      ['en', 'European standard (RAL)', 'British Standard (BS 6612)', '18–21', '14–17', /NHS Norfolk & Waveney ICB formulary/],
    ]) {
      await page.locator('select[aria-label]').selectOption(language)
      const ral = page.getByRole('tab', { name: ralTab })
      const british = page.getByRole('tab', { name: britishTab })
      await ral.waitFor()
      assert.equal(await ral.getAttribute('aria-selected'), 'true')
      const ralPanel = page.getByRole('tabpanel')
      assert.equal(await ralPanel.getByText(ralRange, { exact: false }).count(), 1)
      assert.equal(await ralPanel.getByText('≥ 49', { exact: false }).count(), 1)
      assert.ok(await ralPanel.locator('a[href*="onlinelibrary.wiley.com/doi/10.1111/ddg.15161"]').count())
      assert.ok(await ralPanel.locator('a[href*="nwknowledgenow.nhs.uk"]').count())

      await ral.focus()
      await page.keyboard.press('ArrowRight')
      assert.equal(await british.getAttribute('aria-selected'), 'true')
      const panel = page.getByRole('tabpanel')
      assert.equal(await panel.getByText(britishRange, { exact: false }).count(), 1)
      assert.equal(await panel.getByText('25–35', { exact: false }).count(), 1)
      assert.ok(await panel.getByText(sourcePattern).count())
      assert.ok(await panel.getByText(language === 'en' ? /do not choose a class/i : /不要按表自行选级/).count())
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), 390)
    }
  } finally {
    await browser.close()
  }
})

import assert from 'node:assert/strict'
import { test } from 'node:test'
import { chromium } from 'playwright-core'

const base = process.env.TEST_BASE_URL || 'http://127.0.0.1:5197'
const executablePath = process.env.BROWSER_EXECUTABLE || '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge'

test('acute cellulitis course tabs switch guideline, language, and layout', { timeout: 120000 }, async () => {
  const browser = await chromium.launch({ executablePath, headless: true, args: ['--no-sandbox'] })
  try {
    for (const width of [390, 1440]) {
      const page = await browser.newPage({ viewport: { width, height: 900 } })
      await page.goto(`${base}/erysipelas/`, { waitUntil: 'domcontentloaded' })
      const list = page.getByRole('tablist', { name: '急性蜂窝织炎／丹毒抗生素疗程：指南对照' })
      const tabs = list.getByRole('tab')
      await tabs.first().waitFor()
      assert.deepEqual(await tabs.allTextContents(), ['NICE · 2019', 'BLS/LSN · 2025', 'ALA 立场文件 · 2026'])
      const panel = page.locator('.antibiotic-course__panel:not([hidden])')
      assert.match(await panel.innerText(), /成人：通常 5–7 天/)
      assert.match(await panel.innerText(), /最多 14 天/)
      assert.match(await panel.locator('a').getAttribute('href'), /nice.org.uk\/guidance\/ng141/)

      await tabs.first().focus()
      await page.keyboard.press('ArrowRight')
      assert.equal(await tabs.nth(1).getAttribute('aria-selected'), 'true')
      assert.match(await panel.innerText(), /淋巴水肿相关感染：14 天/)
      assert.match(await panel.innerText(), /早期复发或恶化/)
      assert.match(await panel.locator('a').getAttribute('href'), /management_cellulitis\.pdf/)

      await page.keyboard.press('ArrowRight')
      assert.equal(await tabs.nth(2).getAttribute('aria-selected'), 'true')
      assert.match(await panel.innerText(), /通常 5 天后停药/)
      assert.match(await panel.innerText(), /疗程结束时感染尚无临床改善/)
      assert.match(await panel.innerText(), /无全身症状、口服治疗.*静脉治疗.*总疗程可至 14 天/s)
      assert.match(await panel.locator('a').getAttribute('href'), /lymphoedema\.org\.au\/public\/7\/files\/ALA_Cellulitis_Position_Paper_2026\.pdf/)

      await page.locator('select[aria-label="语言"]').selectOption('en')
      await page.waitForURL(/\/en\/erysipelas\/$/)
      const enList = page.getByRole('tablist', { name: 'Acute cellulitis / erysipelas: antibiotic duration by guideline' })
      const enTabs = enList.getByRole('tab')
      await enTabs.first().waitFor()
      const enPanel = page.locator('.antibiotic-course__panel:not([hidden])')
      assert.match(await enPanel.innerText(), /Adults: usually 5–7 days/)
      await enTabs.first().focus()
      await page.keyboard.press('ArrowRight')
      assert.match(await enPanel.innerText(), /14 days of antibiotics/)
      await page.keyboard.press('ArrowRight')
      assert.match(await enPanel.innerText(), /usually appropriate to stop after 5 days/)
      assert.match(await enPanel.innerText(), /without systemic features receiving oral treatment.*intravenous therapy.*up to 14 days/s)
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width)
      await page.close()
    }
  } finally {
    await browser.close()
  }
})

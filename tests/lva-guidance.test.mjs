import { test } from 'node:test'
import assert from 'node:assert/strict'
import { chromium } from 'playwright-core'

const baseURL = process.env.TEST_BASE_URL || 'http://127.0.0.1:5197'
const executablePath = process.env.BROWSER_EXECUTABLE || '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge'

test('LVA guidance, long-term evidence, and revision limits are clear in both languages', { timeout: 60000 }, async () => {
  const browser = await chromium.launch({ executablePath, headless: true, args: ['--no-sandbox'] })
  try {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 } })
    await page.goto(`${baseURL}/lva/`, { waitUntil: 'domcontentloaded' })
    await page.locator('#lva').waitFor()
    for (const [locale, required] of [
      ['zh-CN', [/至少 3 个月/, /上肢 LVA 的统一等待期/, /保守治疗失败且 ISL 分期高于 II 期/, /36–97%/, /吻合口.*闭塞/, /再次手术/, /术后感染/, /2026 年 4 月/]],
      ['en', [/at least 3 months/i, /universal waiting period for upper-limb LVA/i, /failed and ISL stage is above II/i, /36–97%/, /anastomosis.*closure/i, /repeat surgery|revision/i, /postoperative infection/i, /April 2026/i]],
    ]) {
      if (locale === 'en') {
        await page.evaluate(() => localStorage.setItem('lymphedema-locale', 'en'))
        await page.reload({ waitUntil: 'domcontentloaded' })
      }
      await page.getByRole('heading', { name: locale === 'en' ? 'Conservative treatment and timing' : '保守治疗与评估时机' }).waitFor()
      const lva = page.locator('#lva')
      for (const phrase of required) assert.match(await lva.innerText(), phrase, `${locale} should include ${phrase}`)
      assert.ok(await lva.locator('a[href="https://www.msdmanuals.cn/professional/cardiovascular-disorders/lymphatic-disorders/lymphedema"]').count(), `${locale}: MSD source link missing`)
      assert.ok(await lva.locator('a[href*="PMC13661121"]').count(), `${locale}: long-term patency review link missing`)
      assert.ok(await lva.locator('a[href*="simcri.org"]').count(), `${locale}: lower-limb three-month recommendation link missing`)
      assert.equal(await lva.evaluate(root => root.querySelectorAll('.range-chart').length), 1, `${locale}: existing patency chart missing`)
      assert.equal(await lva.evaluate(root => root.querySelectorAll('.forest-plot__track').length), 1, `${locale}: existing randomized trial chart missing`)
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), 390, `${locale}: mobile layout overflows`)
    }
    await page.close()
  } finally { await browser.close() }
})

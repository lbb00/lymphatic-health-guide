import assert from 'node:assert/strict'
import { test } from 'node:test'
import { chromium } from 'playwright-core'

const base = process.env.TEST_BASE_URL || 'http://127.0.0.1:5198/lymphatic-health-guide'
const executablePath = process.env.BROWSER_EXECUTABLE

test('antibiotic prophylaxis guideline tabs expose accurate options in both languages', { timeout: 120000 }, async () => {
  const browser = await chromium.launch({ executablePath, headless: true, args: ['--no-sandbox'] })
  try {
    for (const width of [390, 1440]) for (const [route, locale] of [['/erysipelas/', 'zh'], ['/en/erysipelas/', 'en']]) {
      const page = await browser.newPage({ viewport: { width, height: 900 } })
      await page.goto(`${base}${route}`)
      const prophylaxis = page.getByRole('heading', { name: locale === 'zh' ? '抗生素预防' : 'Preventive antibiotics' }).locator('xpath=..')
      const tabs = prophylaxis.getByRole('tablist', { name: locale === 'zh' ? '指南建议' : 'Guideline recommendations' }).getByRole('tab')
      await tabs.first().waitFor()
      assert.equal(await tabs.count(), 3)
      const panel = prophylaxis.getByRole('tabpanel')
      await tabs.first().focus()
      await page.keyboard.press('ArrowRight')
      assert.equal(await tabs.nth(1).getAttribute('aria-selected'), 'true')
      assert.match(await panel.innerText(), locale === 'zh' ? /BMI ≥33.*若第二年没有再次发作/s : /BMI ≥33.*if no further episodes/s)
      assert.match(await panel.innerText(), locale === 'zh' ? /成人方案.*儿童剂量需按儿科处方资料/s : /Adult regimen.*Children need separate paediatric prescribing/s)
      assert.match(await panel.innerText(), locale === 'zh' ? /妊娠期不使用多西环素或克拉霉素.*红霉素 250 mg 口服、每 12 小时/s : /Doxycycline and clarithromycin should not be used in pregnancy.*erythromycin 250 mg every 12 hours/s)
      await page.keyboard.press('ArrowRight')
      assert.equal(await tabs.nth(2).getAttribute('aria-selected'), 'true')
      assert.match(await panel.innerText(), /250 mg/)
      assert.match(await panel.innerText(), locale === 'zh' ? /没有规定预防用药的固定总疗程/ : /does not specify a fixed total duration/)
      assert.match(await panel.locator('a').getAttribute('href'), /ALA_Cellulitis_Position_Paper_2026/)
      await tabs.nth(0).click()
      assert.match(await panel.innerText(), /erythromycin|红霉素/i)
      assert.match(await panel.innerText(), /250 mg/)
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width)
      assert.equal(await page.locator('.grid.grid-3.mt-lg').count(), 1)
      await page.close()
    }
  } finally { await browser.close() }
})

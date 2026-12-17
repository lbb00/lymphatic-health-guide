import { test } from 'node:test'
import assert from 'node:assert/strict'
import { chromium } from 'playwright-core'

const baseURL = process.env.TEST_BASE_URL || 'http://[::1]:5191'

test('home fluorescence remains visible without drawing errors when switching languages', { timeout: 60000 }, async () => {
  const browser = await chromium.launch({
    executablePath: process.env.BROWSER_EXECUTABLE || undefined,
    args: ['--enable-unsafe-swiftshader', '--no-sandbox'],
  })
  try {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' })
    const errors = []
    page.on('pageerror', error => errors.push(error.message))
    await page.goto(baseURL, { waitUntil: 'domcontentloaded' })
    for (const [locale, title] of [['zh-CN', '淋巴水肿'], ['en', 'Lymphedema'], ['zh-CN', '淋巴水肿']]) {
      await page.locator('select[aria-label]').selectOption(locale)
      await page.getByRole('heading', { name: title, exact: true }).waitFor()
      await page.waitForFunction(() => {
        const canvas = document.querySelector('canvas.hero-network')
        if (!canvas?.clientWidth || !canvas.clientHeight || canvas.width !== canvas.clientWidth || canvas.height !== canvas.clientHeight) return false
        const row = canvas.getContext('2d').getImageData(0, Math.floor(canvas.height / 2), canvas.width, 1)
        return row.data.some((value, index) => index % 4 === 3 && value > 0)
      })
      assert.deepEqual(errors, [], locale)
    }
  } finally { await browser.close() }
})

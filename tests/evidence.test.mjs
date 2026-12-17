import { test } from 'node:test'
import assert from 'node:assert/strict'
import { chromium } from 'playwright-core'

const baseURL = process.env.TEST_BASE_URL || 'http://[::1]:5191'
const executablePath = process.env.BROWSER_EXECUTABLE || undefined

test('manual drainage research appears before the self-drainage tutorial', { timeout: 60000 }, async () => {
  const browser = await chromium.launch({ executablePath, headless: true, args: ['--no-sandbox'] })
  try {
    const page = await browser.newPage()
    await page.goto(`${baseURL}/manual-drainage/`)
    for (const locale of ['zh-CN', 'en']) {
      await page.locator('select[aria-label]').selectOption(locale)
      const article = page.locator('#manual-drainage')
      await article.locator('.sld-tutorial').waitFor()
      assert.equal(await article.evaluate(root => Boolean(root.querySelector('.te-evidence').compareDocumentPosition(root.querySelector('.sld-tutorial')) & Node.DOCUMENT_POSITION_FOLLOWING)), true)
    }
  } finally { await browser.close() }
})

test('arm drainage video is identified consistently in the tutorial and sources', { timeout: 60000 }, async () => {
  const browser = await chromium.launch({ executablePath, headless: true, args: ['--no-sandbox'] })
  try {
    const page = await browser.newPage()
    for (const locale of ['zh-CN', 'en']) {
      await page.goto(`${baseURL}/manual-drainage/`)
      await page.locator('select[aria-label]').selectOption(locale)
      const video = page.locator('.sld-other-routes a[href*="kLFq5ZZYeL0"]')
      await video.waitFor()
      assert.match(await video.innerText(), /LSN/)
      await page.goto(`${baseURL}/sources/`)
      const source = page.locator('a[href*="kLFq5ZZYeL0"]')
      await source.first().waitFor()
      assert.match(await source.first().innerText(), locale === 'en' ? /arm/i : /上肢/)
      assert.match(await source.first().innerText(), /Lymphoedema Support Network/)
    }
  } finally { await browser.close() }
})

test('infection warning is included in daily rather than weekly care in both languages', { timeout: 60000 }, async () => {
  const browser = await chromium.launch({ executablePath, headless: true, args: ['--no-sandbox'] })
  try {
    const page = await browser.newPage()
    await page.goto(`${baseURL}/cdt/`)
    for (const [locale, warning] of [['zh-CN', /怀疑感染时尽快就医/], ['en', /seek prompt care if infection is suspected/i]]) {
      await page.locator('select[aria-label]').selectOption(locale)
      const daily = page.locator('#daily-care').locator('..')
      const weekly = page.locator('#weekly-care').locator('..')
      await daily.waitFor()
      assert.equal(await daily.getByText(warning).count(), 1)
      assert.equal(await weekly.getByText(warning).count(), 0)
    }
  } finally { await browser.close() }
})

test('drainage precautions precede the illustrated steps and urgent symptoms are clear', { timeout: 60000 }, async () => {
  const browser = await chromium.launch({ executablePath, headless: true, args: ['--no-sandbox'] })
  try {
    const page = await browser.newPage()
    for (const [locale, emergency] of [['zh-CN', /胸痛.*呼吸困难/], ['en', /chest pain.*breathlessness/i]]) {
      await page.goto(`${baseURL}/manual-drainage/`)
      await page.locator('select[aria-label]').selectOption(locale)
      await page.locator('.sld-steps').waitFor()
      assert.equal(await page.locator('.sld-tutorial').evaluate(root => Boolean(root.querySelector('a[href="#sld-safety"]').compareDocumentPosition(root.querySelector('.sld-steps')) & Node.DOCUMENT_POSITION_FOLLOWING) && Boolean(root.querySelector('#sld-safety'))), true)
      await page.goto(`${baseURL}/erysipelas/`)
      await page.getByText(emergency, { exact: false }).first().waitFor()
    }
  } finally { await browser.close() }
})

test('patients can find reassessment advice and correctly dated guidance in both languages', { timeout: 60000 }, async () => {
  const browser = await chromium.launch({ executablePath, headless: true, args: ['--no-sandbox'] })
  try {
    const page = await browser.newPage()
    for (const [locale, swelling, ons, cellulitis, donor] of [
      ['zh-CN', /新出现或原因不明的肿胀应就医评估/, /ONS 2020/, /48 小时后仍无改善/, /772 人中有 4 人/],
      ['en', /new or unexplained swelling should be assessed/i, /ONS 2020/, /no improvement after 48 hours/i, /4 cases among 772 patients/i],
    ]) {
      await page.goto(`${baseURL}/basics/`)
      await page.locator('select[aria-label]').selectOption(locale)
      await page.getByText(swelling, { exact: false }).first().waitFor()
      assert.ok(await page.getByText(ons, { exact: false }).count())
      await page.goto(`${baseURL}/erysipelas/`)
      await page.getByText(cellulitis, { exact: false }).first().waitFor()
      await page.goto(`${baseURL}/vlnt/`)
      await page.getByText(donor, { exact: false }).first().waitFor()
    }
  } finally { await browser.close() }
})

test('self-drainage safety guidance identifies additional conditions in both languages', { timeout: 60000 }, async () => {
  const browser = await chromium.launch({ executablePath, headless: true, args: ['--no-sandbox'] })
  try {
    const page = await browser.newPage()
    await page.goto(`${baseURL}/manual-drainage/`)
    for (const [language, terms] of [
      ['zh-CN', [/上腔静脉/, /高血压/, /肝硬化/]],
      ['en', [/superior vena cava/i, /hypertension/i, /cirrhosis/i]],
    ]) {
      await page.locator('select[aria-label]').selectOption(language)
      await page.getByText(terms[0]).first().waitFor()
      for (const term of terms) assert.ok(await page.getByText(term).count(), `${language}: missing ${term}`)
      assert.ok(await page.locator('a[href*="thebls.com"]').count(), `${language}: BLS guidance link missing`)
    }
  } finally {
    await browser.close()
  }
})

test('mobile patency range axis aligns with the data track', { timeout: 60000 }, async () => {
  const browser = await chromium.launch({ executablePath, headless: true, args: ['--no-sandbox'] })
  try {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 } })
    await page.goto(`${baseURL}/lva/`, { waitUntil: 'domcontentloaded' })
    const track = await page.locator('.range-chart__track').first().boundingBox()
    const zero = await page.locator('.range-chart__axis span').first().boundingBox()
    const hundred = await page.locator('.range-chart__axis span').last().boundingBox()
    assert.ok(track && zero && hundred)
    assert.ok(Math.abs(zero.x - track.x) < 2, '0% label should align with the track start')
    assert.ok(Math.abs(hundred.x + hundred.width - track.x - track.width) < 2, '100% label should align with the track end')
  } finally {
    await browser.close()
  }
})

test('readers can switch between international and Chinese staging in both languages', { timeout: 120000 }, async () => {
  const browser = await chromium.launch({ executablePath, headless: true, args: ['--no-sandbox'] })
  try {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 } })
    await page.goto(`${baseURL}/basics/`, { waitUntil: 'domcontentloaded' })
    for (const [language, chinaLabel, lastStage] of [
      ['zh-CN', '中国 2026', '终末象皮肿期'],
      ['en', 'China 2026', 'End-stage elephantiasis'],
    ]) {
      await page.locator('select[aria-label]').selectOption(language)
      const china = page.getByRole('button', { name: chinaLabel })
      await china.waitFor()
      await china.focus()
      await page.keyboard.press('Enter')
      assert.equal(await china.getAttribute('aria-pressed'), 'true')
      assert.ok(await page.getByText(lastStage, { exact: true }).isVisible())
      const isl = page.getByRole('button', { name: 'ISL 2023' })
      await isl.click()
      assert.equal(await isl.getAttribute('aria-pressed'), 'true')
      assert.equal(await page.getByText(lastStage, { exact: true }).count(), 0)
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), 390)
    }
  } finally {
    await browser.close()
  }
})

test('Recharts marks retain the reported data coordinates across locales and viewport sizes', { timeout: 120000 }, async () => {
  const browser = await chromium.launch({ executablePath, headless: true, args: ['--no-sandbox'] })
  try {
    for (const language of ['zh-CN', 'en']) {
      for (const width of [390, 1440]) {
        const page = await browser.newPage({ viewport: { width, height: 900 } })
        await page.goto(`${baseURL}/lva/`, { waitUntil: 'domcontentloaded' })
        await page.locator('select[aria-label]').selectOption(language)
        await page.waitForSelector('.forest-plot__track svg')
        const coordinates = await page.evaluate(() => {
          const widthOf = (svg) => svg.viewBox.baseVal.width
          const dots = [...document.querySelectorAll('.dot-plot__track svg')].map((svg) => {
            const point = svg.querySelector('.recharts-symbols')
            return { percent: Number(point.getAttribute('cx')) / widthOf(svg) * 100, fill: point.getAttribute('fill') }
          })
          const ranges = [...document.querySelectorAll('.range-chart__track svg')].map((svg) => {
            const bar = svg.querySelector('path.recharts-rectangle[fill="#175f7c"]')
            return { start: Number(bar.getAttribute('x')) / widthOf(svg) * 100, width: Number(bar.getAttribute('width')) / widthOf(svg) * 100 }
          })
          const svg = document.querySelector('.forest-plot__track svg')
          const svgWidth = widthOf(svg)
          const estimate = svg.querySelector('.recharts-symbols')
          const interval = svg.querySelectorAll('.recharts-errorBar line')[1]
          const zero = svg.querySelector('.forest-plot__zero .recharts-reference-line-line')
          return {
            pageWidth: document.documentElement.scrollWidth,
            dots,
            ranges,
            forest: {
              estimate: -0.8 + Number(estimate.getAttribute('cx')) / svgWidth * 1.2,
              lower: -0.8 + Number(interval.getAttribute('x1')) / svgWidth * 1.2,
              upper: -0.8 + Number(interval.getAttribute('x2')) / svgWidth * 1.2,
              zero: -0.8 + Number(zero.getAttribute('x1')) / svgWidth * 1.2,
              errorBars: svg.querySelectorAll('.recharts-errorBar line').length,
            },
          }
        })
        assert.equal(coordinates.pageWidth, width, `${language} at ${width}px should not overflow`)
        assert.deepEqual(coordinates.dots.map(({ percent }) => Math.round(percent * 1000) / 1000), [32, 35])
        assert.deepEqual(coordinates.dots.map(({ fill }) => fill), ['#175f7c', '#fff'])
        assert.deepEqual(coordinates.ranges.map(({ start, width: rangeWidth }) => [Math.round(start * 1000) / 1000, Math.round(rangeWidth * 1000) / 1000]), [[32, 61], [36, 61]])
        assert.ok(Math.abs(coordinates.forest.estimate - -0.35) < 0.001)
        assert.ok(Math.abs(coordinates.forest.lower - -0.62) < 0.001)
        assert.ok(Math.abs(coordinates.forest.upper - -0.09) < 0.001)
        assert.ok(Math.abs(coordinates.forest.zero) < 0.001)
        assert.equal(coordinates.forest.errorBars, 3)
        await page.close()
      }
    }
  } finally {
    await browser.close()
  }
})

test('drainage steps link to the corresponding official illustrations', async () => {
  const browser = await chromium.launch({ executablePath, headless: true, args: ['--no-sandbox'] })
  try {
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
    await page.goto(`${baseURL}/manual-drainage/`)
    const steps = page.locator('.sld-steps li')
    await steps.first().waitFor()
    assert.equal(await steps.locator('a[href*="uhn.ca"]').count(), 11)
    assert.deepEqual(await steps.locator('a').evaluateAll(links => links.map(link => new URL(link.href).hash)), ['#page=4', '#page=4', '#page=5', '#page=5', '#page=6', '#page=6', '#page=7', '#page=8', '#page=8', '#page=9', '#page=9'])
    const positions = await steps.evaluateAll(items => items.map(item => {
      const copy = item.querySelector('.sld-step-copy')
      const picture = item.querySelector('figure')
      const text = copy.getBoundingClientRect()
      const image = picture.getBoundingClientRect()
      return { textRight: text.right, textTop: text.top, imageLeft: image.left, imageTop: image.top }
    }))
    assert.ok(positions.every(({ textRight, textTop, imageLeft, imageTop }) => imageLeft >= textRight && Math.abs(imageTop - textTop) < 2), `step text and illustration link should sit side by side: ${JSON.stringify(positions)}`)
    assert.equal(await page.locator('.sld-steps figcaption').count(), 0)
    assert.ok(await page.locator('.sld-heading-links a[href]').count() > 0)
    assert.ok(await page.locator('.sld-other-routes p a[href]').filter({ hasText: 'NHS Wales' }).count() > 0)
    assert.equal(await page.locator('.sld-source-gallery figcaption a').count(), 0)
  } finally {
    await browser.close()
  }
})

test('a shrinking chart fits its column before the resize observer redraws it', async () => {
  const browser = await chromium.launch({ executablePath, headless: true, args: ['--no-sandbox'] })
  try {
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
    await page.goto(`${baseURL}/manual-drainage/`)
    const chart = page.locator('.te-chart')
    await chart.locator('svg').waitFor()
    const dimensions = await chart.evaluate(element => {
      const initialWidth = element.clientWidth
      element.style.width = '70%'
      return { initialWidth, width: element.clientWidth, scrollWidth: element.scrollWidth }
    })
    assert.ok(dimensions.initialWidth > dimensions.width)
    assert.equal(dimensions.scrollWidth, dimensions.width)
  } finally {
    await browser.close()
  }
})

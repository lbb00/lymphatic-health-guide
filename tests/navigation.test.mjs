import { test } from 'node:test'
import assert from 'node:assert/strict'
import { chromium } from 'playwright-core'

const baseURL = process.env.TEST_BASE_URL || 'http://[::1]:5191'
const executablePath = process.env.BROWSER_EXECUTABLE || undefined

function contrastRatio(foreground, background, canvas = 'rgb(255, 255, 255)') {
  const parseColor = color => {
    const values = color.match(/[\d.]+/g).map(Number)
    return [values[0], values[1], values[2], values[3] ?? 1]
  }
  const composite = (top, bottom) => {
    const a = parseColor(top), b = parseColor(bottom)
    const alpha = a[3] + b[3] * (1 - a[3])
    if (!alpha) return 'rgba(0, 0, 0, 0)'
    const channels = a.slice(0, 3).map((value, index) => (value * a[3] + b[index] * b[3] * (1 - a[3])) / alpha)
    return `rgba(${channels.join(', ')}, ${alpha})`
  }
  const luminance = color => {
    const channels = parseColor(color).slice(0, 3).map(value => {
      const channel = value / 255
      return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4
    })
    return channels[0] * 0.2126 + channels[1] * 0.7152 + channels[2] * 0.0722
  }
  const renderedBackground = composite(background, canvas)
  const renderedForeground = composite(foreground, renderedBackground)
  const values = [luminance(renderedForeground), luminance(renderedBackground)].sort((a, b) => b - a)
  return (values[0] + 0.05) / (values[1] + 0.05)
}

test('light navigation keeps treatment text and language controls readable in every input state', { timeout: 120000 }, async () => {
  const browser = await chromium.launch({ executablePath, headless: true, args: ['--enable-unsafe-swiftshader', '--no-sandbox'] })
  try {
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' })
    await page.goto(`${baseURL}/basics/`, { waitUntil: 'domcontentloaded' })
    const link = page.locator('.nav-header__treatment > a')
    const language = page.locator('.nav-header__language select')
    const measure = locator => locator.evaluate(element => {
      const header = element.closest('.nav-header')
      const chapters = element.closest('.chapter-links') ?? header
      const style = getComputedStyle(element)
      const navBackground = getComputedStyle(chapters).backgroundColor
      const headerBackground = getComputedStyle(header).backgroundColor
      const bodyBackground = getComputedStyle(document.body).backgroundColor
      return {
        color: style.color,
        backgrounds: [navBackground, headerBackground, bodyBackground],
        focusVisible: element.matches(':focus-visible'),
        hover: element.matches(':hover'),
        current: element.getAttribute('aria-current'),
        borderBottom: style.borderBottomColor,
        underlineHeight: getComputedStyle(element, '::after').height,
      }
    })
    const assertReadable = async (locator, state) => {
      const appearance = await measure(locator)
      // Light pages render the transparent header over the white document canvas.
      const canvas = appearance.backgrounds[2] === 'rgba(0, 0, 0, 0)' ? 'rgb(255, 255, 255)' : appearance.backgrounds[2]
      const ratio = contrastRatio(appearance.color, appearance.backgrounds[0], canvas)
      assert.ok(ratio >= 4.5, `${state} text contrast was ${ratio.toFixed(2)}:1 (${appearance.color} on ${appearance.backgrounds[0]})`)
      return appearance
    }

    assert.equal(await page.locator('.nav-header').getAttribute('data-tone'), 'light')
    const currentAbout = page.locator('.nav-header .chapter-links > a[aria-current="page"]')
    const currentAboutAppearance = await assertReadable(currentAbout, 'desktop current chapter')
    assert.equal(currentAboutAppearance.borderBottom, 'rgba(0, 0, 0, 0)', 'current chapter should use one active underline')
    assert.equal(currentAboutAppearance.underlineHeight, '1px')
    for (const locale of ['zh-CN', 'en']) {
      if (locale === 'en') await language.selectOption('en')
      await assertReadable(link, `${locale} desktop default`)
      await assertReadable(language, `${locale} desktop language control`)
      await page.mouse.move(0, 0)
      await link.hover()
      assert.equal((await assertReadable(link, `${locale} desktop hover`)).hover, true)
      if (locale === 'zh-CN') {
        await page.mouse.move(0, 0)
        let focused = false
        for (let i = 0; i < 10 && !focused; i++) {
          await page.keyboard.press('Tab')
          focused = await link.evaluate(element => element.matches(':focus-visible'))
        }
        assert.ok(focused, 'keyboard navigation should reach the treatment link')
        await assertReadable(link, 'desktop keyboard focus')
      }
    }

    await page.goto(`${baseURL}/treatments/`, { waitUntil: 'domcontentloaded' })
    const active = page.locator('.nav-header__treatment > a[aria-current="page"]')
    assert.equal(await active.count(), 1)
    const activeAppearance = await assertReadable(active, 'desktop current')
    assert.equal(activeAppearance.borderBottom, 'rgba(0, 0, 0, 0)', 'the pseudo-element should be the only current-page underline')
    assert.equal(activeAppearance.underlineHeight, '1px')

    await page.setViewportSize({ width: 390, height: 844 })
    await page.goto(`${baseURL}/basics/`, { waitUntil: 'domcontentloaded' })
    for (const locale of ['zh-CN', 'en']) {
      if (locale === 'en') await language.selectOption('en')
      await page.locator('.menu').click()
      assert.equal(await link.isVisible(), true)
      await assertReadable(link, `${locale} mobile menu`)
      await assertReadable(language, `${locale} mobile language control`)
      await page.locator('.menu').click()
    }
    await page.goto(`${baseURL}/treatments/`, { waitUntil: 'domcontentloaded' })
    await page.locator('.menu').click()
    const mobileCurrent = page.locator('.nav-header__treatment > a[aria-current="page"]')
    assert.equal(await mobileCurrent.getAttribute('href'), '/treatments/')
    await assertReadable(mobileCurrent, 'mobile current')
  } finally {
    await browser.close()
  }
})

test('treatment menu remains readable on the dark hero in Chinese and English', { timeout: 120000 }, async () => {
  const browser = await chromium.launch({ executablePath, headless: true, args: ['--enable-unsafe-swiftshader', '--no-sandbox'] })
  try {
    const page = await browser.newPage({ viewport: { width: 1440, height: 1000 }, reducedMotion: 'reduce' })
    await page.goto(baseURL, { waitUntil: 'domcontentloaded' })
    const treatment = page.locator('.nav-header__treatment')
    await treatment.hover()
    const submenu = page.locator('.nav-header__submenu')
    await submenu.waitFor({ state: 'visible' })
    assert.equal(await submenu.locator('a').count(), 5)
    assert.equal(await submenu.locator('svg.nav-header__submenu-icon').count(), 5)
    const appearance = await submenu.locator('a').first().evaluate(anchor => {
      const link = getComputedStyle(anchor)
      const panel = getComputedStyle(anchor.parentElement)
      return { color: link.color, background: panel.backgroundColor, tone: anchor.closest('.nav-header').dataset.tone }
    })
    assert.equal(appearance.tone, 'dark')
    assert.ok(contrastRatio(appearance.color, appearance.background) >= 4.5, `submenu contrast was ${contrastRatio(appearance.color, appearance.background).toFixed(2)}:1`)
    const darkTreatment = page.locator('.nav-header__treatment > a')
    const darkLanguage = page.locator('.nav-header__language select')
    const darkControls = await Promise.all([darkTreatment, darkLanguage].map(locator => locator.evaluate(element => ({
      color: getComputedStyle(element).color,
      background: getComputedStyle(element).backgroundColor,
    }))))
    for (const control of darkControls) assert.ok(contrastRatio(control.color, control.background, 'rgb(0, 0, 0)') >= 4.5)
    assert.equal(await submenu.locator('a[aria-current="page"]').count(), 0)
    await page.locator('select[aria-label]').selectOption('en')
    await treatment.hover()
    assert.equal(await submenu.locator('a').nth(0).innerText(), 'Overview')
    assert.ok(contrastRatio(appearance.color, appearance.background) >= 4.5)
    await page.goto(`${baseURL}/cdt/`, { waitUntil: 'domcontentloaded' })
    await page.locator('.nav-header__treatment').hover()
    const current = page.locator('.nav-header__submenu a[aria-current="page"]')
    assert.equal(await current.getAttribute('href'), '/cdt/')
    assert.equal(await current.locator('.nav-header__submenu-check').count(), 1)
    await current.hover()
    const hoverBackground = await current.evaluate(anchor => getComputedStyle(anchor).backgroundColor)
    assert.notEqual(hoverBackground, 'rgba(0, 0, 0, 0)')
    const activeAppearance = await current.evaluate(anchor => ({
      color: getComputedStyle(anchor).color,
      background: getComputedStyle(anchor.parentElement).backgroundColor,
    }))
    assert.ok(contrastRatio(activeAppearance.color, activeAppearance.background) >= 4.5)
    await page.setViewportSize({ width: 390, height: 844 })
    await page.locator('.menu').click()
    await page.locator('.nav-header__submenu-toggle').click()
    await submenu.waitFor({ state: 'visible' })
    assert.ok(await submenu.locator('a').first().isVisible())
  } finally {
    await browser.close()
  }
})

test('pointer can travel from treatment navigation into its submenu', { timeout: 60000 }, async () => {
  const browser = await chromium.launch({ executablePath, headless: true, args: ['--no-sandbox'] })
  try {
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
    for (const path of ['/basics/', '/cdt/']) {
      await page.goto(`${baseURL}${path}`, { waitUntil: 'domcontentloaded' })
      const trigger = page.locator('.nav-header__treatment > a')
      const submenu = page.locator('.nav-header__submenu')
      await trigger.hover()
      await submenu.waitFor({ state: 'visible' })
      const start = await trigger.boundingBox()
      const target = await submenu.locator('a').first().boundingBox()
      await page.mouse.move(start.x + start.width / 2, start.y + start.height / 2)
      await page.mouse.move(target.x + target.width / 2, target.y + target.height / 2, { steps: 30 })
      assert.equal(await submenu.isVisible(), true, `submenu closed while moving into it on ${path}`)
    }
    await page.mouse.move(10, 200)
    await page.locator('.nav-header__treatment > a').focus()
    await page.keyboard.press('Tab')
    assert.equal(await page.locator('.nav-header__submenu').isVisible(), true)
    await page.keyboard.press('Escape')
    assert.equal(await page.locator('.nav-header__submenu').isVisible(), false)
  } finally {
    await browser.close()
  }
})

test('chapter indexes link to symptoms and care checklists in both languages', { timeout: 60000 }, async () => {
  const browser = await chromium.launch({ executablePath, headless: true, args: ['--no-sandbox'] })
  try {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 } })
    for (const [path, anchors] of [['/basics/', ['common-symptoms']], ['/cdt/', ['daily-care', 'weekly-care']]]) {
      await page.goto(`${baseURL}${path}`)
      for (const locale of ['zh-CN', 'en']) {
        await page.locator('select[aria-label]').selectOption(locale)
        for (const id of anchors) {
          await page.locator(`.toc-mobile a[href="#${id}"]`).waitFor({ state: 'attached' })
          assert.equal(await page.locator(`#${id}`).count(), 1)
        }
      }
    }
  } finally { await browser.close() }
})

test('escape restores focus after closing the mobile chapter menu', { timeout: 60000 }, async () => {
  const browser = await chromium.launch({ executablePath, headless: true, args: ['--no-sandbox'] })
  try {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 } })
    await page.goto(`${baseURL}/cdt/`, { waitUntil: 'domcontentloaded' })
    const menu = page.locator('.nav-header__menu')
    await menu.click()
    await page.locator('.nav-header__submenu-toggle').click()
    await page.locator('.nav-header__submenu a').first().focus()
    await page.keyboard.press('Escape')
    assert.equal(await menu.getAttribute('aria-expanded'), 'false')
    assert.equal(await menu.evaluate(element => document.activeElement === element), true)
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto(`${baseURL}/cdt/`, { waitUntil: 'domcontentloaded' })
    const toggle = page.locator('.nav-header__submenu-toggle')
    await toggle.focus()
    await page.keyboard.press('Tab')
    await page.keyboard.press('Escape')
    assert.equal(await toggle.getAttribute('aria-expanded'), 'false')
    assert.equal(await toggle.evaluate(element => document.activeElement === element), true)
  } finally { await browser.close() }
})

test('CDT guide link remains readable within the drainage item', { timeout: 60000 }, async () => {
  const browser = await chromium.launch({ executablePath, headless: true, args: ['--no-sandbox'] })
  try {
    const page = await browser.newPage()
    for (const width of [1440, 390]) {
      await page.setViewportSize({ width, height: 900 })
      await page.goto(`${baseURL}/cdt/`, { waitUntil: 'domcontentloaded' })
      for (const locale of ['zh-CN', 'en']) {
        await page.locator('select[aria-label]').selectOption(locale)
        const link = page.locator('.cdt-card').first().locator('a[href="/manual-drainage/"]')
        await link.waitFor({ state: 'visible' })
        const box = await link.boundingBox()
        assert.ok(box && box.width >= 120, `guide link is too narrow at ${width}px in ${locale}: ${JSON.stringify(box)}`)
      }
    }
  } finally { await browser.close() }
})

test('mobile page index opens and navigates to an unobscured heading', { timeout: 60000 }, async () => {
  const browser = await chromium.launch({ executablePath, headless: true, args: ['--no-sandbox'] })
  try {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' })
    for (const locale of ['zh-CN', 'en']) {
      await page.goto(`${baseURL}/cdt/`, { waitUntil: 'domcontentloaded' })
      await page.locator('select[aria-label]').selectOption(locale)
      const index = page.locator('.toc-mobile')
      await index.locator('summary').click()
      assert.equal(await index.getAttribute('open'), '')
      const link = index.locator('a').nth(1)
      const href = await link.getAttribute('href')
      await link.click()
      assert.equal(new URL(page.url()).hash, href)
      assert.equal(await index.getAttribute('open'), null)
      const heading = page.locator(href)
      const bounds = await heading.boundingBox()
      const header = await page.locator('.nav-header').boundingBox()
      assert.ok(bounds && header && bounds.y >= header.y + header.height, `heading obscured in ${locale}`)
    }
  } finally { await browser.close() }
})

test('chapter navigation identifies the current page and links to its headings', { timeout: 120000 }, async () => {
  const browser = await chromium.launch({ executablePath, headless: true, args: ['--enable-unsafe-swiftshader', '--no-sandbox'] })
  try {
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' })
    await page.goto(`${baseURL}/cdt/`, { waitUntil: 'domcontentloaded' })
    await page.locator('#cdt h3').first().waitFor()
    assert.equal(await page.locator('.nav-header__treatment > a[aria-current="page"]').getAttribute('href'), '/treatments/')
    assert.equal(await page.locator('.nav-header__treatment nav a[aria-current="page"]').getAttribute('href'), '/cdt/')
    assert.equal(await page.locator('.treatment-tabs a[aria-current="page"]').getAttribute('href'), '/cdt/')
    const toc = page.locator('.toc-side')
    await toc.waitFor()
    const links = toc.locator('ol a')
    assert.ok(await links.count() > 1, 'the page directory should list multiple local headings')
    const firstHref = await links.first().getAttribute('href')
    assert.ok(firstHref?.startsWith('#'), 'directory links should point within the current page')
    assert.ok(await page.locator(firstHref).count(), 'the target heading should exist')
    await links.first().click()
    assert.equal(new URL(page.url()).hash, firstHref)
    await page.reload({ waitUntil: 'domcontentloaded' })
    await page.locator(firstHref).waitFor()
    assert.equal(new URL(page.url()).hash, firstHref, 'a heading link should survive refresh')
    await page.locator('select[aria-label]').selectOption('en')
    await page.locator('.toc-side[aria-label="On this page"]').waitFor()
    assert.ok(await page.locator('.toc-side ol a').count() > 1)
    await page.setViewportSize({ width: 390, height: 844 })
    await page.locator('.menu').click()
    assert.equal(await page.locator('.nav-header__treatment > a[aria-current="page"]').getAttribute('href'), '/treatments/')
    assert.equal(await page.locator('.menu').getAttribute('aria-expanded'), 'true')
    await page.keyboard.press('Escape')
    assert.equal(await page.locator('.menu').getAttribute('aria-expanded'), 'false')
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto(`${baseURL}/basics/`, { waitUntil: 'domcontentloaded' })
    const basicsLinks = page.locator('.toc-side ol a')
    await basicsLinks.first().waitFor()
    for (const index of [0, 1]) {
      const link = basicsLinks.nth(index)
      await link.click()
      await page.waitForFunction(expected => document.querySelector('.toc-side a[aria-current="location"]')?.getAttribute('href') === expected, await link.getAttribute('href'))
    }
    await page.goto(`${baseURL}/sources/`, { waitUntil: 'domcontentloaded' })
    const lastSource = page.locator('.toc-side ol a').last()
    await lastSource.waitFor()
    await lastSource.click()
    await page.waitForFunction(expected => document.querySelector('.toc-side a[aria-current="location"]')?.getAttribute('href') === expected, await lastSource.getAttribute('href'))
    await page.goto(`${baseURL}/anatomy/`, { waitUntil: 'domcontentloaded' })
    await page.locator('.toc-side ol a').first().waitFor()
    assert.ok(await page.locator('.toc-side ol a').count() >= 2, 'anatomy should have a local page directory')
  } finally {
    await browser.close()
  }
})

test('chapter index numbers stay on one line beside long headings', async () => {
  const browser = await chromium.launch({ executablePath, headless: true, args: ['--no-sandbox'] })
  try {
    const page = await browser.newPage({ reducedMotion: 'reduce' })
    await page.goto(`${baseURL}/manual-drainage/`)
    const toc = page.locator('.toc-side')
    for (const locale of ['zh-CN', 'en']) {
      await page.locator('select[aria-label]').selectOption(locale)
      await page.locator(locale === 'en' ? '.toc-side[aria-label="On this page"]' : '.toc-side[aria-label="本页目录"]').waitFor({ state: 'attached' })
      for (const width of [1440, 1081]) {
        await page.setViewportSize({ width, height: 900 })
        await toc.waitFor()
        const wrapped = await toc.locator('.toc-side-num').evaluateAll(numbers => numbers.filter(number => {
          const range = document.createRange()
          range.selectNodeContents(number)
          return range.getClientRects().length > 1
        }).map(number => number.textContent))
        assert.deepEqual(wrapped, [], `${locale} at ${width}px: chapter numbers must not wrap`)
      }
      await page.setViewportSize({ width: 390, height: 844 })
      assert.equal(await toc.isVisible(), false)
    }
  } finally {
    await browser.close()
  }
})

test('mobile treatment tabs reveal focused links without scrolling the page sideways', async () => {
  const browser = await chromium.launch({ executablePath, headless: true, args: ['--no-sandbox'] })
  try {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' })
    await page.goto(`${baseURL}/manual-drainage/`)
    await page.locator('select[aria-label]').selectOption('en')
    const tabs = page.locator('.treatment-tabs')
    const last = tabs.locator('a').last()
    await last.focus()
    const assertVisible = async link => {
      const bounds = await link.boundingBox()
      assert.ok(bounds && bounds.x >= 0 && bounds.x + bounds.width <= 390, JSON.stringify(bounds))
      assert.deepEqual(await page.evaluate(() => [window.scrollX, document.documentElement.scrollWidth]), [0, 390])
    }
    await assertVisible(last)
    await tabs.locator('a').first().focus()
    await assertVisible(tabs.locator('a').first())
    await last.focus()
    await page.keyboard.press('Enter')
    await page.waitForURL('**/vlnt/')
    await assertVisible(tabs.locator('a[aria-current="page"]'))
  } finally {
    await browser.close()
  }
})

test('selected clinical staging tabs meet text contrast in both languages', async () => {
  const browser = await chromium.launch({ executablePath, headless: true, args: ['--no-sandbox'] })
  try {
    const page = await browser.newPage()
    await page.goto(`${baseURL}/basics/`)
    for (const locale of ['zh-CN', 'en']) {
      await page.locator('select[aria-label]').selectOption(locale)
      for (const label of ['ISL 2023', locale === 'en' ? 'China 2026' : '中国 2026']) {
        const tab = page.getByRole('button', { name: label })
        await tab.click()
        assert.equal(await tab.getAttribute('aria-pressed'), 'true')
        const { text, background } = await tab.evaluate(element => ({
          text: getComputedStyle(element).color,
          background: getComputedStyle(element).backgroundColor,
        }))
        const ratio = contrastRatio(text, background)
        assert.ok(ratio >= 4.5, `${locale} ${label} has ${ratio.toFixed(2)}:1 contrast`)
      }
    }
  } finally {
    await browser.close()
  }
})

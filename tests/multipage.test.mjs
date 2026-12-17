import { test } from 'node:test'
import assert from 'node:assert/strict'
import { chromium } from 'playwright-core'

const baseURL = process.env.TEST_BASE_URL || 'http://[::1]:5191'
const executablePath = process.env.BROWSER_EXECUTABLE || undefined
const chunkNames = { basics: 'Basics', anatomy: 'Anatomy', cdt: 'CDT', erysipelas: 'Erysipelas', lva: 'LVA', sources: 'Sources', treatments: 'TreatmentOverview', 'manual-drainage': 'ManualDrainage', vlnt: 'VLNT' }
const pages = [
  { path: '/', title: '淋巴水肿', enTitle: 'Lymphedema · Lymphedema Guide', zh: '疾病概览', en: 'Overview', excludedIds: ['basics', 'anatomy', 'cdt', 'erysipelas', 'lva', 'sources'] },
  { path: '/basics/', title: '认识淋巴水肿', enTitle: 'About lymphedema · Lymphedema Guide', zh: '认识淋巴水肿', en: 'About lymphedema' },
  { path: '/anatomy/', title: '淋巴系统图解', enTitle: 'The lymphatic system · Lymphedema Guide', zh: '淋巴系统图解', en: 'The lymphatic system' },
  { path: '/cdt/', title: 'CDT', enTitle: 'CDT and daily care · Lymphedema Guide', zh: 'CDT 与日常护理', en: 'CDT and daily care' },
  { path: '/erysipelas/', title: '丹毒', enTitle: 'Erysipelas · Lymphedema Guide', zh: '丹毒', en: 'Erysipelas' },
  { path: '/lva/', title: 'LVA', enTitle: 'LVA surgery · Lymphedema Guide', zh: 'LVA', en: 'LVA' },
  { path: '/sources/', title: '资料', enTitle: 'Sources · Lymphedema Guide', zh: '指南与资料', en: 'Guidelines and sources' },
  { path: '/treatments/', title: '治疗综述', enTitle: 'Treatment overview · Lymphedema Guide', zh: '治疗综述', en: 'Treatment overview' },
  { path: '/manual-drainage/', title: '手法引流', enTitle: 'Manual lymphatic drainage · Lymphedema Guide', zh: '手法引流', en: 'Manual lymphatic drainage' },
  { path: '/vlnt/', title: 'VLNT', enTitle: 'VLNT surgery · Lymphedema Guide', zh: '血管化淋巴结移植', en: 'Vascularized lymph node transfer' },
]

test('static pages support direct load, refresh, language switching, navigation and page-specific content', { timeout: 120000 }, async () => {
  const browser = await chromium.launch({ executablePath, headless: true, args: ['--enable-unsafe-swiftshader', '--no-sandbox'] })
  try {
    const page = await browser.newPage({ viewport: { width: 1280, height: 900 } })
    for (const item of pages) {
      const scriptRequests = new Set()
      const trackScripts = request => { if (new URL(request.url()).pathname.endsWith('.js')) scriptRequests.add(new URL(request.url()).pathname) }
      page.on('request', trackScripts)
      await page.goto(`${baseURL}${item.path}`, { waitUntil: 'domcontentloaded' })
      await page.locator('h1, h2').filter({ hasText: item.zh }).first().waitFor()
      if (item.path === '/') {
        await page.locator('.hero-canvas canvas').waitFor({ state: 'visible' })
        assert.ok([...scriptRequests].some(path => path.includes('/Hero-')), 'home should load its Hero chunk')
        assert.ok([...scriptRequests].some(path => path.includes('/Overview-')), 'home should load its Overview chunk')
        assert.ok(![...scriptRequests].some(path => Object.values(chunkNames).some(name => path.includes(`/${name}`))), 'home must not fetch chapter chunks')
      } else {
        const activeChunk = item.path.split('/')[1]
        assert.ok([...scriptRequests].some(path => path.includes(`/${chunkNames[activeChunk]}`)), `${item.path}: expected its own content chunk`)
        assert.ok(![...scriptRequests].some(path => path.includes('/Hero-')), `${item.path}: must not fetch the home 3D Hero`)
        for (const other of pages.slice(1).filter(page => page.path !== item.path)) {
          const name = other.path.split('/')[1]
          assert.ok(![...scriptRequests].some(path => path.includes(`/${chunkNames[name]}-`)), `${item.path}: must not fetch ${name}`)
        }
      }
      assert.ok(decodeURIComponent(new URL(page.url()).pathname) === item.path, `${item.path}: direct URL changed`)
      assert.match(await page.title(), new RegExp(item.title))
      if (item.path === '/vlnt/') {
        assert.equal(await page.locator('.treatment-tabs a[href="/vlnt/"]').innerText(), 'VLNT 手术')
        assert.equal(await page.locator('.nav-header__submenu a[href="/vlnt/"]').innerText(), 'VLNT 手术')
      }
      if (item.path === '/treatments/') {
        assert.match(await page.locator('.treatment-tree__links a[href="/vlnt/"]').innerText(), /^VLNT 手术/)
      }
      if (item.excludedIds) {
        for (const id of item.excludedIds) assert.equal(await page.locator(`#${id}`).count(), 0, `${item.path}: unexpectedly loaded #${id}`)
      }
      await page.reload({ waitUntil: 'domcontentloaded' })
      assert.equal(decodeURIComponent(new URL(page.url()).pathname), item.path, `${item.path}: refresh did not keep route`)
      await page.locator('select[aria-label]').selectOption('en')
      await page.locator('h1, h2').filter({ hasText: item.en }).first().waitFor()
      assert.equal(decodeURIComponent(new URL(page.url()).pathname), item.path, `${item.path}: language switch changed route`)
      assert.equal(await page.title(), item.enTitle, `${item.path}: English title should match the page`)
      if (item.path !== '/' && item.path !== '/treatments/') {
        assert.ok([...scriptRequests].some(path => path.includes(`/${chunkNames[item.path.split('/')[1]]}.en-`)), `${item.path}: expected English content chunk`)
      } else if (item.path === '/') {
        assert.ok([...scriptRequests].some(path => path.includes('/Overview.en-')), 'home should load its English Overview chunk')
      }
      await page.reload({ waitUntil: 'domcontentloaded' })
      await page.locator('h1, h2').filter({ hasText: item.en }).first().waitFor()
      assert.equal(await page.title(), item.enTitle, `${item.path}: English choice should persist after refresh`)
      assert.equal(decodeURIComponent(new URL(page.url()).pathname), item.path, `${item.path}: refresh after language switch changed route`)
      await page.locator('select[aria-label]').selectOption('zh-CN')
      page.off('request', trackScripts)
    }

    await page.goto(`${baseURL}/`)
    for (const path of ['/basics/', '/anatomy/', '/treatments/', '/erysipelas/', '/sources/']) {
      const link = page.locator(`a[href^="${path}"]`).first()
      await link.waitFor()
      await link.click()
      assert.equal(decodeURIComponent(new URL(page.url()).pathname), path, `navigation to ${path}`)
      await page.goto(`${baseURL}/`)
    }
    for (const path of ['/cdt/', '/manual-drainage/', '/lva/', '/vlnt/']) {
      await page.goto(`${baseURL}/treatments/`)
      await page.locator(`.treatment-tabs a[href="${path}"]`).click()
      assert.equal(new URL(page.url()).pathname, path, `treatment navigation to ${path}`)
    }

    const legacy = { basics: '/basics/#basics', anatomy: '/anatomy/#anatomy', cdt: '/cdt/#cdt', erysipelas: '/erysipelas/#erysipelas', lva: '/lva/#lva', sources: '/sources/#sources' }
    for (const [anchor, expected] of Object.entries(legacy)) {
      await page.goto(`${baseURL}/#${anchor}`, { waitUntil: 'domcontentloaded' })
      await page.waitForFunction(expected => `${location.pathname}${location.hash}` === expected, expected)
      const url = new URL(page.url())
      assert.equal(`${url.pathname}${url.hash}`, expected, `legacy #${anchor} should redirect to its page`)
    }
    await page.goto(`${baseURL}/?keep=1#basics`, { waitUntil: 'domcontentloaded' })
    assert.equal(new URL(page.url()).search, '?keep=1', 'legacy route should preserve the query string')
    await page.goto(`${baseURL}/#top`)
    assert.equal(new URL(page.url()).pathname, '/')

    await page.goto(`${baseURL}/anatomy/`)
    const illustration = page.locator('#anatomy')
    await illustration.scrollIntoViewIfNeeded()
    await illustration.waitFor({ state: 'visible' })
    const first = await illustration.screenshot()
    const choice = page.locator('#anatomy button').first()
    await choice.click()
    assert.ok(!(await illustration.screenshot()).equals(first), 'anatomy illustration interaction should update the view')
  } finally { await browser.close() }
})

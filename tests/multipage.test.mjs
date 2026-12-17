import { test } from 'node:test'
import assert from 'node:assert/strict'
import { chromium } from 'playwright-core'

const baseURL = process.env.TEST_BASE_URL || 'http://[::1]:5191'
const basePath = new URL(baseURL).pathname.replace(/\/$/, '')
const executablePath = process.env.BROWSER_EXECUTABLE || undefined
const chunkNames = { basics: 'Basics', anatomy: 'Anatomy', cdt: 'CDT', erysipelas: 'Erysipelas', lva: 'LVA', sources: 'Sources', treatments: 'TreatmentOverview', 'manual-drainage': 'ManualDrainage', vlnt: 'VLNT' }
const pages = [
  { path: '/', title: '淋巴水肿指南｜病因、分期、治疗与护理', enTitle: 'Lymphedema Guide | Causes, Stages, Treatment and Care', zh: '疾病概览', en: 'Overview', excludedIds: ['basics', 'anatomy', 'cdt', 'erysipelas', 'lva', 'sources'] },
  { path: '/basics/', title: '认识淋巴水肿｜病因、症状与分期', enTitle: 'About Lymphedema | Causes, Symptoms and Stages', zh: '认识淋巴水肿', en: 'About lymphedema' },
  { path: '/anatomy/', title: '淋巴系统图解｜交互式三维模型', enTitle: 'Lymphatic System | Interactive 3D Models', zh: '淋巴系统图解', en: 'The lymphatic system' },
  { path: '/cdt/', title: 'CDT 综合消肿治疗与日常护理｜淋巴水肿指南', enTitle: 'Complete Decongestive Therapy and Daily Care | Lymphedema Guide', zh: 'CDT 与日常护理', en: 'CDT and daily care' },
  { path: '/erysipelas/', title: '淋巴水肿与丹毒｜识别、就医与预防', enTitle: 'Lymphedema and Erysipelas | Recognition and Prevention', zh: '丹毒', en: 'Erysipelas' },
  { path: '/lva/', title: 'LVA 淋巴管静脉吻合术｜疗效证据、评估与风险', enTitle: 'Lymphaticovenous Anastomosis (LVA) | Evidence, Assessment and Risks', zh: 'LVA', en: 'LVA' },
  { path: '/sources/', title: '淋巴水肿指南、共识与研究资料｜来源目录', enTitle: 'Lymphedema Guidelines, Consensus and Research | Sources', zh: '指南与资料', en: 'Guidelines and sources' },
  { path: '/treatments/', title: '淋巴水肿治疗综述｜CDT、手法引流与手术', enTitle: 'Lymphedema Treatment Overview | CDT, Drainage and Surgery', zh: '治疗综述', en: 'Treatment overview' },
  { path: '/manual-drainage/', title: '手法淋巴引流与自我引流（MLD、SLD）｜教程与证据', enTitle: 'Manual and Self Lymphatic Drainage (MLD, SLD) | Evidence and Guide', zh: '手法引流', en: 'Manual lymphatic drainage' },
  { path: '/vlnt/', title: 'VLNT 血管化淋巴结移植｜手术介绍与证据', enTitle: 'Vascularized Lymph Node Transfer (VLNT) | Surgery and Evidence', zh: '血管化淋巴结移植', en: 'Vascularized lymph node transfer' },
]

test('localized pages support direct load, refresh, switching, navigation and lazy content', { timeout: 180000 }, async () => {
 const browser = await chromium.launch({ executablePath, headless: true, args: ['--enable-unsafe-swiftshader', '--no-sandbox'] })
 try {
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } })
  for (const item of pages) for (const locale of ['zh', 'en']) {
   const route = `${locale === 'en' ? '/en' : ''}${item.path}`
   const expectedPath = `${basePath}${route}`
   const scriptRequests = new Set()
   const track = req => { if (new URL(req.url()).pathname.endsWith('.js') && new URL(req.frame().url()).pathname === expectedPath) scriptRequests.add(new URL(req.url()).pathname) }
   page.on('request', track)
   await page.goto(`${baseURL}${route}`, { waitUntil: 'domcontentloaded' })
   await page.locator('h1, h2').filter({ hasText: item[locale] }).first().waitFor()
   assert.equal(new URL(page.url()).pathname, expectedPath)
   assert.equal(await page.locator('html').getAttribute('lang'), locale === 'en' ? 'en' : 'zh-CN')
   assert.equal(await page.title(), locale === 'en' ? item.enTitle : item.title)
   const pageKey = item.path.split('/').filter(Boolean)[0]
   if (pageKey) assert.ok([...scriptRequests].some(p => p.includes(`/${chunkNames[pageKey]}`)), `${route} loads its page chunk`)
   if (item.path === '/' && locale === 'en') {
    assert.ok([...scriptRequests].some(p => p.includes('/Hero-')))
    assert.ok([...scriptRequests].some(p => p.includes('/Overview.en-')))
   }
   if (item.excludedIds && locale === 'zh') {
    await page.locator('.hero-canvas canvas').waitFor({ state: 'visible' })
    assert.ok([...scriptRequests].some(p => p.includes('/Hero-')))
    assert.ok([...scriptRequests].some(p => p.includes('/Overview-')))
    assert.ok(![...scriptRequests].some(p => Object.values(chunkNames).some(n => p.includes(`/${n}`))))
    for (const id of item.excludedIds) assert.equal(await page.locator(`#${id}`).count(), 0)
   } else if (pageKey && pageKey !== 'treatments' && pageKey !== undefined) {
    assert.ok(![...scriptRequests].some(p => p.includes('/Hero-')), `${route} does not load home Hero`)
    for (const other of pages.filter(x => x.path !== item.path && x.path !== '/')) {
     const name = other.path.split('/').filter(Boolean)[0]
     if (name) assert.ok(![...scriptRequests].some(p => p.includes(`/${chunkNames[name]}-`)), `${route} excludes ${name}`)
    }
   }
   await page.reload({ waitUntil: 'domcontentloaded' })
   await page.locator('h1, h2').filter({ hasText: item[locale] }).first().waitFor()
   assert.equal(new URL(page.url()).pathname, expectedPath)
   if (locale === 'en') {
    await page.locator('select[aria-label="Language"]').selectOption('zh-CN')
    await page.waitForURL(url => url.pathname === `${basePath}${item.path}`)
   } else {
    await page.locator('select[aria-label="语言"]').selectOption('en')
    await page.waitForURL(url => url.pathname === `${basePath}/en${item.path}`)
   }
   page.off('request', track)
  }
  for (const locale of ['zh', 'en']) {
  const prefix = locale === 'en' ? '/en' : ''
  await page.goto(`${baseURL}${prefix}/`)
  for (const path of ['/basics/', '/anatomy/', '/treatments/', '/erysipelas/', '/sources/']) {
   const link = page.locator(`a[href^="${basePath}${prefix}${path}"]`).first()
   await link.waitFor(); await link.click()
   assert.equal(new URL(page.url()).pathname, `${basePath}${prefix}${path}`)
   await page.goto(`${baseURL}${prefix}/`)
  }
  for (const path of ['/cdt/', '/manual-drainage/', '/lva/', '/vlnt/']) {
   await page.goto(`${baseURL}${prefix}/treatments/`)
   await page.locator(`.treatment-tabs a[href="${basePath}${prefix}${path}"]`).click()
   assert.equal(new URL(page.url()).pathname, `${basePath}${prefix}${path}`)
  }
  }
  for (const lang of ['zh', 'en']) for (const [anchor, name] of Object.entries({ basics: 'basics', anatomy: 'anatomy', cdt: 'cdt', erysipelas: 'erysipelas', lva: 'lva', sources: 'sources' })) {
   const prefix = lang === 'en' ? '/en' : ''
   await page.goto(`${baseURL}${prefix}/#${anchor}`, { waitUntil: 'domcontentloaded' })
   await page.waitForURL(url => url.pathname === `${basePath}${prefix}/${name}/` && url.hash === `#${anchor}`)
  }
  await page.goto(`${baseURL}/?keep=1#basics`, { waitUntil: 'domcontentloaded' })
  assert.equal(new URL(page.url()).search, '?keep=1')
  await page.goto(`${baseURL}/en/#top`)
  assert.equal(new URL(page.url()).pathname, `${basePath}/en/`)
  await page.goto(`${baseURL}/anatomy/`)
  const illustration = page.locator('#anatomy'); await illustration.scrollIntoViewIfNeeded()
  const first = await illustration.screenshot(); await page.locator('#anatomy button').first().click()
  assert.ok(!(await illustration.screenshot()).equals(first), 'anatomy model choice updates the view')
 } finally { await browser.close() }
})

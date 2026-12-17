import { test } from 'node:test'
import assert from 'node:assert/strict'
import { chromium } from 'playwright-core'

const baseURL = process.env.TEST_BASE_URL || 'http://[::1]:5191'
const executablePath = process.env.BROWSER_EXECUTABLE || undefined

// Observe the transform actually submitted to WebGL. Both glTF layers use world coordinates.
function recordModelViews() {
  const proto = WebGL2RenderingContext.prototype
  const lookup = proto.getUniformLocation
  const upload = proto.uniformMatrix4fv
  const locations = new WeakSet()
  window.modelFrames = []
  proto.getUniformLocation = function (program, name) {
    const location = lookup.call(this, program, name)
    if (location && name === 'modelViewMatrix') locations.add(location)
    return location
  }
  proto.uniformMatrix4fv = function (location, transpose, matrix, ...offsets) {
    if (locations.has(location) && this.canvas.closest('.hero-canvas')) {
      const angle = Math.atan2(matrix[2], matrix[0])
      const depth = -matrix[14]
      const last = window.modelFrames.at(-1)
      if (!last || angle !== last.angle || depth !== last.depth) window.modelFrames.push({ angle, depth })
    }
    return upload.call(this, location, transpose, matrix, ...offsets)
  }
}

async function modelCanvas(page) {
  await page.addInitScript(recordModelViews)
  await page.goto(`${baseURL}/`, { waitUntil: 'domcontentloaded' })
  // The transparent WebGL layer is composited over an independently animated ICG image.
  await page.addStyleTag({ content: '.hero-network { visibility: hidden }' })
  await page.waitForFunction(() => window.modelFrames.length > 0)
  return page.locator('.hero-canvas canvas')
}

test('home model completes one half-turn, then stays still and remains user controlled', { timeout: 120000 }, async () => {
  const browser = await chromium.launch({ executablePath, headless: true, args: ['--enable-unsafe-swiftshader', '--no-sandbox'] })
  try {
    const page = await browser.newPage({ viewport: { width: 1280, height: 900 }, reducedMotion: 'no-preference' })
    const canvas = await modelCanvas(page)
    await page.waitForTimeout(6500)
    const frames = await page.evaluate(() => window.modelFrames)
    assert.ok(Math.abs(frames[0].angle) < 0.1, 'start from the front when the model is visible')
    assert.ok(frames.some(frame => Math.abs(frame.angle - Math.PI / 2) < 0.15), 'rotate through the side view')
    assert.ok(Math.abs(Math.abs(frames.at(-1).angle) - Math.PI) < 0.001, 'finish at 180 degrees')
    const stopped = await canvas.screenshot()
    await page.waitForTimeout(700)
    assert.ok((await canvas.screenshot()).equals(stopped), 'automatic rotation should stop after a half-turn')

    await page.locator('.reset').click()
    await page.waitForFunction(() => Math.abs(window.modelFrames.at(-1).angle) < 0.001)
    const reset = await page.evaluate(start => window.modelFrames.slice(start), frames.length)
    assert.ok(reset.every(frame => Math.abs(frame.depth - frames[0].depth) < 0.001), 'reset must orbit the model without passing through it')
    const front = await canvas.screenshot()

    const box = await canvas.boundingBox()
    assert.ok(box)
    await page.mouse.move(box.x + box.width * 0.5, box.y + box.height * 0.5)
    await page.mouse.down()
    await page.mouse.move(box.x + box.width * 0.72, box.y + box.height * 0.5, { steps: 8 })
    await page.mouse.up()
    const dragged = await canvas.screenshot()
    assert.ok(!dragged.equals(front), 'mouse drag should rotate the model')
    await page.waitForTimeout(700)
    assert.ok((await canvas.screenshot()).equals(dragged), 'automatic rotation should remain stopped after user input')

    await page.mouse.move(box.x + box.width * 0.5, box.y + box.height * 0.5)
    await page.mouse.wheel(0, -240)
    assert.ok(!(await canvas.screenshot()).equals(dragged), 'wheel input should zoom the model')
    await page.close()

    const reduced = await browser.newPage({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, reducedMotion: 'reduce' })
    const reducedCanvas = await modelCanvas(reduced)
    const still = await reducedCanvas.screenshot()
    await reduced.waitForTimeout(700)
    assert.ok((await reducedCanvas.screenshot()).equals(still), 'reduced-motion preference should disable automatic rotation')
    const depth = () => reduced.evaluate(() => window.modelFrames.at(-1).depth)
    const full = await depth()
    const rect = await reducedCanvas.boundingBox()
    const x = rect.x + rect.width / 2
    const y = rect.y + rect.height / 2
    const session = await reduced.context().newCDPSession(reduced)
    const pinch = (type, span) => session.send('Input.dispatchTouchEvent', {
      type, touchPoints: span ? [{ x: x - span, y, id: 0 }, { x: x + span, y, id: 1 }] : [],
    })
    await pinch('touchStart', 22)
    for (const span of [25, 30, 40, 54]) await pinch('touchMove', span)
    await pinch('touchEnd')
    await reduced.waitForFunction(radius => window.modelFrames.at(-1).depth < radius / 2, full)
    const resetView = async () => {
      await reduced.locator('.reset').tap()
      await reduced.waitForFunction(radius => window.modelFrames.at(-1).depth === radius, full)
    }
    await resetView()
    for (const index of [1, 2]) {
      await reduced.locator('.views button').nth(index).tap()
      await reduced.waitForFunction(radius => window.modelFrames.at(-1).depth < radius, full)
      const preset = await depth()
      await reduced.locator('.zoom-in').tap()
      await reduced.waitForFunction(radius => window.modelFrames.at(-1).depth < radius, preset)
      await reduced.locator('.model-controls button').nth(1).tap()
      await reduced.waitForFunction(radius => Math.abs(window.modelFrames.at(-1).depth - radius) < 0.001, preset)
      await resetView()
    }
    await reduced.close()
  } finally { await browser.close() }
})

import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { createRequire } from 'node:module'
import { join } from 'node:path'
import { chromium } from 'playwright-core'
import { PNG } from 'pngjs'
import pixelmatch from 'pixelmatch'

const require = createRequire(import.meta.url)
const baseline = process.argv.includes('--baseline')
const quick = process.argv.includes('--quick')
const root = process.env.REGRESSION_DIR || '.regression'
const url = process.env.PORTFOLIO_URL || 'http://localhost:3000'
const widths = quick
  ? [390, 1440]
  : [320, 375, 390, 430, 768, 1024, 1280, 1440, 1920]
const captureDir = join(root, baseline ? 'baseline' : 'current')
await mkdir(captureDir, { recursive: true })

const browser = await chromium.launch({
  channel: process.env.CHROME_CHANNEL || 'chrome',
})
const report = []
try {
  for (const colorScheme of ['light', 'dark']) {
    for (const width of widths) {
      const page = await browser.newPage({
        viewport: { width, height: 900 },
        deviceScaleFactor: 1,
        colorScheme,
        reducedMotion: 'reduce',
      })
      const errors = []
      page.on('pageerror', (error) => errors.push(error.message))
      page.on('console', (message) => {
        if (message.type() === 'error') errors.push(message.text())
      })
      page.on('response', (response) => {
        if (response.status() >= 400)
          errors.push(`${response.status()} ${response.url()}`)
      })
      await page.goto(url, { waitUntil: 'networkidle' })
      await page.evaluate(async () => {
        await document.fonts.ready
        for (const image of document.images) image.loading = 'eager'
        await Promise.all([...document.images].map((image) => image.decode()))
      })
      await page.waitForFunction(
        () =>
          document.querySelectorAll('.section-dots a').length ===
          document.querySelectorAll('main > section').length,
      )
      const snapshot = await page.evaluate(() => {
        const texts = (selector) =>
          [...document.querySelectorAll(selector)].map((element) =>
            element.textContent.trim(),
          )
        const attributes = (selector, names) =>
          [...document.querySelectorAll(selector)].map((element) =>
            names.map((name) => element.getAttribute(name)),
          )
        const blocks = [
          ...document.querySelectorAll(
            'header, main > section, footer, .section-dots',
          ),
        ]
        return {
          content: {
            text: document.body.innerText,
            headings: [...document.querySelectorAll('h1,h2,h3,h4,h5,h6')].map(
              (heading) => [heading.tagName, heading.textContent],
            ),
            sections: attributes('main > section', ['id']),
            links: attributes('a', [
              'href',
              'target',
              'rel',
              'aria-label',
              'download',
            ]),
            images: attributes('img', ['src', 'srcset', 'sizes', 'alt']),
            icons: attributes('svg use', ['href']),
            accessibleLabels: attributes('[aria-label]', ['aria-label']),
            metadata: attributes('head meta', ['name', 'property', 'content']),
            headLinks: attributes(
              'head link:not([rel="stylesheet"]):not([rel="preload"])',
              ['rel', 'href', 'sizes'],
            ),
            title: document.title,
            jsonLd: texts('script[type="application/ld+json"]'),
          },
          blocks: blocks.map((element) => {
            const rect = element.getBoundingClientRect()
            return {
              name:
                element.id ||
                element.className ||
                element.tagName.toLowerCase(),
              x: rect.x,
              y: rect.y + scrollY,
              width: rect.width,
              height: rect.height,
            }
          }),
          overflow: document.documentElement.scrollWidth > innerWidth,
          duplicateIds: [...document.querySelectorAll('[id]')]
            .map((e) => e.id)
            .filter((id, index, all) => all.indexOf(id) !== index),
        }
      })
      const key = `${colorScheme}-${width}`
      const screenshot = await page.screenshot({
        fullPage: true,
        animations: 'disabled',
        path: join(captureDir, key + '.png'),
      })
      const image = PNG.sync.read(screenshot)
      // Save section crops from the identical full-page capture.
      for (const block of snapshot.blocks) {
        const x = Math.max(0, Math.floor(block.x))
        const y = Math.max(0, Math.floor(block.y))
        const w = Math.min(image.width - x, Math.ceil(block.width))
        const h = Math.min(image.height - y, Math.ceil(block.height))
        if (w <= 0 || h <= 0) continue
        const crop = new PNG({ width: w, height: h })
        PNG.bitblt(image, crop, x, y, w, h, 0, 0)
        await writeFile(
          join(captureDir, `${key}-${block.name}.png`),
          PNG.sync.write(crop),
        )
      }
      await page.addScriptTag({ path: require.resolve('axe-core/axe.min.js') })
      const violations = await page.evaluate(async () =>
        (await axe.run()).violations.map(({ id, nodes }) => ({
          id,
          targets: nodes.map((node) => node.target),
        })),
      )
      const state = { ...snapshot, violations, errors }
      await writeFile(
        join(captureDir, key + '.json'),
        JSON.stringify(state, null, 2),
      )
      let diffPercent = 0
      if (!baseline) {
        const previous = JSON.parse(
          await readFile(join(root, 'baseline', key + '.json'), 'utf8'),
        )
        assert.deepEqual(
          snapshot.content,
          previous.content,
          `Content changed at ${key}`,
        )
        assert.deepEqual(
          snapshot.blocks,
          previous.blocks,
          `Layout changed at ${key}`,
        )
        assert.deepEqual(snapshot.duplicateIds, previous.duplicateIds)
        assert.deepEqual(
          violations,
          previous.violations,
          `Accessibility changed at ${key}`,
        )
        assert.deepEqual(
          errors,
          previous.errors,
          `Browser errors changed at ${key}`,
        )
        const before = PNG.sync.read(
          await readFile(join(root, 'baseline', key + '.png')),
        )
        assert.equal(image.width, before.width)
        assert.equal(image.height, before.height)
        const diff = new PNG({ width: image.width, height: image.height })
        diffPercent =
          (100 *
            pixelmatch(
              before.data,
              image.data,
              diff.data,
              image.width,
              image.height,
              { threshold: 0.1 },
            )) /
          (image.width * image.height)
        if (diffPercent > 0)
          await writeFile(
            join(captureDir, key + '-diff.png'),
            PNG.sync.write(diff),
          )
        assert(
          diffPercent <= 0.1,
          `Visual difference at ${key}: ${diffPercent}%`,
        )
      }
      assert.deepEqual(snapshot.duplicateIds, [], `Duplicate IDs at ${key}`)
      assert(!snapshot.overflow, `Horizontal overflow: ${key}`)
      assert.deepEqual(errors, [])
      const result = {
        key,
        diffPercent,
        violations: violations.map((violation) => violation.id),
      }
      report.push(result)
      console.log(JSON.stringify(result))
      await page.close()
    }
  }
} finally {
  await browser.close()
}

const hash = (buffer) => createHash('sha256').update(buffer).digest('hex')
const pdf = await readFile('public/documents/sahand-nazarzadeh-cv.pdf')
for (const path of ['/documents/sahand-nazarzadeh-cv.pdf', '/Sahand-CV.pdf']) {
  const response = await fetch(url + path)
  assert(response.ok)
  assert.equal(hash(Buffer.from(await response.arrayBuffer())), hash(pdf))
}
await writeFile(
  join(captureDir, 'report.json'),
  JSON.stringify(report, null, 2),
)

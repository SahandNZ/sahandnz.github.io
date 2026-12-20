import assert from 'node:assert/strict'
import { readFile, readdir } from 'node:fs/promises'
import { createHash } from 'node:crypto'
import { join } from 'node:path'
import { chromium } from 'playwright-core'

const url = process.env.PORTFOLIO_URL || 'http://localhost:3000'
const expectedIds = [
  'intro',
  'experience',
  'projects',
  'research',
  'skills',
  'education',
  'references',
]
const headerIds = [
  'experience',
  'projects',
  'skills',
  'education',
  'references',
]
const browser = await chromium.launch({
  channel: process.env.CHROME_CHANNEL || 'chrome',
})
const hash = (buffer) => createHash('sha256').update(buffer).digest('hex')
const pdf = await readFile('public/documents/sahand-nazarzadeh-cv.pdf')
try {
  for (const width of [320, 390, 768, 1440]) {
    const page = await browser.newPage({
      viewport: { width, height: 900 },
      colorScheme: 'light',
      reducedMotion: 'reduce',
      acceptDownloads: true,
    })
    const errors = []
    page.on('pageerror', (error) => errors.push(error.message))
    page.on('console', (message) => {
      if (message.type() === 'error') errors.push(message.text())
    })
    page.on('response', (response) => {
      if (response.status() >= 400)
        errors.push(String(response.status()) + ' ' + response.url())
    })
    await page.goto(url, { waitUntil: 'networkidle' })
    assert.deepEqual(
      await page
        .locator('main > section')
        .evaluateAll((items) => items.map((item) => item.id)),
      expectedIds,
    )
    assert.deepEqual(
      await page
        .locator('nav[aria-label="Main"] a')
        .evaluateAll((items) => items.map((item) => item.hash.slice(1))),
      headerIds,
    )
    await page.waitForFunction(
      () => document.querySelectorAll('.section-dots a').length === 7,
    )
    await page.keyboard.press('Tab')
    assert.equal(
      await page.evaluate(() => document.activeElement.hash),
      '#main',
    )
    assert.equal(
      await page.evaluate(
        () => getComputedStyle(document.activeElement).outlineStyle,
      ),
      'solid',
    )
    await page.keyboard.press('Enter')
    assert.equal(new URL(page.url()).hash, '#main')
    const toggle = page.getByRole('button', {
      name: 'Toggle light and dark theme',
    })
    await toggle.click()
    assert.equal(
      await page.evaluate(() => document.documentElement.dataset.theme),
      'dark',
    )
    await page.reload({ waitUntil: 'networkidle' })
    assert.equal(
      await page.evaluate(() => document.documentElement.dataset.theme),
      'dark',
    )
    assert.equal(
      await page.evaluate(() => localStorage.getItem('theme')),
      'dark',
    )
    await toggle.click()
    await page.reload({ waitUntil: 'networkidle' })
    assert.equal(
      await page.evaluate(() => document.documentElement.dataset.theme),
      'light',
    )

    for (const id of headerIds) {
      await page.locator(`nav a[href="#${id}"]`).click()
      await page.waitForSelector(
        `nav a[href="#${id}"][aria-current="location"]`,
      )
      assert.equal(new URL(page.url()).hash, '#' + id)
    }
    for (const id of expectedIds.slice(1)) {
      await page.goto(url + '/#' + id, { waitUntil: 'networkidle' })
      const parent = id === 'research' ? 'projects' : id
      await page.waitForSelector(
        `nav a[href="#${parent}"][aria-current="location"]`,
      )
      if (width >= 960)
        await page.waitForSelector(
          `.section-dots a[href="#${id}"][aria-current="location"]`,
        )
      assert.equal(
        await page.evaluate(() =>
          Math.round(
            document.querySelector('header').getBoundingClientRect().top,
          ),
        ),
        0,
      )
      assert.equal(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        true,
      )
    }
    if (width >= 960) {
      await page.locator('.section-dots a[href="#research"]').click()
      await page.waitForSelector(
        'nav a[href="#projects"][aria-current="location"]',
      )
      await page.waitForSelector(
        '.section-dots a[href="#research"][aria-current="location"]',
      )
      assert.equal(new URL(page.url()).hash, '#research')
    }
    const downloadEvent = page.waitForEvent('download')
    await page.getByRole('link', { name: 'Download CV' }).click()
    const download = await downloadEvent
    assert.equal(hash(await readFile(await download.path())), hash(pdf))
    assert.deepEqual(errors, [])
    console.log(
      `Navigation, direct anchors, keyboard, theme persistence and PDF passed at ${width}px`,
    )
    await page.close()
  }
  const motion = await browser.newPage({
    viewport: { width: 1440, height: 900 },
    reducedMotion: 'no-preference',
  })
  await motion.goto(url, { waitUntil: 'networkidle' })
  assert.match(
    await motion.evaluate(
      () => getComputedStyle(document.documentElement).scrollSnapType,
    ),
    /^y(?: proximity)?$/,
  )
  assert.equal(
    await motion.evaluate(
      () => getComputedStyle(document.documentElement).scrollBehavior,
    ),
    'smooth',
  )
  await motion.locator('nav a[href="#projects"]').click()
  await motion.waitForSelector(
    'nav a[href="#projects"][aria-current="location"]',
  )
  await motion.close()
} finally {
  await browser.close()
}

// Reference contact fixtures remain private and are optional on other machines.
let privateEmails = []
try {
  privateEmails = Object.values(
    JSON.parse(await readFile('.private/reference-contacts.json', 'utf8')),
  )
} catch (error) {
  if (error.code !== 'ENOENT') throw error
}
const html = await readFile('out/index.html', 'utf8')
const referenceHtml = html.split('id="references"', 2)[1].split('</section>')[0]
assert(!/[\w.+-]+@[\w.-]+\.[A-Za-z]{2,}/.test(referenceHtml))
for (const directory of ['out']) {
  const entries = await readdir(directory, {
    recursive: true,
    withFileTypes: true,
  })
  for (const entry of entries) {
    if (!entry.isFile() || !/\.(js|html|json|txt|rsc)$/.test(entry.name))
      continue
    const data = await readFile(
      join(entry.parentPath ?? entry.path, entry.name),
      'utf8',
    )
    assert(
      privateEmails.every((email) => !data.includes(email)),
      'Private contact found in static output',
    )
  }
}
console.log(
  'No private reference email in reference markup or public static output.',
)

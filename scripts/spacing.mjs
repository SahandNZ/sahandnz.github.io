import assert from 'node:assert/strict'
import { chromium } from 'playwright-core'

const sizes = [
  [320, 568],
  [375, 812],
  [390, 844],
  [430, 932],
  [768, 1024],
  [1024, 768],
  [1280, 800],
  [1440, 900],
  [1920, 1080],
]

function measureLayout() {
  const errors = []
  const all = (selector, root = document) => [
    ...root.querySelectorAll(selector),
  ]
  const box = (element) => element.getBoundingClientRect()
  const near = (a, b, label) => {
    if (!Number.isFinite(a - b) || Math.abs(a - b) > 1)
      errors.push(`${label}: ${a} vs ${b}`)
  }
  for (const item of all('#experience .position')) {
    const title = item.querySelector('h4')
    const marker = getComputedStyle(title, '::before')
    const line = getComputedStyle(item, '::before')
    const center = box(title).top + box(title).height / 2
    near(box(title).top + parseFloat(marker.top), center, 'role marker')
    if (item.nextElementSibling) {
      const next = box(item.nextElementSibling.querySelector('h4'))
      const start = box(item).top + parseFloat(line.top)
      near(start, center, 'timeline start')
      near(
        start + parseFloat(line.height),
        next.top + next.height / 2,
        'timeline end',
      )
    } else if (line.content !== 'none') errors.push('Trailing timeline')
  }
  const cards = all('.reference-card')
  if (!cards.length) errors.push('Missing references')
  for (const card of cards) {
    const details = card.querySelector('.reference-details')
    const rows = all('.reference-row', details)
    if (!rows.length || rows.length !== all('.reference-row', card).length)
      errors.push('Ungrouped reference rows')
    let bottom = box(details).top
    for (const row of rows) {
      const r = box(row),
        icon = box(row.querySelector('.brand-icon')),
        label = box(row.lastElementChild)
      near(r.top, bottom, 'detail spacing')
      near(icon.width, 16, 'icon width')
      near(icon.height, 16, 'icon height')
      near(icon.left, box(details).left, 'icon alignment')
      near(label.left, icon.left + 24, 'text alignment')
      near(
        icon.top + 8,
        label.top + parseFloat(getComputedStyle(row).lineHeight) / 2,
        'first line',
      )
      near(r.height, label.height, 'stretched detail')
      bottom = r.bottom + 8
    }
    near(bottom - 8, box(details).bottom, 'trailing space')
    const links = card.querySelector('.reference-links')
    const style = getComputedStyle(card)
    near(
      box(links || details).bottom,
      box(card).bottom -
        parseFloat(style.paddingBottom) -
        parseFloat(style.borderBottomWidth),
      'card bottom',
    )
  }
  for (const [selector, child] of [
    ['.reference-card', '.reference-links'],
    ['.card', '.project-tags'],
    ['.research-card', '.research-action'],
  ]) {
    const bottoms = new Map()
    for (const card of all(selector)) {
      const item = card.querySelector(child)
      if (!item) continue
      const top = box(card).top
      if (bottoms.has(top)) near(box(item).bottom, bottoms.get(top), child)
      bottoms.set(top, box(item).bottom)
    }
  }
  for (const item of all(
    '.education-identity,.kind,.card h4,.skill-list li,.meta li',
  )) {
    near(parseFloat(getComputedStyle(item).columnGap), 8, 'icon gap')
  }
  for (const el of all(
    'html,.bar,nav,.portfolio-card,.reference-row,.achievement-group,.skill-list,.course,footer',
  )) {
    if (
      el.scrollWidth > el.clientWidth + 1 ||
      (el.scrollHeight > el.clientHeight + 1 &&
        el.matches('.portfolio-card,.reference-row'))
    )
      errors.push('Overflow: ' + el.className)
  }
  const dots = box(document.querySelector('.section-dots'))
  if (dots.width && dots.left < box(document.querySelector('main')).right)
    errors.push('Side navigation overlaps content')
  return errors
}

const browser = await chromium.launch({
  channel: process.env.CHROME_CHANNEL || 'chrome',
})
try {
  for (const colorScheme of ['light', 'dark']) {
    const page = await browser.newPage({ colorScheme })
    await page.goto(process.env.PORTFOLIO_URL || 'http://localhost:3000', {
      waitUntil: 'networkidle',
    })
    await page.evaluate(async () => {
      await document.fonts.ready
      await Promise.all(
        [...document.images].map((image) => {
          image.loading = 'eager'
          return image.decode()
        }),
      )
    })
    for (const [width, height] of sizes) {
      await page.setViewportSize({ width, height })
      const errors = await page.evaluate(measureLayout)
      assert.deepEqual(
        errors,
        [],
        `${width}x${height} ${colorScheme}: ${errors.join(', ')}`,
      )
    }
    await page.setViewportSize({ width: 390, height: 844 })
    await page.addStyleTag({ content: ':root { --font-size-secondary: 18px }' })
    await page.waitForFunction(() => {
      const root = document.documentElement
      return (
        parseFloat(getComputedStyle(root).scrollPaddingTop) ===
        document.querySelector('header').offsetHeight
      )
    })
    assert.deepEqual(await page.evaluate(measureLayout), [])
    await page.close()
    console.log('Spacing passed for', sizes.length, 'viewports in', colorScheme)
  }
} finally {
  await browser.close()
}

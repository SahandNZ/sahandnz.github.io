import assert from 'node:assert/strict'
import { readFileSync, existsSync } from 'node:fs'
import { resolve } from 'node:path'
import { icons } from '../app/iconRegistry.js'
import { resolveTechnology, technologies } from '../app/data/technologies.js'
import { skills } from '../app/data/skills.js'
import { jobs, positionsOf } from '../app/data/experience.js'
import { independent, eosensing } from '../app/data/projects.js'
import { research } from '../app/data/research.js'
import { courses } from '../app/data/certifications.js'

const technologyItems = [
  ...skills.flatMap(({ items }) => items),
  ...jobs.flatMap(positionsOf).flatMap((job) => job.stack),
  ...[...independent, ...eosensing].flatMap(
    (project) => project.technical?.tags ?? [],
  ),
  ...research.flatMap((entry) => entry.tags),
]
for (const [id, technology] of Object.entries(technologies)) {
  assert(id && technology.name && technology.icon)
  assert.equal(icons[technology.iconName ?? technology.name], technology.icon)
}
assert.equal(
  new Set(Object.values(technologies).map(({ name }) => name)).size,
  Object.keys(technologies).length,
)
for (const item of technologyItems) {
  const technology = resolveTechnology(item)
  assert(technology.name && technology.icon)
}
const labels = new Set([
  ...skills.map(({ label }) => label),
  ...research.map((entry) => entry.platform),
  ...technologyItems.map((item) => resolveTechnology(item).name),
  'Education',
  'Courses & Certifications',
  'Languages',
  'University',
  ...courses.flatMap((course) => course.providerIcons ?? []),
])
const missing = [...labels].filter((label) => !Object.hasOwn(icons, label))
assert.deepEqual(missing, [], 'Missing displayed icon mappings')

for (const [label, icon] of Object.entries(icons)) {
  const reference = icon.includes('/') ? icon : `technologies/marks.svg#${icon}`
  const [file, symbol] = reference.split('#')
  const path = resolve('public/assets/icons', file)
  assert(existsSync(path), `Missing asset for ${label}: ${file}`)
  if (symbol) {
    const svg = readFileSync(path, 'utf8')
    assert(
      svg.includes(`id="${symbol}"`),
      `Missing symbol for ${label}: ${symbol}`,
    )
  }
}
for (const [alias, canonical] of [
  ['GCP', 'Google Cloud Platform'],
  ['Google Cloud', 'Google Cloud Platform'],
  ['K8s', 'Kubernetes'],
  ['CI CD', 'CI/CD'],
  ['Continuous Integration and Continuous Delivery', 'CI/CD'],
  ['NLP', 'Natural Language Processing'],
  ['Large Language Models', 'LLMs'],
  ['AI agents', 'AI Agents'],
  ['Azure', 'Microsoft Azure'],
  ['Postgres', 'PostgreSQL'],
  ['pandas', 'Pandas'],
  ['REST API', 'REST APIs'],
  ['Retrieval-Augmented Generation', 'RAG'],
  ['LLM', 'LLMs'],
]) {
  assert.equal(icons[alias], icons[canonical], `Inconsistent alias: ${alias}`)
}
for (const course of courses) {
  const links = [
    course.credentialUrl,
    ...(course.credentialLinks ?? []).map((link) => link.url),
  ].filter(Boolean)
  for (const link of links) {
    const url = new URL(link)
    assert.equal(url.protocol, 'https:')
    assert(
      url.pathname.startsWith('/account/accomplishments/'),
      `Expected personal credential path: ${link}`,
    )
  }
}
assert.equal(
  courses.filter(
    (course) => course.credentialUrl || course.credentialLinks?.length,
  ).length,
  2,
)
const sprite = readFileSync(
  resolve('public/assets/icons/technologies/marks.svg'),
  'utf8',
)
const ids = [...sprite.matchAll(/<symbol id="([^"]+)"/g)].map(
  (match) => match[1],
)
assert.equal(new Set(ids).size, ids.length, 'Duplicate technology symbols')
assert.match(
  sprite,
  /<symbol id="infinity"[^>]*fill="none"[^>]*stroke="currentColor"[^>]*stroke-width="1.75"/,
)
console.log(
  `Validated ${labels.size} displayed icon labels, ${Object.keys(icons).length} registry entries and credential URL formats.`,
)

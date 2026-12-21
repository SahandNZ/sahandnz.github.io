import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { resolve } from 'node:path'
import {
  base,
  branding,
  portrait,
  portraitSmall,
  projectImage,
  resume,
  socialPreview,
} from '../app/assets.js'
import { jobs } from '../app/data/experience.js'
import { projectCollections } from '../app/data/projects.js'
import { research } from '../app/data/research.js'
import { skills } from '../app/data/skills.js'
import { courses } from '../app/data/certifications.js'
import { references } from '../app/data/references.js'
import {
  sections,
  sectionsById,
  headerSections,
} from '../app/data/navigation.js'
import { socialProfiles } from '../app/data/social.js'
import { resolveTechnology } from '../app/data/technologies.js'
import { portfolioMetadata, personJsonLd } from '../app/lib/metadata.js'

function unique(values, label) {
  assert(values.every(Boolean), `Missing ${label}`)
  assert.equal(new Set(values).size, values.length, `Duplicate ${label}`)
}
function relativeOrder(records, ids) {
  const positions = ids.map((id) =>
    records.findIndex((record) => record.id === id),
  )
  assert(
    positions.every(
      (position, index) =>
        position >= 0 && (index === 0 || position > positions[index - 1]),
    ),
    `Missing or reordered records: ${ids.join(', ')}`,
  )
}
function assertUrl(url) {
  assert.equal(new URL(url).protocol, 'https:', `Expected HTTPS: ${url}`)
}
function assertAsset(path) {
  assert(path.startsWith(base + '/'), `Missing base path: ${path}`)
  const file = resolve('public', path.slice(base.length + 1).split(/[?#]/)[0])
  assert(existsSync(file), `Missing public asset: ${path}`)
}
const projects = projectCollections.flatMap(({ items }) => items)
for (const [label, records] of Object.entries({
  jobs,
  projects,
  research,
  references,
  sections,
  projectCollections,
})) {
  unique(
    records.map(({ id }) => id),
    label + ' ID',
  )
}
unique(
  skills.map(({ label }) => label),
  'skill category',
)
unique(
  courses.map(({ title }) => title),
  'certificate title',
)
relativeOrder(jobs, ['eosensing', 'chatyar', 'behsazan-mellat', 'finbright'])
relativeOrder(projects, [
  'tickera',
  'geomind',
  'wildfirepath',
  'eyeshine-alert',
  'mapcanva',
])
relativeOrder(research, [
  'geomind',
  'gemini',
  'crypto-news-price-momentum-dataset',
  'pyccx',
  'fintorch',
])
relativeOrder(references, [
  'masoud-mahdianpari',
  'reza-entezari-maleki',
  'mostafa-ahooei',
  'siavash-azizi',
])
relativeOrder(sections, [
  'intro',
  'experience',
  'projects',
  'research',
  'skills',
  'education',
  'references',
])
for (const list of [
  ...jobs.map(({ stack }) => stack),
  ...projects.map(({ technical }) => technical?.tags ?? []),
  ...research.map(({ tags }) => tags),
  ...skills.map(({ items }) => items),
]) {
  unique(
    list.map((item) => resolveTechnology(item).id),
    'technology in list',
  )
}
for (const job of jobs) {
  assert(
    job.company &&
      job.title &&
      job.date &&
      job.location &&
      job.introduction?.trim() &&
      job.sections?.length >= 2 &&
      job.sections.every(
        ({ title, bullets }) =>
          title.trim() &&
          bullets.length &&
          bullets.every((bullet) =>
            typeof bullet === 'string'
              ? bullet.trim()
              : bullet.some(({ text }) => text.trim()),
          ),
      ) &&
      job.stack.length,
  )
  if (job.website) assertUrl(job.website)
}
for (const collection of projectCollections) {
  assert(collection.title && collection.items.length)
  if (collection.employmentId)
    assert(jobs.some(({ id }) => id === collection.employmentId))
}
for (const project of projects) {
  assert(project.name && project.description && project.slug)
  assertUrl('https://' + project.domain)
  const image = projectImage(project.slug)
  assertAsset(image.src)
  image.srcSet
    .split(', ')
    .forEach((source) => assertAsset(source.split(' ')[0]))
}
for (const entry of research) {
  assert(
    entry.title &&
      entry.description &&
      entry.category &&
      entry.platform &&
      entry.startYear,
  )
  assertUrl(entry.url)
  if (entry.upstream) assertUrl(entry.upstream)
  entry.links?.forEach(({ url }) => assertUrl(url))
}
for (const reference of references) {
  assert(
    reference.name &&
      reference.company &&
      reference.professionalRole &&
      reference.location,
  )
  for (const [type, url] of Object.entries(reference.links ?? {})) {
    assert(
      ['linkedin', 'profile', 'scholar'].includes(type),
      `Unapproved reference link: ${type}`,
    )
    assertUrl(url)
  }
  assert(
    !JSON.stringify(reference).includes('@'),
    'Unexpected reference email or handle',
  )
}
for (const section of sections) {
  assert(section.title)
  if (section.next) assert(sectionsById[section.next])
  if (section.parent)
    assert(headerSections.some(({ id }) => id === section.parent))
}
for (const path of [
  portrait,
  portraitSmall,
  socialPreview,
  resume,
  branding('favicon.svg'),
  ...portfolioMetadata.icons.icon.map(({ url }) => url),
  portfolioMetadata.icons.apple.url,
])
  assertAsset(path)
socialProfiles.forEach(({ href }) => assertUrl(href))
const person = JSON.parse(personJsonLd)
assert.deepEqual(
  person.sameAs,
  socialProfiles.map(({ href }) => href),
)
assert.equal(person.url, portfolioMetadata.alternates.canonical)
console.log(
  `Validated ${jobs.length} jobs, ${projects.length} projects, ${research.length} research entries, ${references.length} references, ${sections.length} sections and local assets.`,
)

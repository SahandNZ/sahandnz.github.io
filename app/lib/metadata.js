import { jobs } from '../data/experience.js'
import { base, branding, socialPreview, portrait } from '../assets.js'
import { name, shortName, role, site } from '../data/profile.js'
import { socialProfiles } from '../data/social.js'
import { education } from '../data/education.js'

const title = name + ' · ' + role
const description =
  name +
  ' · ' +
  role +
  ' based in Trondheim, Norway. Backend systems, Kubernetes, applied AI, machine learning and quantitative engineering.'
const images = [
  {
    url: new URL(socialPreview, site).href,
    width: 1200,
    height: 630,
    alt: title,
  },
]
export const portfolioMetadata = {
  title: { default: shortName, template: '%s · ' + shortName },
  icons: {
    icon: [
      {
        url: base + '/favicon.ico?v=2',
        sizes: '16x16 32x32',
        type: 'image/x-icon',
      },
      ...[16, 32, 192, 512].map((n) => ({
        url: branding('favicon-' + n + 'x' + n + '.png'),
        sizes: n + 'x' + n,
        type: 'image/png',
      })),
      { url: branding('favicon.svg'), sizes: 'any', type: 'image/svg+xml' },
    ],
    apple: {
      url: branding('apple-touch-icon.png'),
      sizes: '180x180',
      type: 'image/png',
    },
  },
  description,
  alternates: { canonical: site },
  openGraph: { type: 'profile', url: site, title, description, images },
  twitter: { card: 'summary_large_image', title, description, images },
}
export const person = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name,
  jobTitle: role,
  url: site,
  image: new URL(portrait, site).href,
  worksFor: jobs.flatMap(({ company, website, positions = [] }) =>
    positions.map(({ title, start, end }) => ({
      '@type': 'EmployeeRole',
      roleName: title,
      startDate: start,
      endDate: end,
      worksFor: { '@type': 'Organization', name: company, url: website },
    })),
  ),
  alumniOf: { '@type': 'CollegeOrUniversity', name: education.institution },
  knowsAbout: [
    'Backend engineering',
    'Platform engineering',
    'Kubernetes',
    'Infrastructure automation',
    'Distributed systems',
    'Applied AI',
    'Machine learning',
    'Retrieval-augmented generation',
    'AI agents',
    'Quantitative engineering',
    'Financial data systems',
  ],
  sameAs: socialProfiles.map(({ href }) => href),
}

export const personJsonLd = JSON.stringify(person).replace(/</g, '\\u003c')

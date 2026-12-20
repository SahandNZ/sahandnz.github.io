import localFont from 'next/font/local'
import { base, branding, images as imageRoot } from './assets'
import { site, name, role } from './data/profile'
import './styles.css'

const inter = localFont({
  src: '../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2',
  variable: '--body',
  weight: '100 900',
})
const manrope = localFont({
  src: '../node_modules/@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2',
  variable: '--display',
  weight: '200 800',
})
const title = name + ' · ' + role
const description =
  name +
  ' · ' +
  role +
  ' based in Trondheim, Norway. Backend systems, Kubernetes, applied AI, machine learning and quantitative engineering.'
const images = [
  {
    url: new URL(imageRoot + 'social/og-image.jpg', site).href,
    width: 1200,
    height: 630,
    alt: title,
  },
]
export const metadata = {
  title: { default: 'Sahand Nazarzadeh', template: '%s · Sahand Nazarzadeh' },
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
const initTheme =
  "try{const t=localStorage.getItem('theme');if(t==='dark'||t==='light')document.documentElement.dataset.theme=t}catch{}"
export default function Layout({ children }) {
  return (
    <html
      lang="en"
      id="top"
      suppressHydrationWarning
      className={inter.variable + ' ' + manrope.variable}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: initTheme }} />
      </head>
      <body>{children}</body>
    </html>
  )
}

import localFont from 'next/font/local'
import { base } from './data'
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
export const metadata = {
  title: { default: 'Sahand Nazarzadeh', template: '%s · Sahand Nazarzadeh' },
  icons: {
    icon: [
      {
        url: base + '/favicon.ico',
        sizes: '16x16 32x32',
        type: 'image/x-icon',
      },
      ...[16, 32, 192, 512].map((n) => ({
        url: base + '/favicon-' + n + 'x' + n + '.png',
        sizes: n + 'x' + n,
        type: 'image/png',
      })),
      { url: base + '/favicon.svg', sizes: 'any', type: 'image/svg+xml' },
    ],
    apple: {
      url: base + '/apple-touch-icon.png',
      sizes: '180x180',
      type: 'image/png',
    },
  },
  description: 'Backend engineering, Kubernetes and continuous delivery. Based in Trondheim, Norway.'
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

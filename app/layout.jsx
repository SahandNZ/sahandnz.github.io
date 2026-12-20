import localFont from 'next/font/local'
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
  title: 'Sahand Nazarzadeh Dinar — Backend & Platform Engineer',
  description: 'Backend engineering, Kubernetes and continuous delivery. Based in Trondheim, Norway.'
}

export default function Layout({ children }) {
  return (
    <html
      lang="en"
      id="top"
      suppressHydrationWarning
      className={inter.variable + ' ' + manrope.variable}
    >
      <body>{children}</body>
    </html>
  )
}

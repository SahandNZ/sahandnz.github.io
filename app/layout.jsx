import '@fontsource-variable/manrope'
import '@fontsource-variable/inter'
import './styles.css'

export const metadata = {
  title: 'Sahand Nazarzadeh Dinar — Backend & Platform Engineer',
  description: 'Backend engineering, Kubernetes and continuous delivery. Based in Trondheim, Norway.'
}

export default function Layout({ children }) {
  return <html lang="en" id="top"><body>{children}</body></html>
}

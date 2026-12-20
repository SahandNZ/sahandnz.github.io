import { ExternalLink } from './Links'

// Keep the domain card's own class and semantic element.
export default function Card({ className, href, children }) {
  const classes = 'portfolio-card ' + className
  return href ? (
    <ExternalLink className={classes} href={href} arrow={false}>
      {children}
    </ExternalLink>
  ) : (
    <article className={classes}>{children}</article>
  )
}

import { icons as iconRoot } from '../../assets'

// SVG symbols inherit the surrounding text color. Full-color assets use files.
import { icons } from '../../iconRegistry'

export default function BrandIcon({ name, size = 17, label }) {
  const icon = Object.hasOwn(icons, name) && icons[name]
  return <Icon asset={icon} size={size} label={label} />
}

export function Icon({ asset: icon, size = 17, label }) {
  if (!icon) return null
  const src =
    iconRoot + (icon.includes('/') ? icon : 'technologies/marks.svg#' + icon)
  const props = {
    width: icon === 'vmware' ? Math.round(size * 1.35) : size,
    height: size,
    className: 'brand-icon',
    'aria-hidden': label ? undefined : true,
  }
  if (!src.includes('#')) return <img {...props} src={src} alt={label || ''} />
  return (
    <svg
      {...props}
      role={label ? 'img' : undefined}
      aria-label={label}
      focusable="false"
    >
      <use href={src} />
    </svg>
  )
}

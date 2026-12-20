import { resolveTechnology } from '../../data/technologies'
import { Icon } from '../ui/BrandIcon'

export default function TechnologyList({ items, className, label, size = 17 }) {
  return (
    <ul className={className} aria-label={label}>
      {items.map((item) => (
        <TechnologyItem
          key={typeof item === 'string' ? item : item.id}
          item={item}
          size={size}
        />
      ))}
    </ul>
  )
}

function TechnologyItem({ item, size }) {
  const { name, icon } = resolveTechnology(item)
  return (
    <li>
      <Icon asset={icon} size={size} />
      {name}
    </li>
  )
}

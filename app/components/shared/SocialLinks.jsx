import BrandIcon from '../ui/BrandIcon'
import { ExternalLink } from '../ui/Links'
import { socialProfiles } from '../../data/social'

export default function SocialLinks({ compact = false }) {
  return socialProfiles.map(({ name, href }) => (
    <ExternalLink
      key={name}
      href={href}
      arrow={false}
      label={compact ? name : undefined}
    >
      <BrandIcon name={name} size={20} />
      {!compact && name}
    </ExternalLink>
  ))
}

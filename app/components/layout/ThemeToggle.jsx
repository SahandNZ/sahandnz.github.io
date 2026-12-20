import InterfaceIcon from '../ui/InterfaceIcon'
import { toggleTheme } from '../../lib/theme'

export default function ThemeToggle() {
  return (
    <button aria-label="Toggle light and dark theme" onClick={toggleTheme}>
      <InterfaceIcon name="theme" />
    </button>
  )
}

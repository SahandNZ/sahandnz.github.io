import { base } from '../data'

// SVG symbols inherit the surrounding text color. Full-color assets use files.
const icons = {
  GitHub: 'github',
  LinkedIn: 'linkedin',
  'Hugging Face': 'huggingface.svg',
  Python: 'python',
  FastAPI: 'fastapi',
  Django: 'django',
  Celery: 'celery',
  'REST APIs': 'webhook',
  Kubernetes: 'kubernetes',
  Docker: 'docker',
  Helm: 'helm',
  'GitLab CI': 'gitlab',
  Linux: 'linux',
  'VMware ESXi': 'vmware',
  pfSense: 'pfsense',
  Networking: 'network',
  PostgreSQL: 'postgresql',
  Redis: 'redis',
  ClickHouse: 'clickhouse',
  Elasticsearch: 'elasticsearch',
  MinIO: 'minio',
  SeaweedFS: 'seaweedfs',
  Traefik: 'traefik',
  'Web development': 'globe',
  GIS: 'map',
  'Web APIs': 'webhook',
  Backend: 'code-xml',
  'Cloud & DevOps': 'cloud',
  'Platform & Infrastructure': 'server',
  Databases: 'database',
  'Object Storage': 'hard-drive',
  Education: 'graduation-cap',
  Dataset: 'database',
  'Public GitHub Repository': 'code-xml',
  'Open Source Fork': 'git-fork',
  Model: 'box',
  Research: 'flask-conical',
  Code: 'code-xml',
  NLP: 'languages',
  'Machine Learning': 'brain-circuit',
  'Quantitative Finance': 'chart-line',
  'Financial Data': 'chart-candlestick',
  Eosensing: 'eosensing.svg',
  ChatYar: 'chatyar.webp',
  'Behsazan Mellat': 'behsazan.webp',
  TickEra: 'tickera',
  GeoMind: 'geomind.svg',
  WildfirePath: 'wildfirepath.svg',
  'EyeShine Alert': 'eyeshine.svg',
  MapCanva: 'mapcanva.webp',
}

export default function BrandIcon({ name, size = 17, label }) {
  const icon = Object.hasOwn(icons, name) && icons[name]
  if (!icon) return null
  const path = base + '/icons/'
  const props = {
    width: size,
    height: size,
    className: 'brand-icon',
    'aria-hidden': label ? undefined : true,
  }
  if (icon.includes('.'))
    return <img {...props} src={path + icon} alt={label || ''} />
  return (
    <svg
      {...props}
      role={label ? 'img' : undefined}
      aria-label={label}
      focusable="false"
    >
      <use href={path + 'marks.svg#' + icon} />
    </svg>
  )
}

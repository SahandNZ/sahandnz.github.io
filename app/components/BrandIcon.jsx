import { icons as iconRoot } from '../assets'

// SVG symbols inherit the surrounding text color. Full-color assets use files.
const icons = {
  GitHub: 'social/marks.svg#github',
  LinkedIn: 'social/marks.svg#linkedin',
  'Hugging Face': 'social/huggingface.svg',
  Python: 'python',
  'AI & Machine Learning': 'brain-circuit',
  'NLP & Agentic Systems': 'languages',
  'Hugging Face Monochrome': 'huggingface',
  Pytest: 'pytest',
  'Claude API': 'anthropic',
  'OpenAI API': 'openai',
  'Databases & Data Infrastructure': 'database',
  'Cloud Platforms': 'cloud',
  'Networking & Security': 'network',
  'CI/CD & Automation': 'git-fork',
  'Containers & Orchestration': 'box',
  'Languages & Frameworks': 'code-xml',
  'GitLab Runner': 'gitlab',
  'Docker Compose': 'docker',
  Aerospike: 'aerospike',
  TypeScript: 'typescript',
  React: 'react',
  InfluxDB: 'influxdb',
  'Google Cloud Platform': 'googlecloud',
  AWS: 'amazonwebservices',
  OVHcloud: 'ovh',
  Hetzner: 'hetzner',
  'Cloudflare Tunnel': 'cloudflare',
  Cloudflare: 'cloudflare',
  Nginx: 'nginx',
  'GitHub Actions': 'githubactions',
  Git: 'git',
  Bash: 'gnubash',
  Ansible: 'ansible',
  Terraform: 'terraform',
  PyTorch: 'pytorch',
  NumPy: 'numpy',
  Pandas: 'pandas',
  Binance: 'binance',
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
  Eosensing: 'companies/eosensing.svg',
  ChatYar: 'companies/chatyar.webp',
  'Behsazan Mellat': 'companies/behsazan-mellat.webp',
  TickEra: 'projects/marks.svg#tickera',
  GeoMind: 'projects/geomind.svg',
  WildfirePath: 'projects/wildfirepath.svg',
  'EyeShine Alert': 'projects/eyeshine-alert.svg',
  MapCanva: 'projects/mapcanva.webp',
}

export default function BrandIcon({ name, size = 17, label }) {
  const icon = Object.hasOwn(icons, name) && icons[name]
  if (!icon) return null
  const src =
    iconRoot + (icon.includes('/') ? icon : 'technologies/marks.svg#' + icon)
  const props = {
    width: size,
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

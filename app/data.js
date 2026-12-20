import { base } from './assets'

export const linkedin = 'https://www.linkedin.com/in/sahand-nazarzadeh/'
export const github = 'https://github.com/SahandNZ'
export const jobs = [
  {
    date: 'Sep 2026 – 1 Dec 2026',
    company: 'Eosensing',
    companyDescription: 'Geospatial and environmental technology company.',
    title: 'Software Developer',
    location: 'Remote',
    text: 'I developed three web applications for Eosensing: WildfirePath, EyeShine Alert and MapCanva.',
    stack: 'Web development · GIS · Web APIs',
  },
  {
    date: 'Mar 2024 – Aug 2026',
    company: 'ChatYar',
    companyDescription:
      'Enterprise conversational AI and intelligent automation platform.',
    title: 'DevOps & Platform Engineer',
    text: 'I managed over 300 services and built a six-node Kubernetes cluster. I automated releases that used to take one to two days, bringing deployment time below 15 minutes.',
    stack: 'Kubernetes · Helm · PostgreSQL · Traefik',
  },
  {
    date: 'Sep 2023 – Mar 2024',
    company: 'Behsazan Mellat',
    companyDescription: 'Core banking technology provider for Bank Mellat.',
    title: 'DevOps & Backend Engineer',
    text: 'I converted nearly 100 financial API endpoints to asynchronous processing. The same hardware handled at least 40% more requests. I also added health checks and automatic rollbacks to deployments.',
    stack: 'GitLab CI · Docker · REST APIs · PostgreSQL',
  },
  {
    date: 'Jan 2021 – Sep 2023',
    company: 'Finbright',
    companyDescription: 'Financial technology and market data analytics.',
    title: 'DevOps & Backend Engineer',
    text: 'I rebuilt the data pipelines around partitions. Ingestion and read latency fell to about a third of their previous levels.',
    stack: 'Linux · Docker · Kubernetes',
  },
]
export const independent = [
  [
    'TickEra',
    'tickera.xyz',
    'tickera',
    'Explore financial charts, test trading ideas on historical data and practise with simulated funds.',
  ],
  [
    'GeoMind',
    'geomind.team',
    'geomind',
    'Design a geothermal heating and cooling plant with AI agents and evaluate it with a digital twin.',
  ],
]
export const eosensing = [
  [
    'WildfirePath',
    'wildfirepath.com',
    'wildfirepath',
    'Simulate wildfire spread and retrieve burn probabilities and fire perimeters through an API.',
  ],
  [
    'EyeShine Alert',
    'eyeshinealert.com',
    'eyeshine-alert',
    'Warn drivers about wildlife ahead using collision hotspots and reports from other drivers.',
  ],
  [
    'MapCanva',
    'mapcanva.com',
    'mapcanva',
    'Find geographic data, analyse it and turn it into interactive maps.',
  ],
]

export const stats = [
  ['300', '+', 'Production services managed'],
  ['<15', ' min', 'Deployment time at ChatYar'],
  ['40', '%+', 'API throughput increase'],
]
export const skills = [
  ['Backend', 'Python, FastAPI, Django, Celery, REST APIs'],
  ['Cloud & DevOps', 'Kubernetes, Docker, Helm, GitLab CI, Linux'],
  ['Platform & Infrastructure', 'VMware ESXi, pfSense, Networking'],
  ['Databases', 'PostgreSQL, Redis, ClickHouse, Elasticsearch'],
  ['Object Storage', 'MinIO, SeaweedFS'],
  [
    'Education',
    'BSc in Computer Engineering, Iran University of Science and Technology (2018–2023)',
  ],
]
export const name = 'Sahand Nazarzadeh Dinar'
export const role = 'Backend & Platform Engineer'
export const location = 'Trondheim, Norway'
export const site = 'https://sahandnz.github.io' + base + '/'
export const intro =
  'I build APIs, run Kubernetes clusters and automate deployments. I’m also building TickEra, an AI tool for financial research.'

export const huggingFace = 'https://huggingface.co/SahandNZ'
export const research = [
  // FinTorch retains Finbright attribution. Obtain explicit publication approval
  // after ownership and redistribution permissions have been resolved.
  {
    title: 'FinTorch',
    startYear: 2023,
    category: 'Python Package',
    platform: 'GitHub',
    publisher: 'SahandNZ/fintorch',
    url: 'https://github.com/SahandNZ/fintorch',
    cta: 'View Repository',
    description:
      'A Python framework for financial machine learning, market data processing, and quantitative strategy backtesting.',
    tags: ['Python', 'PyTorch', 'NumPy', 'Pandas', 'Quantitative Finance'],
  },
  {
    title: 'PyCCX',
    startYear: 2023,
    category: 'Python Package',
    platform: 'GitHub',
    publisher: 'SahandNZ/pyccx',
    url: 'https://github.com/SahandNZ/pyccx',
    cta: 'View Repository',
    description:
      'A modular Python SDK for cryptocurrency exchange integration, real-time market data, and trading operations.',
    tags: ['Python', 'REST API', 'WebSocket', 'Binance', 'Bitget'],
  },
  {
    title: 'GeoMind',
    startYear: 2026,
    category: 'Repository',
    publisher: 'geomind-team/geomind',
    platform: 'GitHub',
    url: 'https://github.com/geomind-team/geomind',
    cta: 'View Repository',
    description:
      'Python toolkit for geothermal design agents, with a Run API for recording, resuming and replaying workflows.',
    tags: ['Python', 'AI agents', 'Event logs'],
  },
  {
    title: 'GEMINI',
    startYear: 2026,
    category: 'Fork',
    publisher: 'geomind-team/gemini',
    platform: 'GitHub',
    url: 'https://github.com/geomind-team/gemini',
    cta: 'View Repository',
    description:
      'Python engine for geothermal plant simulations, historical replay and live updates.',
    tags: ['Python', 'Simulation', 'Geothermal'],
    details: [['License', 'Apache-2.0']],
    upstreamName: 'GEMINI Digital Twin',
    upstream:
      'https://github.com/GEMINI-Digital-Twin/gemini-geothermal-suite-open',
  },
  {
    title: 'Crypto News & Price Momentum Dataset',
    startYear: 2023,
    category: 'Dataset',
    layoutVariant: 'wide',
    platform: 'Hugging Face',
    publisher: 'SahandNZ',
    links: [
      {
        label: 'GitHub Repository',
        url: 'https://github.com/SahandNZ/cryptonews-articles-with-price-momentum-labels',
      },
    ],
    url: 'https://huggingface.co/datasets/SahandNZ/cryptonews-articles-with-price-momentum-labels',
    description:
      'Cryptocurrency news articles with price momentum labels for financial machine learning research.',
    tags: ['NLP', 'Machine Learning', 'Quantitative Finance', 'Financial Data'],
    details: [
      ['Data', '180,345 rows · CSV · 52.4 MB'],
      ['Tasks', 'Text classification, sentiment analysis'],
      ['License', 'OpenRAIL'],
      ['First upload', '7 June 2023'],
    ],
  },
]

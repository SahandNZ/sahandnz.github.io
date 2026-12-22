export const jobs = [
  {
    date: 'Sep 2026 to Dec 2026',
    company: 'EOSensing',
    showLogo: false,
    website: 'https://eosensing.com/',
    linkedin: 'https://www.linkedin.com/company/eosensing/',
    companyDescription:
      'Geospatial research and environmental software solutions',
    title: 'Lead Software Engineer',
    location: 'Trondheim, Trøndelag, Norway',
    employmentType: 'Part-time',
    arrangement: 'Remote',
    introduction:
      'I built the Python and FastAPI backends for three geospatial applications. I led software development with a research team, turning prototypes into web applications and deploying all three on a dedicated OVH server with Docker Compose and Traefik.',
    sections: [
      {
        title: 'MapCanva',
        bullets: [
          'Refactored an existing GIS editor to separate the browser interface from backend logic.',
          'Integrated the OpenAI API and Anthropic’s Claude API directly into MapCanva.',
          'Exposed GIS tools through a Model Context Protocol (MCP) server so AI agents could add and extract map layers and run spatial queries. Users could see changes in the editor in real time.',
        ],
      },
      {
        title: 'WildfirePath',
        bullets: [
          'Wrapped the team’s wildfire simulation engine in a FastAPI service and ran simulations asynchronously with Celery.',
          'Built the Next.js web interface for API key management and animated fire spread maps.',
        ],
      },
      {
        title: 'EyeShine Alert',
        bullets: [
          'Built the FastAPI backend, web dashboard and admin panel for a Canadian wildlife collision warning app.',
          'Used PostGIS to map high-risk areas and Firebase to send alerts to drivers.',
        ],
      },
    ],
    stack: [
      'python',
      'fastapi',
      'celery',
      'postgresql',
      'postgis',
      'openai-api',
      { id: 'claude-api', label: 'Anthropic Claude API' },
      'mcp',
      'tool-calling',
      'react',
      'websocket',
      'docker-compose',
      'traefik',
      'gis',
      'nodedotjs',
    ],
    id: 'eosensing',
  },
  {
    date: 'Mar 2024 to Aug 2026',
    company: 'ChatYar',
    website: 'https://chatyar.ir',
    companyDescription:
      'Enterprise conversational AI and intelligent automation platform.',
    location: 'Tehran Province, Iran',
    employmentType: 'Full-time',
    arrangement: 'On-site',
    positions: [
      {
        title: 'DevOps Engineer',
        start: '2025-09',
        end: '2026-08',
        introduction:
          'I managed infrastructure, deployments and disaster recovery for 300+ production services across ChatYar and related products. I cut deployment time from 1 to 2 days to under 15 minutes and reduced infrastructure costs by about 50%.',
        sections: [
          {
            title: 'Platform Engineering',
            bullets: [
              'Moved workloads from rented VPS instances to two dedicated servers running VMware ESXi. Connected the remaining VPS instances using pfSense and IPsec tunnels.',
              'Built a highly available six-node Kubernetes cluster with kubeadm, Flannel and Longhorn. Used HAProxy for control-plane load balancing and Traefik for application ingress.',
              'Replaced manual release handoffs with GitLab CI/CD, Helm and Argo CD across isolated development, staging and production environments. Simplified Dockerfiles and added layer caching so cached builds could finish in 1 to 2 minutes.',
              'Managed PostgreSQL high availability with Pgpool outside Kubernetes, operated MinIO object storage and backed up data daily to storage outside the cluster.',
            ],
          },
        ],
        stack: [
          'linux',
          'kubernetes',
          'flannel',
          'longhorn',
          'traefik',
          { id: 'gitlab-ci', label: 'GitLab CI/CD' },
          'argo-cd',
          'helm',
          'vmware-esxi',
          'docker',
          'postgresql',
          'pgpool',
          'pfsense',
          'ipsec-vpn',
          'minio',
        ],
      },
      {
        title: 'AI Engineer',
        start: '2024-03',
        end: '2025-08',
        introduction:
          'I built AI services for customer support and enterprise email search at ChatYar.',
        sections: [
          {
            title: 'Customer Support & RAG',
            bullets: [
              'Designed the initial service boundaries and API gateway for ChatYar’s customer support platform. It used retrieval-augmented generation (RAG) to answer questions from each customer’s knowledge base.',
              'Built FastAPI services for document ingestion, retrieval and LLM-generated responses.',
            ],
          },
          {
            title: 'Enterprise NLP & Search',
            bullets: [
              'Built and operated Python and FastAPI services for email search and suggestions for recipients, CC and forwarding based on each user’s email history.',
              'Combined keyword and vector search in Elasticsearch with Sentence Transformers embeddings and cross-encoder reranking. Used Redis for caching and Ollama for model serving.',
              'Worked with the AI team on model fine-tuning and used GPUs for training and inference.',
            ],
          },
        ],
        stack: [
          'python',
          'fastapi',
          'rag',
          'llms',
          'document-ingestion',
          'vector-retrieval',
          'elasticsearch',
          'sentence-transformers',
          'redis',
          'ollama',
        ],
      },
    ],
    id: 'chatyar',
  },
  {
    date: 'Sep 2023 to Mar 2024',
    company: 'Behsazan Mellat',
    companyDescription: 'Banking technology provider for Bank Mellat',
    title: 'Data Scientist',
    location: 'Tehran Province, Iran',
    employmentType: 'Full-time',
    arrangement: 'On-site',
    introduction:
      'I was responsible for my team’s Python web services within Behsazan Mellat’s Business Intelligence department. My work focused on tracing transactions and delivering high-volume financial reports.',
    sections: [
      {
        title: 'Banking Services',
        bullets: [
          'Refactored the Python web service framework to handle requests asynchronously and added database connection pooling.',
          'Built a reporting queue with asynchronous workers that read transaction records in batches, tracked delivery progress and notified recipients when each report was complete.',
          'Worked with the ETL and integration teams to resolve data format mismatches and stabilize report delivery across systems.',
          'Introduced Git to the team’s workflow, containerized Python services and simplified Docker image builds.',
        ],
      },
      {
        title: 'Transaction Analytics',
        bullets: [
          'Implemented the bank’s transaction matching rules and used breadth-first search to trace funds across accounts, including transfers that split into multiple payments.',
          'Proposed using statistical methods and K-means clustering to flag unusual transaction patterns and prioritize accounts for anti-money laundering review. A teammate ran the experiments.',
        ],
      },
    ],
    stack: [
      'python',
      'asynchronous-programming',
      'rest-apis',
      'graph-algorithms',
      'bfs',
      'transaction-tracing',
      'anomaly-detection',
      'k-means',
      'statistical-analysis',
      'anti-money-laundering',
      'data-warehousing',
      'sql',
      'database-connection-pooling',
      'docker',
      'git',
      'linux',
    ],
    id: 'behsazan-mellat',
  },
  {
    date: 'Jan 2021 to Sep 2023',
    company: 'FinBright',
    companyDescription:
      'Fintech startup developing quantitative trading systems.',
    title: 'Machine Learning Engineer, Quantitative Finance',
    location: 'Tehran, Tehran Province, Iran',
    employmentType: 'Part-time',
    arrangement: 'On-site',
    introduction:
      'I built a modular pipeline for financial time series research. The pipeline let me vary feature sets, labels and models independently to measure how each change affected forecast quality and trading performance.',
    sections: [
      {
        title: 'Machine Learning',
        bullets: [
          'Trained recurrent neural networks, including LSTMs, and Transformers in PyTorch to forecast market movements and generate trading signals.',
          'Measured prediction quality with precision, recall, F1 and AUC.',
          'Tuned data processing and model retraining for low latency. Used PostgreSQL, Redis and local files with Python’s pickle and shelve.',
          'Connected four cloud servers and two on-premises machines using pfSense and network routing. Supported research workloads on Linux and Docker.',
        ],
      },
      {
        title: 'Quantitative Finance',
        bullets: [
          'Built a vectorized backtester with NumPy and pandas and a market simulator that executed strategies against historical data.',
          'Compared strategies using Sharpe and Sortino ratios, profit factor, win rate and maximum drawdown.',
          'Contributed to the backend of an internal dashboard for reviewing daily forecasts by asset and comparing strategies.',
          'FinTorch grew out of trading tools I started in C# in July 2020 and extended to Python that December. In 2023, I packaged the research workflow as FinTorch.',
        ],
        url: 'https://github.com/SahandNZ/fintorch',
      },
    ],
    stack: [
      'python',
      'pytorch',
      'numpy',
      { id: 'pandas', label: 'pandas' },
      'lstm',
      'transformers',
      'deep-learning',
      { id: 'time-series-forecasting', label: 'Time Series Forecasting' },
      'quantitative-finance',
      'vectorized-backtesting',
      'postgresql',
      'redis',
      'pickle',
      'shelve',
      'linux',
      'docker',
      'pfsense',
      'networking',
      'cloud-infrastructure',
    ],
    id: 'finbright',
  },
]

export const positionsOf = (job) => job.positions ?? [job]

const monthFormat = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC',
})

export function positionPeriod(start, end) {
  const monthIndex = (value) => {
    const [year, month] = value.split('-').map(Number)
    return year * 12 + month
  }
  const months = monthIndex(end) - monthIndex(start) + 1
  const years = Math.floor(months / 12)
  const rest = months % 12
  const duration = [
    years && years + (years === 1 ? ' yr' : ' yrs'),
    rest && rest + (rest === 1 ? ' mo' : ' mos'),
  ]
    .filter(Boolean)
    .join(' ')
  const format = (value) =>
    monthFormat.format(new Date(value + '-01T00:00:00Z'))
  return { range: format(start) + ' to ' + format(end), duration }
}

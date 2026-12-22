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
    location: 'Trondheim, Norway',
    employmentType: 'Part-time',
    arrangement: 'Remote',
    introduction:
      'I led software development for three geospatial research applications, from FastAPI services and real-time interfaces using WebSockets and Server-Sent Events to deployment and operations on dedicated OVH servers with Docker Compose and Traefik.',
    sections: [
      {
        title: 'MapCanva',
        bullets: [
          'Refactored the GIS editor and integrated the OpenAI and Anthropic Claude APIs directly for conversational map editing.',
          'Built Node.js GIS tooling and exposed it through a Model Context Protocol (MCP) server so compatible agents could manage layers, run spatial queries and edit maps.',
        ],
      },
      {
        title: 'WildfirePath',
        bullets: [
          'Integrated the research team’s wildfire simulation engine into asynchronous Python web services using FastAPI and Celery.',
          'Built interactive dashboards and animated fire spread visualizations with Next.js and React.',
        ],
      },
      {
        title: 'EyeShine Alert',
        bullets: [
          'Developed geospatial services using PostgreSQL and PostGIS for a wildlife collision warning application.',
          'Built interactive risk maps and administrative dashboards and integrated Firebase notifications.',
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
    location: 'Tehran, Iran',
    employmentType: 'Full-time',
    arrangement: 'On-site',
    positions: [
      {
        title: 'DevOps Engineer',
        start: '2025-09',
        end: '2026-08',
        introduction:
          'I managed infrastructure, deployments and disaster recovery for 300+ production services across ChatYar and related products.',
        sections: [
          {
            title: 'Infrastructure and Networking',
            bullets: [
              'Cut infrastructure spending by about 50% by moving workloads from rented VPS instances to two dedicated servers running VMware ESXi. Kept some external VPS capacity.',
              'Managed Linux systems and connected environments with pfSense, IPsec tunnels and virtual tunnel interfaces. Used a CDN for web assets.',
              'Built a highly available six-node Kubernetes cluster with kubeadm, three control-plane nodes and three workers. Used Flannel for networking and Longhorn for persistent storage.',
              'Balanced Kubernetes API traffic across the control plane with HAProxy and routed application traffic to Traefik ingress controllers on the workers.',
            ],
          },
          {
            title: 'Deployment Automation',
            bullets: [
              'Automated releases with GitLab CI/CD, Helm and Argo CD. Deployments that previously took 1 to 2 days finished in under 15 minutes.',
              'Isolated development, staging and production environments and managed self-hosted container registries outside Kubernetes.',
              'Simplified Dockerfiles and enabled layer caching. With a warm cache, the build stage took about 1 to 2 minutes.',
            ],
          },
          {
            title: 'Reliability and Recovery',
            bullets: [
              'Ran PostgreSQL and Pgpool as system services outside Kubernetes for high availability. Managed MinIO object storage and daily backups to off-cluster object storage.',
              'Operated services with Prometheus and Grafana monitoring. Other engineers set up monitoring and logging.',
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
          'I designed the initial architecture for ChatYar’s customer support platform and built a separate enterprise email search and recommendation API.',
        sections: [
          {
            title: 'Customer Support Platform',
            bullets: [
              'Defined the initial service boundaries, API gateway, service communication and deployment approach. Advised backend engineers as the team expanded the design.',
              'The platform used retrieval-augmented generation (RAG) to answer customer questions. It ingested documents from each organization’s knowledge base, retrieved relevant passages and used an LLM to generate responses.',
            ],
          },
          {
            title: 'Enterprise NLP and Email Intelligence',
            bullets: [
              'Built and operated Python and FastAPI services and the search infrastructure for email retrieval and recommendations.',
              'Combined Elasticsearch keyword and vector search using cosine similarity over Sentence Transformers embeddings. Reranked results with a cross-encoder and cached results in Redis.',
              'Suggested recipients, CC addresses and forwarding targets based on past behavior and message context. Users reviewed suggestions before sending. The service did not generate email text.',
              'Fine-tuned models with the AI team, used GPUs for training and inference, and served models with Ollama.',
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
    location: 'Tehran, Iran',
    employmentType: 'Full-time',
    introduction:
      'I developed and maintained my team’s Python web services within Behsazan Mellat’s Business Intelligence department, focusing on transaction tracing and high-volume financial reporting.',
    sections: [
      {
        title: 'Banking Services',
        bullets: [
          'Designed asynchronous, queue-based reporting with paginated data processing, delivery tracking and completion notifications.',
          'Refactored synchronous Python web services and introduced database connection pooling.',
          'Introduced Git-based version control and containerized Python services with Docker.',
          'Worked with dedicated ETL teams and external service stakeholders to stabilize financial data integrations.',
        ],
      },
      {
        title: 'Transaction Analytics',
        bullets: [
          'Implemented graph-based transaction tracing with breadth-first search and transaction matching rules supplied by the bank.',
          'Proposed statistical analysis and K-means clustering to identify and rerank suspicious account activity in anti-money laundering investigations. A teammate implemented the experimental models.',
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
    location: 'Tehran, Iran',
    employmentType: 'Part-time',
    introduction:
      'I designed and developed FinTorch, a modular Python framework for financial machine learning and quantitative research, with interchangeable feature sets, labels, models, trading strategies and evaluation methods.',
    sections: [
      {
        title: 'Machine Learning',
        bullets: [
          'Developed PyTorch models using recurrent neural networks, LSTMs and Transformers for financial time-series forecasting.',
          'Evaluated predictions using precision, recall, F1 and ROC-AUC.',
          'Supported distributed research workloads across four cloud servers and two local systems.',
        ],
      },
      {
        title: 'Quantitative Finance',
        bullets: [
          'Implemented vectorized backtesting and trading simulation. Evaluated strategies using the Sharpe ratio, Sortino ratio, profit factor and maximum drawdown.',
          'Contributed backend functionality to an internal research platform for comparing predictions and trading strategies.',
        ],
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

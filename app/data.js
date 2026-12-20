import { base } from './assets.js'

export const linkedin = 'https://www.linkedin.com/in/sahand-nazarzadeh/'
export const github = 'https://github.com/SahandNZ'
export const jobs = [
  {
    date: 'Sep 2026 – 1 Dec 2026',
    company: 'Eosensing',
    showLogo: false,
    website: 'https://eosensing.com/',
    companyDescription: 'Geospatial and environmental technology company.',
    title: 'Lead Software Engineer',
    location: 'Trondheim, Norway',
    employmentType: 'Freelance',
    arrangement: 'Remote',
    achievements: [
      "Led end-to-end software engineering across the company's products, including system architecture, backend services, frontend applications, AI integrations, databases, infrastructure, deployment, and production operations.",
      'Developed three web applications: WildfirePath, EyeShine Alert and MapCanva.',
      'Developed conversational GIS and map-design workflows and plugins connecting MapCanva to Claude and ChatGPT.',
      'Built FastAPI backends and web application components for MapCanva and EyeShine Alert, deploying and operating both products with Docker Compose.',
      'Established shared engineering conventions for FastAPI services, source control and technical documentation.',
    ],
    stack:
      'Web development · GIS · Web APIs · Docker Compose · FastAPI · Git · Applied AI · Claude and ChatGPT plugins',
  },
  {
    date: 'Mar 2024 – Aug 2026',
    company: 'ChatYar',
    website: 'https://chatyar.ir',
    companyDescription:
      'Enterprise conversational AI and intelligent automation platform.',
    title: 'DevOps & Platform Engineer',
    location: 'Tehran, Iran',
    employmentType: 'Full-time',
    achievements: [
      'Worked on chatbot, agentic AI and retrieval-augmented generation (RAG) systems covering document ingestion, embeddings, retrieval and LLM-generated responses.',
      'Built FastAPI services, AI and reply workers, document ingestion services and an OpenAI-compatible proxy.',
      'Conducted prompt engineering and question-answering experiments for the conversational assistant.',
      'Operated **300+ production services**, established Kubernetes infrastructure and migrated data to a PostgreSQL cluster under business-critical deadlines.',
      'Built a **six-node Kubernetes cluster** with replicated services, **at least doubling throughput**, and deployed and scaled AI workloads on it.',
      'Replaced manual releases taking one to two days with CI/CD pipelines deploying in **under 15 minutes**.',
      'Automated Kubernetes provisioning with Terraform and Ansible and packaged services with Helm charts.',
      'Brought virtualization in-house with VMware ESXi and consolidated servers, reducing infrastructure costs by **more than 50%**.',
      'Secured infrastructure with pfSense, firewall rules, routing and IPsec VPNs.',
      'Moved content delivery to a CDN and reworked routing with Traefik, reducing page-load times by **approximately 50%**.',
    ],
    stack:
      'Python · FastAPI · RAG · LLMs · AI Agents · Embeddings · Document Ingestion · Prompt Engineering · Kubernetes · Helm · Docker · Terraform · Ansible · PostgreSQL · VMware ESXi · pfSense · Traefik · Networking · CI/CD',
  },
  {
    date: 'Sep 2023 – Mar 2024',
    company: 'Behsazan Mellat',
    companyDescription: 'Core banking technology provider for Bank Mellat.',
    title: 'DevOps & Backend Engineer',
    location: 'Tehran, Iran',
    employmentType: 'Full-time',
    achievements: [
      'Designed and implemented machine learning models for fraud detection using financial transaction data.',
      'Developed Python and FastAPI backend services for banking transaction processing.',
      'Built CI/CD pipelines with automated health checks and rollbacks, reducing deployment downtime to **near zero**.',
      'Operated production services and Business Intelligence team servers, automating delivery with Docker, GitLab CI and GitLab Runner.',
      'Optimized Dockerfiles and container builds, reducing image sizes by **approximately 50%**.',
      'Converted **nearly 100 critical financial API endpoints** to asynchronous execution, increasing throughput by **at least 40%** on the same hardware.',
    ],
    stack:
      'Python · FastAPI · Machine Learning · Fraud Detection · Financial Data Processing · Asynchronous Programming · REST APIs · PostgreSQL · GitLab CI · GitLab Runner · Docker · CI/CD',
  },
  {
    date: 'Jan 2021 – Sep 2023',
    company: 'Finbright',
    companyDescription:
      'Low-latency financial data and trading infrastructure.',
    title: 'DevOps & Backend Engineer',
    location: 'Tehran, Iran',
    employmentType: 'Part-time',
    achievements: [
      'Designed PyTorch models for trading signal refinement, market direction forecasting, and take-profit and stop-loss prediction.',
      'Built a vectorized backtesting and strategy optimization framework using NumPy and pandas.',
      'Developed a futures market simulator for exploring the basics of reinforcement learning, including an order matching engine and order book.',
      'Replaced manual deployment workflows with automated CI/CD pipelines.',
      'Consolidated local compute and cloud resources in a private network, reducing infrastructure costs.',
      'Improved connectivity to external services by **approximately 30%** with Layer 3 tunnels and maintained production services and infrastructure.',
      'Redesigned data pipelines using Aerospike native partitioning, reducing ingestion and read latency to **approximately one-third** of previous levels.',
    ],
    stack:
      'Python · PyTorch · NumPy · Pandas · Machine Learning · Time-Series Forecasting · Basics of Reinforcement Learning · Quantitative Finance · Vectorized Backtesting · Aerospike · Linux · Docker · Kubernetes · CI/CD · Networking · Hybrid Infrastructure · Cloud Infrastructure',
  },
]
export const independent = [
  [
    'TickEra',
    'tickera.xyz',
    'tickera',
    'Explore financial charts, test trading ideas on historical data and practise with simulated funds.',
    {
      contribution:
        'Independently designed and developed the platform end to end, including system architecture, frontend and backend applications, financial data pipelines, a charting engine, backtesting, paper trading, Claude integration, infrastructure and deployment tooling.',
      tags: [
        'React',
        'TypeScript',
        'Python',
        'FastAPI',
        'Celery',
        'PostgreSQL',
        'Redis',
        'ClickHouse',
        'Valkey',
        'SeaweedFS',
        'NumPy',
        'Pandas',
        'WebSocket',
        'gRPC',
        'Canvas API',
        'Claude API',
        'Docker Compose',
      ],
    },
  ],
  [
    'GeoMind',
    'geomind.team',
    'geomind',
    'An AI-agent platform for geothermal heating and cooling plant design and sizing, with simulation-based validation through the GEMINI digital twin.',
    {
      context: 'SPE GeoHackathon 2026',
      contribution:
        'Built the FastAPI backend and Celery background processing, deployed the complete stack behind a reverse proxy and tunnel, and integrated relational, time-series, vector, cache and object storage.',
      tags: [
        'Python',
        'FastAPI',
        'Celery',
        'Docker Compose',
        'Traefik',
        'Cloudflare Tunnel',
        'PostgreSQL',
        'Redis',
        'MinIO',
        'InfluxDB',
        'Chroma',
      ],
    },
  ],
]
export const eosensing = [
  [
    'WildfirePath',
    'wildfirepath.com',
    'wildfirepath',
    'Simulate wildfire spread and retrieve burn probabilities and fire perimeters through an API.',
    {
      contribution:
        'Led the end-to-end software engineering of the platform, including system architecture, frontend and backend development, integration of the simulation engine, infrastructure and deployment. The underlying scientific wildfire simulation engine was developed separately.',
      tags: ['React', 'REST APIs', 'GIS', 'GeoJSON', 'GeoTIFF', 'CSV'],
    },
  ],
  [
    'EyeShine Alert',
    'eyeshinealert.com',
    'eyeshine-alert',
    'Warn drivers about wildlife ahead using collision hotspots and live driver reports.',
    {
      contribution:
        'Built the backend, background processing, monitoring dashboard, admin panel and typed API client, integrating geospatial data storage.',
      tags: [
        'Python',
        'FastAPI',
        'Celery',
        'PostgreSQL',
        'PostGIS',
        'Redis',
        'MinIO',
        'TypeScript',
      ],
    },
  ],
  [
    'MapCanva',
    'mapcanva.com',
    'mapcanva',
    'An AI-powered mapping platform for discovering geospatial data, performing GIS analysis and designing maps through conversational interactions.',
    {
      contribution:
        'Developed a substantial portion of the application, including FastAPI backend services, a React and TypeScript dashboard, interactive map editor, admin panel, Claude and ChatGPT plugins, and deployment.',
      tags: [
        'Python',
        'FastAPI',
        'React',
        'TypeScript',
        'Docker Compose',
        'GIS',
        'Applied AI',
      ],
    },
  ],
]

export const stats = [
  ['300', '+', 'Production services managed'],
  ['<15', ' min', 'Deployment time at ChatYar'],
  ['40', '%+', 'API throughput increase'],
]
export const skills = [
  [
    'Languages & Frameworks',
    'Python, Bash, TypeScript, React, FastAPI, Django, Celery, REST APIs, Background Processing, Pytest',
  ],
  [
    'AI & Machine Learning',
    'PyTorch, NumPy, Pandas, Hugging Face, Machine Learning, Time-Series Forecasting, Basics of Reinforcement Learning',
  ],
  [
    'NLP & Agentic Systems',
    'Natural Language Processing, LLMs, OpenAI API, Claude API, Prompt Engineering, Embeddings, Word2Vec, SentencePiece, RAG, AI Agents, Document Ingestion, Vector Retrieval',
  ],
  [
    'Containers & Orchestration',
    'Kubernetes, Helm, Docker, Docker Compose, Flannel, Longhorn',
  ],
  [
    'CI/CD & Automation',
    'GitLab CI, GitLab Runner, GitHub Actions, Git, Terraform, Ansible',
  ],
  ['Platform & Infrastructure', 'Linux, VMware ESXi'],
  [
    'Networking & Security',
    'Networking, Nginx, Traefik, pfSense, Firewalls, Routing, IPsec VPN, SSL/TLS, DNS, CDN',
  ],
  [
    'Cloud Platforms',
    'AWS, Google Cloud Platform, Microsoft Azure, Hetzner, OVHcloud, Cloudflare',
  ],
  [
    'Databases & Data Infrastructure',
    'PostgreSQL, Redis, Elasticsearch, PostGIS, InfluxDB, Chroma, ClickHouse',
  ],
  ['Object Storage', 'MinIO, SeaweedFS'],
]
export const name = 'Sahand Nazarzadeh Dinar'
export const role = 'Backend & Platform Engineer'
export const location = 'Trondheim, Norway'
export const site = 'https://sahandnz.github.io' + base + '/'
export const intro =
  'I build backend systems, cloud-native infrastructure and AI-powered applications, with experience in distributed systems, machine learning and quantitative engineering. I’m also building TickEra, an AI tool for financial research.'

export const huggingFace = 'https://huggingface.co/SahandNZ'
const researchEntries = [
  // FinTorch retains Finbright attribution. Obtain explicit publication approval
  // after ownership and redistribution permissions have been resolved.
  {
    title: 'FinTorch',
    startYear: 2022,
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
    startYear: 2022,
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
      'An academic NLP project at IUST combining cryptocurrency news from Cryptonews with Binance market prices to create a labelled dataset for financial machine learning.',
    contribution:
      'Developed the news collection and price-momentum labelling pipeline, published the dataset on Hugging Face, and trained Word2Vec and SentencePiece models.',
    tags: [
      'Python',
      'NLP',
      'Machine Learning',
      'Word2Vec',
      'SentencePiece',
      'Quantitative Finance',
      'Financial Data',
    ],
    details: [
      ['Data', '180,345 rows · CSV · 52.4 MB'],
      ['Tasks', 'Text classification, sentiment analysis'],
      ['License', 'OpenRAIL'],
      ['First upload', '7 June 2023'],
    ],
  },
]

// Preserve source order for equal years across all resource types.
export const research = [...researchEntries].sort(
  (a, b) => (b.startYear ?? 0) - (a.startYear ?? 0),
)

export const education = {
  institution: 'Iran University of Science and Technology (IUST)',
  degree: 'Bachelor of Science in Computer Engineering',
  period: '2018 – 2023',
  location: 'Tehran, Iran',
  activity: 'Teaching assistant in core computer science courses',
}
export const courses = [
  {
    title: 'Java Microservices with Spring Boot & Spring Cloud',
    provider: 'Google Cloud',
    providerIcons: ['Google Cloud Platform'],
    credentialUrl:
      'https://www.coursera.org/account/accomplishments/records/3O2NBDYWNHV8',
    date: 'September 2026',
  },
  {
    title: 'Data Structures and Algorithms',
    provider: 'University of California San Diego · Coursera',
    providerIcons: ['University', 'Coursera'],
    credentialUrl:
      'https://www.coursera.org/account/accomplishments/specialization/certificate/RPVWH844BY2Z',
    scope: 'Five courses',
    date: 'August 2020',
  },
]
export const languages = [
  ['English', 'Professional working proficiency (B2–C1)'],
  ['Norwegian', 'Beginner · Currently learning'],
]

export const references = [
  {
    name: 'Masoud Mahdianpari, PhD',
    relationship: 'Professional Reference · EOSensing',
    company: 'EOSensing',
    companyWebsite: 'https://eosensing.com/',
    position: 'Remote Sensing Technical Lead',
    organization: 'C-CORE',
    academicPosition: 'Cross-Appointed Professor',
    university: 'Memorial University of Newfoundland',
    department: 'Electrical and Computer Engineering',
    location: "St. John's, Canada",
    profile:
      'https://www.mun.ca/engineering/about/our-people/masoud-mahdianpari/',
    website: 'https://mahdianpari.ca/',
  },
  {
    name: 'Mostafa Ahooei',
    relationship: 'Professional Reference · ChatYar',
    company: 'ChatYar',
    position: 'Chief Technology Officer (CTO)',
    organization: 'ChatYar',
    location: 'Tehran, Iran',
    companyDescription:
      'ChatYar develops conversational AI and intelligent automation solutions for businesses.',
    relationshipContext:
      'Professional reference for my work in backend engineering, AI platforms, and cloud infrastructure at ChatYar.',
    companyWebsite: 'https://chatyar.ir/',
    linkedin: 'https://www.linkedin.com/in/mostafa-ahooei-1b82531a3/',
  },
  {
    name: 'Siavash Azizi',
    relationship: 'Professional Reference · Behsazan Mellat',
    company: 'Behsazan Mellat',
    position: 'Business Intelligence Team Lead',
    organization: 'Behsazan Mellat',
    relationshipRole: 'Former Direct Manager',
    location: 'Tehran, Iran',
    companyDescription: 'Core banking technology provider for Bank Mellat.',
    relationshipContext:
      'Former direct manager during my work in backend engineering, financial systems, and business intelligence at Behsazan Mellat.',
  },
  {
    name: 'Reza Entezari-Maleki, PhD',
    relationship: 'Professional Reference · Finbright',
    company: 'Finbright',
    position: 'Founder, Finbright',
    organization: 'Finbright',
    academicPosition: 'Assistant Professor',
    department: 'School of Computer Engineering',
    university: 'Iran University of Science and Technology (IUST)',
    companyDescription:
      'Financial technology and quantitative trading systems.',
    relationshipContext:
      'Professional reference for my work in quantitative engineering, financial machine learning, backend development, and trading infrastructure at Finbright.',
    linkedin: 'https://ir.linkedin.com/in/reza-entezari-maleki-b4030b14a',
    academicWebsite: 'http://webpages.iust.ac.ir/entezari/',
    researchGate: 'https://www.researchgate.net/profile/Reza-Entezari-Maleki',
    orcid: 'https://orcid.org/0000-0003-3356-661X',
  },
]

export const jobs = [
  {
    date: 'Sep 2026 – Dec 2026',
    company: 'EOSensing',
    showLogo: false,
    website: 'https://eosensing.com/',
    linkedin: 'https://www.linkedin.com/company/eosensing/',
    companyDescription: 'Geospatial and environmental technology company.',
    title: 'Lead Software Engineer',
    location: 'Trondheim, Norway',
    employmentType: 'Part-time',
    arrangement: 'Remote',
    achievements: [
      "Led end-to-end software engineering across the company's products, including system architecture, backend services, frontend applications, AI integrations, databases, infrastructure, deployment, and production operations.",
      'Developed three web applications: WildfirePath, EyeShine Alert and MapCanva. Implemented the complete WildfirePath application, integrating the separately developed wildfire simulation engine.',
      'Developed conversational GIS and map-design workflows and plugins connecting MapCanva to Claude and ChatGPT.',
      'Built FastAPI backends and web application components for MapCanva and EyeShine Alert, deploying and operating both products with Docker Compose.',
      'Established shared engineering conventions for FastAPI services, source control and technical documentation.',
    ],
    stack: [
      'web-development',
      'gis',
      {
        id: 'rest-apis',
        label: 'Web APIs',
      },
      'docker-compose',
      'fastapi',
      'git',
      'applied-ai',
      'claude-and-chatgpt-plugins',
    ],
    id: 'eosensing',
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
      [
        {
          text: 'Operated ',
        },
        {
          text: '300+ production services',
          emphasis: true,
        },
        {
          text: ', established Kubernetes infrastructure and migrated data to a PostgreSQL cluster under business-critical deadlines.',
        },
      ],
      [
        {
          text: 'Built a ',
        },
        {
          text: 'six-node Kubernetes cluster',
          emphasis: true,
        },
        {
          text: ' with replicated services, ',
        },
        {
          text: 'at least doubling throughput',
          emphasis: true,
        },
        {
          text: ', and deployed and scaled AI workloads on it.',
        },
      ],
      [
        {
          text: 'Replaced manual releases taking one to two days with CI/CD pipelines deploying in ',
        },
        {
          text: 'under 15 minutes',
          emphasis: true,
        },
        {
          text: '.',
        },
      ],
      'Automated Kubernetes provisioning with Terraform and Ansible and packaged services with Helm charts.',
      [
        {
          text: 'Brought virtualization in-house with VMware ESXi and consolidated servers, reducing infrastructure costs by ',
        },
        {
          text: 'more than 50%',
          emphasis: true,
        },
        {
          text: '.',
        },
      ],
      'Secured infrastructure with pfSense, firewall rules, routing and IPsec VPNs.',
      [
        {
          text: 'Moved content delivery to a CDN and reworked routing with Traefik, reducing page-load times by ',
        },
        {
          text: 'approximately 50%',
          emphasis: true,
        },
        {
          text: '.',
        },
      ],
    ],
    stack: [
      'python',
      'fastapi',
      'rag',
      'llms',
      'ai-agents',
      'embeddings',
      'document-ingestion',
      'prompt-engineering',
      'kubernetes',
      'helm',
      'docker',
      'terraform',
      'ansible',
      'postgresql',
      'vmware-esxi',
      'pfsense',
      'traefik',
      'networking',
      'ci-cd',
    ],
    id: 'chatyar',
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
      [
        {
          text: 'Built CI/CD pipelines with automated health checks and rollbacks, reducing deployment downtime to ',
        },
        {
          text: 'near zero',
          emphasis: true,
        },
        {
          text: '.',
        },
      ],
      'Operated production services and Business Intelligence team servers, automating delivery with Docker, GitLab CI and GitLab Runner.',
      [
        {
          text: 'Optimized Dockerfiles and container builds, reducing image sizes by ',
        },
        {
          text: 'approximately 50%',
          emphasis: true,
        },
        {
          text: '.',
        },
      ],
      [
        {
          text: 'Converted ',
        },
        {
          text: 'nearly 100 critical financial API endpoints',
          emphasis: true,
        },
        {
          text: ' to asynchronous execution, increasing throughput by ',
        },
        {
          text: 'at least 40%',
          emphasis: true,
        },
        {
          text: ' on the same hardware.',
        },
      ],
    ],
    stack: [
      'python',
      'fastapi',
      'machine-learning',
      'fraud-detection',
      'financial-data-processing',
      'asynchronous-programming',
      'rest-apis',
      'postgresql',
      'gitlab-ci',
      'gitlab-runner',
      'docker',
      'ci-cd',
    ],
    id: 'behsazan-mellat',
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
      [
        {
          text: 'Improved connectivity to external services by ',
        },
        {
          text: 'approximately 30%',
          emphasis: true,
        },
        {
          text: ' with Layer 3 tunnels and maintained production services and infrastructure.',
        },
      ],
      [
        {
          text: 'Redesigned data pipelines using Aerospike native partitioning, reducing ingestion and read latency to ',
        },
        {
          text: 'approximately one-third',
          emphasis: true,
        },
        {
          text: ' of previous levels.',
        },
      ],
    ],
    stack: [
      'python',
      'pytorch',
      'numpy',
      'pandas',
      'machine-learning',
      'time-series-forecasting',
      'basics-of-reinforcement-learning',
      'quantitative-finance',
      'vectorized-backtesting',
      'aerospike',
      'linux',
      'docker',
      'kubernetes',
      'ci-cd',
      'networking',
      'hybrid-infrastructure',
      'cloud-infrastructure',
    ],
    id: 'finbright',
  },
]

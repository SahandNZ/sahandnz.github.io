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

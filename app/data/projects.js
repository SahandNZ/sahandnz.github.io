export const independent = [
  {
    id: 'tickera',
    name: 'TickEra',
    domain: 'tickera.xyz',
    slug: 'tickera',
    description:
      'Explore financial charts, test trading ideas on historical data and practise with simulated funds.',
    technical: {
      contribution:
        'Independently designed and developed the platform end to end, including system architecture, frontend and backend applications, financial data pipelines, a charting engine, backtesting, paper trading, Claude integration, infrastructure and deployment tooling.',
      tags: [
        'react',
        'typescript',
        'python',
        'fastapi',
        'celery',
        'postgresql',
        'redis',
        'clickhouse',
        'valkey',
        'seaweedfs',
        'numpy',
        'pandas',
        'websocket',
        'grpc',
        'canvas-api',
        'claude-api',
        'docker-compose',
      ],
    },
  },
  {
    id: 'geomind',
    name: 'GeoMind',
    domain: 'geomind.team',
    slug: 'geomind',
    description:
      'An AI-agent platform for geothermal heating and cooling plant design and sizing, with simulation-based validation through the GEMINI digital twin.',
    technical: {
      context: 'SPE GeoHackathon 2026',
      contribution:
        'Built the FastAPI backend and Celery background processing, deployed the complete stack behind a reverse proxy and tunnel, and integrated relational, time-series, vector, cache and object storage.',
      tags: [
        'python',
        'fastapi',
        'celery',
        'docker-compose',
        'traefik',
        'cloudflare-tunnel',
        'postgresql',
        'redis',
        'minio',
        'influxdb',
        'chroma',
      ],
    },
  },
]

export const eosensing = [
  {
    id: 'wildfirepath',
    name: 'WildfirePath',
    domain: 'wildfirepath.com',
    slug: 'wildfirepath',
    description:
      'Simulate wildfire spread and retrieve burn probabilities and fire perimeters through an API.',
    technical: {
      contribution:
        'Led the end-to-end software engineering of the platform, including system architecture, frontend and backend development, integration of the simulation engine, infrastructure and deployment. The underlying scientific wildfire simulation engine was developed separately.',
      tags: ['react', 'rest-apis', 'gis', 'geojson', 'geotiff', 'csv'],
    },
  },
  {
    id: 'eyeshine-alert',
    name: 'EyeShine Alert',
    domain: 'eyeshinealert.com',
    slug: 'eyeshine-alert',
    description:
      'Warn drivers about wildlife ahead using collision hotspots and live driver reports.',
    technical: {
      contribution:
        'Built the backend, background processing, monitoring dashboard, admin panel and typed API client, integrating geospatial data storage.',
      tags: [
        'python',
        'fastapi',
        'celery',
        'postgresql',
        'postgis',
        'redis',
        'minio',
        'typescript',
      ],
    },
  },
  {
    id: 'mapcanva',
    name: 'MapCanva',
    domain: 'mapcanva.com',
    slug: 'mapcanva',
    description:
      'An AI-powered mapping platform for discovering geospatial data, performing GIS analysis and designing maps through conversational interactions.',
    technical: {
      contribution:
        'Developed a substantial portion of the application, including FastAPI backend services, a React and TypeScript dashboard, interactive map editor, admin panel, Claude and ChatGPT plugins, and deployment.',
      tags: [
        'python',
        'fastapi',
        'react',
        'typescript',
        'docker-compose',
        'gis',
        'applied-ai',
      ],
    },
  },
]

export const projectCollections = [
  { id: 'independent', title: 'Independent & Open Source', items: independent },
  {
    id: 'eosensing',
    title: 'EOSensing',
    items: eosensing,
    employmentId: 'eosensing',
  },
]

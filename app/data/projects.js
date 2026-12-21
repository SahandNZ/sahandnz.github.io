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
    subtitle: 'Wildfire Simulation Platform',
    description:
      'Transformed an existing wildfire simulation engine into an asynchronous web service with API key management, interactive dashboards and animated fire spread visualization.',
    technical: {
      contribution:
        'Built the application platform using Python, Flask and Celery for background jobs, and Next.js and React for the visualization. The research team developed the scientific simulation engine.',
      tags: ['python', 'flask', 'celery', 'nextdotjs', 'react'],
    },
  },
  {
    id: 'eyeshine-alert',
    name: 'EyeShine Alert',
    domain: 'eyeshinealert.com',
    slug: 'eyeshine-alert',
    subtitle: 'Wildlife Collision Warning Platform',
    description:
      'Built the backend and web interfaces for a Canadian wildlife collision warning application, including geospatial risk maps, administrative dashboards and Firebase notifications.',
    technical: {
      contribution:
        'Used Flask and Celery for backend workflows, PostgreSQL, PostGIS and Redis for data services, and OpenStreetMap for the web maps.',
      tags: [
        'flask',
        'celery',
        'postgresql',
        'postgis',
        'redis',
        'firebase',
        'openstreetmap',
        'nextdotjs',
        'react',
        'vite',
      ],
    },
  },
  {
    id: 'mapcanva',
    name: 'MapCanva',
    domain: 'mapcanva.com',
    slug: 'mapcanva',
    subtitle: 'AI-Powered GIS Editor',
    description:
      'Refactored an interactive GIS editor and developed MCP-based tools that allow AI agents to manage map layers, perform spatial queries and display changes in real time.',
    technical: {
      contribution:
        'Built Node.js GIS tools for agent function calling, connected them to the client-side map editor with real-time updates and persisted conversations in PostgreSQL.',
      tags: ['mcp', 'nodedotjs', 'gis', 'postgresql'],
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

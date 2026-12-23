const researchEntries = [
  // FinTorch retains Finbright attribution. Obtain explicit publication approval
  // after ownership and redistribution permissions have been resolved.
  {
    title: 'FinTorch',
    startYear: 2020,
    category: 'Python Package',
    platform: 'GitHub',
    publisher: 'SahandNZ/fintorch',
    url: 'https://github.com/SahandNZ/fintorch',
    cta: 'View Repository',
    description:
      'FinTorch began in 2020 as a series of C# experiments in financial market automation and algorithmic trading. It evolved into a Python framework for financial machine learning and quantitative research and was consolidated into a reusable package in 2023 during my work at FinBright.',
    contribution:
      'The modular framework connects deep learning for financial time-series forecasting with configurable trading strategies and vectorized backtesting. It evaluates predictive performance separately from financial strategy performance.',
    tags: [
      'python',
      'pytorch',
      'numpy',
      { id: 'pandas', label: 'pandas' },
      'deep-learning',
      { id: 'time-series-forecasting', label: 'Time Series Forecasting' },
      'quantitative-finance',
      'vectorized-backtesting',
    ],
    id: 'fintorch',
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
    tags: [
      'python',
      {
        id: 'rest-apis',
        label: 'REST API',
      },
      'websocket',
      'binance',
      'bitget',
    ],
    id: 'pyccx',
  },
  {
    id: 'mtseb',
    title: 'MTSEB',
    startYear: 2026,
    category: 'Benchmark',
    platform: 'GitHub',
    publisher: 'Massive Time Series Embedding Benchmark',
    layoutVariant: 'wide',
    url: 'https://github.com/mtseb',
    cta: 'View Project',
    links: [
      { label: 'Repository', url: 'https://github.com/mtseb/mtseb' },
      {
        label: 'Leaderboard',
        url: 'https://huggingface.co/spaces/mtseb/leaderboard',
      },
    ],
    description:
      'I built MTSEB to compare how well frozen models represent time series. Each model turns a series or window into a vector, which a fixed pipeline evaluates for each task.',
    tags: [
      'python',
      'embeddings',
      'machine-learning',
      'anomaly-detection',
      'vector-retrieval',
    ],
    details: [
      {
        label: 'Tasks',
        value:
          'Classification, clustering, regression, anomaly detection, segmentation and retrieval',
      },
      {
        label: 'Run records',
        value: 'Model, dataset and code revisions, hardware and task scores',
      },
    ],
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
    tags: [
      'python',
      {
        id: 'ai-agents',
        label: 'AI agents',
      },
      'event-logs',
    ],
    id: 'geomind',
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
    tags: ['python', 'simulation', 'geothermal'],
    details: [
      {
        label: 'License',
        value: 'Apache-2.0',
      },
    ],
    upstreamName: 'GEMINI Digital Twin',
    upstream:
      'https://github.com/GEMINI-Digital-Twin/gemini-geothermal-suite-open',
    id: 'gemini',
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
      'python',
      {
        id: 'natural-language-processing',
        label: 'NLP',
      },
      'machine-learning',
      'word2vec',
      'sentencepiece',
      'quantitative-finance',
      'financial-data',
    ],
    details: [
      {
        label: 'Data',
        value: '180,345 rows · CSV · 52.4 MB',
      },
      {
        label: 'Tasks',
        value: 'Text classification, sentiment analysis',
      },
      {
        label: 'License',
        value: 'OpenRAIL',
      },
      {
        label: 'First upload',
        value: '7 June 2023',
      },
    ],
    id: 'crypto-news-price-momentum-dataset',
  },
  {
    id: 'atari-pilot',
    title: 'Atari Pilot',
    startYear: 2019,
    category: 'Academic Project',
    platform: 'GitHub',
    publisher: 'SahandNZ/atari-pilot',
    layoutVariant: 'wide',
    url: 'https://github.com/SahandNZ/atari-pilot',
    cta: 'View Repository',
    description:
      'A C++ and SDL2 remake of the arcade game my team built in our first semester at Iran University of Science and Technology. Players steer through a moving corridor and shoot approaching aircraft.',
    tags: ['cpp', 'sdl2', 'cmake'],
    details: [
      { label: 'Game loop', value: 'Keyboard input, movement and rendering' },
      {
        label: 'Gameplay',
        value: 'Scrolling walls, collision detection, scoring and lives',
      },
    ],
  },
]

// Preserve source order for equal years across all resource types.
export const research = [...researchEntries].sort(
  (a, b) => (b.startYear ?? 0) - (a.startYear ?? 0),
)

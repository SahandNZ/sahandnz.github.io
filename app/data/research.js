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

import type { About, Home, Project, Resume, SiteSetting, Writing } from '../payload-types'

/*
 * Sample content from the mock-up, in Studio's own shape. `pnpm seed` puts it into an empty
 * database; real content replaces it item by item. Values in [BRACKETS] are placeholders.
 */

/** Fields Payload fills itself (id, dates, status) are left out of the sample items. */
type Sample<T> = Omit<T, 'id' | 'createdAt' | 'updatedAt' | '_status'>

/** Every project shows this sample case study until its own write-up is entered. */
export const sampleCaseStudy: Project['caseStudy'] = {
  lede: 'An AI caller that phones new leads within minutes, asks three questions in the lead’s language and passes the good ones to the sales team.',
  facts: [
    {
      value: 'My role',
      label: 'Design, build and deployment',
    },
    {
      value: '[N] months',
      label: 'from first call to production',
    },
    {
      value: '[N] people',
      label: 'on the team',
    },
    {
      value: '[YEAR]',
      label: 'live since',
    },
  ],
  problem: {
    statement:
      'The sales team called every new lead by hand. Most leads were not ready to buy, so good leads waited hours for a call.',
    points: [
      {
        title: 'Before',
        text: '[X] hours a day went on calls that led nowhere.',
      },
      {
        title: 'The goal',
        text: 'Call every lead in minutes and send only ready buyers to sales.',
      },
      {
        title: 'The limit',
        text: 'It had to work on normal phone lines, in two languages.',
      },
    ],
  },
  steps: [
    {
      title: 'Lead arrives',
      text: 'The CRM sends a new lead and a call job starts.',
      tags: 'Webhook · Queue',
    },
    {
      title: 'Agent calls',
      text: 'Speech becomes text while the person talks.',
      tags: 'SIP · STT',
    },
    {
      title: 'Model decides',
      text: 'The LLM picks the next question and replies by voice.',
      tags: 'LLM · TTS',
    },
    {
      title: 'Lead is scored',
      text: 'The answers become a score and a short summary.',
      tags: 'Rules · LLM',
    },
    {
      title: 'Sales takes over',
      text: 'Good leads go to sales with the summary attached.',
      tags: 'CRM API',
    },
  ],
  broke: [
    {
      problem: 'The agent talked over people.',
      detail: 'It replied before they finished.',
      found: 'I listened to [N] recorded calls and timed the gaps.',
      fix: 'Added end-of-speech detection. Interruptions dropped from [X]% to [X]%.',
    },
    {
      problem: 'Replies were too slow.',
      detail: 'A [X] second pause felt broken.',
      found: 'Tracing showed most of the wait was in the LLM step.',
      fix: 'Streamed the reply and cached common lines. Now [X] ms.',
    },
    {
      problem: 'Mixed-language speech confused it.',
      found: 'A test set of [N] real sentences showed where it failed.',
      fix: 'Changed the speech model and prompt. Accuracy went to [X]%.',
    },
  ],
  results: [
    {
      value: '[X]%',
      label: 'of calls handled with no human',
    },
    {
      value: '[X] min',
      label: 'from new lead to first call',
    },
    {
      value: '[X] ms',
      label: 'average reply time',
    },
    {
      value: '[₹X]',
      label: 'cost per call',
    },
  ],
  resultNote: 'Measured after [N] weeks in production.',
}

export const sampleProjects: Sample<Project>[] = [
  {
    title: 'Outbound voice agent',
    slug: 'outbound-voice-agent',
    summary: 'Calls new leads, asks a few questions and passes the good ones to the sales team.',
    kind: 'Voice',
    year: 2026,
    cover: 'rings',
    tags: 'Python · STT / TTS · LLM · SIP',
    featured: true,
    visual: 'voice',
    metrics: '[X] ms latency · [X]% accuracy · [₹X] per run',
  },
  {
    title: 'Document Q&A assistant',
    slug: 'document-qa-assistant',
    summary: 'Answers staff questions from company documents and shows the source.',
    kind: 'RAG',
    year: 2026,
    cover: 'tiles',
    tags: 'RAG · pgvector · FastAPI · Evals',
    featured: true,
    visual: 'doc',
    metrics: '[X] ms latency · [X]% accuracy · [₹X] per run',
  },
  {
    title: 'WhatsApp lead wizard',
    slug: 'whatsapp-lead-wizard',
    summary: 'A guided WhatsApp chat that collects enquiries and hands them to the sales team.',
    kind: 'Chat',
    year: 2025,
    cover: 'dots',
    tags: 'Meta Cloud API · Webhooks · Node',
    featured: true,
    visual: 'chat',
    metrics: '[X] ms latency · [X]% accuracy · [₹X] per run',
  },
  {
    title: 'Inbound support voice bot',
    slug: 'inbound-support-voice-bot',
    summary: 'Answers common support calls and hands hard ones to a person.',
    kind: 'Voice',
    year: 2025,
    cover: 'rings',
    tags: 'Python · Telephony · LLM',
  },
  {
    title: 'Invoice data extractor',
    slug: 'invoice-data-extractor',
    summary: 'Reads PDF invoices and fills the accounting sheet.',
    kind: 'Automation',
    year: 2025,
    cover: 'bars',
    tags: 'Vision LLM · Python · n8n',
  },
  {
    title: 'Sales call summariser',
    slug: 'sales-call-summariser',
    summary: 'Turns recorded sales calls into notes and next steps in the CRM.',
    kind: 'Automation',
    year: 2025,
    cover: 'grid',
    tags: 'Whisper · LLM · CRM API',
  },
  {
    title: 'Policy search for HR',
    slug: 'policy-search-for-hr',
    summary: 'Lets employees ask HR policy questions in plain language.',
    kind: 'RAG',
    year: 2024,
    cover: 'tiles',
    tags: 'RAG · Evals · Next.js',
  },
  {
    title: 'Website chat assistant',
    slug: 'website-chat-assistant',
    summary: 'Answers visitor questions and books meetings.',
    kind: 'Chat',
    year: 2024,
    cover: 'dots',
    tags: 'LLM · Tools · Calendar API',
  },
  {
    title: 'Lead scoring model',
    slug: 'lead-scoring-model',
    summary: 'Scores new leads so the team calls the best ones first.',
    kind: 'Automation',
    year: 2024,
    cover: 'bars',
    tags: 'Python · XGBoost · FastAPI',
  },
  {
    title: 'Accent speech test set',
    slug: 'accent-speech-test-set',
    summary: 'A test set to measure speech-to-text across regional accents.',
    kind: 'Voice',
    year: 2024,
    cover: 'grid',
    tags: 'Python · WER · Datasets',
  },
]

/** The Home demo plays this project's video; its chapters are planned before the recording exists. */
export const sampleDemo = {
  project: 'outbound-voice-agent',
  length: 120,
  chapters: [
    {
      at: 0,
      title: 'The problem',
    },
    {
      at: 35,
      title: 'A live call',
    },
    {
      at: 65,
      title: 'Lead in the CRM',
    },
    {
      at: 100,
      title: 'The result',
    },
  ],
}

export const sampleWriting: Omit<Sample<Writing>, 'body'>[] = [
  {
    title: 'What breaks when a voice agent meets a real phone line',
    slug: 'voice-agent-real-phone-line',
    summary: 'Echo, silence and people who talk over the bot: what I fixed first.',
    kind: 'Article',
    topic: 'Voice',
    cover: 'rings',
    minutes: 6,
    publishedAt: '2026-12-12',
    featured: true,
  },
  {
    title: 'How I test an LLM agent before launch',
    slug: 'testing-llm-agent-before-launch',
    summary: 'A 40-question test set, what it catches and what it misses.',
    kind: 'Article',
    topic: 'Evals',
    cover: 'grid',
    minutes: 5,
    publishedAt: '2026-11-28',
    featured: true,
  },
  {
    title: 'Demo: a full outbound call, start to finish',
    slug: 'demo-full-outbound-call',
    summary: 'Two minutes, recorded on a real line, with notes.',
    kind: 'Video',
    topic: 'Voice',
    cover: 'rings',
    minutes: 2,
    publishedAt: '2026-11-10',
  },
  {
    title: 'Cutting reply time from [X] ms to [X] ms',
    slug: 'cutting-reply-time',
    summary: 'Four changes, in the order they helped.',
    kind: 'Note',
    topic: 'Speed',
    cover: 'bars',
    minutes: 3,
    publishedAt: '2026-10-22',
    featured: true,
  },
  {
    title: 'Chunking documents that have tables',
    slug: 'chunking-documents-with-tables',
    summary: 'Why tables broke my search and how I split them.',
    kind: 'Article',
    topic: 'RAG',
    cover: 'tiles',
    minutes: 7,
    publishedAt: '2026-09-30',
  },
  {
    title: 'What a forward deployed engineer actually does',
    slug: 'what-a-forward-deployed-engineer-does',
    summary: 'A week in the job, told by the hour.',
    kind: 'Note',
    topic: 'Career',
    cover: 'dots',
    minutes: 4,
    publishedAt: '2026-08-18',
  },
  {
    title: 'Walkthrough: document Q&A with sources',
    slug: 'walkthrough-document-qa',
    summary: 'How the answer finds and shows its source.',
    kind: 'Video',
    topic: 'RAG',
    cover: 'tiles',
    minutes: 3,
    publishedAt: '2026-07-05',
  },
  {
    title: 'Writing test questions people really ask',
    slug: 'writing-real-test-questions',
    summary: 'Where good test questions come from.',
    kind: 'Article',
    topic: 'Evals',
    cover: 'grid',
    minutes: 5,
    publishedAt: '2025-12-02',
  },
  {
    title: 'Two languages in one call',
    slug: 'two-languages-in-one-call',
    summary: 'Handling language switches mid-sentence.',
    kind: 'Note',
    topic: 'Voice',
    cover: 'rings',
    minutes: 3,
    publishedAt: '2025-10-14',
  },
  {
    title: 'Streaming everything',
    slug: 'streaming-everything',
    summary: 'Why streaming speech and text made the agent feel human.',
    kind: 'Article',
    topic: 'Speed',
    cover: 'bars',
    minutes: 6,
    publishedAt: '2025-08-09',
  },
  {
    title: 'Notes from my first production incident',
    slug: 'first-production-incident',
    summary: 'What went wrong and what I changed after.',
    kind: 'Note',
    topic: 'Career',
    cover: 'dots',
    minutes: 4,
    publishedAt: '2025-06-21',
  },
  {
    title: 'Search that says "I don\'t know"',
    slug: 'search-that-says-i-dont-know',
    summary: 'Making the assistant refuse when the source is missing.',
    kind: 'Article',
    topic: 'RAG',
    cover: 'tiles',
    minutes: 5,
    publishedAt: '2025-03-03',
  },
]

/** Every piece of writing gets this sample body (see lexical.ts for how blocks become rich text). */
export const sampleArticle = {
  tags: 'Voice · Telephony · Evals',
  blocks: [
    {
      type: 'p',
      text: 'The demo worked perfectly on my laptop. The first real call failed in eleven seconds. This note is about the gap between a demo and a phone line, and the order in which I closed it.',
    },
    {
      type: 'h2',
      id: 'echo',
      text: '1. The agent heard itself',
    },
    {
      type: 'p',
      text: "On speakerphone the caller's microphone picks up the agent's own voice. The speech-to-text then sends that back as if the caller said it, and the agent answers itself.",
    },
    {
      type: 'callout',
      title: 'Fix.',
      text: 'Turn on echo cancellation at the telephony layer, and ignore any transcript that arrives while the agent is still speaking.',
    },
    {
      type: 'h2',
      id: 'silence',
      text: '2. Silence is not the end of a sentence',
    },
    {
      type: 'p',
      text: 'People pause to think. A fixed 500 ms silence rule cut them off mid-thought. I moved to a rule that waits longer after words like "and" or "so".',
    },
    {
      type: 'code',
      code: 'def end_of_turn(text, silence_ms):\n    trailing = text.rstrip().split()[-1:] or [""]\n    if trailing[0].lower() in {"and", "so", "but", "like"}:\n        return silence_ms > 1200\n    return silence_ms > 600',
    },
    {
      type: 'h2',
      id: 'barge',
      text: '3. Callers talk over the agent',
    },
    {
      type: 'p',
      text: 'If the caller starts speaking, the agent must stop at once. Otherwise both talk and the call feels broken.',
    },
    {
      type: 'video',
      caption: 'Clip: the agent stops when the caller speaks.',
    },
    {
      type: 'h2',
      id: 'numbers',
      text: '4. What changed',
    },
    {
      type: 'list',
      items: [
        'Calls dropped in the first 15 seconds: [X]% to [X]%',
        'Average reply time: [X] ms to [X] ms',
        'Calls passed to sales: [X] a day to [X] a day',
      ],
    },
    {
      type: 'p',
      text: 'The lesson: test on a real phone line from day one. A laptop microphone hides most of these problems.',
    },
  ],
} as const

export const sampleSiteSettings: Sample<SiteSetting> = {
  name: 'Abhishek Maurya',
  role: 'AI/ML · Forward Deployed Engineer',
  summary: 'AI/ML Engineer and Forward Deployed Engineer, based in India.',
  description: 'Voice agents, RAG, automation and evals, built and run in production.',
  openToWork: true,
  statusText: 'Open to work',
  replyTime: 'Within a day',
  openTo: '[Full-time roles, FDE projects]',
  whatsAppMessage: 'Hi Abhishek! I saw your portfolio and would like to talk. (via abhishekmaurya.dev)',
  skillGroups: [
    {
      title: 'Languages and data',
      items: ['Python', 'SQL', 'Pandas', 'NumPy', 'Polars', 'TypeScript'],
    },
    {
      title: 'Machine learning',
      items: [
        'scikit-learn',
        'PyTorch',
        'TensorFlow',
        'XGBoost',
        'Hugging Face',
        'Feature engineering',
        'Time-series forecasting',
      ],
    },
    {
      title: 'Deep learning and NLP',
      items: [
        'Transformers',
        'Fine-tuning (LoRA)',
        'Embeddings',
        'Text classification',
        'NER',
        'Computer vision',
      ],
    },
    {
      title: 'LLMs and agents',
      items: [
        'OpenAI API',
        'Claude API',
        'LangChain',
        'LangGraph',
        'LlamaIndex',
        'Tool calling',
        'Structured outputs',
      ],
    },
    {
      title: 'RAG and search',
      items: ['pgvector', 'Qdrant', 'Pinecone', 'Hybrid search', 'Re-ranking', 'Chunking strategies'],
    },
    {
      title: 'Voice AI',
      items: ['Speech to text', 'Text to speech', 'Whisper', 'SIP and telephony', 'WebRTC', 'Turn detection'],
    },
    {
      title: 'Evals and MLOps',
      items: ['LLM evals', 'Ragas', 'LangSmith', 'MLflow', 'Weights & Biases', 'A/B testing', 'Monitoring'],
    },
    {
      title: 'Backend and cloud',
      items: [
        'FastAPI',
        'Node.js',
        'PostgreSQL',
        'Redis',
        'Docker',
        'AWS',
        'GCP',
        'GitHub Actions',
        'n8n',
        'WhatsApp Cloud API',
      ],
    },
  ],
}

export const sampleHome: Sample<Home> = {
  hero: {
    eyebrow: 'Voice agents · RAG · Automation · Evals',
    lines: ['I build AI agents', 'that work in the', 'real world.'],
    lede: "I'm Abhishek Maurya. I build AI systems for real businesses and run them in production: voice agents, chat assistants and automation.",
    agentLabel: 'voice-agent · sample call',
    call: [
      {
        who: 'Agent',
        text: 'Hello! Am I speaking with Rohan?',
      },
      {
        who: 'Lead',
        text: 'Yes, speaking.',
      },
      {
        who: 'Agent',
        text: 'You asked about a home loan. Is this a good time?',
      },
      {
        who: 'Lead',
        text: 'Yes, go ahead.',
      },
      {
        who: 'Agent',
        text: 'What loan amount are you looking for?',
      },
      {
        who: 'Lead',
        text: 'Around four million.',
      },
      {
        who: 'Agent',
        text: 'Thank you. An advisor will call you today.',
      },
    ],
    agentBadges: ['Multilingual', 'Lead score 8 / 10', '620 ms reply'],
    marquee: [
      'Voice agents',
      'LLM pipelines',
      'RAG search',
      'Agent evals',
      'WhatsApp Cloud API',
      'Production deployment',
    ],
  },
  glance: {
    tagline: 'AI/ML · FDE',
    years: '[X]+',
    systemsLive: '[N]',
    contributions: '[N]',
    nowBuilding: '[CURRENT PROJECT]',
    company: '[COMPANY]',
  },
  flow: {
    steps: [
      {
        icon: 'form',
        title: 'Lead form',
        tag: 'Webhook',
      },
      {
        icon: 'phone',
        title: 'Dialer',
        tag: 'SIP',
      },
      {
        icon: 'mic',
        title: 'Speech to text',
        tag: 'Streaming',
      },
      {
        icon: 'spark',
        title: 'LLM agent',
        tag: 'Tools + rules',
      },
      {
        icon: 'speaker',
        title: 'Text to speech',
        tag: 'Multilingual',
      },
      {
        icon: 'database',
        title: 'CRM',
        tag: 'Lead + score',
      },
    ],
    badges: ['Knowledge base', 'Evals before every release', 'Monitoring and alerts'],
  },
  process: {
    steps: [
      {
        title: 'Discover',
        text: 'I sit with the team, watch the real work and find the problem worth solving.',
      },
      {
        title: 'Prototype',
        text: 'I build a working version in days, on real data, so we learn fast.',
      },
      {
        title: 'Pilot',
        text: 'A small group uses it. I measure it with tests and fix what breaks.',
      },
      {
        title: 'Production',
        text: 'I deploy it, add monitoring and stay until it runs without me.',
      },
    ],
  },
  evals: {
    score: '[X]%',
    questions: 40,
    passRate: 92,
    bars: [
      {
        label: 'Correct answers',
        value: 92,
      },
      {
        label: 'Says "I don\'t know" when unsure',
        value: 88,
      },
      {
        label: 'Stays on topic',
        value: 97,
      },
      {
        label: 'Replies in under 2 seconds',
        value: 81,
      },
    ],
    failed: [8, 23, 34],
  },
  proof: {
    numbers: [
      {
        value: '[N]',
        label: 'systems in production',
      },
      {
        value: '[N]k',
        label: 'calls handled by my agents',
      },
      {
        value: '[X]%',
        label: 'average eval score',
      },
    ],
  },
}

export const sampleAbout: Sample<About> = {
  statement:
    'I work as a forward deployed engineer. I sit with the customer, find the real problem, then build the AI system and',
  highlight: 'keep it running in production',
  columns: [
    {
      title: 'What I do',
      text: 'Voice agents, chat assistants, document search and business automation.',
    },
    {
      title: 'How I work',
      text: 'I own the whole project: scoping, code, deployment and support after launch.',
    },
    {
      title: 'What I care about',
      text: 'Systems that are tested, monitored and still working six months later.',
    },
  ],
  path: [
    {
      when: '[YEAR]',
      what: 'Started in ML',
    },
    {
      when: '[YEAR]',
      what: 'First model in production',
    },
    {
      when: '[YEAR]',
      what: 'Joined [COMPANY]',
    },
    {
      when: 'Now',
      what: 'Forward deployed engineer',
    },
  ],
}

export const sampleResume: Sample<Resume> = {
  summary:
    'I build AI systems for real businesses and run them in production: voice agents, chat assistants and automation. (Sample resume.)',
  experience: [
    {
      role: 'Forward Deployed Engineer',
      org: '[COMPANY]',
      period: '[YEAR] – Present',
      points: [
        {
          text: 'Built and run an outbound voice agent that calls [N] leads a day.',
        },
        {
          text: 'Set up tests that check every release before it reaches customers.',
        },
      ],
    },
    {
      role: 'AI/ML Engineer',
      org: '[COMPANY]',
      period: '[YEAR] – [YEAR]',
      points: [
        {
          text: 'Built document search (RAG) over [N] internal files.',
        },
        {
          text: 'Cut reply time from [X] s to [Y] s with streaming and caching.',
        },
      ],
    },
  ],
  education: [
    {
      title: '[DEGREE], [SUBJECT]',
      org: '[UNIVERSITY]',
      period: '[YEAR]',
    },
  ],
}

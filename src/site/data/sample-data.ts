import type { FlowIconName } from '@/site/ui/icons'

/**
 * Typed sample content for the public pages, taken from the mock-up. Values in [BRACKETS] are
 * placeholders for real numbers from the content track. Phase 3 replaces this file with Studio data.
 */

export type CallLine = { who: 'Agent' | 'Lead'; text: string }

export const hero = {
  eyebrow: 'Voice agents · RAG · Automation · Evals',
  /** Headline, one entry per line; the last line is highlighted. */
  lines: ['I build AI agents', 'that work in the', 'real world.'],
  lede: "I'm Abhishek Maurya. I build AI systems for real businesses and run them in production: voice agents, chat assistants and automation.",
  agentLabel: 'voice-agent · sample call',
  /** The sample call on the hero screen; it loops three lines at a time. */
  call: [
    { who: 'Agent', text: 'Hello! Am I speaking with Rohan?' },
    { who: 'Lead', text: 'Yes, speaking.' },
    { who: 'Agent', text: 'You asked about a home loan. Is this a good time?' },
    { who: 'Lead', text: 'Yes, go ahead.' },
    { who: 'Agent', text: 'What loan amount are you looking for?' },
    { who: 'Lead', text: 'Around four million.' },
    { who: 'Agent', text: 'Thank you. An advisor will call you today.' },
  ] satisfies CallLine[],
  agentBadges: ['Multilingual', 'Lead score 8 / 10', '620 ms reply'],
}

export const marquee = [
  'Voice agents',
  'LLM pipelines',
  'RAG search',
  'Agent evals',
  'WhatsApp Cloud API',
  'Production deployment',
]

export const glance = {
  photo: null as string | null,
  tagline: 'AI/ML · FDE',
  years: '[X]+',
  systemsLive: '[N]',
  nowBuilding: '[CURRENT PROJECT]',
  company: '[COMPANY]',
  contributions: '[N]',
  /** 30 weeks × 7 days of activity levels (0–4). Sample pattern until GitHub data is wired. */
  activity: sampleActivity(30 * 7),
}

export type ProjectVisual = 'voice' | 'doc' | 'chat'

export type Project = {
  slug: string
  title: string
  summary: string
  tags: string
  metrics: string
  visual: ProjectVisual
}

export const projects: Project[] = [
  {
    slug: 'outbound-voice-agent',
    title: 'Outbound voice agent',
    summary: 'Calls new leads, asks a few questions and passes the good ones to the sales team.',
    tags: 'Python · STT / TTS · LLM · SIP',
    metrics: '[X] ms latency · [X]% accuracy · [₹X] per run',
    visual: 'voice',
  },
  {
    slug: 'document-qa-assistant',
    title: 'Document Q&A assistant',
    summary: 'Answers staff questions from company documents and shows the source.',
    tags: 'RAG · pgvector · FastAPI · Evals',
    metrics: '[X] ms latency · [X]% accuracy · [₹X] per run',
    visual: 'doc',
  },
  {
    slug: 'whatsapp-lead-wizard',
    title: 'WhatsApp lead wizard',
    summary: 'A guided WhatsApp chat that collects enquiries and hands them to the sales team.',
    tags: 'Meta Cloud API · Webhooks · Node',
    metrics: '[X] ms latency · [X]% accuracy · [₹X] per run',
    visual: 'chat',
  },
]

export const callFlow = {
  steps: [
    { icon: 'form', title: 'Lead form', tag: 'Webhook' },
    { icon: 'phone', title: 'Dialer', tag: 'SIP' },
    { icon: 'mic', title: 'Speech to text', tag: 'Streaming' },
    { icon: 'spark', title: 'LLM agent', tag: 'Tools + rules' },
    { icon: 'speaker', title: 'Text to speech', tag: 'Multilingual' },
    { icon: 'database', title: 'CRM', tag: 'Lead + score' },
  ] satisfies { icon: FlowIconName; title: string; tag: string }[],
  badges: ['Knowledge base', 'Evals before every release', 'Monitoring and alerts'],
}

export const workSteps = [
  { title: 'Discover', text: 'I sit with the team, watch the real work and find the problem worth solving.' },
  { title: 'Prototype', text: 'I build a working version in days, on real data, so we learn fast.' },
  { title: 'Pilot', text: 'A small group uses it. I measure it with tests and fix what breaks.' },
  { title: 'Production', text: 'I deploy it, add monitoring and stay until it runs without me.' },
]

/** A fixed, natural-looking pattern of 0–4 levels (same on every build, so no layout shift). */
function sampleActivity(count: number): number[] {
  let seed = 7
  return Array.from({ length: count }, () => {
    seed = (seed * 9301 + 49297) % 233280
    return Math.floor((seed / 233280) * 5)
  })
}

/** 06 Tested: results of the site's AI assistant test set. Sample numbers until real evals run. */
export const evals = {
  score: '[X]%',
  questions: 40,
  /** Share of answers that passed, as a percent; drives the gauge ring. */
  passRate: 92,
  bars: [
    { label: 'Correct answers', value: 92 },
    { label: 'Says "I don\'t know" when unsure', value: 88 },
    { label: 'Stays on topic', value: 97 },
    { label: 'Replies in under 2 seconds', value: 81 },
  ],
  /** Question numbers (0-based) that failed, shown as outlined squares. */
  failed: new Set([7, 22, 33]),
}

export const skillGroups = [
  { title: 'Languages and data', items: ['Python', 'SQL', 'Pandas', 'NumPy', 'Polars', 'TypeScript'] },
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
]

/** Cover drawing for a note card. */
export type NoteCover = 'rings' | 'grid' | 'bars'

export const notes: { slug: string; title: string; topic: string; minutes: number; cover: NoteCover }[] = [
  {
    slug: 'voice-agent-real-phone-line',
    title: 'What breaks when a voice agent meets a real phone line',
    topic: 'Voice',
    minutes: 5,
    cover: 'rings',
  },
  {
    slug: 'testing-llm-agent-before-launch',
    title: 'How I test an LLM agent before launch',
    topic: 'Evals',
    minutes: 4,
    cover: 'grid',
  },
  {
    slug: 'cutting-reply-time',
    title: 'Cutting reply time from [X] ms to [X] ms',
    topic: 'Speed',
    minutes: 6,
    cover: 'bars',
  },
]

export const about = {
  statement:
    'I work as a forward deployed engineer. I sit with the customer, find the real problem, then build the AI system and',
  highlight: 'keep it running in production',
  columns: [
    { title: 'What I do', text: 'Voice agents, chat assistants, document search and business automation.' },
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
    { when: '[YEAR]', what: 'Started in ML' },
    { when: '[YEAR]', what: 'First model in production' },
    { when: '[YEAR]', what: 'Joined [COMPANY]' },
    { when: 'Now', what: 'Forward deployed engineer' },
  ],
}

export const talk = {
  replyTime: 'Within a day',
  openTo: '[Full-time roles, FDE projects]',
}

export type Chapter = { at: number; title: string }

/**
 * 02 Featured demo. `src` stays null until a recording exists (content track); the player then
 * shows a "coming soon" frame. In phase 3 these fields come from the project's demo video in Studio.
 */
export const demo = {
  project: 'Outbound voice agent',
  tags: 'Sample project · Python · STT / TTS · LLM · Telephony',
  caseStudyHref: '/projects/outbound-voice-agent',
  src: null as string | null,
  poster: null as string | null,
  /** Planned length in seconds, used for the time label and chapter marks before the file exists. */
  duration: 120,
  chapters: [
    { at: 0, title: 'The problem' },
    { at: 35, title: 'A live call' },
    { at: 65, title: 'Lead in the CRM' },
    { at: 100, title: 'The result' },
  ] satisfies Chapter[],
}

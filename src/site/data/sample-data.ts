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
export type ProjectKind = 'Voice' | 'Chat' | 'RAG' | 'Automation'
export const projectKinds: ProjectKind[] = ['Voice', 'Chat', 'RAG', 'Automation']

export type Project = {
  slug: string
  title: string
  summary: string
  kind: ProjectKind
  year: number
  tags: string
  /** True when the project will have a demo video; its case study then shows the player. */
  hasVideo: boolean
  cover: Cover
  /** Only the three Home projects have these: the small live visual and the metrics line. */
  visual?: ProjectVisual
  metrics?: string
}

export type FeaturedProject = Project & Required<Pick<Project, 'visual' | 'metrics'>>

const sampleMetrics = '[X] ms latency · [X]% accuracy · [₹X] per run'

/** All projects, newest first. Sample list until phase 3 reads them from Studio. */
export const projects: Project[] = [
  {
    slug: 'outbound-voice-agent',
    title: 'Outbound voice agent',
    summary: 'Calls new leads, asks a few questions and passes the good ones to the sales team.',
    kind: 'Voice',
    year: 2026,
    tags: 'Python · STT / TTS · LLM · SIP',
    hasVideo: true,
    cover: 'rings',
    visual: 'voice',
    metrics: sampleMetrics,
  },
  {
    slug: 'document-qa-assistant',
    title: 'Document Q&A assistant',
    summary: 'Answers staff questions from company documents and shows the source.',
    kind: 'RAG',
    year: 2026,
    tags: 'RAG · pgvector · FastAPI · Evals',
    hasVideo: true,
    cover: 'tiles',
    visual: 'doc',
    metrics: sampleMetrics,
  },
  {
    slug: 'whatsapp-lead-wizard',
    title: 'WhatsApp lead wizard',
    summary: 'A guided WhatsApp chat that collects enquiries and hands them to the sales team.',
    kind: 'Chat',
    year: 2025,
    tags: 'Meta Cloud API · Webhooks · Node',
    hasVideo: false,
    cover: 'dots',
    visual: 'chat',
    metrics: sampleMetrics,
  },
  {
    slug: 'inbound-support-voice-bot',
    title: 'Inbound support voice bot',
    summary: 'Answers common support calls and hands hard ones to a person.',
    kind: 'Voice',
    year: 2025,
    tags: 'Python · Telephony · LLM',
    hasVideo: true,
    cover: 'rings',
  },
  {
    slug: 'invoice-data-extractor',
    title: 'Invoice data extractor',
    summary: 'Reads PDF invoices and fills the accounting sheet.',
    kind: 'Automation',
    year: 2025,
    tags: 'Vision LLM · Python · n8n',
    hasVideo: false,
    cover: 'bars',
  },
  {
    slug: 'sales-call-summariser',
    title: 'Sales call summariser',
    summary: 'Turns recorded sales calls into notes and next steps in the CRM.',
    kind: 'Automation',
    year: 2025,
    tags: 'Whisper · LLM · CRM API',
    hasVideo: true,
    cover: 'grid',
  },
  {
    slug: 'policy-search-for-hr',
    title: 'Policy search for HR',
    summary: 'Lets employees ask HR policy questions in plain language.',
    kind: 'RAG',
    year: 2024,
    tags: 'RAG · Evals · Next.js',
    hasVideo: false,
    cover: 'tiles',
  },
  {
    slug: 'website-chat-assistant',
    title: 'Website chat assistant',
    summary: 'Answers visitor questions and books meetings.',
    kind: 'Chat',
    year: 2024,
    tags: 'LLM · Tools · Calendar API',
    hasVideo: true,
    cover: 'dots',
  },
  {
    slug: 'lead-scoring-model',
    title: 'Lead scoring model',
    summary: 'Scores new leads so the team calls the best ones first.',
    kind: 'Automation',
    year: 2024,
    tags: 'Python · XGBoost · FastAPI',
    hasVideo: false,
    cover: 'bars',
  },
  {
    slug: 'accent-speech-test-set',
    title: 'Accent speech test set',
    summary: 'A test set to measure speech-to-text across regional accents.',
    kind: 'Voice',
    year: 2024,
    tags: 'Python · WER · Datasets',
    hasVideo: false,
    cover: 'grid',
  },
]

export const projectBySlug = new Map(projects.map((project) => [project.slug, project]))

/**
 * True only when the project's video can actually play, so a card never promises a video that is
 * still "coming soon". Sample projects share the one demo recording until Studio holds each video.
 */
export function canPlayVideo(project: Project): boolean {
  return project.hasVideo && demo.src !== null
}

export const featuredProjects = projects.filter(
  (project): project is FeaturedProject => project.visual !== undefined,
)

/** Proof numbers on top of /projects. */
export const projectStats = [
  { value: '[N]', label: 'systems in production' },
  { value: '[N]k', label: 'calls handled by my agents' },
  { value: '[X]%', label: 'average eval score' },
]

/**
 * One sample case study body, shown for every project until phase 3 brings each project's own
 * write-up from Studio. The page marks it as sample content.
 */
export const sampleCaseStudy = {
  lede: 'An AI caller that phones new leads within minutes, asks three questions in the lead’s language and passes the good ones to the sales team.',
  facts: [
    { value: 'My role', label: 'Design, build and deployment' },
    { value: '[N] months', label: 'from first call to production' },
    { value: '[N] people', label: 'on the team' },
    { value: '[YEAR]', label: 'live since' },
  ],
  problem: {
    statement:
      'The sales team called every new lead by hand. Most leads were not ready to buy, so good leads waited hours for a call.',
    points: [
      { title: 'Before', text: '[X] hours a day went on calls that led nowhere.' },
      { title: 'The goal', text: 'Call every lead in minutes and send only ready buyers to sales.' },
      { title: 'The limit', text: 'It had to work on normal phone lines, in two languages.' },
    ],
  },
  steps: [
    {
      title: 'Lead arrives',
      text: 'The CRM sends a new lead and a call job starts.',
      tags: 'Webhook · Queue',
    },
    { title: 'Agent calls', text: 'Speech becomes text while the person talks.', tags: 'SIP · STT' },
    {
      title: 'Model decides',
      text: 'The LLM picks the next question and replies by voice.',
      tags: 'LLM · TTS',
    },
    { title: 'Lead is scored', text: 'The answers become a score and a short summary.', tags: 'Rules · LLM' },
    { title: 'Sales takes over', text: 'Good leads go to sales with the summary attached.', tags: 'CRM API' },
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
      detail: '',
      found: 'A test set of [N] real sentences showed where it failed.',
      fix: 'Changed the speech model and prompt. Accuracy went to [X]%.',
    },
  ],
  resultNote: 'Measured after [N] weeks in production.',
  results: [
    { value: '[X]%', label: 'of calls handled with no human' },
    { value: '[X] min', label: 'from new lead to first call' },
    { value: '[X] ms', label: 'average reply time' },
    { value: '[₹X]', label: 'cost per call' },
  ],
}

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

/** Simple drawn cover for a project or note card. */
export type Cover = 'rings' | 'grid' | 'bars' | 'tiles' | 'dots'

export type WritingKind = 'Article' | 'Note' | 'Video'
export type WritingTopic = 'Voice' | 'Evals' | 'RAG' | 'Speed' | 'Career'
export const writingTopics: WritingTopic[] = ['Voice', 'Evals', 'RAG', 'Speed', 'Career']

export type Writing = {
  slug: string
  title: string
  summary: string
  kind: WritingKind
  topic: WritingTopic
  /** Date published, as YYYY-MM-DD. */
  date: string
  minutes: number
  cover: Cover
  /** Shown in Home's Engineering notes. */
  featured?: boolean
}

/** All writing, newest first. Sample titles until phase 3 reads them from Studio. */
export const writing: Writing[] = [
  {
    slug: 'voice-agent-real-phone-line',
    title: 'What breaks when a voice agent meets a real phone line',
    summary: 'Echo, silence and people who talk over the bot: what I fixed first.',
    kind: 'Article',
    topic: 'Voice',
    date: '2026-12-12',
    minutes: 6,
    cover: 'rings',
    featured: true,
  },
  {
    slug: 'testing-llm-agent-before-launch',
    title: 'How I test an LLM agent before launch',
    summary: 'A 40-question test set, what it catches and what it misses.',
    kind: 'Article',
    topic: 'Evals',
    date: '2026-11-28',
    minutes: 5,
    cover: 'grid',
    featured: true,
  },
  {
    slug: 'demo-full-outbound-call',
    title: 'Demo: a full outbound call, start to finish',
    summary: 'Two minutes, recorded on a real line, with notes.',
    kind: 'Video',
    topic: 'Voice',
    date: '2026-11-10',
    minutes: 2,
    cover: 'rings',
  },
  {
    slug: 'cutting-reply-time',
    title: 'Cutting reply time from [X] ms to [X] ms',
    summary: 'Four changes, in the order they helped.',
    kind: 'Note',
    topic: 'Speed',
    date: '2026-10-22',
    minutes: 3,
    cover: 'bars',
    featured: true,
  },
  {
    slug: 'chunking-documents-with-tables',
    title: 'Chunking documents that have tables',
    summary: 'Why tables broke my search and how I split them.',
    kind: 'Article',
    topic: 'RAG',
    date: '2026-09-30',
    minutes: 7,
    cover: 'tiles',
  },
  {
    slug: 'what-a-forward-deployed-engineer-does',
    title: 'What a forward deployed engineer actually does',
    summary: 'A week in the job, told by the hour.',
    kind: 'Note',
    topic: 'Career',
    date: '2026-08-18',
    minutes: 4,
    cover: 'dots',
  },
  {
    slug: 'walkthrough-document-qa',
    title: 'Walkthrough: document Q&A with sources',
    summary: 'How the answer finds and shows its source.',
    kind: 'Video',
    topic: 'RAG',
    date: '2026-07-05',
    minutes: 3,
    cover: 'tiles',
  },
  {
    slug: 'writing-real-test-questions',
    title: 'Writing test questions people really ask',
    summary: 'Where good test questions come from.',
    kind: 'Article',
    topic: 'Evals',
    date: '2025-12-02',
    minutes: 5,
    cover: 'grid',
  },
  {
    slug: 'two-languages-in-one-call',
    title: 'Two languages in one call',
    summary: 'Handling language switches mid-sentence.',
    kind: 'Note',
    topic: 'Voice',
    date: '2025-10-14',
    minutes: 3,
    cover: 'rings',
  },
  {
    slug: 'streaming-everything',
    title: 'Streaming everything',
    summary: 'Why streaming speech and text made the agent feel human.',
    kind: 'Article',
    topic: 'Speed',
    date: '2025-08-09',
    minutes: 6,
    cover: 'bars',
  },
  {
    slug: 'first-production-incident',
    title: 'Notes from my first production incident',
    summary: 'What went wrong and what I changed after.',
    kind: 'Note',
    topic: 'Career',
    date: '2025-06-21',
    minutes: 4,
    cover: 'dots',
  },
  {
    slug: 'search-that-says-i-dont-know',
    title: 'Search that says "I don\'t know"',
    summary: 'Making the assistant refuse when the source is missing.',
    kind: 'Article',
    topic: 'RAG',
    date: '2025-03-03',
    minutes: 5,
    cover: 'tiles',
  },
]

export const writingBySlug = new Map(writing.map((item) => [item.slug, item]))
export const featuredWriting = writing.filter((item) => item.featured)

/** One block of an article body. Phase 3 brings rich text from Studio instead. */
export type ArticleBlock =
  | { type: 'p'; text: string }
  | { type: 'h2'; id: string; text: string }
  | { type: 'callout'; title: string; text: string }
  | { type: 'code'; code: string }
  | { type: 'video'; caption: string }
  | { type: 'list'; items: string[] }

/**
 * One sample article body, shown for every piece of writing until phase 3 brings each one's own
 * text from Studio. The page marks it as a sample.
 */
export const sampleArticle = {
  lede: 'Echo, silence and people who talk over the bot. The four problems I hit first, and how I fixed each one. (Sample article.)',
  tags: 'Voice · Telephony · Evals',
  caseStudyHref: '/projects/outbound-voice-agent',
  blocks: [
    {
      type: 'p',
      text: 'The demo worked perfectly on my laptop. The first real call failed in eleven seconds. This note is about the gap between a demo and a phone line, and the order in which I closed it.',
    },
    { type: 'h2', id: 'echo', text: '1. The agent heard itself' },
    {
      type: 'p',
      text: "On speakerphone the caller's microphone picks up the agent's own voice. The speech-to-text then sends that back as if the caller said it, and the agent answers itself.",
    },
    {
      type: 'callout',
      title: 'Fix.',
      text: 'Turn on echo cancellation at the telephony layer, and ignore any transcript that arrives while the agent is still speaking.',
    },
    { type: 'h2', id: 'silence', text: '2. Silence is not the end of a sentence' },
    {
      type: 'p',
      text: 'People pause to think. A fixed 500 ms silence rule cut them off mid-thought. I moved to a rule that waits longer after words like "and" or "so".',
    },
    {
      type: 'code',
      code: `def end_of_turn(text, silence_ms):
    trailing = text.rstrip().split()[-1:] or [""]
    if trailing[0].lower() in {"and", "so", "but", "like"}:
        return silence_ms > 1200
    return silence_ms > 600`,
    },
    { type: 'h2', id: 'barge', text: '3. Callers talk over the agent' },
    {
      type: 'p',
      text: 'If the caller starts speaking, the agent must stop at once. Otherwise both talk and the call feels broken.',
    },
    { type: 'video', caption: 'Clip: the agent stops when the caller speaks.' },
    { type: 'h2', id: 'numbers', text: '4. What changed' },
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
  ] satisfies ArticleBlock[] as ArticleBlock[],
}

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

/** Sample resume for the preview and /resume until the real one comes from Studio. Skills come from skillGroups. */
export const sampleResume = {
  summary:
    'I build AI systems for real businesses and run them in production: voice agents, chat assistants and automation. (Sample resume.)',
  experience: [
    {
      role: 'Forward Deployed Engineer',
      org: '[COMPANY]',
      period: '[YEAR] – Present',
      points: [
        'Built and run an outbound voice agent that calls [N] leads a day.',
        'Set up tests that check every release before it reaches customers.',
      ],
    },
    {
      role: 'AI/ML Engineer',
      org: '[COMPANY]',
      period: '[YEAR] – [YEAR]',
      points: [
        'Built document search (RAG) over [N] internal files.',
        'Cut reply time from [X] s to [Y] s with streaming and caching.',
      ],
    },
  ],
  education: [{ title: '[DEGREE], [SUBJECT]', org: '[UNIVERSITY]', period: '[YEAR]' }],
}

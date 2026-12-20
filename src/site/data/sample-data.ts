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

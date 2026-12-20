// Studio (owner panel) · mock-up
// Everything is stored in this browser (localStorage key "studio-v1"). Nothing is sent anywhere.
// The public mock-up pages read the same key, so publishing here shows up on the site.
(() => {
'use strict';

const KEY = 'studio-v1', AUTH = 'studio-auth';
const app = document.getElementById('app');
const layer = document.getElementById('layer');
const M = 6e4, H = 36e5, D = 864e5;
const now = () => Date.now();
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const uid = (p) => p + Math.random().toString(36).slice(2, 8);
const clone = (o) => JSON.parse(JSON.stringify(o));
const slugify = (s) => String(s).toLowerCase().normalize('NFKD').replace(/[^\w\s-]/g, '').trim().replace(/[\s_]+/g, '-').replace(/-+/g, '-').slice(0, 80);
const strip = (h) => { const d = document.createElement('div'); d.innerHTML = h || ''; return d.textContent || ''; };
const words = (h) => (strip(h).match(/\S+/g) || []).length;
const fmtDate = (t) => new Date(t).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
const fmtDT = (t) => new Date(t).toLocaleString('en-GB', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
const fmtSize = (b) => b > 1e9 ? (b / 1e9).toFixed(1) + ' GB' : b > 1e6 ? Math.round(b / 1e6) + ' MB' : Math.max(1, Math.round(b / 1e3)) + ' KB';
const fmtDur = (s) => { s = Math.round(s); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
const toLocalInput = (t) => { const d = new Date(t - new Date().getTimezoneOffset() * M); return d.toISOString().slice(0, 16); };
function ago(t) {
  if (!t) return '—';
  const d = now() - t;
  if (d < 0) { const f = -d; if (f < H) return 'in ' + Math.max(1, Math.round(f / M)) + ' min'; if (f < D) return 'in ' + Math.round(f / H) + ' h'; return fmtDate(t); }
  if (d < M) return 'just now';
  if (d < H) return Math.floor(d / M) + ' min ago';
  if (d < D) return Math.floor(d / H) + ' h ago';
  if (d < 2 * D) return 'yesterday';
  if (d < 7 * D) return Math.floor(d / D) + ' days ago';
  return fmtDate(t);
}

// ---------- Icons ----------
const P = {
  dash: 'M4 4h7v7H4zM13 4h7v4h-7zM13 10h7v10h-7zM4 13h7v7H4z',
  proj: 'M12 3 3 8l9 5 9-5-9-5zM3 13l9 5 9-5M3 17.5l9 5 9-5',
  pen: 'M4 20h4L19 9l-4-4L4 16v4zM13.5 6.5l4 4',
  note: 'M6 3h9l4 4v14H6zM9 12h7M9 16h5',
  film: 'M3 6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM10 9l5 3-5 3z',
  inbox: 'M4 13h4l2 3h4l2-3h4M5 5h14l2 8v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-5z',
  spark: 'M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8zM19 16l.7 2.3L22 19l-2.3.7L19 22l-.7-2.3L16 19l2.3-.7z',
  gear: 'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z',
  shield: 'M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6zM9 12l2 2 4-4',
  search: 'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM20 20l-4-4',
  plus: 'M12 5v14M5 12h14',
  eye: 'M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',
  copy: 'M9 9h11v11H9zM5 15H4V4h11v1',
  trash: 'M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3',
  more: 'M5 12h.01M12 12h.01M19 12h.01',
  back: 'M19 12H5M11 6l-6 6 6 6',
  ext: 'M7 17 17 7M8 7h9v9',
  moon: 'M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z',
  sun: 'M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5 19 19M19 5l-1.5 1.5M6.5 17.5 5 19',
  menu: 'M4 7h16M4 12h16M4 17h16',
  x: 'M6 6l12 12M18 6 6 18',
  check: 'M5 12l5 5 9-10',
  star: 'M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z',
  upload: 'M12 16V4M7 9l5-5 5 5M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3',
  play: 'M8 5v14l11-7z',
  bold: 'M7 5h6a3.5 3.5 0 0 1 0 7H7zM7 12h7a3.5 3.5 0 0 1 0 7H7z',
  italic: 'M10 5h8M6 19h8M14 5l-4 14',
  link: 'M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1',
  quote: 'M10 7H6a2 2 0 0 0-2 2v3h5v5H4M20 7h-4a2 2 0 0 0-2 2v3h5v5h-5',
  ul: 'M9 6h11M9 12h11M9 18h11M4.5 6h.01M4.5 12h.01M4.5 18h.01',
  ol: 'M10 6h10M10 12h10M10 18h10M4 4.5l1.2-.5v4M3.8 13.5a1.2 1.2 0 1 1 2 1L4 17h2.2',
  code: 'M8 8l-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14',
  image: 'M4 5h16v14H4zM4 16l5-5 4 4 2-2 5 5M15.5 9.5h.01',
  undo: 'M9 14 4 9l5-5M4 9h10a6 6 0 0 1 0 12h-3',
  redo: 'M15 14l5-5-5-5M20 9H10a6 6 0 0 0 0 12h3',
  logout: 'M9 4H5v16h4M14 8l4 4-4 4M18 12H9',
  key: 'M14.5 13a4.5 4.5 0 1 0-4.2-2.9L3 17.4V21h3.6l.9-.9v-2h2v-2h2l.8-.8a4.5 4.5 0 0 0 2.2.7zM16 8h.01',
  phone: 'M8 3h8a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zM11 18h2',
  laptop: 'M5 5h14v10H5zM3 19h18',
  file: 'M14 3H6v18h12V7zM14 3v4h4',
  refresh: 'M20 11a8 8 0 0 0-14.9-3M4 5v3h3M4 13a8 8 0 0 0 14.9 3M20 19v-3h-3',
  mail: 'M3 6h18v12H3zM3 7l9 6 9-6',
  wa: 'M4 20l1.3-3.9A8 8 0 1 1 8 19zM9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.5-2-1-1 .8a4 4 0 0 1-1.8-1.8l.8-1-1-2z',
  flag: 'M5 21V4M5 4h11l-2 4 2 4H5',
  archive: 'M3 4h18v4H3zM5 8v12h14V8M10 12h4',
  send: 'M21 3 10 14M21 3l-7 18-4-7-7-4z',
  download: 'M12 4v12M7 11l5 5 5-5M4 20h16',
  fp: 'M12 11v3a8 8 0 0 1-1 4M8 10a4 4 0 0 1 8 0v2a12 12 0 0 1-.6 4M5 12v-2a7 7 0 0 1 12.3-4.6M19 10v2a16 16 0 0 1-.6 4.5M9 21a11 11 0 0 0 1.5-4M12 21c.4-.9.8-2 1-3',
  lock: 'M6 11h12v10H6zM8 11V7a4 4 0 0 1 8 0v4',
  globe: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18',
  clock: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2',
  user: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0',
  cc: 'M3 5h18v14H3zM10 10.5a2 2 0 1 0 0 3M17 10.5a2 2 0 1 0 0 3',
};
const FILLED = new Set(['play', 'star']);
function ic(n) {
  const d = P[n] || P.dash;
  return FILLED.has(n)
    ? `<svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor"><path d="${d}"/></svg>`
    : `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${n === 'more' ? 2.8 : 1.6}" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>`;
}

// ---------- Sample data ----------
const TOPICS = ['Voice', 'Evals', 'RAG', 'Speed', 'Career', 'Automation'];
const CATS = ['Voice', 'RAG', 'Chat', 'Automation'];
const TYPES = { article: 'Article', note: 'Note', video: 'Video post' };
function seed() {
  const t = now();
  const day = (s) => new Date(s + 'T10:00:00').getTime();
  const body = (topic) => `<h2>The problem</h2><p>${topic} The team lost time every day and wanted a system that works on real calls, not only in a demo.</p><h2>What I built</h2><p>A small service with clear steps: listen, decide, act and hand over to a person when unsure. Every change runs against a test set before it goes live.</p><ul><li>Streaming speech and text to keep replies fast</li><li>A test set of real questions before every release</li><li>Monitoring and alerts after launch</li></ul><h2>The result</h2><p>[X]% more leads contacted within five minutes. (Sample text: write the real case study here.)</p>`;
  const prj = (id, title, summary, category, year, tools, extra = {}) => Object.assign({ id, orig: title, title, slug: slugify(title), slugLocked: true, summary, category, year, tools, body: body(summary), status: 'published', featured: false, hideNames: true, video: null, cover: null, metrics: { latency: '[X] ms', accuracy: '[X]%', cost: '[₹X] per run' }, seoTitle: '', seoDesc: '', created: t - 200 * D, updated: t - 30 * D, published: t - 60 * D }, extra);
  const wr = (id, type, topic, date, title, summary, read, extra = {}) => Object.assign({ id, orig: title, title, slug: slugify(title), slugLocked: true, type, topic, tags: [topic], summary, body: `<p>${summary}</p><h2>What happened</h2><p>Sample text. Write the real ${type === 'note' ? 'note' : 'article'} here in the editor.</p><pre>def end_of_turn(text, silence_ms):\n    return silence_ms > 800</pre><p>That is the short version.</p>`, readMin: read, status: 'published', video: null, cover: null, seoTitle: '', seoDesc: '', created: day(date) - 3 * D, updated: day(date), published: day(date) }, extra);
  return {
    v: 1,
    projects: [
      prj('p1', 'Outbound voice agent', 'Calls new leads, asks a few questions and passes the good ones to sales.', 'Voice', '2026', ['Python', 'STT / TTS', 'LLM', 'SIP'], { featured: true, video: 'v1', updated: t - 2 * H }),
      prj('p2', 'Document Q&A assistant', 'Answers staff questions from company documents and shows the source.', 'RAG', '2026', ['RAG', 'pgvector', 'FastAPI'], { featured: true, video: 'v2', updated: t - 3 * D }),
      prj('p3', 'WhatsApp lead wizard', 'A guided WhatsApp chat that collects enquiries for the sales team.', 'Chat', '2025', ['Meta Cloud API', 'Webhooks', 'Node'], { featured: true, video: 'v5', updated: t - 5 * D }),
      prj('p4', 'Inbound support voice bot', 'Answers common support calls and hands hard ones to a person.', 'Voice', '2025', ['Python', 'Telephony', 'LLM']),
      prj('p5', 'Invoice data extractor', 'Reads PDF invoices and fills the accounting sheet.', 'Automation', '2025', ['Vision LLM', 'Python', 'n8n']),
      prj('p6', 'Sales call summariser', 'Turns recorded sales calls into notes and next steps in the CRM.', 'Automation', '2025', ['Whisper', 'LLM', 'CRM API']),
      prj('p7', 'Policy search for HR', 'Lets employees ask HR policy questions in plain language.', 'RAG', '2024', ['RAG', 'Evals', 'Next.js']),
      prj('p8', 'Website chat assistant', 'Answers visitor questions and books meetings.', 'Chat', '2024', ['LLM', 'Tools', 'Calendar API']),
      prj('p9', 'Lead scoring model', 'Scores new leads so the team calls the best ones first.', 'Automation', '2024', ['Python', 'XGBoost', 'FastAPI']),
      prj('p10', 'Accent speech test set', 'A test set to measure speech-to-text across regional accents.', 'Voice', '2024', ['Python', 'WER', 'Datasets']),
      prj('p11', 'Meeting notes agent', 'Joins a meeting, writes the notes and sends tasks to each person.', 'Automation', '2026', ['LLM', 'Calendar API', 'Python'], { orig: null, status: 'draft', slugLocked: false, updated: t - 26 * H, published: null, metrics: { latency: '', accuracy: '', cost: '' } }),
    ],
    writing: [
      wr('w1', 'article', 'Voice', '2026-12-12', 'What breaks when a voice agent meets a real phone line', 'Echo, silence and people who talk over the bot: what I fixed first.', 6),
      wr('w2', 'article', 'Evals', '2026-11-28', 'How I test an LLM agent before launch', 'A 40-question test set, what it catches and what it misses.', 8),
      wr('w3', 'video', 'Voice', '2026-11-10', 'Demo: a full outbound call, start to finish', 'Two minutes, recorded on a real line, with notes.', 2, { video: 'v3' }),
      wr('w4', 'note', 'Speed', '2026-10-22', 'Cutting reply time from [X] ms to [X] ms', 'Four changes, in the order they helped.', 3),
      wr('w5', 'article', 'RAG', '2026-09-30', 'Chunking documents that have tables', 'Why tables broke my search and how I split them.', 7),
      wr('w6', 'note', 'Career', '2026-08-18', 'What a forward deployed engineer actually does', 'A week in the job, told by the hour.', 4),
      wr('w7', 'video', 'RAG', '2026-07-05', 'Walkthrough: document Q&A with sources', 'How the answer finds and shows its source.', 2, { video: 'v4' }),
      wr('w8', 'article', 'Evals', '2025-12-02', 'Writing test questions people really ask', 'Where good test questions come from.', 6),
      wr('w9', 'note', 'Voice', '2025-10-14', 'Two languages in one call', 'Handling language switches mid-sentence.', 3),
      wr('w10', 'article', 'Speed', '2025-08-09', 'Streaming everything', 'Why streaming speech and text made the agent feel human.', 5),
      wr('w11', 'note', 'Career', '2025-06-21', 'Notes from my first production incident', 'What went wrong and what I changed after.', 4),
      wr('w12', 'article', 'RAG', '2025-03-03', 'Search that says "I don\'t know"', 'Making the assistant refuse when the source is missing.', 6),
      wr('w13', 'article', 'RAG', '2026-12-19', 'Choosing a vector database for a small team', 'pgvector, Qdrant or Pinecone: what mattered once real traffic arrived.', 5, { orig: null, status: 'draft', slugLocked: false, updated: t - 5 * H, published: null }),
      wr('w14', 'article', 'Evals', '2026-12-18', 'Evals that run on every pull request', 'A small test gate that stops a bad prompt before it ships.', 6, { orig: null, status: 'scheduled', publishAt: t + 3 * D, slugLocked: false, updated: t - 20 * H, published: null }),
    ],
    videos: [
      { id: 'v1', title: 'Outbound voice agent · full call', file: 'voice-agent-demo.mp4', bytes: 84e6, duration: 124, status: 'ready', poster: 0, captions: true, usedIn: 'p1', created: t - 40 * D, chapters: [{ t: '0:00', l: 'The problem' }, { t: '0:35', l: 'A live call' }, { t: '1:05', l: 'Lead in the CRM' }, { t: '1:40', l: 'The result' }] },
      { id: 'v2', title: 'Document Q&A walkthrough', file: 'doc-qa-walkthrough.mp4', bytes: 62e6, duration: 102, status: 'ready', poster: 1, captions: true, usedIn: 'p2', created: t - 35 * D, chapters: [{ t: '0:00', l: 'Asking a question' }, { t: '0:40', l: 'Showing the source' }] },
      { id: 'v3', title: 'Demo: a full outbound call', file: 'outbound-call-full.mp4', bytes: 91e6, duration: 130, status: 'ready', poster: 2, captions: true, usedIn: 'w3', created: t - 40 * D, chapters: [] },
      { id: 'v4', title: 'Walkthrough: document Q&A with sources', file: 'doc-qa-sources.mp4', bytes: 58e6, duration: 98, status: 'ready', poster: 0, captions: false, usedIn: 'w7', created: t - 160 * D, chapters: [] },
      { id: 'v5', title: 'Lead wizard screen recording', file: 'lead-wizard.mov', bytes: 31e6, duration: 58, status: 'ready', poster: 1, captions: false, usedIn: 'p3', created: t - 9 * D, chapters: [] },
    ],
    messages: [
      { id: 'm1', name: 'Priya S.', role: 'Recruiter · [Company]', source: 'form', contact: 'priya.s@example.com', page: 'Home · Contact', unread: true, lead: false, archived: false, at: t - 2 * H, thread: [{ me: false, text: 'Hi Abhishek, we are hiring a forward deployed engineer for our AI team. Your voice agent case study is close to what we need. Can we talk this week?', at: t - 2 * H }] },
      { id: 'm2', name: 'Rahul M.', role: 'Founder · logistics start-up', source: 'whatsapp', contact: '+91 98••• ••421', page: 'WhatsApp button', unread: true, lead: true, archived: false, at: t - 5 * H, thread: [{ me: false, text: 'Hello, I saw the demo video of the outbound voice agent.', at: t - 5 * H - 4 * M }, { me: false, text: 'Do you take consulting projects? We get 300 leads a day and call them late.', at: t - 5 * H }] },
      { id: 'm3', name: 'Neha K.', role: 'Engineering manager', source: 'form', contact: 'neha.k@example.com', page: 'Case study · Outbound voice agent', unread: false, lead: true, archived: false, at: t - 27 * H, thread: [{ me: false, text: 'How did you test the agent before it went live? We struggle with that part.', at: t - 30 * H }, { me: true, text: 'Thanks, Neha. I use a set of 40 real questions and run it before every change. Happy to walk you through it on a call.', at: t - 27 * H }] },
      { id: 'm4', name: 'Daniel R.', role: 'Head of AI · Singapore', source: 'form', contact: 'daniel.r@example.com', page: 'Writing · How I test an LLM agent', unread: false, lead: false, archived: false, at: t - 3 * D, thread: [{ me: false, text: 'Enjoyed the article on evals. Would you speak at our internal tech talk next month?', at: t - 3 * D }] },
      { id: 'm5', name: 'Arjun P.', role: 'Operations lead', source: 'whatsapp', contact: '+91 99••• ••807', page: 'WhatsApp button', unread: false, lead: false, archived: false, at: t - 2 * D, thread: [{ me: false, text: 'Can the bot work with our existing CRM?', at: t - 2 * D }] },
      { id: 'm6', name: 'SEO Services', role: 'Unknown', source: 'form', contact: 'offers@example.net', page: 'Home · Contact', unread: false, lead: false, archived: true, at: t - 6 * D, thread: [{ me: false, text: 'We can bring your website to the first page of search results.', at: t - 6 * D }] },
    ],
    assistant: {
      on: true, stopAtLimit: true, showSources: true, limit: 1500, spent: 640, model: 'Claude Sonnet 5.5', indexed: {},
      lastRun: { pass: 37, total: 40, at: t - 2 * D },
      questions: [
        { q: 'Which voice stack did you use?', src: 'Outbound voice agent', at: t - 40 * M },
        { q: 'Is he open to full-time roles?', src: 'Settings · Availability', at: t - 4 * H },
        { q: 'How fast does the agent reply?', src: 'Cutting reply time', at: t - 9 * H },
        { q: 'Has he worked with RAG?', src: 'Document Q&A assistant', at: t - 26 * H },
        { q: 'What is his salary expectation?', src: 'No source · pointed to contact', at: t - 30 * H },
      ],
    },
    settings: {
      name: 'Abhishek Maurya', role: 'AI/ML Engineer · Forward Deployed Engineer', bio: 'I build AI systems for real businesses and run them in production: voice agents, chat assistants and automation.', location: 'India', photo: null,
      open: true, openLabel: 'Open to work', openTo: 'Full-time roles, FDE projects', replyTime: 'Within a day',
      whatsapp: '+91 [your number]', email: 'hello@abhishekmaurya.dev', linkedin: 'https://www.linkedin.com/in/[handle]', github: 'https://github.com/[handle]',
      resume: { name: 'Abhishek-Maurya-Resume.pdf', size: '182 KB', updated: t - 12 * D }, resumeBtn: true,
      featuredProject: 'p1', featuredVideo: 'v1', showNotes: true,
      skills: [
        { g: 'Languages and data', items: ['Python', 'SQL', 'Pandas', 'NumPy', 'Polars', 'TypeScript'] },
        { g: 'Machine learning', items: ['scikit-learn', 'PyTorch', 'TensorFlow', 'XGBoost', 'Hugging Face', 'Feature engineering', 'Time-series forecasting'] },
        { g: 'Deep learning and NLP', items: ['Transformers', 'Fine-tuning (LoRA)', 'Embeddings', 'Text classification', 'NER', 'Computer vision'] },
        { g: 'LLMs and agents', items: ['OpenAI API', 'Claude API', 'LangChain', 'LangGraph', 'LlamaIndex', 'Tool calling', 'Structured outputs'] },
        { g: 'RAG and search', items: ['pgvector', 'Qdrant', 'Pinecone', 'Hybrid search', 'Re-ranking', 'Chunking strategies'] },
        { g: 'Voice AI', items: ['Speech to text', 'Text to speech', 'Whisper', 'SIP and telephony', 'WebRTC', 'Turn detection'] },
        { g: 'Evals and MLOps', items: ['LLM evals', 'Ragas', 'LangSmith', 'MLflow', 'Weights & Biases', 'A/B testing', 'Monitoring'] },
        { g: 'Backend and cloud', items: ['FastAPI', 'Node.js', 'PostgreSQL', 'Redis', 'Docker', 'AWS', 'GCP', 'GitHub Actions', 'n8n', 'WhatsApp Cloud API'] },
      ],
    },
    security: {
      passkeys: [{ id: 'k1', name: 'Windows Hello · this laptop', kind: 'laptop', added: t - 40 * D, last: t }, { id: 'k2', name: 'iPhone · Face ID', kind: 'phone', added: t - 38 * D, last: t - 3 * D }],
      totp: true,
      signins: [{ dev: 'Chrome on Windows', where: 'India', at: t, current: true }, { dev: 'Safari on iPhone', where: 'India', at: t - 3 * D }, { dev: 'Chrome on Windows', where: 'India', at: t - 6 * D }, { dev: 'Unknown browser', where: 'Outside India', at: t - 9 * D, blocked: true }],
    },
    activity: [
      { text: 'Edited project "Outbound voice agent"', at: t - 2 * H },
      { text: 'Saved draft "Choosing a vector database for a small team"', at: t - 5 * H },
      { text: 'Scheduled "Evals that run on every pull request"', at: t - 20 * H },
      { text: 'Uploaded video "Lead wizard screen recording"', at: t - 9 * D },
      { text: 'Replaced the resume PDF', at: t - 12 * D },
    ],
  };
}

// ---------- Store ----------
let S = load();
function load() {
  try {
    const s = JSON.parse(localStorage.getItem(KEY));
    if (s && s.v === 1) { s.videos.forEach((v) => { if (v.status !== 'ready') { v.status = 'ready'; v.progress = 100; } }); return s; }
  } catch (e) { /* fall through */ }
  const s = seed();
  [...s.projects, ...s.writing].forEach((x) => { if (x.status === 'published') s.assistant.indexed[x.id] = now(); });
  return s;
}
let saveT;
function save() {
  try { localStorage.setItem(KEY, JSON.stringify(S)); }
  catch (e) { toast('Browser storage is full. Remove a large image and try again.'); }
}
function saveSoon(cb) { setSave('saving'); clearTimeout(saveT); saveT = setTimeout(() => { save(); setSave('saved'); if (cb) cb(); }, 500); }
function setSave(state) {
  const el = $('#savest'); if (!el) return;
  el.innerHTML = state === 'saving' ? 'Saving…' : state === 'saved' ? '<i></i>Saved · just now' : '';
}
function log(text) { S.activity.unshift({ text, at: now() }); S.activity = S.activity.slice(0, 40); }
const find = (coll, id) => S[coll].find((x) => x.id === id);
const allContent = () => [...S.projects.map((x) => ({ ...x, coll: 'projects' })), ...S.writing.map((x) => ({ ...x, coll: 'writing' }))];
const titleOf = (id) => { const x = find('projects', id) || find('writing', id); return x ? (x.title || 'Untitled') : null; };

// ---------- UI state ----------
const ui = {
  q: { projects: '', writing: '', videos: '', messages: '' },
  f: { projects: 'all', writing: 'all', wtype: 'all', videos: 'all', messages: 'inbox' },
  sort: { projects: 'updated', writing: 'updated' },
  sel: new Set(), selColl: null,
  set: null, setDirty: false,
  editing: null, last: '',
  blobs: {},
};

// ---------- Toast, modal, menu, drawer ----------
let toastEl, toastT;
function toast(text, action) {
  if (toastEl) toastEl.remove();
  clearTimeout(toastT);
  toastEl = document.createElement('div');
  toastEl.className = 'toast-s'; toastEl.setAttribute('role', 'status');
  toastEl.innerHTML = `${ic('check')}<span>${esc(text)}</span>${action ? `<button type="button">${esc(action.label)}</button>` : ''}`;
  if (action) toastEl.querySelector('button').addEventListener('click', () => { toastEl.remove(); action.fn(); });
  document.body.appendChild(toastEl);
  const el = toastEl;
  toastT = setTimeout(() => el.remove(), action ? 6000 : 2800);
}
function closeLayer() { layer.innerHTML = ''; document.body.style.overflow = ''; }
function modal(html, cls = '') {
  layer.innerHTML = `<div class="modal-bg" data-close><div class="modal ${cls}" role="dialog" aria-modal="true">${html}</div></div>`;
  const f = $('.modal [autofocus]', layer) || $('.modal button.b.go, .modal button.b.solid-danger', layer) || $('.modal button', layer);
  if (f) f.focus();
}
function confirmBox({ title, text, ok = 'Delete', danger = true }, fn) {
  modal(`<h2>${esc(title)}</h2><p>${text}</p><div class="acts"><button type="button" class="b" data-close>Cancel</button><button type="button" class="b ${danger ? 'solid-danger' : 'go'}" id="cf-ok">${esc(ok)}</button></div>`);
  $('#cf-ok').addEventListener('click', () => { closeLayer(); fn(); });
}
let menuEl, menuBtn;
function closeMenu() { if (menuEl) { menuEl.remove(); menuEl = null; } if (menuBtn) { menuBtn.setAttribute('aria-expanded', 'false'); menuBtn = null; } }
function openMenu(btn, items) {
  const same = menuBtn === btn; closeMenu(); if (same) return;
  menuBtn = btn; btn.setAttribute('aria-expanded', 'true');
  menuEl = document.createElement('div');
  menuEl.className = 'menu fl'; menuEl.setAttribute('role', 'menu');
  menuEl.style.position = 'fixed';
  menuEl.innerHTML = items.map((it) => it === 'sep' ? '<div class="sep"></div>'
    : it.href ? `<a role="menuitem" href="${it.href}" ${it.blank ? 'target="_blank" rel="noopener"' : ''}>${ic(it.icon)}${esc(it.label)}</a>`
    : `<button type="button" role="menuitem" class="${it.danger ? 'dz' : ''}" data-act="${it.act}" ${Object.entries(it.data || {}).map(([k, v]) => `data-${k}="${esc(v)}"`).join(' ')}>${ic(it.icon)}${esc(it.label)}</button>`).join('');
  document.body.appendChild(menuEl);
  const r = btn.getBoundingClientRect(), mh = menuEl.offsetHeight, mw = menuEl.offsetWidth;
  const top = r.bottom + 4 + mh > innerHeight ? Math.max(8, r.top - 4 - mh) : r.bottom + 4;
  menuEl.style.top = top + 'px';
  menuEl.style.left = Math.max(8, Math.min(innerWidth - mw - 8, r.right - mw)) + 'px';
  const first = $('button, a', menuEl); if (first) first.focus();
}
addEventListener('resize', closeMenu);
addEventListener('scroll', closeMenu, true);

// ---------- Routing ----------
// Only known sections and plain ids are accepted from the address bar.
const SECTIONS = ['signin', 'dashboard', 'projects', 'writing', 'videos', 'messages', 'assistant', 'settings', 'security'];
const route = () => {
  const [sec, id] = (location.hash.replace(/^#\/?/, '') || 'dashboard').split('/');
  return { sec: SECTIONS.includes(sec) ? sec : 'dashboard', id: /^[\w-]+$/.test(id || '') ? id : null };
};
const go = (h) => { if (location.hash === '#/' + h) render(); else location.hash = '#/' + h; };
const authed = () => { try { return sessionStorage.getItem(AUTH) === '1'; } catch (e) { return true; } };
function setAuth(on) { try { on ? sessionStorage.setItem(AUTH, '1') : sessionStorage.removeItem(AUTH); } catch (e) { /* ignore */ } }
if (new URLSearchParams(location.search).has('skip')) setAuth(true);

function cleanupEditing(next) {
  const e = ui.editing; if (!e) return;
  if (next.sec === e.coll && next.id === e.id) return;
  const it = find(e.coll, e.id);
  if (it && it.isNew && !it.title.trim() && !strip(it.body).trim() && !it.summary.trim()) {
    S[e.coll] = S[e.coll].filter((x) => x.id !== it.id); save();
  }
  ui.editing = null;
}

function render() {
  closeMenu();
  const scrim = $('.sx-scrim'); if (scrim) scrim.remove();
  const r = route();
  cleanupEditing(r);
  if (!authed()) { closeLayer(); return renderSignin(); }
  if (r.sec === 'signin') return go('dashboard');
  if (ui.last.split('/')[0] === 'settings' && r.sec !== 'settings' && ui.setDirty) {
    toast('Your settings changes are not saved yet.', { label: 'Go back', fn: () => go('settings') });
  }
  if (r.sec !== 'settings') { ui.set = null; ui.setDirty = false; }
  if (!['projects', 'writing'].includes(r.sec) || r.sec !== ui.selColl) { ui.sel.clear(); ui.selColl = r.sec; }
  const V = { dashboard: viewDashboard, projects: viewList, writing: viewList, videos: viewVideos, messages: viewMessages, assistant: viewAssistant, settings: viewSettings, security: viewSecurity };
  const sec = V[r.sec] ? r.sec : 'dashboard';
  let inner;
  if ((sec === 'projects' || sec === 'writing') && r.id) {
    const it = find(sec, r.id);
    if (!it) { toast('That item no longer exists.'); return go(sec); }
    ui.editing = { coll: sec, id: r.id };
    inner = viewEditor(sec, it);
  } else inner = V[sec](sec, r);
  const key = r.sec + '/' + (r.id || '');
  const changedPage = key.split('/')[0] !== ui.last.split('/')[0] || (r.id && key !== ui.last);
  app.innerHTML = shell(sec, inner);
  if (!(sec === 'videos' && r.id)) closeLayer();
  after(sec, r);
  if (changedPage) scrollTo(0, 0);
  ui.last = key;
  document.title = `${({ dashboard: 'Dashboard', projects: 'Projects', writing: 'Writing', videos: 'Videos', messages: 'Messages', assistant: 'AI assistant', settings: 'Settings', security: 'Security' })[sec]} · Studio (mock-up)`;
}
addEventListener('hashchange', render);

function after(sec, r) {
  if ((sec === 'projects' || sec === 'writing') && !r.id) fillList(sec);
  if ((sec === 'projects' || sec === 'writing') && r.id) mountEditor(sec, find(sec, r.id));
  if (sec === 'videos') { fillVideos(); if (r.id) openVideo(r.id); }
  if (sec === 'messages') { const tb = $('.th-b'); if (tb) tb.scrollTop = tb.scrollHeight; }
  if (sec === 'settings' && ui.setDirty) showSavebar();
}

// ---------- Shell ----------
function shell(sec, inner) {
  const unread = S.messages.filter((m) => m.unread && !m.archived).length;
  const dark = document.documentElement.dataset.theme === 'sapphire';
  const nav = (id, label, icon, count, soft) => `<a class="sx-link" href="#/${id}" ${sec === id ? 'aria-current="page"' : ''}>${ic(icon)}<span>${label}</span>${count ? `<span class="sx-count ${soft ? 'soft' : ''}">${count}</span>` : ''}</a>`;
  return `<div class="sx">
  <aside class="sx-side" id="side" aria-label="Studio menu">
    <a class="sx-brand" href="#/dashboard"><span class="sx-mark">AM</span><span><b>Studio</b><small>abhishekmaurya.dev</small></span></a>
    ${nav('dashboard', 'Dashboard', 'dash')}
    <div class="sx-group">Content</div>
    ${nav('projects', 'Projects', 'proj', S.projects.length, 1)}
    ${nav('writing', 'Writing', 'pen', S.writing.length, 1)}
    ${nav('videos', 'Videos', 'film', S.videos.length, 1)}
    <div class="sx-group">Inbox</div>
    ${nav('messages', 'Messages', 'inbox', unread)}
    <div class="sx-group">Site</div>
    ${nav('assistant', 'AI assistant', 'spark')}
    ${nav('settings', 'Settings', 'gear')}
    ${nav('security', 'Security', 'shield')}
    <div class="sx-foot">
      <a class="sx-link" href="index.html" target="_blank" rel="noopener">${ic('globe')}<span>View the site</span><span style="margin-left:auto;display:inline-flex">${ic('ext')}</span></a>
      <div class="sx-me"><span class="sx-mark">AM</span><div><strong>${esc(S.settings.name)}</strong><span>Owner · signed in with passkey</span></div><button type="button" class="ib" data-act="signout" title="Sign out" aria-label="Sign out">${ic('logout')}</button></div>
    </div>
  </aside>
  <div class="sx-main">
    <header class="sx-top">
      <button type="button" class="ib sx-burger" data-act="burger" aria-label="Open the menu">${ic('menu')}</button>
      <button type="button" class="sx-search" data-act="pal" aria-label="Search or jump to">${ic('search')}<span>Search or jump to…</span><kbd>Ctrl K</kbd></button>
      <div class="sx-top-r">
        <span class="sx-save" id="savest" aria-live="polite"></span>
        <a class="b ghost hide-s" href="index.html" target="_blank" rel="noopener">${ic('ext')}View site</a>
        <button type="button" class="ib" data-act="theme" aria-label="Switch between light and dark">${ic(dark ? 'sun' : 'moon')}</button>
        <button type="button" class="b go" data-act="newmenu" aria-haspopup="menu" aria-expanded="false" aria-label="Create new">${ic('plus')}<span class="hide-s">New</span></button>
      </div>
    </header>
    <main class="sx-view" id="view">${inner}</main>
  </div>
</div>`;
}

// ---------- Dashboard ----------
function spark(pts) {
  const max = Math.max(...pts), min = Math.min(...pts), w = 84, h = 28;
  const d = pts.map((p, i) => `${i ? 'L' : 'M'}${(i / (pts.length - 1) * w).toFixed(1)} ${(h - 2 - (p - min) / Math.max(1, max - min) * (h - 4)).toFixed(1)}`).join(' ');
  return `<svg class="spark" viewBox="0 0 ${w} ${h}" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><path d="${d}"/></svg>`;
}
function statusPill(x) {
  if (x.status === 'published') return `<span class="pill-s st-published">${x.pending ? 'Published · edited' : 'Published'}</span>`;
  if (x.status === 'scheduled') return `<span class="pill-s st-scheduled">Scheduled · ${fmtDate(x.publishAt)}</span>`;
  return '<span class="pill-s st-draft">Draft</span>';
}
function viewDashboard() {
  const h = new Date().getHours();
  const greet = h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening';
  const drafts = allContent().filter((x) => x.status !== 'published');
  const unread = S.messages.filter((m) => m.unread && !m.archived);
  const lastPub = Math.max(0, ...allContent().map((x) => x.published || 0));
  const recent = allContent().sort((a, b) => b.updated - a.updated).slice(0, 6);
  const needs = allContent().filter((x) => x.status === 'published' && (x.pending || !S.assistant.indexed[x.id])).length;
  const first = S.settings.name.split(' ')[0];
  const row = (x) => `<a class="mini-row" href="#/${x.coll}/${x.id}"><span class="t-thumb" style="width:34px;height:34px">${ic(x.coll === 'projects' ? 'proj' : x.type === 'video' ? 'film' : x.type === 'note' ? 'note' : 'pen')}</span><div><strong>${esc(x.title || 'Untitled')}</strong><span class="sub">${x.coll === 'projects' ? 'Project' : TYPES[x.type]} · edited ${ago(x.updated)}</span></div>${statusPill(x)}</a>`;
  return `
  <section class="hello">
    <div><h1>${greet}, ${esc(first)}.</h1><p>${drafts.length} ${drafts.length === 1 ? 'draft' : 'drafts'} to finish · ${unread.length} unread ${unread.length === 1 ? 'message' : 'messages'} · last published ${ago(lastPub)}</p></div>
    <div class="ph-acts"><a class="b" href="index.html" target="_blank" rel="noopener">${ic('ext')}View the site</a><button type="button" class="b go" data-act="new" data-coll="writing" data-type="article">${ic('pen')}Write an article</button></div>
  </section>
  <div class="kpis-s">
    <div class="card-s kpi-s"><span>Visitors this week</span><strong>1,284</strong><em>+12% on last week</em>${spark([4, 6, 5, 8, 7, 9, 12])}</div>
    <div class="card-s kpi-s"><span>Demo video plays</span><strong>342</strong><em>+8% on last week</em>${spark([3, 4, 6, 5, 6, 8, 9])}</div>
    <div class="card-s kpi-s"><span>Questions to the assistant</span><strong>${96 + S.assistant.questions.length - 5}</strong><em>${S.assistant.lastRun.pass}/${S.assistant.lastRun.total} on the last test run</em>${spark([5, 3, 6, 7, 5, 8, 7])}</div>
    <div class="card-s kpi-s"><span>Unread messages</span><strong>${unread.length}</strong><em style="color:var(--muted)">${S.messages.filter((m) => m.lead && !m.archived).length} marked as leads</em></div>
  </div>
  <div class="quick">
    <button type="button" data-act="new" data-coll="projects"><i>${ic('proj')}</i><span>New project<small>Case study with a demo</small></span></button>
    <button type="button" data-act="new" data-coll="writing" data-type="article"><i>${ic('pen')}</i><span>New article<small>Long read with headings</small></span></button>
    <button type="button" data-act="new" data-coll="writing" data-type="note"><i>${ic('note')}</i><span>New note<small>Short write-up</small></span></button>
    <button type="button" data-act="upload"><i>${ic('upload')}</i><span>Upload video<small>MP4 or MOV, up to 2 GB</small></span></button>
  </div>
  <div class="grid-2">
    <div class="stk">
      <section class="card-s"><div class="card-h"><h2>Recently edited</h2><a href="#/writing">All content</a></div><div class="mini-list">${recent.map(row).join('')}</div></section>
      <section class="card-s"><div class="card-h"><h2>Drafts and scheduled</h2><span class="t-muted" style="font-size:12px">${drafts.length}</span></div><div class="mini-list">${drafts.length ? drafts.map(row).join('') : `<div class="none-s">${ic('check')}Nothing waiting. Everything is published.</div>`}</div></section>
    </div>
    <div class="stk">
      <section class="card-s"><div class="card-h"><h2>Unread messages</h2><a href="#/messages">Open inbox</a></div><div class="mini-list">${unread.length ? unread.map((m) => `<a class="mini-row" href="#/messages/${m.id}"><span class="av">${esc(m.name.split(' ').map((w) => w[0]).join('').slice(0, 2))}</span><div><strong>${esc(m.name)}</strong><span class="sub">${esc(m.thread[m.thread.length - 1].text)}</span></div><time>${ago(m.at)}</time></a>`).join('') : `<div class="none-s">${ic('inbox')}No unread messages.</div>`}</div></section>
      <section class="card-s"><div class="card-h"><h2>Site status</h2><a href="index.html" target="_blank" rel="noopener">Open site</a></div><div class="health">
        <div><span>Website</span><b class="ok">Live</b></div>
        <div><span>"${esc(S.settings.openLabel)}" in the header</span>${S.settings.open ? '<b class="ok">Shown</b>' : '<b class="t-muted">Hidden</b>'}</div>
        <div><span>AI assistant</span>${S.assistant.on ? '<b class="ok">On</b>' : '<b class="t-muted">Off</b>'}</div>
        <div><span>Assistant knowledge</span>${needs ? `<a href="#/assistant" style="color:#8A5A00;font-weight:500">${needs} to update</a>` : '<b class="ok">Up to date</b>'}</div>
        <div><span>Assistant spend</span><b>₹${S.assistant.spent} of ₹${S.assistant.limit}</b></div>
      </div></section>
      <section class="card-s"><div class="card-h"><h2>Activity</h2><a href="#/security">See all</a></div><div class="act-log">${S.activity.slice(0, 5).map((a) => `<div><p>${esc(a.text)}</p><time>${ago(a.at)}</time></div>`).join('')}</div></section>
    </div>
  </div>
  <p class="mock-note">Visitor numbers are sample data. Everything else on this page comes from what you add in Studio.</p>`;
}

// ---------- Lists (projects and writing) ----------
const COLL = {
  projects: { label: 'project', Label: 'Project', plural: 'Projects', desc: 'Case studies shown on the Projects page. Starred ones are featured on Home.', url: 'case-study.html', base: 'projects' },
  writing: { label: 'post', Label: 'Title', plural: 'Writing', desc: 'Articles, notes and video posts for the Writing page.', url: 'article.html', base: 'writing' },
};
function filtered(coll) {
  let a = S[coll].slice();
  const q = ui.q[coll].trim().toLowerCase();
  if (q) a = a.filter((x) => [x.title, x.summary, x.category, x.topic, ...(x.tools || []), ...(x.tags || [])].join(' ').toLowerCase().includes(q));
  if (ui.f[coll] !== 'all') a = a.filter((x) => x.status === ui.f[coll]);
  if (coll === 'writing' && ui.f.wtype !== 'all') a = a.filter((x) => x.type === ui.f.wtype);
  const s = ui.sort[coll];
  a.sort(s === 'title' ? (x, y) => (x.title || '').localeCompare(y.title || '') : s === 'created' ? (x, y) => (y.published || y.created) - (x.published || x.created) : (x, y) => y.updated - x.updated);
  return a;
}
function viewList(coll) {
  const c = COLL[coll], all = S[coll];
  const n = (k) => k === 'all' ? all.length : all.filter((x) => x.status === k).length;
  const segs = ['all', 'published', 'draft', 'scheduled'].filter((k) => k !== 'scheduled' || n(k));
  const L = { all: 'All', published: 'Published', draft: 'Drafts', scheduled: 'Scheduled' };
  return `
  <div class="pgh"><div><h1>${c.plural}</h1><p>${c.desc}</p></div>
    <div class="ph-acts">${coll === 'writing' ? `<button type="button" class="b" data-act="new" data-coll="writing" data-type="note">${ic('note')}New note</button><button type="button" class="b go" data-act="new" data-coll="writing" data-type="article">${ic('plus')}New article</button>` : `<button type="button" class="b go" data-act="new" data-coll="projects">${ic('plus')}New project</button>`}</div></div>
  <div class="tbar">
    <label class="field-s">${ic('search')}<input type="search" data-q="${coll}" value="${esc(ui.q[coll])}" placeholder="Search ${c.plural.toLowerCase()}" aria-label="Search ${c.plural.toLowerCase()}"></label>
    <div class="sg" role="group" aria-label="Filter by status">${segs.map((k) => `<button type="button" data-act="filt" data-coll="${coll}" data-v="${k}" aria-pressed="${ui.f[coll] === k}">${L[k]} <b>${n(k)}</b></button>`).join('')}</div>
    ${coll === 'writing' ? `<select class="sel" data-wtype aria-label="Filter by type"><option value="all">All types</option>${Object.entries(TYPES).map(([k, v]) => `<option value="${k}" ${ui.f.wtype === k ? 'selected' : ''}>${v}s</option>`).join('')}</select>` : ''}
    <select class="sel" data-sort="${coll}" aria-label="Sort"><option value="updated" ${ui.sort[coll] === 'updated' ? 'selected' : ''}>Last edited</option><option value="created" ${ui.sort[coll] === 'created' ? 'selected' : ''}>Newest first</option><option value="title" ${ui.sort[coll] === 'title' ? 'selected' : ''}>Title A–Z</option></select>
  </div>
  <div id="bulk"></div>
  <div class="card-s">
    <table class="tbl">
      <thead><tr><th class="cb"><input type="checkbox" class="chk" data-act="selall" data-coll="${coll}" aria-label="Select all"></th><th>${c.Label}</th><th>${coll === 'projects' ? 'Category' : 'Type'}</th><th>${coll === 'projects' ? 'Video' : 'Topic'}</th><th>Status</th><th>Updated</th><th class="acts-c"><span class="sr">Actions</span></th></tr></thead>
      <tbody id="tb"></tbody>
    </table>
    <div class="tfoot" id="tf"></div>
  </div>`;
}
function rowHTML(coll, x) {
  const icon = coll === 'projects' ? 'proj' : x.type === 'video' ? 'film' : x.type === 'note' ? 'note' : 'pen';
  const thumb = x.cover ? `<img src="${x.cover}" alt="">` : ic(icon);
  const v = x.video && S.videos.find((y) => y.id === x.video);
  return `<tr data-id="${x.id}">
    <td class="cb"><input type="checkbox" class="chk" data-act="sel" data-id="${x.id}" aria-label="Select ${esc(x.title || 'Untitled')}" ${ui.sel.has(x.id) ? 'checked' : ''}></td>
    <td class="c-main"><div class="t-main"><span class="t-thumb">${thumb}</span><div style="min-width:0"><a href="#/${coll}/${x.id}">${esc(x.title || 'Untitled')}${x.featured ? ` <span class="star" title="Featured on Home">${ic('star')}</span>` : ''}</a><small>${esc(x.summary || 'No summary yet')}</small></div></div></td>
    <td class="c-x hide-m"><span class="tag-s">${esc(coll === 'projects' ? x.category : TYPES[x.type])}</span></td>
    <td class="c-x hide-m t-muted">${coll === 'projects' ? (v ? `${ic('film').replace('<svg', '<svg style="width:13px;height:13px;vertical-align:-2px"')} ${fmtDur(v.duration)}` : '—') : esc(x.topic)}</td>
    <td class="c-meta">${statusPill(x)}</td>
    <td class="c-x t-muted">${ago(x.updated)}</td>
    <td class="acts-c"><div class="row-acts"><a class="ib" href="#/${coll}/${x.id}" title="Edit" aria-label="Edit ${esc(x.title || 'Untitled')}">${ic('pen')}</a><button type="button" class="ib" data-act="rowmenu" data-coll="${coll}" data-id="${x.id}" aria-label="More actions" aria-haspopup="menu" aria-expanded="false">${ic('more')}</button></div></td>
  </tr>`;
}
function fillList(coll) {
  const tb = $('#tb'); if (!tb || !['projects', 'writing'].includes(coll)) return;
  const a = filtered(coll);
  tb.innerHTML = a.length ? a.map((x) => rowHTML(coll, x)).join('')
    : `<tr><td colspan="7"><div class="none-s">${ic('search')}${S[coll].length ? 'Nothing matches this search or filter.' : `No ${COLL[coll].plural.toLowerCase()} yet.`}<div style="margin-top:10px"><button type="button" class="b sm" data-act="clearq" data-coll="${coll}">Clear filters</button></div></div></td></tr>`;
  $('#tf').innerHTML = `<span>Showing ${a.length} of ${S[coll].length}</span><span>Changes save automatically</span>`;
  const all = $('[data-act="selall"]');
  const vis = a.map((x) => x.id);
  if (all) { all.checked = vis.length > 0 && vis.every((id) => ui.sel.has(id)); all.indeterminate = !all.checked && vis.some((id) => ui.sel.has(id)); }
  const bulk = $('#bulk');
  bulk.innerHTML = ui.sel.size ? `<div class="bulk"><span>${ui.sel.size} selected</span><button type="button" class="b sm" data-act="bulkpub" data-coll="${coll}">Publish</button><button type="button" class="b sm" data-act="bulkdraft" data-coll="${coll}">Move to draft</button><button type="button" class="b sm danger" data-act="bulkdel" data-coll="${coll}">Delete</button><button type="button" class="ib" style="color:inherit" data-act="selnone" data-coll="${coll}" aria-label="Clear selection">${ic('x')}</button></div>` : '';
}

// ---------- Content actions ----------
function newItem(coll, type) {
  const id = uid(coll === 'projects' ? 'p' : 'w');
  const base = { id, orig: null, title: '', slug: '', slugLocked: false, summary: '', body: '', status: 'draft', created: now(), updated: now(), published: null, isNew: true, cover: null, video: null, seoTitle: '', seoDesc: '' };
  if (coll === 'projects') Object.assign(base, { category: 'Voice', year: String(new Date().getFullYear()), tools: [], metrics: { latency: '', accuracy: '', cost: '' }, featured: false, hideNames: true });
  else Object.assign(base, { type: type || 'article', topic: 'Voice', tags: [], readMin: 1 });
  S[coll].unshift(base); save();
  go(`${coll}/${id}`);
}
function publish(coll, it, opts = {}) {
  it.status = 'published'; it.published = it.published || now(); it.pending = false; it.isNew = false; delete it.publishAt;
  S.assistant.indexed[it.id] = now();
  log(`Published ${coll === 'projects' ? 'project' : TYPES[it.type].toLowerCase()} "${it.title || 'Untitled'}"`);
  save();
  if (!opts.quiet) toast('Published. It is live on the site now.', { label: 'View', fn: () => open(COLL[coll].url, '_blank') });
}
function unpublish(coll, it) {
  it.status = 'draft'; it.pending = false; delete S.assistant.indexed[it.id];
  log(`Moved "${it.title || 'Untitled'}" back to draft`); save();
  toast('Moved to draft. It is hidden from the site.');
}
function duplicate(coll, it) {
  const c = clone(it);
  Object.assign(c, { id: uid(coll === 'projects' ? 'p' : 'w'), orig: null, title: (it.title || 'Untitled') + ' (copy)', status: 'draft', published: null, pending: false, featured: false, created: now(), updated: now(), slugLocked: false, isNew: false });
  c.slug = slugify(c.title);
  S[coll].splice(S[coll].indexOf(it) + 1, 0, c);
  log(`Duplicated "${it.title}"`); save();
  return c;
}
function removeItems(coll, ids) {
  const removed = [];
  ids.forEach((id) => { const i = S[coll].findIndex((x) => x.id === id); if (i > -1) removed.push({ i, it: S[coll][i] }); });
  S[coll] = S[coll].filter((x) => !ids.includes(x.id));
  ids.forEach((id) => { delete S.assistant.indexed[id]; ui.sel.delete(id); });
  const name = removed.length === 1 ? `"${removed[0].it.title || 'Untitled'}"` : `${removed.length} items`;
  log(`Deleted ${name}`); save();
  if (ui.editing && ids.includes(ui.editing.id)) { ui.editing = null; go(coll); } else render();
  toast(`Deleted ${name}.`, { label: 'Undo', fn: () => { removed.sort((a, b) => a.i - b.i).forEach(({ i, it }) => S[coll].splice(i, 0, it)); log(`Restored ${name}`); save(); render(); toast('Restored.'); } });
}
function askDelete(coll, ids) {
  const items = ids.map((id) => find(coll, id)).filter(Boolean);
  const one = items.length === 1;
  const pub = items.some((x) => x.status === 'published');
  confirmBox({ title: one ? `Delete "${items[0].title || 'Untitled'}"?` : `Delete ${items.length} items?`, text: `${pub ? 'It will be removed from the site and from the AI assistant. ' : ''}You can undo this for a few seconds after.` }, () => removeItems(coll, ids));
}
function preview(coll, it) {
  const v = it.video && S.videos.find((x) => x.id === it.video);
  const meta = coll === 'projects' ? `${it.category} · ${it.year}` : `${TYPES[it.type]} · ${it.topic} · ${readTime(it)} min read`;
  modal(`<div class="prev-h"><span class="pill-s ${it.status === 'published' ? 'st-published' : 'st-draft'}">${it.status === 'published' ? 'Live' : 'Preview'}</span><span class="url">abhishekmaurya.dev/${COLL[coll].base}/${esc(it.slug || 'untitled')}</span><button type="button" class="ib" data-close aria-label="Close preview">${ic('x')}</button></div>
  <div class="prev-b"><span class="pv-eyebrow">${esc(meta)}</span><h1>${esc(it.title || 'Untitled')}</h1>${it.summary ? `<p class="pv-lede">${esc(it.summary)}</p>` : ''}
  ${it.cover ? `<img src="${it.cover}" alt="" style="width:100%;border-radius:12px;margin-bottom:20px">` : ''}
  ${v ? `<div class="rt" style="min-height:0"><div class="vid-embed"><i>${ic('play')}</i><div><strong>${esc(v.title)}</strong><br><small>Demo video · ${fmtDur(v.duration)}${v.chapters.length ? ` · ${v.chapters.length} chapters` : ''}</small></div></div></div>` : ''}
  <div class="rt">${it.body || '<p style="color:var(--muted)">Nothing written yet.</p>'}</div>
  ${coll === 'projects' && (it.metrics.latency || it.metrics.accuracy) ? `<div class="kpis-s" style="margin-top:20px;grid-template-columns:repeat(3,1fr)">${['latency', 'accuracy', 'cost'].filter((k) => it.metrics[k]).map((k) => `<div class="card-s kpi-s"><span>${k[0].toUpperCase() + k.slice(1)}</span><strong>${esc(it.metrics[k])}</strong></div>`).join('')}</div>` : ''}
  </div>`, 'wide');
}
const readTime = (it) => Math.max(1, Math.round(words(it.body) / 220));

// ---------- Editor ----------
function viewEditor(coll, it) {
  const c = COLL[coll];
  const live = it.status === 'published';
  return `
  <div class="ed-top">
    <nav class="crumb" aria-label="Breadcrumb"><a href="#/${coll}">${ic('back').replace('<svg', '<svg style="width:14px;height:14px"')} ${c.plural}</a><span>/</span><span>${it.isNew ? 'New ' + (coll === 'projects' ? 'project' : TYPES[it.type].toLowerCase()) : 'Edit'}</span></nav>
    <span id="ed-pill">${statusPill(it)}</span>
    <button type="button" class="b" data-act="preview">${ic('eye')}<span class="lbl">Preview</span></button>
    ${live ? '' : `<button type="button" class="b" data-act="savedraft">Save draft</button>`}
    <button type="button" class="b go" data-act="publish" id="ed-go">${live ? (it.pending ? 'Update site' : 'Published') : it.status === 'scheduled' ? 'Publish now' : 'Publish'}</button>
    <button type="button" class="ib line" data-act="edmenu" aria-label="More actions" aria-haspopup="menu" aria-expanded="false">${ic('more')}</button>
  </div>
  <div class="ed">
    <section class="card-s ed-main">
      <textarea class="ed-title" data-f="title" rows="1" placeholder="${coll === 'projects' ? 'Project name' : 'Title'}" aria-label="Title">${esc(it.title)}</textarea>
      <div class="ed-slug">abhishekmaurya.dev/${c.base}/<input data-f="slug" value="${esc(it.slug)}" aria-label="Web address" size="${Math.max(8, (it.slug || '').length + 1)}"></div>
      <textarea class="ed-sum" data-f="summary" rows="1" placeholder="One-line summary shown on cards and in search" aria-label="Summary">${esc(it.summary)}</textarea>
      <div class="rt-bar" role="toolbar" aria-label="Text formatting">
        <button type="button" class="ib" data-cmd="h2" title="Heading" aria-label="Heading"><b style="font-size:12px">H2</b></button>
        <button type="button" class="ib" data-cmd="h3" title="Sub-heading" aria-label="Sub-heading"><b style="font-size:12px">H3</b></button>
        <button type="button" class="ib" data-cmd="p" title="Paragraph" aria-label="Paragraph"><b style="font-size:13px">¶</b></button>
        <span class="vsep"></span>
        <button type="button" class="ib" data-cmd="bold" title="Bold (Ctrl B)" aria-label="Bold">${ic('bold')}</button>
        <button type="button" class="ib" data-cmd="italic" title="Italic (Ctrl I)" aria-label="Italic">${ic('italic')}</button>
        <button type="button" class="ib" data-cmd="link" title="Link" aria-label="Link">${ic('link')}</button>
        <span class="vsep"></span>
        <button type="button" class="ib" data-cmd="ul" title="Bullet list" aria-label="Bullet list">${ic('ul')}</button>
        <button type="button" class="ib" data-cmd="ol" title="Numbered list" aria-label="Numbered list">${ic('ol')}</button>
        <button type="button" class="ib" data-cmd="quote" title="Quote" aria-label="Quote">${ic('quote')}</button>
        <button type="button" class="ib" data-cmd="code" title="Code block" aria-label="Code block">${ic('code')}</button>
        <span class="vsep"></span>
        <button type="button" class="ib" data-cmd="image" title="Image" aria-label="Insert image">${ic('image')}</button>
        <button type="button" class="ib" data-cmd="video" title="Video" aria-label="Insert video">${ic('film')}</button>
        <span class="vsep"></span>
        <button type="button" class="ib" data-cmd="undo" title="Undo (Ctrl Z)" aria-label="Undo">${ic('undo')}</button>
        <button type="button" class="ib" data-cmd="redo" title="Redo" aria-label="Redo">${ic('redo')}</button>
        <span class="rt-link" id="rt-link" hidden><input type="url" placeholder="Paste a link and press Enter" aria-label="Link address"></span>
        <span class="rt-words" id="rt-words"></span>
      </div>
      <div class="rt" id="rt" contenteditable="true" role="textbox" aria-multiline="true" aria-label="Body" data-ph="${coll === 'projects' ? 'Write the case study: the problem, what you built, and the result…' : 'Start writing…'}"></div>
    </section>
    <aside class="ed-side" id="ed-side">${sideHTML(coll, it)}</aside>
  </div>`;
}
function sideHTML(coll, it) {
  const v = it.video && S.videos.find((x) => x.id === it.video);
  const chips = (f, list, ph) => `<div class="chips-in">${list.map((t, i) => `<span class="chip-x">${esc(t)}<button type="button" data-act="chipx" data-f="${f}" data-i="${i}" aria-label="Remove ${esc(t)}">${ic('x')}</button></span>`).join('')}<input data-chips="${f}" placeholder="${ph}" aria-label="${ph}"></div>`;
  const seoT = it.seoTitle || it.title || 'Untitled';
  const seoD = it.seoDesc || it.summary || 'Add a summary so search engines show a good description.';
  return `
  <section class="card-s"><div class="card-h"><h3>Publishing</h3>${it.published ? `<span class="t-muted" style="font-size:11.5px">First live ${fmtDate(it.published)}</span>` : ''}</div><div class="card-b">
    <label class="fl">Status<select class="inp sel" data-f="status"><option value="draft" ${it.status === 'draft' ? 'selected' : ''}>Draft · only you can see it</option><option value="published" ${it.status === 'published' ? 'selected' : ''}>Published · live on the site</option><option value="scheduled" ${it.status === 'scheduled' ? 'selected' : ''}>Scheduled · goes live later</option></select></label>
    ${it.status === 'scheduled' ? `<label class="fl">Goes live on<input class="inp" type="datetime-local" data-f="publishAt" value="${toLocalInput(it.publishAt || now() + D)}"></label>` : ''}
    ${coll === 'writing' ? `<label class="fl">Type<select class="inp sel" data-f="type">${Object.entries(TYPES).map(([k, l]) => `<option value="${k}" ${it.type === k ? 'selected' : ''}>${l}</option>`).join('')}</select></label>` : ''}
    <div class="fl-row"><span>Last saved<small>${ago(it.updated)}</small></span><span style="text-align:right">${coll === 'writing' ? `Read time<small>${readTime(it)} min</small>` : `Words<small>${words(it.body)}</small>`}</span></div>
  </div></section>
  <section class="card-s"><div class="card-h"><h3>Details</h3></div><div class="card-b">
    ${coll === 'projects' ? `
      <div class="metric-g"><label class="fl">Category<select class="inp sel" data-f="category">${CATS.map((x) => `<option ${it.category === x ? 'selected' : ''}>${x}</option>`).join('')}</select></label><label class="fl">Year<input class="inp" data-f="year" value="${esc(it.year)}" inputmode="numeric" maxlength="4"></label></div>
      <div class="fl">Tools used${chips('tools', it.tools, 'Add a tool, press Enter')}</div>
      <div class="fl">Results<span class="hint">Shown as numbers on the case study.</span><div class="metric-g">
        <input class="inp" data-f="metrics.latency" value="${esc(it.metrics.latency)}" placeholder="Latency, e.g. 620 ms" aria-label="Latency">
        <input class="inp" data-f="metrics.accuracy" value="${esc(it.metrics.accuracy)}" placeholder="Accuracy, e.g. 94%" aria-label="Accuracy">
        <input class="inp" data-f="metrics.cost" value="${esc(it.metrics.cost)}" placeholder="Cost, e.g. ₹2 per call" aria-label="Cost" style="grid-column:1/-1">
      </div></div>
      <div class="fl-row"><span>Feature on Home<small>Shown in "Selected projects"</small></span><button type="button" class="tog" role="switch" aria-checked="${!!it.featured}" data-act="tgl" data-f="featured" aria-label="Feature on Home"></button></div>
      <div class="fl-row"><span>Hide customer names<small>Blurs names in the demo video</small></span><button type="button" class="tog" role="switch" aria-checked="${!!it.hideNames}" data-act="tgl" data-f="hideNames" aria-label="Hide customer names"></button></div>
    ` : `
      <label class="fl">Topic<select class="inp sel" data-f="topic">${TOPICS.map((x) => `<option ${it.topic === x ? 'selected' : ''}>${x}</option>`).join('')}</select></label>
      <div class="fl">Tags${chips('tags', it.tags, 'Add a tag, press Enter')}</div>
    `}
  </div></section>
  <section class="card-s"><div class="card-h"><h3>Media</h3></div><div class="card-b">
    <div class="fl">Cover image
      ${it.cover ? `<div class="cover-prev"><img src="${it.cover}" alt="Cover image"><button type="button" class="ib" data-act="coverx" aria-label="Remove cover">${ic('x')}</button></div>` : `<div class="drop-s" data-act="cover" data-drop="cover" role="button" tabindex="0">${ic('image')}<strong>Add a cover image</strong>JPG or PNG, 1600 × 900 works best</div>`}
    </div>
    <div class="fl">${coll === 'projects' ? 'Demo video' : 'Video'}
      ${v ? `<div class="picked-v"><span class="t-thumb">${ic('play')}</span><div><strong>${esc(v.title)}</strong><span>${fmtDur(v.duration)} · ${v.chapters.length} chapters</span></div><button type="button" class="ib" data-act="videox" aria-label="Remove video">${ic('x')}</button></div>` : ''}
      <select class="inp sel" data-f="video" aria-label="Choose a video"><option value="">${v ? 'Change video…' : 'Choose from your videos…'}</option>${S.videos.filter((x) => x.status === 'ready').map((x) => `<option value="${x.id}" ${it.video === x.id ? 'selected' : ''}>${esc(x.title)} · ${fmtDur(x.duration)}</option>`).join('')}</select>
      <span class="hint">Need a new one? <a href="#/videos" style="color:var(--accent)">Upload in Videos</a></span>
    </div>
  </div></section>
  <section class="card-s"><div class="card-h"><h3>Search and sharing</h3></div><div class="card-b">
    <label class="fl">Search title<input class="inp" data-f="seoTitle" value="${esc(it.seoTitle)}" placeholder="${esc(it.title || 'Uses the title')}"><span class="cnt ${seoT.length > 60 ? 'over' : ''}" data-count="seoTitle">${seoT.length} / 60</span></label>
    <label class="fl">Search description<textarea class="inp" rows="3" data-f="seoDesc" placeholder="${esc(it.summary || 'Uses the summary')}">${esc(it.seoDesc)}</textarea><span class="cnt ${seoD.length > 160 ? 'over' : ''}" data-count="seoDesc">${seoD.length} / 160</span></label>
    <div class="serp" id="serp"><small>abhishekmaurya.dev › ${COLL[coll].base} › ${esc(it.slug || 'untitled')}</small><b>${esc(seoT)} · Abhishek Maurya</b><span>${esc(seoD.slice(0, 160))}</span></div>
  </div></section>
  <div class="ed-danger"><span class="t-muted" style="font-size:12px">Created ${fmtDate(it.created)}</span><button type="button" class="b sm danger" data-act="edDelete">${ic('trash')}Delete ${coll === 'projects' ? 'project' : TYPES[it.type].toLowerCase()}</button></div>`;
}
const autosize = (el) => { el.style.height = 'auto'; el.style.height = el.scrollHeight + 'px'; };
let rtRange = null;
function mountEditor(coll, it) {
  const rt = $('#rt');
  rt.innerHTML = it.body || '';
  $$('.ed-title, .ed-sum').forEach(autosize);
  updateWords(it); updatePrimary(it);
  if (it.isNew && !it.title) $('.ed-title').focus();
  rt.addEventListener('input', () => { it.body = rt.innerHTML; touched(coll, it); updateWords(it); });
  rt.addEventListener('keyup', saveRange); rt.addEventListener('mouseup', saveRange);
  rt.addEventListener('paste', (e) => { e.preventDefault(); const t = (e.clipboardData || window.clipboardData).getData('text/plain'); document.execCommand('insertText', false, t); });
  document.addEventListener('selectionchange', markToolbar);
  $('.rt-bar').addEventListener('mousedown', (e) => { if (e.target.closest('[data-cmd]')) e.preventDefault(); });
  const li = $('#rt-link input');
  li.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') { e.preventDefault(); let url = li.value.trim(); $('#rt-link').hidden = true; if (!url) return; if (!/^(https?:|mailto:|\/|#)/i.test(url)) url = 'https://' + url; restoreRange(); document.execCommand('createLink', false, url); $$('#rt a').forEach((a) => { a.target = '_blank'; a.rel = 'noopener'; }); it.body = rt.innerHTML; touched(coll, it); }
    if (e.key === 'Escape') { $('#rt-link').hidden = true; restoreRange(); }
  });
}
function saveRange() { const s = getSelection(); if (s.rangeCount && $('#rt') && $('#rt').contains(s.anchorNode)) rtRange = s.getRangeAt(0).cloneRange(); }
function restoreRange() { const rt = $('#rt'); if (!rt) return; rt.focus(); if (rtRange) { const s = getSelection(); s.removeAllRanges(); s.addRange(rtRange); } }
function markToolbar() {
  const rt = $('#rt'); if (!rt) { document.removeEventListener('selectionchange', markToolbar); return; }
  const s = getSelection(); if (!s.rangeCount || !rt.contains(s.anchorNode)) return;
  let block = ''; try { block = document.queryCommandValue('formatBlock').toLowerCase(); } catch (e) { /* ignore */ }
  const on = { bold: document.queryCommandState('bold'), italic: document.queryCommandState('italic'), ul: document.queryCommandState('insertUnorderedList'), ol: document.queryCommandState('insertOrderedList'), h2: block === 'h2', h3: block === 'h3', quote: block === 'blockquote', code: block === 'pre' };
  $$('.rt-bar [data-cmd]').forEach((b) => b.classList.toggle('on', !!on[b.dataset.cmd]));
}
function updateWords(it) { const el = $('#rt-words'); if (el) { const w = words(it.body); el.textContent = `${w} ${w === 1 ? 'word' : 'words'} · ${readTime(it)} min read`; } }
function touched(coll, it) {
  it.updated = now(); it.isNew = false;
  if (it.status === 'published') it.pending = true;
  saveSoon(() => { const p = $('#ed-pill'); if (p) p.innerHTML = statusPill(it); updatePrimary(it); });
}
function updatePrimary(it) {
  const b = $('#ed-go'); if (!b) return;
  b.textContent = it.status === 'published' ? (it.pending ? 'Update site' : 'Published') : it.status === 'scheduled' ? 'Publish now' : 'Publish';
  b.disabled = it.status === 'published' && !it.pending;
}
function refreshSide(coll, it) { const s = $('#ed-side'); if (s) s.innerHTML = sideHTML(coll, it); const p = $('#ed-pill'); if (p) p.innerHTML = statusPill(it); updatePrimary(it); }
function insertHTML(html) { restoreRange(); document.execCommand('insertHTML', false, html); }
function runCmd(c) {
  const e = ui.editing; if (!e) return; const it = find(e.coll, e.id); const rt = $('#rt');
  if (c === 'link') { saveRange(); const box = $('#rt-link'); box.hidden = !box.hidden; if (!box.hidden) { const inp = $('input', box); inp.value = ''; inp.focus(); } return; }
  if (c === 'image') { saveRange(); pick('img'); return; }
  if (c === 'video') {
    const v = it.video && S.videos.find((x) => x.id === it.video);
    if (!v) { toast('Choose a video under Media first, then insert it here.'); return; }
    insertHTML(`<div class="vid-embed" contenteditable="false"><i>▶</i><div><strong>${esc(v.title)}</strong><br><small>Video · ${fmtDur(v.duration)}</small></div></div><p><br></p>`);
  } else {
    rt.focus(); if (rtRange) restoreRange();
    const map = { h2: ['formatBlock', '<h2>'], h3: ['formatBlock', '<h3>'], p: ['formatBlock', '<p>'], quote: ['formatBlock', '<blockquote>'], code: ['formatBlock', '<pre>'], bold: ['bold'], italic: ['italic'], ul: ['insertUnorderedList'], ol: ['insertOrderedList'], undo: ['undo'], redo: ['redo'] };
    const [cmd, val] = map[c]; document.execCommand(cmd, false, val || null);
  }
  it.body = rt.innerHTML; touched(e.coll, it); updateWords(it); markToolbar(); saveRange();
}

// ---------- Videos ----------
function viewVideos() {
  const used = S.videos.filter((v) => v.usedIn && titleOf(v.usedIn)).length;
  const n = { all: S.videos.length, used, unused: S.videos.length - used };
  return `
  <div class="pgh"><div><h1>Videos</h1><p>Demo videos for projects and video posts. Files go to the video host and stream on the site.</p></div><div class="ph-acts"><button type="button" class="b go" data-act="upload">${ic('upload')}Upload video</button></div></div>
  <div class="drop-s up-drop" data-act="upload" data-drop="video" role="button" tabindex="0">${ic('upload')}<strong>Drop video files here, or click to choose</strong>MP4 or MOV, up to 2 GB each. Captions are made automatically.</div>
  <div class="tbar">
    <label class="field-s">${ic('search')}<input type="search" data-q="videos" value="${esc(ui.q.videos)}" placeholder="Search videos" aria-label="Search videos"></label>
    <div class="sg" role="group" aria-label="Filter videos">${[['all', 'All'], ['used', 'In use'], ['unused', 'Not used']].map(([k, l]) => `<button type="button" data-act="vfilt" data-v="${k}" aria-pressed="${ui.f.videos === k}">${l} <b>${n[k]}</b></button>`).join('')}</div>
  </div>
  <div class="vgrid" id="vgrid"></div>`;
}
function vcard(v) {
  const bars = Array.from({ length: 28 }, (_, i) => `<i style="height:${20 + Math.abs(Math.sin(i * 1.7 + v.id.length)) * 80}%"></i>`).join('');
  const busy = v.status !== 'ready';
  const used = v.usedIn && titleOf(v.usedIn);
  return `<button type="button" class="card-s vcard" data-act="openvideo" data-id="${v.id}" aria-label="Open ${esc(v.title)}">
    <div class="vposter p${v.poster}">${ui.blobs[v.id] && !busy ? `<video src="${ui.blobs[v.id]}" muted preload="metadata"></video>` : `<div class="bars">${bars}</div>`}<span class="pl">${ic('play')}</span>${busy ? '' : `<span class="dur">${fmtDur(v.duration)}</span>`}${busy ? `<span class="vprog"><i id="vp-${v.id}" style="width:${v.progress || 0}%"></i></span>` : ''}</div>
    <div class="vmeta"><strong>${esc(v.title)}</strong><span>${busy ? `<span class="pill-s st-${v.status}" id="vs-${v.id}">${v.status === 'uploading' ? `Uploading ${v.progress || 0}%` : 'Processing'}</span>` : `${fmtSize(v.bytes)} · ${v.captions ? 'Captions' : 'No captions'}`}</span><span>${used ? `Used in: ${esc(used)}` : '<span style="color:#8A5A00">Not used yet</span>'}</span></div>
  </button>`;
}
function fillVideos() {
  const g = $('#vgrid'); if (!g) return;
  const q = ui.q.videos.trim().toLowerCase();
  let a = S.videos.slice().sort((x, y) => y.created - x.created);
  if (q) a = a.filter((v) => (v.title + ' ' + v.file).toLowerCase().includes(q));
  if (ui.f.videos === 'used') a = a.filter((v) => v.usedIn && titleOf(v.usedIn));
  if (ui.f.videos === 'unused') a = a.filter((v) => !(v.usedIn && titleOf(v.usedIn)));
  g.innerHTML = a.length ? a.map(vcard).join('') : `<div class="none-s card-s" style="grid-column:1/-1">${ic('film')}No videos here.</div>`;
}
function addVideos(files) {
  const list = [...files].filter((f) => /^video\//.test(f.type) || /\.(mp4|mov|webm|m4v)$/i.test(f.name));
  if (!list.length) { toast('Please choose a video file (MP4 or MOV).'); return; }
  list.forEach((f) => {
    if (f.size > 2e9) { toast(`${f.name} is larger than 2 GB.`); return; }
    const v = { id: uid('v'), title: f.name.replace(/\.[^.]+$/, '').replace(/[-_]+/g, ' ').replace(/^\w/, (c) => c.toUpperCase()), file: f.name, bytes: f.size, duration: 0, status: 'uploading', progress: 0, poster: Math.floor(Math.random() * 3), captions: false, usedIn: null, created: now(), chapters: [] };
    S.videos.unshift(v);
    const url = URL.createObjectURL(f); ui.blobs[v.id] = url;
    const probe = document.createElement('video'); probe.preload = 'metadata'; probe.src = url;
    probe.onloadedmetadata = () => { v.duration = isFinite(probe.duration) ? probe.duration : 60; };
    probe.onerror = () => { v.duration = 60; };
    let p = 0;
    const tick = setInterval(() => {
      p = Math.min(100, p + 4 + Math.random() * 9); v.progress = Math.round(p);
      const bar = $('#vp-' + v.id), st = $('#vs-' + v.id);
      if (bar) bar.style.width = v.progress + '%';
      if (st) st.textContent = `Uploading ${v.progress}%`;
      if (p >= 100) {
        clearInterval(tick); v.status = 'processing'; if (route().sec === 'videos' && !route().id) fillVideos();
        setTimeout(() => {
          v.status = 'ready'; v.captions = true; if (!v.duration) v.duration = 60;
          log(`Uploaded video "${v.title}"`); save();
          if (route().sec === 'videos' && !route().id) fillVideos();
          toast(`"${v.title}" is ready. Captions were made automatically.`, { label: 'Open', fn: () => go('videos/' + v.id) });
        }, 1400);
      }
    }, 220);
  });
  save();
  if (route().sec !== 'videos') go('videos'); else fillVideos();
}
function openVideo(id) {
  const v = S.videos.find((x) => x.id === id); if (!v) { go('videos'); return; }
  const opts = allContent().map((x) => `<option value="${x.id}" ${v.usedIn === x.id ? 'selected' : ''}>${x.coll === 'projects' ? 'Project' : TYPES[x.type]} · ${esc(x.title || 'Untitled')}</option>`).join('');
  layer.innerHTML = `<div class="drawer-bg" data-act="closevideo"></div>
  <aside class="drawer" role="dialog" aria-modal="true" aria-label="Video details">
    <div class="drawer-h"><h2>Video details</h2><button type="button" class="ib" data-act="closevideo" aria-label="Close">${ic('x')}</button></div>
    <div class="drawer-b">
      <div class="vposter p${v.poster}" style="border-radius:12px">${ui.blobs[v.id] ? `<video src="${ui.blobs[v.id]}" controls style="position:static;width:100%;height:100%"></video>` : `<span class="pl">${ic('play')}</span><span class="dur">${fmtDur(v.duration)}</span>`}</div>
      ${ui.blobs[v.id] ? '' : '<span class="hint t-muted" style="font-size:11.5px;margin-top:-6px">In the real Studio this plays from the video host.</span>'}
      <label class="fl">Title<input class="inp" data-vf="title" value="${esc(v.title)}"></label>
      <div class="metric-g"><div class="fl">File<span style="color:var(--text);font-weight:400;font-size:12.5px;word-break:break-all">${esc(v.file)}</span></div><div class="fl">Size · length<span style="color:var(--text);font-weight:400;font-size:12.5px">${fmtSize(v.bytes)} · ${fmtDur(v.duration)}</span></div></div>
      <label class="fl">Used in<select class="inp sel" data-vf="usedIn"><option value="">Not used yet</option>${opts}</select></label>
      <div class="fl">Chapters<span class="hint">Viewers can jump to these points.</span>
        <div id="chaps" style="display:flex;flex-direction:column;gap:6px">${v.chapters.map((c, i) => `<div class="chap"><input class="inp t" data-vch="${i}" data-k="t" value="${esc(c.t)}" aria-label="Time"><input class="inp" data-vch="${i}" data-k="l" value="${esc(c.l)}" aria-label="Chapter name"><button type="button" class="ib" data-act="chapdel" data-i="${i}" aria-label="Remove chapter">${ic('x')}</button></div>`).join('')}</div>
        <button type="button" class="b sm" data-act="chapadd" style="align-self:flex-start">${ic('plus')}Add chapter</button>
      </div>
      <div class="fl-row"><span>Captions<small>${v.captions ? 'English captions are ready' : 'No captions yet'}</small></span><button type="button" class="b sm" data-act="vtt">${ic('cc')}${v.captions ? 'Replace .vtt' : 'Upload .vtt'}</button></div>
      <div class="fl">Poster frame<div class="posters">${[0, 1, 2].map((i) => `<button type="button" data-act="poster" data-i="${i}" aria-pressed="${v.poster === i}" aria-label="Poster ${i + 1}"><div class="vposter p${i}"></div></button>`).join('')}</div></div>
      <label class="fl">Embed code<div style="display:flex;gap:6px"><input class="inp" readonly value="${esc(`<video-player id="${v.id}"></video-player>`)}" style="font:12px var(--code)"><button type="button" class="b sm" data-act="copyembed" data-id="${v.id}">${ic('copy')}Copy</button></div></label>
    </div>
    <div class="drawer-f"><button type="button" class="b sm danger" data-act="vdel" data-id="${v.id}">${ic('trash')}Delete video</button><button type="button" class="b go" data-act="closevideo">Done</button></div>
  </aside>`;
  setTimeout(() => { const f = $('.drawer [data-vf="title"]'); if (f) f.focus(); }, 50);
}
const curVideo = () => S.videos.find((x) => x.id === route().id);

// ---------- Messages ----------
function viewMessages(_, r) {
  const f = ui.f.messages, q = ui.q.messages.trim().toLowerCase();
  let list = S.messages.slice().sort((a, b) => b.at - a.at);
  list = list.filter((m) => f === 'archived' ? m.archived : !m.archived);
  if (f === 'unread') list = list.filter((m) => m.unread);
  if (f === 'leads') list = list.filter((m) => m.lead);
  if (q) list = list.filter((m) => (m.name + ' ' + m.role + ' ' + m.thread.map((t) => t.text).join(' ')).toLowerCase().includes(q));
  const m = r.id && S.messages.find((x) => x.id === r.id);
  if (m && m.unread) { m.unread = false; save(); }
  const unread = S.messages.filter((x) => x.unread && !x.archived).length;
  const cnt = { inbox: S.messages.filter((x) => !x.archived).length, unread, leads: S.messages.filter((x) => x.lead && !x.archived).length, archived: S.messages.filter((x) => x.archived).length };
  const initials = (n) => n.split(' ').map((w) => w[0]).join('').slice(0, 2).toUpperCase();
  const srcChip = (s) => s === 'whatsapp' ? `<span class="src src-whatsapp">${ic('wa')}WhatsApp</span>` : `<span class="src src-form">${ic('mail')}Contact form</span>`;
  let thread = `<div class="th"><div class="none-s" style="margin:auto">${ic('inbox')}Choose a message to read and reply.</div></div>`;
  if (m) {
    const left = m.source === 'whatsapp' ? 24 * H - (now() - m.thread.filter((t) => !t.me).slice(-1)[0].at) : 0;
    thread = `<div class="th">
      <div class="th-h"><a class="ib th-back" href="#/messages" aria-label="Back to the list">${ic('back')}</a><span class="av">${initials(m.name)}</span><div><strong>${esc(m.name)}</strong><span>${esc(m.role)} · ${esc(m.contact)}</span></div>
        <button type="button" class="ib" data-act="mlead" data-id="${m.id}" title="${m.lead ? 'Remove lead mark' : 'Mark as lead'}" aria-label="${m.lead ? 'Remove lead mark' : 'Mark as lead'}" style="${m.lead ? 'color:var(--accent)' : ''}">${ic('flag')}</button>
        <button type="button" class="ib" data-act="marchive" data-id="${m.id}" title="${m.archived ? 'Move to inbox' : 'Archive'}" aria-label="${m.archived ? 'Move to inbox' : 'Archive'}">${ic('archive')}</button>
        <button type="button" class="ib" data-act="mdel" data-id="${m.id}" title="Delete" aria-label="Delete">${ic('trash')}</button></div>
      <div class="th-b"><span class="th-note">${m.source === 'whatsapp' ? 'Started from the WhatsApp button' : `Sent from the contact form · ${esc(m.page)}`}</span>${m.thread.map((t) => `<div class="mbub ${t.me ? 'me' : ''}">${esc(t.text)}<time>${fmtDT(t.at)}</time></div>`).join('')}</div>
      <form class="th-f" data-form="reply" data-id="${m.id}">
        <div class="win">${m.source === 'whatsapp' ? (left > 0 ? `${ic('clock').replace('<svg', '<svg style="width:13px;height:13px"')} Reply window: <b>${Math.ceil(left / H)} h left</b> · WhatsApp allows free replies for 24 hours` : `${ic('lock').replace('<svg', '<svg style="width:13px;height:13px"')} The 24-hour window has closed. Your reply goes as an approved template message.`) : `${ic('mail').replace('<svg', '<svg style="width:13px;height:13px"')} Your reply goes by email from ${esc(S.settings.email)}`}</div>
        <div class="tpl">${['Thanks for reaching out. I will reply in detail today.', 'Can we do a 20-minute call this week?', 'Here is my resume: abhishekmaurya.dev/resume'].map((t) => `<button type="button" data-act="tpl" data-t="${esc(t)}">${esc(t.length > 34 ? t.slice(0, 32) + '…' : t)}</button>`).join('')}</div>
        <div class="rrow"><textarea class="inp" id="reply" rows="1" placeholder="Write a reply… (Ctrl Enter to send)" aria-label="Reply"></textarea><button type="submit" class="b go">${ic('send')}Send</button></div>
      </form></div>`;
  }
  return `
  <div class="pgh"><div><h1>Messages</h1><p>Contact form and WhatsApp in one place.</p></div><div class="ph-acts">${unread ? `<button type="button" class="b" data-act="mreadall">${ic('check')}Mark all as read</button>` : ''}</div></div>
  <div class="card-s inbox ${m ? 'has-th' : ''}">
    <div class="ib-list">
      <div class="tbar" style="flex-direction:column;align-items:stretch"><label class="field-s">${ic('search')}<input type="search" data-q="messages" value="${esc(ui.q.messages)}" placeholder="Search messages" aria-label="Search messages"></label>
      <div class="sg" role="group" aria-label="Filter messages" style="align-self:flex-start">${[['inbox', 'Inbox'], ['unread', 'Unread'], ['leads', 'Leads'], ['archived', 'Archived']].map(([k, l]) => `<button type="button" data-act="mfilt" data-v="${k}" aria-pressed="${f === k}">${l} <b>${cnt[k]}</b></button>`).join('')}</div></div>
      <div class="ib-items">${list.length ? list.map((x) => `<a class="ib-item ${x.unread ? 'unread' : ''}" href="#/messages/${x.id}" ${m && m.id === x.id ? 'aria-current="true"' : ''} style="text-decoration:none;color:inherit"><span class="av">${initials(x.name)}</span><div><span class="l1">${x.unread ? '<span class="dot-u"></span>' : ''}<strong>${esc(x.name)}</strong><time>${ago(x.at)}</time></span><p>${esc(x.thread[x.thread.length - 1].me ? 'You: ' : '')}${esc(x.thread[x.thread.length - 1].text)}</p><span class="l3">${srcChip(x.source)}${x.lead ? '<span class="src" style="background:color-mix(in srgb,var(--accent) 14%,transparent);color:var(--accent)">Lead</span>' : ''}</span></div></a>`).join('') : `<div class="none-s">${ic('inbox')}No messages here.</div>`}</div>
    </div>
    ${thread}
  </div>`;
}

// ---------- AI assistant ----------
function knowledge() { return allContent().filter((x) => x.status === 'published').map((x) => ({ x, ok: !x.pending && !!S.assistant.indexed[x.id] })); }
function answer(q) {
  if (!S.assistant.on) return { text: 'The assistant is switched off. Visitors see the contact options instead.', src: [] };
  const stop = new Set('the a an is are what which how did do does you your he his him i my me to of in on for and or with about was were it this that use used can could would will has have any tell show'.split(' '));
  const ks = (q.toLowerCase().match(/[a-z0-9]+/g) || []).filter((w) => w.length > 2 && !stop.has(w));
  if (/open to|available|hire|hiring|role|job|full.?time/i.test(q)) return { text: S.settings.open ? `Yes. ${S.settings.name.split(' ')[0]} is open to ${S.settings.openTo.toLowerCase()}. The fastest way to reach him is WhatsApp or email; he replies ${S.settings.replyTime.toLowerCase()}.` : 'He is not looking for new roles right now, but you can still send a message.', src: [{ title: 'Settings · Availability', coll: 'settings' }] };
  const scored = knowledge().map(({ x }) => {
    const hay = [x.title, x.summary, x.category, x.topic, ...(x.tools || []), ...(x.tags || []), strip(x.body)].join(' ').toLowerCase();
    let s = 0; ks.forEach((k) => { if (hay.includes(k)) s += (x.title || '').toLowerCase().includes(k) ? 3 : 1; });
    return { x, s };
  }).filter((o) => o.s > 0).sort((a, b) => b.s - a.s).slice(0, 3);
  if (!scored.length) return { text: "I can't find this in the published work, so I won't guess. I would point the visitor to WhatsApp or email.", src: [] };
  const top = scored[0].x;
  return { text: `${top.summary}${scored.length > 1 ? ` Related work: ${scored.slice(1).map((o) => o.x.title).join(' and ')}.` : ''}`, src: scored.map((o) => o.x) };
}
function viewAssistant() {
  const A = S.assistant, K = knowledge(), stale = K.filter((k) => !k.ok).length;
  const run = A.lastRun;
  return `
  <div class="pgh"><div><h1>AI assistant</h1><p>Answers visitor questions only from your published work and settings.</p></div><div class="ph-acts"><button type="button" class="b go" data-act="runtests">${ic('check')}Run the ${run.total} tests</button></div></div>
  <div class="kpis-s">
    <div class="card-s kpi-s"><span>Correct on the last test run</span><strong>${run.pass} / ${run.total}</strong><em style="color:var(--muted)">${ago(run.at)}</em></div>
    <div class="card-s kpi-s"><span>Questions this month</span><strong>${96 + A.questions.length - 5}</strong><em>+14% on last month</em></div>
    <div class="card-s kpi-s"><span>Spent this month</span><strong>₹${A.spent}</strong><div class="meter-s" style="margin-top:6px"><i style="width:${Math.min(100, A.spent / A.limit * 100)}%"></i></div></div>
    <div class="card-s kpi-s"><span>Knowledge</span><strong>${K.length - stale} / ${K.length}</strong><em style="${stale ? 'color:#8A5A00' : ''}">${stale ? `${stale} need an update` : 'All up to date'}</em></div>
  </div>
  <div class="grid-2">
    <div class="stk">
      <section class="card-s"><div class="card-h"><h2>Try a question</h2><span class="t-muted" style="font-size:12px">Same answers visitors get</span></div><div class="card-b" style="display:flex;flex-direction:column;gap:12px">
        <form class="ask-box" data-form="ask"><input class="inp" id="ask-q" placeholder="e.g. Which voice stack did you use?" aria-label="Test question"><button type="submit" class="b go">Ask</button></form>
        <div class="tpl" style="display:flex;flex-wrap:wrap;gap:6px">${['How fast does the voice agent reply?', 'Has he built RAG systems?', 'Is he open to full-time roles?', 'What is his favourite food?'].map((t) => `<button type="button" class="tag-s" style="cursor:pointer" data-act="askq" data-t="${esc(t)}">${esc(t)}</button>`).join('')}</div>
        <div id="ans"></div>
      </div></section>
      <section class="card-s"><div class="card-h"><h2>Test run</h2><span class="t-muted" style="font-size:12px" id="run-when">Last run ${ago(run.at)}</span></div><div class="card-b" style="display:flex;flex-direction:column;gap:12px">
        <div class="res-grid" id="res-grid">${Array.from({ length: run.total }, (_, i) => `<i class="${(run.fails || [3, 17, 29]).includes(i) ? 'f' : 'p'}"></i>`).join('')}</div>
        <div class="meter-s"><i id="run-bar" style="width:100%"></i></div>
        <div class="fail-list" id="fail-list">${failList(run)}</div>
      </div></section>
      <section class="card-s"><div class="card-h"><h2>Recent visitor questions</h2></div><div class="mini-list">${A.questions.map((x) => `<div class="mini-row"><div><strong>"${esc(x.q)}"</strong><span class="sub">Answered from: ${esc(x.src)}</span></div><time>${ago(x.at)}</time></div>`).join('')}</div></section>
    </div>
    <div class="stk">
      <section class="card-s"><div class="card-h"><h2>Settings</h2></div><div class="card-b" style="display:flex;flex-direction:column;gap:14px">
        <div class="fl-row"><span>Assistant is on<small>Shows "Ask my AI" on the site</small></span><button type="button" class="tog" role="switch" aria-checked="${A.on}" data-act="atgl" data-f="on" aria-label="Assistant is on"></button></div>
        <div class="fl-row"><span>Show sources under answers<small>Links to the project or article used</small></span><button type="button" class="tog" role="switch" aria-checked="${A.showSources}" data-act="atgl" data-f="showSources" aria-label="Show sources"></button></div>
        <div class="fl-row"><span>Stop at the monthly limit<small>The button hides until next month</small></span><button type="button" class="tog" role="switch" aria-checked="${A.stopAtLimit}" data-act="atgl" data-f="stopAtLimit" aria-label="Stop at the monthly limit"></button></div>
        <label class="fl">Monthly limit (₹)<input class="inp" type="number" min="100" step="100" data-af="limit" value="${A.limit}"></label>
        <label class="fl">Model<select class="inp sel" data-af="model">${['Claude Sonnet 5.5', 'Claude Haiku 5.5'].map((x) => `<option ${A.model === x ? 'selected' : ''}>${x}</option>`).join('')}</select><span class="hint">Haiku is cheaper and faster; Sonnet answers harder questions better.</span></label>
      </div></section>
      <section class="card-s"><div class="card-h"><h2>Knowledge</h2><button type="button" class="lnk" data-act="reindex">${stale ? 'Update now' : 'Rebuild'}</button></div>
        <div class="meter-s" id="idx-bar" style="margin:0 16px;display:none"><i style="width:0"></i></div>
        <div class="mini-list" style="max-height:420px;overflow-y:auto">${K.map(({ x, ok }) => `<a class="mini-row" href="#/${x.coll}/${x.id}"><div><strong>${esc(x.title)}</strong><span class="sub">${x.coll === 'projects' ? 'Project' : TYPES[x.type]}</span></div>${ok ? '<span class="ok" style="font-size:11.5px">Learned</span>' : '<span class="pill-s st-scheduled">Needs update</span>'}</a>`).join('')}</div>
        <div class="tfoot"><span>Drafts are never used.</span><span>${K.length} items</span></div>
      </section>
    </div>
  </div>`;
}
function failList(run) {
  const f = run.failText || [['Q4', 'Asked about pricing; answered without a source.'], ['Q18', 'Mixed-language question got an English-only answer.'], ['Q30', 'Gave an old latency number from a draft.']];
  return f.map(([n, t]) => `<div><b>${n}</b><span>${esc(t)}</span></div>`).join('') || '<span class="ok">All tests passed.</span>';
}

// ---------- Settings ----------
function viewSettings() {
  if (!ui.set) ui.set = clone(S.settings);
  const s = ui.set;
  const pubProjects = S.projects.filter((x) => x.status === 'published');
  const inp = (f, label, extra = '') => `<label class="fl ${extra.includes('full') ? 'full' : ''}">${label}<input class="inp" data-sf="${f}" value="${esc(s[f])}"></label>`;
  return `
  <div class="pgh"><div><h1>Settings</h1><p>What visitors see about you across the site.</p></div></div>
  <div class="set">
    <nav class="set-nav" aria-label="Settings sections">${[['profile', 'Profile'], ['availability', 'Availability'], ['contact', 'Contact links'], ['resume', 'Resume'], ['skills', 'Skills'], ['home', 'Home page'], ['data', 'Backup and reset']].map(([id, l]) => `<a href="#/settings" data-act="setjump" data-t="set-${id}">${l}</a>`).join('')}</nav>
    <div class="stk">
      <section class="card-s set-sec" id="set-profile"><div class="card-h"><h2>Profile</h2></div><div class="card-b">
        ${inp('name', 'Full name')}${inp('location', 'Based in')}
        <label class="fl full">Role line<input class="inp" data-sf="role" value="${esc(s.role)}"><span class="hint">Shown under your name in the header.</span></label>
        <label class="fl full">Short bio<textarea class="inp" rows="3" data-sf="bio">${esc(s.bio)}</textarea></label>
        <div class="fl full">Photo<div style="display:flex;align-items:center;gap:12px">${s.photo ? `<img src="${s.photo}" alt="Your photo" style="width:56px;height:56px;border-radius:50%;object-fit:cover">` : '<span class="av" style="width:56px;height:56px;font-size:16px">AM</span>'}<button type="button" class="b sm" data-act="photo">${ic('upload')}${s.photo ? 'Replace photo' : 'Upload photo'}</button>${s.photo ? '<button type="button" class="b sm ghost" data-act="photox">Remove</button>' : ''}</div></div>
      </div></section>
      <section class="card-s set-sec" id="set-availability"><div class="card-h"><h2>Availability</h2></div><div class="card-b">
        <div class="fl-row full"><span>Show the status in the header<small>The green "${esc(s.openLabel)}" badge</small></span><button type="button" class="tog" role="switch" aria-checked="${s.open}" data-act="stgl" data-f="open" aria-label="Show the status in the header"></button></div>
        ${inp('openLabel', 'Badge text')}${inp('replyTime', 'Reply time')}
        <label class="fl full">Open to<input class="inp" data-sf="openTo" value="${esc(s.openTo)}"><span class="hint">Shown in Contact, and used by the AI assistant.</span></label>
      </div></section>
      <section class="card-s set-sec" id="set-contact"><div class="card-h"><h2>Contact links</h2></div><div class="card-b">
        ${inp('whatsapp', 'WhatsApp number')}${inp('email', 'Email')}${inp('linkedin', 'LinkedIn')}${inp('github', 'GitHub')}
      </div></section>
      <section class="card-s set-sec" id="set-resume"><div class="card-h"><h2>Resume</h2></div><div class="card-b">
        <div class="file-row full"><i>PDF</i><div><strong>${esc(s.resume.name)}</strong><span>${esc(s.resume.size)} · updated ${ago(s.resume.updated)}</span></div><button type="button" class="b sm" data-act="resume">${ic('upload')}Replace</button></div>
        <div class="fl-row full"><span>Show "Download resume" on the site<small>Header button and Contact link</small></span><button type="button" class="tog" role="switch" aria-checked="${s.resumeBtn}" data-act="stgl" data-f="resumeBtn" aria-label="Show Download resume"></button></div>
      </div></section>
      <section class="card-s set-sec" id="set-skills"><div class="card-h"><h2>Skills</h2><button type="button" class="lnk" data-act="skadd">+ Add group</button></div><div class="card-b" style="display:block">
        <div class="sk-ed">${s.skills.map((g, gi) => `<div class="sk-ed-row"><input class="inp g" data-skg="${gi}" value="${esc(g.g)}" aria-label="Group name"><div class="chips-in">${g.items.map((t, i) => `<span class="chip-x">${esc(t)}<button type="button" data-act="skx" data-g="${gi}" data-i="${i}" aria-label="Remove ${esc(t)}">${ic('x')}</button></span>`).join('')}<input data-skc="${gi}" placeholder="Add, press Enter" aria-label="Add a skill to ${esc(g.g)}"></div><button type="button" class="ib" data-act="skdel" data-g="${gi}" aria-label="Remove group ${esc(g.g)}">${ic('trash')}</button></div>`).join('')}</div>
      </div></section>
      <section class="card-s set-sec" id="set-home"><div class="card-h"><h2>Home page</h2></div><div class="card-b">
        <label class="fl">Featured demo (project)<select class="inp sel" data-sf="featuredProject">${pubProjects.map((x) => `<option value="${x.id}" ${s.featuredProject === x.id ? 'selected' : ''}>${esc(x.title)}</option>`).join('')}</select></label>
        <label class="fl">Featured video<select class="inp sel" data-sf="featuredVideo">${S.videos.filter((v) => v.status === 'ready').map((v) => `<option value="${v.id}" ${s.featuredVideo === v.id ? 'selected' : ''}>${esc(v.title)}</option>`).join('')}</select></label>
        <div class="fl-row full"><span>Show "Engineering notes" on Home<small>The three latest posts</small></span><button type="button" class="tog" role="switch" aria-checked="${s.showNotes}" data-act="stgl" data-f="showNotes" aria-label="Show Engineering notes"></button></div>
      </div></section>
      <section class="card-s set-sec" id="set-data"><div class="card-h"><h2>Backup and reset</h2></div><div class="card-b">
        <div class="fl-row full"><span>Download a backup<small>All projects, writing, videos list, messages and settings as one file</small></span><button type="button" class="b sm" data-act="export">${ic('download')}Download</button></div>
        <div class="fl-row full"><span>Reset this mock-up<small>Brings back the sample content</small></span><button type="button" class="b sm danger" data-act="reset">${ic('refresh')}Reset</button></div>
      </div></section>
      <div id="savebar"></div>
    </div>
  </div>`;
}
function dirtySettings() { ui.setDirty = true; showSavebar(); }
function showSavebar() {
  const b = $('#savebar'); if (!b) return;
  b.innerHTML = ui.setDirty ? `<div class="savebar" role="region" aria-label="Unsaved changes"><span>You have unsaved changes.</span><button type="button" class="b light" data-act="setdiscard">Discard</button><button type="button" class="b gold" data-act="setsave">Save changes</button></div>` : '';
}

// ---------- Security ----------
function viewSecurity() {
  const sec = S.security;
  return `
  <div class="pgh"><div><h1>Security</h1><p>Only you can sign in to Studio. Visitors never see it.</p></div><div class="ph-acts"><button type="button" class="b danger" data-act="signoutall">${ic('logout')}Sign out everywhere</button></div></div>
  <div class="grid-2">
    <div class="stk">
      <section class="card-s"><div class="card-h"><h2>Passkeys</h2><button type="button" class="lnk" data-act="addpk">+ Add a passkey</button></div><div class="list-s">
        ${sec.passkeys.map((k) => `<div><span class="ic">${ic(k.kind)}</span><div class="tx"><strong>${esc(k.name)}</strong><span>Added ${fmtDate(k.added)} · last used ${ago(k.last)}</span></div><button type="button" class="b sm ghost" data-act="rmpk" data-id="${k.id}">Remove</button></div>`).join('')}
        <div><span class="ic">${ic('key')}</span><div class="tx"><strong>Authenticator app (backup)</strong><span>${sec.totp ? 'On · 6-digit codes if you lose your passkeys' : 'Off'}</span></div><button type="button" class="b sm" data-act="codes">Backup codes</button></div>
      </div></section>
      <section class="card-s"><div class="card-h"><h2>Sign-in history</h2></div><div class="list-s">
        ${sec.signins.map((x) => `<div><span class="ic" style="${x.blocked ? 'background:color-mix(in srgb,#F04438 12%,transparent);color:#B42318' : ''}">${ic(x.blocked ? 'lock' : /iPhone/.test(x.dev) ? 'phone' : 'laptop')}</span><div class="tx"><strong>${esc(x.dev)}${x.current ? ' · <span style="color:#1E7A43">this device</span>' : ''}</strong><span>${esc(x.where)} · ${fmtDT(x.at)}${x.blocked ? ' · blocked after 5 wrong tries' : ''}</span></div></div>`).join('')}
      </div></section>
    </div>
    <div class="stk">
      <section class="card-s"><div class="card-h"><h2>Protection</h2></div><div class="health">
        <div><span>Sign-in method</span><b>Passkey + app code</b></div>
        <div><span>Lock after 5 wrong tries</span><b class="ok">On</b></div>
        <div><span>Session length</span><b>7 days</b></div>
        <div><span>Hidden from search engines</span><b class="ok">Yes</b></div>
        <div><span>Studio link on the public site</span><b class="ok">None</b></div>
        <div><span>Daily backup</span><b class="ok">On</b></div>
      </div></section>
      <section class="card-s"><div class="card-h"><h2>Activity</h2><span class="t-muted" style="font-size:12px">Last ${Math.min(12, S.activity.length)}</span></div><div class="act-log">${S.activity.slice(0, 12).map((a) => `<div><p>${esc(a.text)}</p><time>${ago(a.at)}</time></div>`).join('')}</div></section>
    </div>
  </div>`;
}

// ---------- Sign in ----------
let tries = 0;
function renderSignin(step = 'start') {
  document.title = 'Sign in · Studio (mock-up)';
  const back = `<a href="index.html" class="si-meta" style="text-decoration:none">${ic('back')}Back to the site</a>`;
  let body = '';
  if (step === 'start') body = `
    <span class="sx-mark">AM</span><h1>Studio</h1><p>Sign in to manage abhishekmaurya.dev.</p>
    <button type="button" class="b go" data-act="sipk">${ic('fp')}Sign in with passkey</button>
    <div class="si-or">or</div>
    <button type="button" class="b" data-act="sicode">${ic('key')}Use authenticator code</button>
    <span class="si-meta">${ic('lock')}Only the owner can sign in. 5 wrong tries lock Studio for 15 minutes.</span>${back}`;
  if (step === 'passkey') body = `
    <div class="si-fp" id="fp">${ic('fp')}</div><h1>Confirm it is you</h1><p>Use your fingerprint, face or device PIN when your browser asks.</p>
    <button type="button" class="b ghost" data-act="sistart">Cancel</button>`;
  if (step === 'code') body = `
    <span class="sx-mark">AM</span><h1>Enter your code</h1><p>Open your authenticator app and type the 6-digit code for Studio.</p>
    <form data-form="otp" style="display:flex;flex-direction:column;gap:14px;width:100%;align-items:center"><div class="otp">${Array.from({ length: 6 }, (_, i) => `<input inputmode="numeric" maxlength="1" aria-label="Digit ${i + 1}" data-otp="${i}" autocomplete="one-time-code">`).join('')}</div>
    <span class="si-err" id="si-err" role="alert"></span>
    <button type="submit" class="b go">Verify</button></form>
    <button type="button" class="b ghost" data-act="sistart">Use a passkey instead</button>
    <span class="si-meta">Mock-up: any 6 digits work, except 000000.</span>`;
  app.innerHTML = `<div class="signin"><div class="si-card">${body}</div></div>`;
  if (step === 'code') $('[data-otp="0"]').focus();
  if (step === 'passkey') setTimeout(() => { const fp = $('#fp'); if (!fp) return; fp.classList.add('done'); fp.innerHTML = ic('check'); setTimeout(signedIn, 500); }, 1300);
}
function signedIn() {
  setAuth(true); tries = 0;
  S.security.signins = S.security.signins.filter((x) => !(x.current && now() - x.at < 10 * M)).map((x) => ({ ...x, current: false }));
  S.security.signins.unshift({ dev: /iPhone|Android/.test(navigator.userAgent) ? 'Phone browser' : 'Chrome on Windows', where: 'India', at: now(), current: true });
  S.security.signins = S.security.signins.slice(0, 8);
  save();
  if (!location.hash || location.hash === '#/signin') location.hash = '#/dashboard'; else render();
  toast(`Welcome back, ${S.settings.name.split(' ')[0]}.`);
}
function signOut(all) {
  setAuth(false); closeLayer();
  if (all) { log('Signed out of all devices'); save(); }
  location.hash = '#/signin'; renderSignin();
  if (all) toast('Signed out of all devices.');
}

// ---------- Palette ----------
function openPalette() {
  const items = [
    ...[['New project', 'proj', () => newItem('projects')], ['New article', 'pen', () => newItem('writing', 'article')], ['New note', 'note', () => newItem('writing', 'note')], ['Upload video', 'upload', () => pick('video')], ['Switch light and dark', 'moon', toggleTheme], ['View the site', 'ext', () => open('index.html', '_blank')], ['Sign out', 'logout', () => signOut()]].map(([l, i, fn]) => ({ g: 'Actions', l, i, fn })),
    ...[['Dashboard', 'dash'], ['Projects', 'proj'], ['Writing', 'pen'], ['Videos', 'film'], ['Messages', 'inbox'], ['AI assistant', 'spark'], ['Settings', 'gear'], ['Security', 'shield']].map(([l, i]) => ({ g: 'Go to', l, i, fn: () => go(l === 'AI assistant' ? 'assistant' : l.toLowerCase()) })),
    ...allContent().map((x) => ({ g: 'Content', l: x.title || 'Untitled', i: x.coll === 'projects' ? 'proj' : 'pen', sub: x.coll === 'projects' ? 'Project' : TYPES[x.type], fn: () => go(`${x.coll}/${x.id}`) })),
    ...S.videos.map((v) => ({ g: 'Videos', l: v.title, i: 'film', sub: fmtDur(v.duration), fn: () => go('videos/' + v.id) })),
    ...S.messages.map((m) => ({ g: 'Messages', l: m.name, i: 'inbox', sub: m.thread[m.thread.length - 1].text.slice(0, 40), fn: () => go('messages/' + m.id) })),
  ];
  layer.innerHTML = `<div class="pal-bg" data-close><div class="pal-s" role="dialog" aria-modal="true" aria-label="Search Studio"><div class="pal-in-row">${ic('search')}<input id="pal-in" placeholder="Search content, videos, messages or actions" aria-label="Search" autocomplete="off"><span class="kbd">Esc</span></div><div class="pal-list" id="pal-list" role="listbox"></div></div></div>`;
  const inp = $('#pal-in'), box = $('#pal-list');
  let shown = [], idx = 0;
  const draw = () => {
    const q = inp.value.trim().toLowerCase();
    shown = (q ? items.filter((x) => (x.l + ' ' + (x.sub || '') + ' ' + x.g).toLowerCase().includes(q)) : items.filter((x) => x.g !== 'Messages' && x.g !== 'Videos')).slice(0, 40);
    idx = Math.min(idx, Math.max(0, shown.length - 1));
    let g = '';
    box.innerHTML = shown.length ? shown.map((x, i) => `${x.g !== g ? `<div class="pal-g">${(g = x.g)}</div>` : ''}<button type="button" role="option" data-i="${i}" class="${i === idx ? 'on' : ''}">${ic(x.i)}<span>${esc(x.l)}</span>${x.sub ? `<small>${esc(x.sub)}</small>` : ''}</button>`).join('') : '<div class="none-s">No results.</div>';
    const on = $('button.on', box); if (on) on.scrollIntoView({ block: 'nearest' });
  };
  const run = (i) => { const x = shown[i]; if (!x) return; closeLayer(); x.fn(); };
  inp.addEventListener('input', () => { idx = 0; draw(); });
  inp.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); idx = (idx + 1) % Math.max(1, shown.length); draw(); }
    if (e.key === 'ArrowUp') { e.preventDefault(); idx = (idx - 1 + shown.length) % Math.max(1, shown.length); draw(); }
    if (e.key === 'Enter') { e.preventDefault(); run(idx); }
  });
  box.addEventListener('click', (e) => { const b = e.target.closest('button[data-i]'); if (b) run(+b.dataset.i); });
  draw(); inp.focus();
}

// ---------- Files ----------
const files = document.createElement('div'); files.hidden = true;
files.innerHTML = '<input type="file" id="file-video" accept="video/*,.mp4,.mov" multiple><input type="file" id="file-cover" accept="image/*"><input type="file" id="file-img" accept="image/*"><input type="file" id="file-resume" accept=".pdf,application/pdf"><input type="file" id="file-photo" accept="image/*"><input type="file" id="file-vtt" accept=".vtt,text/vtt">';
document.body.appendChild(files);
function pick(kind) { const i = $('#file-' + kind); i.value = ''; i.click(); }
function readImage(file, max, cb) {
  if (!/^image\//.test(file.type)) { toast('Please choose an image file.'); return; }
  if (file.size > max) { toast(`That image is ${fmtSize(file.size)}. In the mock-up, use one under ${fmtSize(max)}.`); return; }
  const r = new FileReader(); r.onload = () => cb(r.result); r.readAsDataURL(file);
}
function handleFile(kind, file, all) {
  const e = ui.editing, it = e && find(e.coll, e.id);
  if (kind === 'video') return addVideos(all);
  if (kind === 'cover' && it) return readImage(file, 1.5e6, (d) => { it.cover = d; touched(e.coll, it); refreshSide(e.coll, it); toast('Cover image added.'); });
  if (kind === 'img' && it) return readImage(file, 1.2e6, (d) => { insertHTML(`<figure><img src="${d}" alt="${esc(file.name)}"><figcaption>Add a caption</figcaption></figure><p><br></p>`); it.body = $('#rt').innerHTML; touched(e.coll, it); updateWords(it); });
  if (kind === 'photo' && ui.set) return readImage(file, 1e6, (d) => { ui.set.photo = d; dirtySettings(); render(); });
  if (kind === 'resume' && ui.set) {
    if (!/pdf$/i.test(file.type) && !/\.pdf$/i.test(file.name)) { toast('Please choose a PDF file.'); return; }
    ui.set.resume = { name: file.name, size: fmtSize(file.size), updated: now() }; dirtySettings(); render(); toast('New resume ready. Save changes to put it live.'); return;
  }
  if (kind === 'vtt') { const v = curVideo(); if (!v) return; v.captions = true; log(`Added captions to "${v.title}"`); save(); openVideo(v.id); toast(`Captions added from ${file.name}.`); }
}
$$('input[type="file"]', files).forEach((i) => i.addEventListener('change', () => { if (i.files.length) handleFile(i.id.replace('file-', ''), i.files[0], i.files); }));
document.addEventListener('dragover', (e) => { const z = e.target.closest('[data-drop]'); if (z) { e.preventDefault(); z.classList.add('over'); } });
document.addEventListener('dragleave', (e) => { const z = e.target.closest('[data-drop]'); if (z) z.classList.remove('over'); });
document.addEventListener('drop', (e) => { const z = e.target.closest('[data-drop]'); if (!z) return; e.preventDefault(); z.classList.remove('over'); const fl = e.dataTransfer.files; if (fl.length) handleFile(z.dataset.drop, fl[0], fl); });

// ---------- Theme ----------
function toggleTheme() {
  const t = document.documentElement.dataset.theme === 'sapphire' ? 'ivory' : 'sapphire';
  document.documentElement.dataset.theme = t;
  try { localStorage.setItem('mock4-theme', t); } catch (e) { /* ignore */ }
  const b = $('[data-act="theme"]'); if (b) b.innerHTML = ic(t === 'sapphire' ? 'sun' : 'moon');
}

// ---------- Actions ----------
const curItem = () => { const e = ui.editing; return e ? [e.coll, find(e.coll, e.id)] : [null, null]; };
const A = {
  burger: () => { const s = $('#side'); const open = !s.classList.contains('open'); s.classList.toggle('open', open); let sc = $('.sx-scrim'); if (open && !sc) { sc = document.createElement('div'); sc.className = 'sx-scrim'; sc.dataset.act = 'burger'; document.body.appendChild(sc); } if (!open && sc) sc.remove(); },
  pal: openPalette,
  theme: toggleTheme,
  signout: () => signOut(),
  signoutall: () => confirmBox({ title: 'Sign out everywhere?', text: 'You will need your passkey or authenticator code to sign in again on every device, including this one.', ok: 'Sign out', danger: true }, () => signOut(true)),
  newmenu: (el) => openMenu(el, [{ label: 'New project', icon: 'proj', act: 'new', data: { coll: 'projects' } }, { label: 'New article', icon: 'pen', act: 'new', data: { coll: 'writing', type: 'article' } }, { label: 'New note', icon: 'note', act: 'new', data: { coll: 'writing', type: 'note' } }, { label: 'New video post', icon: 'film', act: 'new', data: { coll: 'writing', type: 'video' } }, 'sep', { label: 'Upload video', icon: 'upload', act: 'upload' }]),
  new: (el) => newItem(el.dataset.coll, el.dataset.type),
  upload: () => pick('video'),
  // lists
  filt: (el) => { ui.f[el.dataset.coll] = el.dataset.v; $$('[data-act="filt"]').forEach((b) => b.setAttribute('aria-pressed', String(b === el))); fillList(el.dataset.coll); },
  clearq: (el) => { const c = el.dataset.coll; ui.q[c] = ''; ui.f[c] = 'all'; if (c === 'writing') ui.f.wtype = 'all'; render(); },
  sel: (el) => { el.checked ? ui.sel.add(el.dataset.id) : ui.sel.delete(el.dataset.id); fillList(route().sec); },
  selall: (el) => { const c = el.dataset.coll; filtered(c).forEach((x) => el.checked ? ui.sel.add(x.id) : ui.sel.delete(x.id)); fillList(c); },
  selnone: (el) => { ui.sel.clear(); fillList(el.dataset.coll); },
  bulkpub: (el) => { const c = el.dataset.coll; let n = 0; ui.sel.forEach((id) => { const it = find(c, id); if (it && it.status !== 'published') { publish(c, it, { quiet: true }); n++; } }); ui.sel.clear(); save(); render(); toast(n ? `Published ${n} ${n === 1 ? 'item' : 'items'}.` : 'Those are already published.'); },
  bulkdraft: (el) => { const c = el.dataset.coll; let n = 0; ui.sel.forEach((id) => { const it = find(c, id); if (it && it.status !== 'draft') { it.status = 'draft'; it.pending = false; delete S.assistant.indexed[id]; n++; } }); log(`Moved ${n} items to draft`); ui.sel.clear(); save(); render(); toast(n ? `Moved ${n} to draft. Hidden from the site.` : 'Those are already drafts.'); },
  bulkdel: (el) => askDelete(el.dataset.coll, [...ui.sel]),
  rowmenu: (el) => {
    const c = el.dataset.coll, it = find(c, el.dataset.id); if (!it) return;
    const live = it.status === 'published';
    openMenu(el, [
      { label: 'Edit', icon: 'pen', act: 'goedit', data: { coll: c, id: it.id } },
      { label: 'Preview', icon: 'eye', act: 'rowpreview', data: { coll: c, id: it.id } },
      ...(live ? [{ label: 'View on the site', icon: 'ext', href: COLL[c].url, blank: true }] : []),
      { label: 'Duplicate', icon: 'copy', act: 'rowdup', data: { coll: c, id: it.id } },
      live ? { label: 'Move to draft', icon: 'archive', act: 'rowunpub', data: { coll: c, id: it.id } } : { label: 'Publish now', icon: 'check', act: 'rowpub', data: { coll: c, id: it.id } },
      ...(c === 'projects' ? [{ label: it.featured ? 'Remove from Home' : 'Feature on Home', icon: 'star', act: 'rowfeat', data: { id: it.id } }] : []),
      'sep',
      { label: 'Delete', icon: 'trash', act: 'rowdel', data: { coll: c, id: it.id }, danger: true },
    ]);
  },
  goedit: (el) => go(`${el.dataset.coll}/${el.dataset.id}`),
  rowpreview: (el) => preview(el.dataset.coll, find(el.dataset.coll, el.dataset.id)),
  rowdup: (el) => { const c = duplicate(el.dataset.coll, find(el.dataset.coll, el.dataset.id)); render(); toast(`Made a copy: "${c.title}".`, { label: 'Edit', fn: () => go(`${el.dataset.coll}/${c.id}`) }); },
  rowpub: (el) => { publish(el.dataset.coll, find(el.dataset.coll, el.dataset.id)); render(); },
  rowunpub: (el) => { unpublish(el.dataset.coll, find(el.dataset.coll, el.dataset.id)); render(); },
  rowfeat: (el) => { const it = find('projects', el.dataset.id); it.featured = !it.featured; log(`${it.featured ? 'Featured' : 'Removed from Home'}: "${it.title}"`); save(); render(); toast(it.featured ? 'Featured on Home.' : 'Removed from Home.'); },
  rowdel: (el) => askDelete(el.dataset.coll, [el.dataset.id]),
  // editor
  preview: () => { const [c, it] = curItem(); if (it) preview(c, it); },
  savedraft: () => { const [c, it] = curItem(); if (!it) return; clearTimeout(saveT); it.updated = now(); it.isNew = false; if (it.status !== 'draft') { it.status = 'draft'; } log(`Saved draft "${it.title || 'Untitled'}"`); save(); setSave('saved'); refreshSide(c, it); toast('Draft saved. Only you can see it.'); },
  publish: () => {
    const [c, it] = curItem(); if (!it) return;
    if (!it.title.trim()) { toast('Add a title before publishing.'); $('.ed-title').focus(); return; }
    clearTimeout(saveT);
    const was = it.status, pend = it.pending;
    publish(c, it, { quiet: true }); setSave('saved'); render();
    toast(was === 'published' && pend ? 'Site updated with your changes.' : 'Published. It is live on the site now.', { label: 'View', fn: () => open(COLL[c].url, '_blank') });
  },
  edmenu: (el) => { const [c, it] = curItem(); if (!it) return; openMenu(el, [{ label: 'Duplicate', icon: 'copy', act: 'eddup' }, { label: 'Copy the web address', icon: 'link', act: 'edlink' }, ...(it.status === 'published' ? [{ label: 'View on the site', icon: 'ext', href: COLL[c].url, blank: true }, { label: 'Move to draft', icon: 'archive', act: 'edunpub' }] : []), 'sep', { label: 'Delete', icon: 'trash', act: 'edDelete', danger: true }]); },
  eddup: () => { const [c, it] = curItem(); const d = duplicate(c, it); go(`${c}/${d.id}`); toast('Copy made. You are editing the copy.'); },
  edlink: () => { const [c, it] = curItem(); copy(`https://abhishekmaurya.dev/${COLL[c].base}/${it.slug}`, 'Web address copied.'); },
  edunpub: () => { const [c, it] = curItem(); unpublish(c, it); render(); },
  edDelete: () => { const [c, it] = curItem(); if (it) askDelete(c, [it.id]); },
  tgl: (el) => { const [c, it] = curItem(); if (!it) return; it[el.dataset.f] = !it[el.dataset.f]; el.setAttribute('aria-checked', String(it[el.dataset.f])); touched(c, it); },
  chipx: (el) => { const [c, it] = curItem(); it[el.dataset.f].splice(+el.dataset.i, 1); touched(c, it); refreshSide(c, it); const i = $(`[data-chips="${el.dataset.f}"]`); if (i) i.focus(); },
  cover: () => pick('cover'),
  coverx: () => { const [c, it] = curItem(); it.cover = null; touched(c, it); refreshSide(c, it); },
  videox: () => { const [c, it] = curItem(); it.video = null; touched(c, it); refreshSide(c, it); },
  // videos
  vfilt: (el) => { ui.f.videos = el.dataset.v; $$('[data-act="vfilt"]').forEach((b) => b.setAttribute('aria-pressed', String(b === el))); fillVideos(); },
  openvideo: (el) => { const v = S.videos.find((x) => x.id === el.dataset.id); if (v && v.status !== 'ready') { toast('This video is still uploading.'); return; } go('videos/' + el.dataset.id); },
  closevideo: () => { closeLayer(); go('videos'); },
  chapadd: () => { const v = curVideo(); const last = v.chapters[v.chapters.length - 1]; v.chapters.push({ t: last ? fmtDur(Math.min(v.duration, (parseInt(last.t) || 0) * 60 + (parseInt(last.t.split(':')[1]) || 0) + 20)) : '0:00', l: '' }); save(); openVideo(v.id); const ins = $$('#chaps [data-k="l"]'); if (ins.length) ins[ins.length - 1].focus(); },
  chapdel: (el) => { const v = curVideo(); v.chapters.splice(+el.dataset.i, 1); save(); openVideo(v.id); },
  poster: (el) => { const v = curVideo(); v.poster = +el.dataset.i; save(); openVideo(v.id); },
  vtt: () => pick('vtt'),
  copyembed: (el) => copy(`<video-player id="${el.dataset.id}"></video-player>`, 'Embed code copied.'),
  vdel: (el) => {
    const i = S.videos.findIndex((x) => x.id === el.dataset.id), v = S.videos[i];
    const users = allContent().filter((x) => x.video === v.id);
    confirmBox({ title: `Delete "${v.title}"?`, text: users.length ? `It is used in ${users.map((u) => `"${esc(u.title)}"`).join(', ')}. Those will show no video until you pick another.` : 'It is not used anywhere on the site.' }, () => {
      S.videos.splice(i, 1); users.forEach((u) => { const it = find(u.coll, u.id); it.video = null; });
      log(`Deleted video "${v.title}"`); save(); closeLayer(); go('videos');
      toast(`Deleted "${v.title}".`, { label: 'Undo', fn: () => { S.videos.splice(i, 0, v); users.forEach((u) => { const it = find(u.coll, u.id); if (it) it.video = v.id; }); save(); render(); } });
    });
  },
  // messages
  mfilt: (el) => { ui.f.messages = el.dataset.v; render(); },
  mreadall: () => { S.messages.forEach((m) => { m.unread = false; }); save(); render(); toast('All messages marked as read.'); },
  mlead: (el) => { const m = S.messages.find((x) => x.id === el.dataset.id); m.lead = !m.lead; save(); render(); toast(m.lead ? 'Marked as a lead.' : 'Lead mark removed.'); },
  marchive: (el) => { const m = S.messages.find((x) => x.id === el.dataset.id); m.archived = !m.archived; save(); go('messages'); toast(m.archived ? 'Archived.' : 'Moved back to the inbox.', { label: 'Undo', fn: () => { m.archived = !m.archived; save(); render(); } }); },
  mdel: (el) => { const i = S.messages.findIndex((x) => x.id === el.dataset.id), m = S.messages[i]; confirmBox({ title: `Delete the conversation with ${esc(m.name)}?`, text: 'The messages are removed from Studio. You can undo this for a few seconds.' }, () => { S.messages.splice(i, 1); save(); go('messages'); toast('Conversation deleted.', { label: 'Undo', fn: () => { S.messages.splice(i, 0, m); save(); render(); } }); }); },
  tpl: (el) => { const r = $('#reply'); r.value = el.dataset.t; autosize(r); r.focus(); },
  // assistant
  atgl: (el) => { const f = el.dataset.f; S.assistant[f] = !S.assistant[f]; el.setAttribute('aria-checked', String(S.assistant[f])); log(`AI assistant: ${f === 'on' ? (S.assistant.on ? 'switched on' : 'switched off') : f + ' ' + (S.assistant[f] ? 'on' : 'off')}`); save(); toast(f === 'on' ? (S.assistant.on ? 'Assistant is on. Visitors can ask questions.' : 'Assistant is off. Visitors see the contact options instead.') : 'Saved.'); },
  askq: (el) => { $('#ask-q').value = el.dataset.t; doAsk(); },
  runtests: (el) => {
    el.disabled = true; const grid = $$('#res-grid i'), bar = $('#run-bar'), total = S.assistant.lastRun.total;
    const stale = knowledge().filter((k) => !k.ok).length;
    const fails = stale ? [3, 17, 29] : [17, 29];
    grid.forEach((g) => { g.className = ''; }); bar.style.width = '0%'; $('#fail-list').innerHTML = '<span class="t-muted">Running…</span>';
    let i = 0;
    const t = setInterval(() => {
      if (i < total) { grid[i].className = fails.includes(i) ? 'f' : 'p'; i++; bar.style.width = (i / total * 100) + '%'; return; }
      clearInterval(t);
      const failText = [...(stale ? [['Q4', 'Used an old answer for an item that needs an update.']] : []), ['Q18', 'Mixed-language question got an English-only answer.'], ['Q30', 'Gave a latency number without a source.']];
      S.assistant.lastRun = { pass: total - fails.length, total, at: now(), fails, failText };
      log(`Ran the assistant tests: ${total - fails.length} of ${total} passed`); save();
      $('#fail-list').innerHTML = failList(S.assistant.lastRun); $('#run-when').textContent = 'Last run just now'; el.disabled = false;
      toast(`Test run finished: ${total - fails.length} of ${total} passed.`);
    }, 60);
  },
  reindex: () => {
    const bar = $('#idx-bar'); bar.style.display = 'block'; const i = $('i', bar); let p = 0;
    const t = setInterval(() => { p += 7; i.style.width = Math.min(100, p) + '%'; if (p >= 100) { clearInterval(t); knowledge().forEach(({ x }) => { S.assistant.indexed[x.id] = now(); const it = find(x.coll, x.id); if (it) it.pending = false; }); log('Updated the assistant knowledge'); save(); render(); toast('The assistant now knows your latest published work.'); } }, 60);
  },
  // settings
  setjump: (el) => { const t = document.getElementById(el.dataset.t); if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' }); },
  stgl: (el) => { const f = el.dataset.f; ui.set[f] = !ui.set[f]; el.setAttribute('aria-checked', String(ui.set[f])); dirtySettings(); },
  skx: (el) => { ui.set.skills[+el.dataset.g].items.splice(+el.dataset.i, 1); dirtySettings(); render(); const i = $(`[data-skc="${el.dataset.g}"]`); if (i) i.focus(); },
  skdel: (el) => { const g = ui.set.skills[+el.dataset.g]; confirmBox({ title: `Remove the "${esc(g.g)}" group?`, text: `Its ${g.items.length} skills will be removed too. Nothing changes on the site until you save.`, ok: 'Remove' }, () => { ui.set.skills.splice(+el.dataset.g, 1); dirtySettings(); render(); }); },
  skadd: () => { ui.set.skills.push({ g: 'New group', items: [] }); dirtySettings(); render(); const ins = $$('[data-skg]'); const last = ins[ins.length - 1]; if (last) { last.focus(); last.select(); } },
  setsave: () => { S.settings = clone(ui.set); ui.setDirty = false; log('Updated site settings'); save(); showSavebar(); toast('Saved. The site is updated.', { label: 'View', fn: () => open('index.html', '_blank') }); },
  setdiscard: () => { ui.set = clone(S.settings); ui.setDirty = false; render(); toast('Changes discarded.'); },
  photo: () => pick('photo'),
  photox: () => { ui.set.photo = null; dirtySettings(); render(); },
  resume: () => pick('resume'),
  export: () => { const blob = new Blob([JSON.stringify(S, null, 2)], { type: 'application/json' }); const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = `studio-backup-${new Date().toISOString().slice(0, 10)}.json`; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 1000); log('Downloaded a backup'); save(); toast('Backup downloaded.'); },
  reset: () => confirmBox({ title: 'Reset the mock-up?', text: 'Everything you added or changed in Studio is replaced with the sample content. This cannot be undone.', ok: 'Reset' }, () => { try { localStorage.removeItem(KEY); } catch (e) { /* ignore */ } S = load(); ui.set = null; ui.setDirty = false; go('dashboard'); toast('Sample content restored.'); }),
  // security
  addpk: () => {
    modal(`<div style="display:flex;flex-direction:column;align-items:center;gap:12px;text-align:center"><div class="si-fp" id="fp2">${ic('fp')}</div><h2>Add a passkey</h2><p>Confirm with your fingerprint, face or device PIN.</p><button type="button" class="b ghost" data-close>Cancel</button></div>`);
    setTimeout(() => { const fp = $('#fp2'); if (!fp) return; fp.classList.add('done'); fp.innerHTML = ic('check'); setTimeout(() => { closeLayer(); const phone = /iPhone|Android/.test(navigator.userAgent); S.security.passkeys.push({ id: uid('k'), name: phone ? 'Phone · new passkey' : 'Security key · new passkey', kind: phone ? 'phone' : 'key', added: now(), last: now() }); log('Added a passkey'); save(); render(); toast('Passkey added.'); }, 500); }, 1300);
  },
  rmpk: (el) => { if (S.security.passkeys.length <= 1) { toast('Keep at least one passkey so you can sign in.'); return; } const k = S.security.passkeys.find((x) => x.id === el.dataset.id); confirmBox({ title: `Remove "${esc(k.name)}"?`, text: 'That device will no longer be able to sign in to Studio.', ok: 'Remove' }, () => { S.security.passkeys = S.security.passkeys.filter((x) => x.id !== k.id); log(`Removed passkey "${k.name}"`); save(); render(); toast('Passkey removed.'); }); },
  codes: () => { const codes = Array.from({ length: 8 }, () => Math.random().toString(36).slice(2, 6).toUpperCase() + '-' + Math.random().toString(36).slice(2, 6).toUpperCase()); modal(`<h2>Backup codes</h2><p>Each code works once if you lose your passkeys and your phone. Keep them somewhere safe and offline.</p><div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;font:13px var(--code);padding:12px;border-radius:10px;background:var(--bg);border:1px solid var(--line)">${codes.map((c) => `<span>${c}</span>`).join('')}</div><p style="font-size:12px">Sample codes. The real ones are shown once, when you turn on the app.</p><div class="acts"><button type="button" class="b" id="cp-codes">${ic('copy')}Copy</button><button type="button" class="b go" data-close>Done</button></div>`); $('#cp-codes').addEventListener('click', () => copy(codes.join('\n'), 'Codes copied.')); },
  // sign in
  sipk: () => renderSignin('passkey'),
  sicode: () => renderSignin('code'),
  sistart: () => renderSignin('start'),
};
function copy(text, msg) { (navigator.clipboard ? navigator.clipboard.writeText(text) : Promise.reject()).then(() => toast(msg), () => toast(msg)); }
function doAsk() {
  const q = $('#ask-q').value.trim(); if (!q) { $('#ask-q').focus(); return; }
  const out = $('#ans'); out.innerHTML = '<div class="ans"><span class="t-muted">Thinking…</span></div>';
  setTimeout(() => {
    const a = answer(q);
    out.innerHTML = `<div class="ans"><span>${esc(a.text)}</span>${S.assistant.showSources && a.src.length ? `<div class="srcs">${a.src.map((x) => x.coll === 'settings' ? `<a href="#/settings">${esc(x.title)}</a>` : `<a href="#/${x.coll}/${x.id}">${esc(x.title)}</a>`).join('')}</div>` : ''}${!a.src.length && S.assistant.on ? '<span class="t-muted" style="font-size:12px">No source found, so the assistant does not guess. This is on purpose.</span>' : ''}</div>`;
  }, 450);
}

// ---------- Global events ----------
document.addEventListener('click', (e) => {
  if (menuEl && !e.target.closest('.menu.fl') && !e.target.closest('[aria-haspopup="menu"]')) closeMenu();
  const closer = e.target.closest('[data-close]');
  if (closer && (closer === e.target || closer.tagName === 'BUTTON')) { closeLayer(); return; }
  if (e.target.closest('.sx-side .sx-link, .sx-side .sx-brand') && $('#side').classList.contains('open')) A.burger();
  const el = e.target.closest('[data-act]');
  if (el && A[el.dataset.act]) {
    if (el.tagName === 'A') e.preventDefault();
    const inMenu = el.closest('.menu.fl');
    A[el.dataset.act](el, e);
    if (inMenu) closeMenu();
    return;
  }
  const cmd = e.target.closest('[data-cmd]');
  if (cmd) runCmd(cmd.dataset.cmd);
});
document.addEventListener('input', (e) => {
  const t = e.target;
  if (t.dataset.q !== undefined) {
    const c = t.dataset.q; ui.q[c] = t.value;
    if (c === 'videos') fillVideos();
    else if (c === 'messages') { const pos = t.selectionStart; render(); const n = $('[data-q="messages"]'); n.focus(); n.setSelectionRange(pos, pos); }
    else fillList(c);
    return;
  }
  if (t.dataset.f) {
    const [c, it] = curItem(); if (!it) return;
    const f = t.dataset.f;
    if (f.startsWith('metrics.')) it.metrics[f.split('.')[1]] = t.value;
    else if (f === 'publishAt') it.publishAt = new Date(t.value).getTime() || now() + D;
    else if (['status', 'type', 'category', 'topic', 'video'].includes(f)) return; // handled on change
    else it[f] = t.value;
    if (f === 'title') { autosize(t); if (!it.slugLocked) { it.slug = slugify(it.title); const s = $('[data-f="slug"]'); s.value = it.slug; s.size = Math.max(8, it.slug.length + 1); } }
    if (f === 'summary') autosize(t);
    if (f === 'slug') { it.slugLocked = true; t.value = slugify(t.value.replace(/\s/g, '-')) || ''; it.slug = t.value; t.size = Math.max(8, t.value.length + 1); }
    if (['title', 'summary', 'slug', 'seoTitle', 'seoDesc'].includes(f)) {
      const seoT = it.seoTitle || it.title || 'Untitled', seoD = it.seoDesc || it.summary || 'Add a summary so search engines show a good description.';
      const ct = $('[data-count="seoTitle"]'), cd = $('[data-count="seoDesc"]');
      if (ct) { ct.textContent = `${seoT.length} / 60`; ct.classList.toggle('over', seoT.length > 60); }
      if (cd) { cd.textContent = `${seoD.length} / 160`; cd.classList.toggle('over', seoD.length > 160); }
      const sp = $('#serp'); if (sp) sp.innerHTML = `<small>abhishekmaurya.dev › ${COLL[c].base} › ${esc(it.slug || 'untitled')}</small><b>${esc(seoT)} · Abhishek Maurya</b><span>${esc(seoD.slice(0, 160))}</span>`;
    }
    touched(c, it); return;
  }
  if (t.dataset.vf) { const v = curVideo(); if (!v) return; v[t.dataset.vf] = t.value; if (t.dataset.vf !== 'usedIn') saveSoon(); return; }
  if (t.dataset.vch !== undefined) { const v = curVideo(); v.chapters[+t.dataset.vch][t.dataset.k] = t.value; saveSoon(); return; }
  if (t.dataset.sf) { ui.set[t.dataset.sf] = t.value; dirtySettings(); return; }
  if (t.dataset.skg !== undefined) { ui.set.skills[+t.dataset.skg].g = t.value; dirtySettings(); return; }
  if (t.dataset.af) { const v = t.dataset.af === 'limit' ? Math.max(100, +t.value || 100) : t.value; S.assistant[t.dataset.af] = v; saveSoon(); return; }
  if (t.dataset.otp !== undefined) { t.value = t.value.replace(/\D/g, '').slice(0, 1); if (t.value) { const n = $(`[data-otp="${+t.dataset.otp + 1}"]`); if (n) n.focus(); else $('[data-form="otp"] button[type="submit"]').focus(); } return; }
  if (t.id === 'reply') autosize(t);
});
document.addEventListener('change', (e) => {
  const t = e.target;
  if (t.dataset.sort) { ui.sort[t.dataset.sort] = t.value; fillList(t.dataset.sort); return; }
  if (t.dataset.wtype !== undefined) { ui.f.wtype = t.value; fillList('writing'); return; }
  if (t.dataset.f && ['status', 'type', 'category', 'topic', 'video'].includes(t.dataset.f)) {
    const [c, it] = curItem(); if (!it) return;
    const f = t.dataset.f;
    if (f === 'status') {
      if (t.value === 'published') { if (!it.title.trim()) { toast('Add a title before publishing.'); t.value = it.status; return; } publish(c, it, { quiet: true }); toast('Published. It is live on the site now.'); render(); return; }
      if (t.value === 'scheduled') { if (!it.title.trim()) { toast('Add a title before scheduling.'); t.value = it.status; return; } it.status = 'scheduled'; it.publishAt = it.publishAt && it.publishAt > now() ? it.publishAt : now() + D; log(`Scheduled "${it.title}" for ${fmtDT(it.publishAt)}`); toast(`Scheduled for ${fmtDT(it.publishAt)}.`); }
      if (t.value === 'draft') { if (it.status === 'published') { unpublish(c, it); } else it.status = 'draft'; }
      it.updated = now(); save(); render(); return;
    }
    it[f] = t.value || null;
    if (f === 'video' && it.video) { const v = S.videos.find((x) => x.id === it.video); if (v && !v.usedIn) v.usedIn = it.id; }
    touched(c, it); refreshSide(c, it); return;
  }
  if (t.dataset.vf === 'usedIn') { const v = curVideo(); v.usedIn = t.value || null; if (v.usedIn) { const x = find('projects', v.usedIn) || find('writing', v.usedIn); if (x && !x.video) x.video = v.id; } save(); toast(v.usedIn ? `Linked to "${titleOf(v.usedIn)}".` : 'Not linked to anything now.'); return; }
  if (t.dataset.sf) { ui.set[t.dataset.sf] = t.value; dirtySettings(); return; }
  if (t.dataset.af === 'model') { toast(`Model set to ${t.value}.`); }
});
document.addEventListener('keydown', (e) => {
  const t = e.target;
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { if (authed()) { e.preventDefault(); if ($('.pal-bg')) closeLayer(); else { closeMenu(); openPalette(); } } return; }
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's' && ui.editing) { e.preventDefault(); clearTimeout(saveT); save(); setSave('saved'); toast('Saved.'); return; }
  if (e.key === 'Escape') {
    if (menuEl) { const b = menuBtn; closeMenu(); if (b) b.focus(); return; }
    if ($('.drawer')) { A.closevideo(); return; }
    if (layer.innerHTML) { closeLayer(); return; }
    if ($('#side.open')) { A.burger(); return; }
  }
  if (t.matches && t.matches('[data-act][role="button"]') && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); t.click(); return; }
  if (t.dataset && t.dataset.chips !== undefined) {
    const [c, it] = curItem(); const f = t.dataset.chips;
    if ((e.key === 'Enter' || e.key === ',') && t.value.trim()) { e.preventDefault(); const v = t.value.trim().replace(/,$/, ''); if (!it[f].some((x) => x.toLowerCase() === v.toLowerCase())) it[f].push(v); touched(c, it); refreshSide(c, it); $(`[data-chips="${f}"]`).focus(); }
    else if (e.key === 'Enter') e.preventDefault();
    else if (e.key === 'Backspace' && !t.value && it[f].length) { it[f].pop(); touched(c, it); refreshSide(c, it); $(`[data-chips="${f}"]`).focus(); }
    return;
  }
  if (t.dataset && t.dataset.skc !== undefined) {
    const g = ui.set.skills[+t.dataset.skc];
    if (e.key === 'Enter' && t.value.trim()) { e.preventDefault(); const v = t.value.trim(); if (!g.items.some((x) => x.toLowerCase() === v.toLowerCase())) g.items.push(v); dirtySettings(); render(); const n = $(`[data-skc="${t.dataset.skc}"]`); n.focus(); }
    else if (e.key === 'Backspace' && !t.value && g.items.length) { g.items.pop(); dirtySettings(); render(); $(`[data-skc="${t.dataset.skc}"]`).focus(); }
    return;
  }
  if (t.dataset && t.dataset.otp !== undefined && e.key === 'Backspace' && !t.value) { const p = $(`[data-otp="${+t.dataset.otp - 1}"]`); if (p) { p.focus(); p.value = ''; } }
  if (t.id === 'reply' && e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); t.form.requestSubmit(); }
});
document.addEventListener('paste', (e) => {
  const t = e.target; if (!t.dataset || t.dataset.otp === undefined) return;
  const d = (e.clipboardData.getData('text') || '').replace(/\D/g, '').slice(0, 6); if (!d) return;
  e.preventDefault(); d.split('').forEach((ch, i) => { const inp = $(`[data-otp="${i}"]`); if (inp) inp.value = ch; });
});
document.addEventListener('submit', (e) => {
  const f = e.target; e.preventDefault();
  if (f.dataset.form === 'ask') doAsk();
  if (f.dataset.form === 'otp') {
    const code = $$('[data-otp]').map((i) => i.value).join('');
    const err = $('#si-err');
    if (code.length < 6) { err.textContent = 'Enter all 6 digits.'; return; }
    if (code === '000000') { tries++; $$('[data-otp]').forEach((i) => { i.value = ''; }); $('[data-otp="0"]').focus(); err.textContent = tries >= 5 ? 'Too many wrong tries. Studio is locked for 15 minutes. (Mock-up: reload to try again.)' : `That code is not right. ${5 - tries} ${5 - tries === 1 ? 'try' : 'tries'} left.`; if (tries >= 5) $$('[data-form="otp"] input, [data-form="otp"] button').forEach((x) => { x.disabled = true; }); return; }
    signedIn();
  }
  if (f.dataset.form === 'reply') {
    const m = S.messages.find((x) => x.id === f.dataset.id), r = $('#reply'), text = r.value.trim();
    if (!text) { r.focus(); return; }
    m.thread.push({ me: true, text, at: now() }); m.at = now(); m.unread = false; save(); render();
    const nr = $('#reply'); if (nr) nr.focus();
    toast(m.source === 'whatsapp' ? 'Sent on WhatsApp.' : `Email sent to ${m.contact}.`);
  }
});
addEventListener('beforeunload', (e) => { clearTimeout(saveT); save(); if (ui.setDirty) { e.preventDefault(); e.returnValue = ''; } });
addEventListener('storage', (e) => { if (e.key === KEY && !ui.editing) { S = load(); render(); } });

render();
})();

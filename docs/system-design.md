# Portfolio: system design and project setup

Status: setup decisions locked 18 Dec 2026 (section 17). Design final 20 Dec 2026 (section 19). Aligned with the mock-ups on 20 Dec 2026. Phase 0 (project setup) done 20 Dec 2026. Order of work re-planned 20 Dec 2026 (section 20). The step-by-step order of work is in [build-plan.md](build-plan.md).

The approved design and the working mock-ups (public site and Studio) are in [design-and-mockup.md](design-and-mockup.md) and `design/mockups/`.
Companion to the plan doc "Abhishek's portfolio: end-to-end plan v2", which covers what we build and in which phase. This file covers how it is built.

## 1. What this system is

One Next.js 16 application with two faces:

- **Public site** at `abhishekmaurya.dev`: Home (with About, Skills and Contact as sections), Projects, case studies, Writing, articles, Resume.
- **Studio** at `/studio`: an owner-only admin panel (Payload CMS 3) to write, upload and publish.

Three conversation channels sit on top: a contact form, a WhatsApp floating button (opens WhatsApp with a prefilled message; no API at launch) and an AI assistant that answers from published content.

The approved mock-ups in `design/mockups/` (`index.html` and its pages, `studio.html`) are the visual reference for every page and Studio screen.

There is exactly one privileged user: the owner. Visitors never log in.

## 2. Functional requirements

IDs are used in tests and commit messages (`FR-12`).

### Visitor

| ID | Requirement |
| --- | --- |
| FR-1 | See name, role, pitch, proof numbers and two actions on the first screen without scrolling |
| FR-2 | Browse all projects, filter by category with counts, search, and page through them |
| FR-3 | Read a case study: problem, role, workflow, architecture diagram, demo video, decisions, results, stack |
| FR-4 | Play a demo video with chapters and captions |
| FR-5 | Read About, skills (grouped) and the latest writing on Home |
| FR-6 | View the resume and download it as a PDF |
| FR-7 | Send a message through the contact form and get a confirmation email |
| FR-8 | Start a WhatsApp chat from the floating button with a prefilled message (QR code on desktop) |
| FR-9 | Ask the AI agent a question and get a cited answer, or a polite refusal if off-topic |
| FR-10 | Jump anywhere with the command palette (Ctrl+K) |
| FR-11 | Switch theme (dark, light, system) with no flash on load |
| FR-12 | Share any page and get a correct title, description and preview image |

### Owner (Studio)

| ID | Requirement |
| --- | --- |
| FR-20 | Log in with email and a long password, lock after 5 wrong tries (v1); passkey with a 6-digit backup code (v2, after a proof test) |
| FR-21 | Create, edit, preview, schedule, publish and unpublish a project or a writing item (article, note, video post) |
| FR-22 | Upload images (to R2) and videos (to Bunny) straight from the browser, with resume on network loss |
| FR-23 | Restore any earlier version of a document |
| FR-24 | Edit site settings: name, role line, "Open to work" badge, reply time, open to, contact links, resume PDF, skills, Home picks |
| FR-25 | Read all contact-form messages in one inbox, reply by email, mark leads, archive (WhatsApp chats stay in the WhatsApp app at launch) |
| FR-26 | See the AI agent's questions, answers and sources |
| FR-27 | Dashboard: drafts, recent edits, unread messages (v2); visitor numbers only once an analytics tool is chosen |
| FR-28 | Manage videos: upload, chapters, captions (.vtt), poster, embed code; warn before deleting a video in use (v2) |
| FR-29 | Test the AI assistant on a question, run the test set, set a monthly spend limit, and refresh its knowledge after edits (v3) |
| FR-30 | Security page: passkeys, backup codes, sign-in history, sign out everywhere (v2) |
| FR-31 | Autosave in the editor (v1); undo for deletes through trash (v2, after a proof test); Ctrl+K inside Studio (later) |

### System

| ID | Requirement |
| --- | --- |
| FR-40 | On publish: refresh affected pages, re-embed content for the agent, generate the share image |
| FR-41 | On unpublish or delete: remove the page, its embeddings and its cache entries |
| FR-42 | Keep deleted items in trash for 30 days so a delete can be undone |
| FR-43 | Back up the database nightly |

## 3. Non-functional requirements

| ID | Area | Target | How it is checked |
| --- | --- | --- | --- |
| NFR-1 | Performance | LCP under 2.0 s, INP at or under 200 ms, CLS under 0.1 on a mid-range Android over 4G | Lighthouse CI on every pull request |
| NFR-2 | Performance | Lighthouse 90+ in all four categories on mobile | Lighthouse CI |
| NFR-3 | Bundle | At most 150 KB of JavaScript (gzip) on Home before the 3D accent loads | Bundle-size check in CI |
| NFR-4 | Availability | Public pages stay up if the database, CMS or any third party is down | Pages are static; verified by a test that blocks the DB |
| NFR-5 | Security | No high or critical findings in dependency audit; OWASP Top 10 reviewed before launch | `pnpm audit` in CI, manual checklist |
| NFR-6 | Accessibility | WCAG 2.2 AA; fully usable by keyboard and with reduced motion | axe in Playwright, manual pass |
| NFR-7 | SEO | Every public page has unique title, description, canonical URL, share image, and is in the sitemap | Automated test over the sitemap |
| NFR-8 | Cost | Under $5 a month at 5,000 visits; hard spend caps on LLM, video and WhatsApp | Provider budgets and alerts |
| NFR-9 | Privacy | No tracking cookies; visitor messages stored only as needed to reply; a privacy page states this | Review |
| NFR-10 | Maintainability | TypeScript strict, zero lint errors, no `any` without a comment | CI |
| NFR-11 | Tests | Tests protect the real flows: login, publish and unpublish, access rules, contact form, the assistant (v3). No coverage percentage target | CI |
| NFR-12 | Recoverability | Restore from backup in under 1 hour; at most 24 hours of data lost | Restore rehearsed before launch |
| NFR-13 | Observability | Every server error is logged with a request id; alert on error spikes | Log drain and error tracker |
| NFR-14 | Browser support | Last 2 versions of Chrome, Safari, Firefox, Edge; iOS Safari 17+ | Playwright projects |

The numeric targets are proposals to agree on, not measurements.

## 4. Architecture

```mermaid
flowchart TB
  V[Visitor] --> CDN[CDN edge cache]
  O[Owner] --> ST[Studio /studio]
  CDN --> PUB[Public pages, static + revalidated]
  subgraph APP[One Next.js 16 app]
    PUB
    ST
    API[Route handlers /api/v1/*]
  end
  PUB -. reads at build / revalidate .-> DB[(Postgres + pgvector)]
  ST --> DB
  API --> DB
  ST --> R2[(R2: images, files)]
  ST --> BUN[(Bunny Stream: video)]
  API --> LLM[LLM gateway]
  API --> RL[(Rate limits: Postgres in v1)]
  API --> MAIL[Resend]
  WA[WhatsApp app] -. floating button link, no API .- V
```

Rules that hold everywhere:

1. **Public pages never query the database at request time.** They are generated and cached, then refreshed by tag when content is published.
2. **Only two things run on a server per request:** Studio and the API routes.
3. **Large files never pass through the app.** The browser uploads to R2 and Bunny using short-lived signed URLs that the server issues.
4. **Every outside service is wrapped** in one module under `src/server/integrations/`, so it can be swapped or mocked.

### Rendering and caching per route

| Route | Rendering | Cache | Refreshed by |
| --- | --- | --- | --- |
| `/`, `/projects`, `/writing`, `/resume` | Static | CDN, long-lived | Tag: `home`, `projects`, `writing`, `settings` |
| `/projects/[slug]`, `/writing/[slug]` | Static per slug | CDN, long-lived | Tag: `project:<slug>`, `writing:<slug>` |
| Contact (section of `/`) | Static shell, client form | CDN | Tag: `settings` |
| `/studio/**` | Dynamic, never cached | `no-store` | n/a |
| `/api/v1/**` | Dynamic | `no-store` | n/a |
| Share images | Generated on publish, stored in R2 | CDN | Publish hook |

## 5. Project structure

Feature-based: code that changes together lives together. Shared, generic pieces live in `components/ui` and `lib`.

```
portfolio/
├─ docs/                      Design docs, ADRs, runbooks
│  ├─ system-design.md        This file
│  ├─ adr/                    One short file per decision (0001-payload-cms.md)
│  └─ runbooks/               restore-backup.md, rotate-secrets.md
├─ public/                    Static files: fonts, favicon, robots.txt
├─ src/
│  ├─ app/
│  │  ├─ (site)/              Public pages
│  │  │  ├─ layout.tsx
│  │  │  ├─ page.tsx                  Home
│  │  │  ├─ projects/page.tsx         Project list (projects.html)
│  │  │  ├─ projects/[slug]/page.tsx  Case study (case-study.html)
│  │  │  ├─ writing/page.tsx          Writing list (writing.html)
│  │  │  ├─ writing/[slug]/page.tsx   Article (article.html)
│  │  │  ├─ resume/page.tsx
│  │  │  └─ privacy/page.tsx
│  │  ├─ (payload)/studio/    Studio and Payload's own routes (generated, do not hand-edit)
│  │  ├─ api/v1/              Our own endpoints
│  │  │  ├─ chat/route.ts
│  │  │  ├─ contact/route.ts
│  │  │  ├─ uploads/sign/route.ts
│  │  │  └─ health/route.ts
│  │  ├─ sitemap.ts, robots.ts, manifest.ts
│  │  └─ global-error.tsx, not-found.tsx
│  ├─ payload.config.ts       Payload config (Studio at /studio, GraphQL off)
│  ├─ cms/                    Everything Payload
│  │  ├─ collections/         Projects.ts, Writing.ts, Videos.ts, Media.ts, Leads.ts, Messages.ts, …
│  │  ├─ globals/             SiteSettings.ts, Home.ts, About.ts, AgentSettings.ts
│  │  ├─ views/               Custom Studio screens: Dashboard, Videos, Messages, Assistant, Security, Login
│  │  ├─ blocks/              Editor blocks: Diagram, Video, MetricRow, Gallery, Code
│  │  ├─ access/              isOwner.ts, publishedOnly.ts
│  │  ├─ hooks/               afterPublish.ts (revalidate, embed, share image)
│  │  └─ fields/              Reusable field groups: slug, seo
│  ├─ features/               One folder per product feature
│  │  ├─ home/                sections/ (Hero, Glance, Demo, Work, Flow, Process, Evals, Skills, Notes, About)
│  │  ├─ projects/            ProjectCard, ProjectList, filters.ts, queries.ts
│  │  ├─ case-study/          components/, diagram/
│  │  ├─ writing/             WritingRow, WritingList, Article, Toc, CodeBlock
│  │  ├─ video/               Player (chapters, captions)
│  │  ├─ resume/              overlay, pdf link
│  │  ├─ contact/             ContactSection, ContactForm, IstClock, schema.ts, actions.ts
│  │  ├─ agent/               AgentPanel, retrieval.ts, prompt.ts
│  │  ├─ whatsapp/            WhatsAppButton (link and QR only)
│  │  └─ command-palette/
│  ├─ components/
│  │  ├─ ui/                  Buttons, dialog, input: generic, no business logic
│  │  ├─ layout/              Header, footer, theme toggle
│  │  └─ motion/              Reveal, SplitText, PageTransition
│  ├─ server/                 Server-only code (never imported by client components)
│  │  ├─ integrations/        bunny.ts, r2.ts, resend.ts, llm.ts, embeddings.ts, turnstile.ts
│  │  ├─ rate-limit.ts
│  │  ├─ http.ts              Response helpers, error envelope, request id
│  │  └─ logger.ts
│  ├─ lib/                    Pure helpers usable anywhere: dates, slug, cn
│  ├─ config/                 env.ts (validated), site.ts, limits.ts
│  ├─ styles/                 globals.css, tokens.css
│  └─ types/                  Shared types; payload-types.ts is generated
├─ tests/
│  ├─ e2e/                    Playwright: one file per user flow
│  ├─ evals/                  promptfoo config and the agent question set
│  └─ fixtures/               Sample projects and seed data
├─ scripts/                   seed.ts, backup.ts, reindex.ts
├─ .github/workflows/         ci.yml, lighthouse.yml, backup.yml
├─ next.config.ts
├─ eslint.config.mjs, .prettierrc.json, tsconfig.json, vitest.config.mts, playwright.config.ts
├─ docker-compose.yml          Local Postgres 17 + pgvector on port 5434
├─ .env.example               Every variable, no values
└─ README.md
```

### Placement rules

| If the code is… | It goes in… |
| --- | --- |
| A page or route | `src/app` and stays thin: fetch, then render a feature component |
| UI or logic for one feature | `src/features/<feature>` |
| A generic UI primitive used by 2+ features | `src/components/ui` |
| A call to an outside service | `src/server/integrations` |
| A Payload schema, access rule or hook | `src/cms` |
| A pure function with no I/O | `src/lib` |
| A limit, key name or constant | `src/config` |

Import direction is one way: `app → features → components/server/lib → config`. A feature never imports another feature; shared code moves down. This is enforced by a lint rule.

### Naming

- Files: `kebab-case.ts`; React components `PascalCase.tsx`; Payload collections `PascalCase.ts`.
- Unit tests sit next to the file: `slug.ts`, `slug.test.ts`.
- One exported component per file. No default exports except where Next.js requires them.
- Route handlers contain no business logic: they validate, call one function, shape the response.

## 6. Data model

| Collection | Key fields | Notes |
| --- | --- | --- |
| `users` | email, name, TOTP secret (encrypted), backup code hashes | Exactly one row; sign-up disabled |
| `passkeys` | user, credential id (unique), public key, counter, device label, last used | At least one must remain |
| `sign-ins` | user, method, device, place (country), result, at | Shown on the Security page |
| `projects` | title, slug (unique), summary, category, year, tools[], metrics (latency, accuracy, cost), body blocks, cover, video, featured, hide customer names, SEO title and description, order, status, publish at | Drafts, versions, autosave, trash on |
| `writing` | title, slug (unique), type (article, note, video), topic, tags[], summary, body blocks, cover, video, read minutes, SEO, status, publish at | Drafts, versions, autosave, trash on |
| `media` | file key, alt text, width, height, kind | Image and file records for R2 |
| `videos` | Bunny video id, title, duration, poster, chapters[], captions file, status (uploading, processing, ready) | "Used in" computed from projects and writing |
| `faq` | question, answer | Feeds the agent |
| `leads` | source, name, contact, role line, is lead, archived, unread, last message at | One per person |
| `messages` | lead (relation), direction (in, out), body, sent at, email id | Form messages and email replies |
| `activity` | action, item type, item id, title, at | Feeds the dashboard and Security activity |
| `eval-runs` | passed, total, failures[], ran at | Assistant test runs |
| `chunks` | source type, source id, text, embedding (vector), updated at | Written only by the publish hook |

Indexes: unique on every `slug` and on `passkeys.credential_id`; btree on `projects(status, order)`, `writing(status, publish_at)` and `messages(lead, sent_at)`; an HNSW index on `chunks.embedding`.

Globals: `site-settings` (name, role line, bio, photo, open to work on/off and text, reply time, open to, contact links, WhatsApp number and message, resume PDF and on/off, skills groups, Home picks), `home` (hero, proof numbers, demo video, flow, process, evals), `about`, `agent-settings` (on/off, show sources, monthly limit, model).

## 7. API design

### Two API surfaces

1. **Payload's generated REST API** under `/api/<collection>`. Used by Studio. Public reads are limited by access rules (section 9). GraphQL is switched off: nothing needs it and it widens the attack surface.
2. **Our own endpoints** under `/api/v1/…` for things Payload does not do.

### Conventions for `/api/v1`

- **Versioned path.** A breaking change means `/api/v2`, never a silent change.
- **JSON in, JSON out**, `Content-Type: application/json`, except the chat stream.
- **Validation at the edge.** Every body and query is parsed with a Zod schema shared with the client; unknown fields are rejected.
- **Nouns for resources, verbs only for actions** (`POST /contact`, `POST /chat`).
- **Request id.** Every response carries `X-Request-Id`, also written to logs.
- **Idempotency.** `POST /contact` accepts an `Idempotency-Key` header, so a double-click cannot send two messages. The webhook is idempotent by provider message id.

### One error shape

```json
{
  "error": {
    "code": "rate_limited",
    "message": "Too many messages. Try again in 42 seconds.",
    "requestId": "req_01J…",
    "details": { "retryAfter": 42 }
  }
}
```

| Status | Used for | `code` |
| --- | --- | --- |
| 400 | Malformed JSON | `bad_request` |
| 401 | No or invalid session | `unauthenticated` |
| 403 | Session valid but not allowed; failed Turnstile | `forbidden` |
| 404 | Not found, and also for unpublished content | `not_found` |
| 409 | Duplicate idempotency key with a different body | `conflict` |
| 413 | Body or upload too large | `payload_too_large` |
| 422 | Valid JSON that fails validation; field errors in `details` | `validation_failed` |
| 429 | Rate limit; `Retry-After` header set | `rate_limited` |
| 500 | Our bug; no internals leaked | `internal` |
| 503 | A dependency is down or the spend cap is reached | `unavailable` |

### Endpoints

| Method and path | Caller | Auth | Purpose |
| --- | --- | --- | --- |
| `POST /api/v1/contact` | Visitor | Turnstile token | Validate, store lead, email owner and visitor |
| `POST /api/v1/chat` | Visitor | Turnstile on first message, signed session cookie after | Retrieve, stream an answer with citations |
| `POST /api/v1/messages/reply` | Studio | Owner session | Send an email reply to a contact-form lead |
| `POST /api/v1/assistant/evals` | Studio | Owner session | Run the 40-question test set |
| `POST /api/v1/auth/passkey/*` | Owner | WebAuthn challenge | Register and verify passkeys |
| `POST /api/v1/uploads/sign` | Studio | Owner session | Issue a short-lived signed upload URL for R2 or Bunny |
| `POST /api/v1/revalidate` | Publish hook | Shared secret | Refresh cache tags |
| `GET /api/v1/health` | Uptime monitor | None | Liveness; reports no internals |

WhatsApp Cloud API endpoints (webhook, reply) come later with the WhatsApp bot project, not at launch.

## 8. Pagination

Public pages are static and small, so most pagination lives in Studio and in the inbox. Two styles, each where it fits:

| Where | Style | Parameters | Why |
| --- | --- | --- | --- |
| Collections (projects, writing, media, leads) | Offset | `?page=1&limit=12`, default 12, max 50 | Payload's native style; totals and page numbers are useful in an admin list |
| Message threads, agent logs | Cursor | `?cursor=<opaque>&limit=30`, max 100 | Append-heavy data; offset pages shift while new rows arrive |
| Public Work and Writing pages | None until 24 items, then "Load more" backed by static pages | n/a | Keeps pages static and crawlable |

Every list response has the same envelope:

```json
{ "data": [], "page": { "limit": 12, "total": 37, "next": "…", "prev": null } }
```

Sorting is always explicit and stable (`order`, then `id`), so two requests never return the same row twice.

## 9. Authentication and authorization

### Authentication (who are you)

- **Owner only.** One account. Public sign-up is disabled in config, not just hidden.
- **Session:** Payload's HTTP-only, `Secure`, `SameSite=Lax` cookie. No tokens in `localStorage`.
- **Second factor:** v1 uses a long password plus the login lock. v2 adds a passkey with a TOTP backup as a custom step, because Payload has none built in; a small proof test comes first.
- **Brute force:** 5 failed logins lock the account for 15 minutes, plus an IP rate limit.
- **Session length:** 7 days, sliding; re-authentication required to change the password or second factor.
- **CSRF:** state-changing routes accept requests only from the site's own origin.
- **Password:** minimum 14 characters, stored hashed by Payload; reset by email only.
- **Visitors** have no accounts. The chat uses an anonymous signed cookie only to count messages.
- **Machines:** the publish hook is authenticated by a shared secret, compared in constant time.

### Authorization (what may you do)

| Resource | Public | Owner | System |
| --- | --- | --- | --- |
| Projects, writing | Read where `status = published` | All | Read |
| FAQ | Read | All | Read |
| Media, videos | Read if referenced by published content | All | Read |
| Globals | Read | All | Read |
| Leads, messages, activity, sign-ins, passkeys | None | All | Create |
| Chunks | None | Read | Create, delete |
| Users | None | Read and update self | None |

Rules:

- Access is denied by default; each collection states its rules in `src/cms/access`.
- Drafts and old versions are never readable publicly, including through the API.
- An unpublished item returns 404, not 403, so its existence is not revealed.
- Sensitive fields (contact details on leads) have field-level rules as well.

## 10. Rate limiting and abuse control

Sliding-window limits stored in Postgres in v1 (one small table, works locally and online with no extra service); move to Redis (Upstash) only if traffic needs it. Keys use a salted hash of the IP, never the raw IP. Limits live in `src/config/limits.ts`.

| Route | Key | Limit | On exceed |
| --- | --- | --- | --- |
| `POST /api/v1/contact` | IP | 5 per hour | 429 |
| `POST /api/v1/chat` | Session and IP | 6 per minute, 20 per day | 429 with a friendly message |
| Chat, global | Whole site | Daily token budget | 503 and "email me instead" |
| Studio login | IP and account | 5 per 15 minutes | 429, then account lock |
| `POST /api/v1/uploads/sign` | Owner | 60 per hour | 429 |
| Public Payload reads | IP | 60 per minute | 429 |
| Everything else under `/api` | IP | 120 per minute | 429 |

Every 429 carries `Retry-After` and `RateLimit-Limit`, `RateLimit-Remaining`, `RateLimit-Reset` headers.

Extra layers: Cloudflare Turnstile on the contact form and the first chat message; input caps (500 characters per chat message, 4,000 per contact message, 64 KB per JSON body); upload caps (10 MB images, 500 MB video, type checked by content, not extension); provider spend caps on LLM and Bunny.

The numbers are starting values to tune after launch.

## 11. Security baseline

- **Headers:** Content-Security-Policy with nonces, HSTS, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, frame-ancestors none (Studio preview excepted).
- **Secrets:** only in the host's environment settings; `.env.example` lists names. The repo is public, so a secret scanner runs on every push.
- **Input:** validated with Zod on the server even when the client already validated.
- **Output:** rich text rendered from structured blocks, never from raw HTML.
- **LLM:** retrieved text is treated as untrusted; the agent has read-only tools; output is checked before display.
- **Uploads:** signed URLs expire in minutes and are scoped to one object.
- **Dependencies:** lockfile committed, weekly update PRs, audit in CI.
- **Logs:** no message bodies, tokens or emails in logs; request ids only.

## 12. Events and background work

| Trigger | Work | Failure handling |
| --- | --- | --- |
| Publish or update | Revalidate tags, re-chunk and embed, build share image | Retried 3 times; a failed step shows a warning in Studio and does not block the publish |
| Unpublish or delete | Remove chunks, revalidate, delete share image | Same |
| Contact form | Store lead, send two emails | Lead is stored even if email fails |
| Nightly | Database dump to R2, keep 14 days | Alert if a backup is missed |

## 13. Observability

- Structured JSON logs with level, request id, route, duration, status.
- An error tracker for server and client exceptions, with source maps.
- LLM traces (question, retrieved chunks, answer, tokens, cost) in Langfuse.
- Privacy-friendly page analytics, no cookies.
- An external uptime check on `/` and `/api/v1/health`.
- Alerts: error-rate spike, backup missed, any spend cap at 80%.

## 14. Testing

| Layer | Tool | Covers |
| --- | --- | --- |
| Unit | Vitest | `lib`, schemas, rate-limit logic, retrieval ranking |
| Integration | Vitest with a test Postgres | Access rules, publish hook, API handlers, passkey and code login |
| End to end | Playwright | Each FR flow on desktop and mobile, both themes |
| Accessibility | axe in Playwright | Every public page |
| Visual | Playwright screenshots | Every public page at 1440, 768 and 375 px, both themes, compared with the mock-ups. Studio is not screenshot-tested |
| Performance | Lighthouse CI | Budgets in section 3 |
| AI evaluation | promptfoo | 40-question set: faithfulness, refusals, injection attempts |

The rule: a bug fix starts with a failing test.

## 15. Code quality and workflow

- **Language:** TypeScript `strict`, `noUncheckedIndexedAccess` on. No `any` without a reason in a comment.
- **Lint and format:** ESLint (Next.js rules) and Prettier, in CI. Biome was the first choice but Windows Application Control blocks its program on the owner's laptop (20 Dec 2026).
- **Package manager:** pnpm 10; Node 24 LTS pinned in `.nvmrc` and `package.json`.
- **Branches:** `main` is always deployable. Work happens on `feat/…`, `fix/…`, `chore/…` and merges by pull request.
- **Commits:** Conventional Commits (`feat(agent): add citations`).
- **Pull request checks, all required:** typecheck, lint, unit and integration tests, build, e2e against the preview, Lighthouse budgets, agent evals when `features/agent` changes.
- **Decisions:** anything non-obvious gets a short ADR in `docs/adr`.
- **Environment variables:** read only through `src/config/env.ts`, which validates them at startup and fails the build if one is missing.

### Environments

| Environment | Purpose | Data |
| --- | --- | --- |
| Local | Development | Local or branch database, seeded with sample projects |
| Preview | One per pull request | A separate preview database; test keys for every provider |
| Production | Live site | Real data; only `main` deploys here |

## 16. Decisions already made

| Decision | Choice |
| --- | --- |
| Framework | Next.js 16, React 19, TypeScript |
| CMS | Payload 3 inside the same app |
| Database | Postgres (Neon) with pgvector |
| Files and video | Cloudflare R2 (images, files, v1 demo MP4s), Bunny Stream from v2 |
| Hosting | Open until before v1 goes live. Vercel Hobby only allows non-commercial use: fine for a job portfolio; if the site will bring freelance or consulting work, use Vercel Pro, Railway or similar (reviewed 20 Dec 2026) |
| Budget | About ₹170–200 a month plus the domain, roughly ₹3,000–3,500 a year |
| Cloudflare's role | Registrar, DNS, R2, Turnstile, Email Routing. No proxy, Workers or Pages |
| WhatsApp at launch | A floating button only: it opens WhatsApp with a prefilled message (QR on desktop, app on phone). No bot and no automatic replies; the owner answers by hand. (decided 18 Dec 2026) |
| WhatsApp bot later | A separate project: the existing n8n chatbot moved to the owner's own n8n account and number |
| Look | Ivory Gold (light: ivory, navy text, gold accent) as the default, with Midnight Sapphire (navy and gold) as the dark mode behind a light/dark switch. Marcellus + DM Sans fonts. Mock-up in `design/mockups/`; full detail in `design-and-mockup.md` |
| Domain | `abhishekmaurya.dev`, subdomains for future apps |
| Repo and folder | `portfolio` |
| Company work | Real demos recorded by the owner, customer data masked |
| Real project content | Added in a content sprint after the site is built; sample projects until then |

## 17. Setup decisions (locked 18 Dec 2026)

All nine points were accepted as recommended. Each can be changed later.

1. **Structure:** feature folders, as in section 5.
2. **Second factor for Studio:** passkey, with a TOTP app as backup. Moved to v2 on 20 Dec 2026; v1 uses a long password and the login lock.
3. **API versioning:** keep `/api/v1` for our endpoints.
4. **Rate limits and NFR targets:** start with the numbers in sections 3 and 10; tune after launch.
5. **Preview database:** one shared preview database, inside the free tier.
6. **Error tracker:** Sentry free tier.
7. **Hosting:** Vercel Hobby at launch (see section 16).
8. **Package manager:** pnpm.
9. **Monorepo:** one app now. Future apps on subdomains get their own repos unless they share code.

## 18. Not verified yet

These are design assumptions to confirm in phase 1, not facts checked against the tools:

- The exact folder Payload 3 generates for its admin routes, and that the admin path can be set to `/studio`.
- That Payload's generated REST API can be rate-limited per IP at the edge as section 10 assumes.
- Studio cold-start time on serverless hosting.
- That Lighthouse 90+ holds once the motion layer is added.
- That Payload's trash (soft delete) covers the Studio "Undo" and 30-day restore, and that the login screen and admin shell can be replaced with custom views to match `studio.html`.
- That a passkey-first login (WebAuthn) fits Payload's auth without replacing its session cookie.

## 19. Design final (20 Dec 2026)

The owner approved the design. The mock-ups in `design/mockups/` are the reference for the build:

- **Public site:** `index.html` (Home), `projects.html`, `writing.html`, `article.html`, `case-study.html`. Ivory Gold light theme with Midnight Sapphire dark theme. English-only copy.
- **Studio:** `studio.html`. Screens: sign-in, dashboard, projects, writing, editor, videos, messages, AI assistant, settings, security. Every screen and flow is described in `design-and-mockup.md` section 22. In the build this becomes Payload CMS at `/studio` with custom views where Payload's defaults differ from the mock-up (dashboard, inbox, assistant, security).
- **Studio is not linked from the public site** (no footer link, no Ctrl+K entry). The owner opens `/studio` directly. It is `noindex`.
- **Studio changes show on the site.** Publish, unpublish, edits, the header status badge, contact facts and skills all come from Studio data, not from code.

Older explorations (three-look canvases, reference screenshots, research notes) are not part of the build and were removed from the project folder.

## 20. Direction review (20 Dec 2026)

A review of the plan with the owner changed the order of work. Full detail is in [build-plan.md](build-plan.md) ("Direction").

| Decision | Before | Now |
| --- | --- | --- |
| Releases | One launch after all phases | v1 (public site, simple Studio, contact form, real content), v2 (video, custom Studio screens), v3 (AI assistant) |
| Content | Content sprint at the end | Content track starts now, in parallel; v1 needs 3+ real projects |
| Studio | Custom screens to match `studio.html` | Payload admin with our theme in v1; custom screens in v2 only where they earn the work |
| Outside services | Accounts in phase 0 | Local stand-ins (Docker Postgres, local files, Mailpit, Turnstile test keys) until a release goes live |
| Company work | Mask customer data | Written permission from the company first |
| AI assistant | Part of launch | v3, switched on for visitors only after 37 of 40 test questions pass |
| Tests | 80% coverage, screenshots of every screen | Tests on real flows; screenshots of public pages only |
| Domain | Bought last | Bought with v1 (needed to verify the contact-form email) |

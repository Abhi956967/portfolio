# Portfolio: build plan

Written 20 Dec 2026. This is the step-by-step plan to turn the approved mock-ups into the real site.

**Progress:** Phase 0 done (20 Dec 2026), waiting for the owner's check. Next: phase 1.

**The rule for the whole build:** the two mock-ups are the design. Every page and Studio screen is built to match them at 1440, 768 and 375 px, in light and dark mode. If the code and the mock-up disagree, the mock-up wins unless the owner decides otherwise.

| Mock-up (reference) | Becomes (real app) |
| --- | --- |
| `http://localhost:4173/index.html` and the pages it links to | The public site at `abhishekmaurya.dev` (in development: `http://localhost:3000`) |
| `http://localhost:4173/studio.html` | Studio at `abhishekmaurya.dev/studio` (in development: `http://localhost:3000/studio`) |

Read with:
- [system-design.md](system-design.md): stack, architecture, data model, API, security. How it is built.
- [design-and-mockup.md](design-and-mockup.md): every design decision. What it looks like and why.

## 1. Where things live

The real app is created in the same `portfolio` folder. The mock-ups and docs stay where they are.

```
portfolio/
├─ design/mockups/     The approved mock-ups (reference, not shipped)
├─ docs/               system-design.md, design-and-mockup.md, build-plan.md, adr/
├─ src/                The real app (Next.js 16 + Payload 3), see system-design.md section 5
├─ public/  tests/  scripts/
└─ package.json, next.config.ts, docker-compose.yml, …
```

To open the reference while building: `python -m http.server 4173` inside `design/mockups/`. The app runs on port 3000, so both can be open side by side.

## 2. Mock-up to code map

### Public site

| Mock-up | Route | Code (`src/…`) | Data from Studio |
| --- | --- | --- | --- |
| `index.html` header: monogram, name, role line, nav with sliding indicator, "Open to work" badge, light/dark, Resume | every page | `components/layout/Header.tsx`, `ThemeToggle.tsx`, `StatusBadge.tsx` | `site-settings`: name, role line, badge on/off and text, resume on/off |
| `index.html` `#hero` (live agent screen, chat lines, Multilingual badge) | `/` | `features/home/sections/Hero.tsx`, `AgentScreen.tsx` | `home` global |
| `#glance` (proof numbers) | `/` | `features/home/sections/Glance.tsx` | `home` global |
| `#demo` (demo player with chapters) | `/` | `features/home/sections/Demo.tsx` + shared `features/video/Player.tsx` | `home.demoVideo` → `videos` |
| `#work` (featured project cards) | `/` | `features/home/sections/Work.tsx` + `features/projects/ProjectCard.tsx` | `projects` where `featured` |
| `#flow` (architecture steps that light up) | `/` | `features/home/sections/Flow.tsx` | `home` global |
| `#process`, `#evals` | `/` | `features/home/sections/Process.tsx`, `Evals.tsx` | `home` global |
| `#stack` (8 skill groups) | `/` | `features/home/sections/Skills.tsx` | `site-settings.skills` |
| `#notes` (latest writing) | `/` | `features/home/sections/Notes.tsx` + `features/writing/WritingRow.tsx` | `writing`, newest 3 published |
| `#about` | `/` | `features/home/sections/About.tsx` | `about` global |
| `#talk` (Contact: statement, reply time, IST clock, open to, resume link; WhatsApp, email form, LinkedIn, GitHub) | `/#talk` | `features/contact/ContactSection.tsx`, `ContactForm.tsx`, `IstClock.tsx` | `site-settings`: reply time, open to, links |
| Footer (© line, back to top) | every page | `components/layout/Footer.tsx` | none |
| Ctrl K quick menu, phone menu sheet | every page | `features/command-palette/`, `components/layout/MobileMenu.tsx` | built at build time from published content |
| Ask AI buttons and slide-in chat with source chips | every page | `features/agent/AgentPanel.tsx` | answers from `/api/v1/chat` |
| WhatsApp floating button and panel | every page | `features/whatsapp/WhatsAppButton.tsx` | `site-settings.whatsapp` number and message |
| Resume preview overlay and PDF | `/resume` + overlay | `features/resume/` | `site-settings.resume` (PDF in R2) |
| `projects.html` (filters with counts, search, pagination) | `/projects` | `features/projects/ProjectList.tsx`, `filters.ts` | `projects` |
| `case-study.html` (hero, demo player, problem, how it works, what broke, results, WhatsApp) | `/projects/[slug]` | `features/case-study/` | one `projects` item |
| `writing.html` (topic and type filters, year headings, pagination) | `/writing` | `features/writing/WritingList.tsx` | `writing` |
| `article.html` (contents, copy buttons, share) | `/writing/[slug]` | `features/writing/Article.tsx`, `Toc.tsx`, `CodeBlock.tsx` | one `writing` item |
| `styles.css` | all | `styles/tokens.css` (colours, fonts, spacing), `styles/globals.css`, component CSS modules | none |
| `app.js` | all | split into the client components above; no global script | none |

### Studio

| Mock-up screen (`studio.html#/…`) | Studio route | How it is built |
| --- | --- | --- |
| Sign in (passkey, 6-digit code, lock after 5 tries) | `/studio/login` | Custom Payload login view; passkey via WebAuthn (SimpleWebAuthn), TOTP backup (otplib) |
| Shell: sidebar, top bar, Ctrl K, + New, light/dark | all | Payload admin with custom `Nav`, header actions and theme from the mock-up tokens |
| `#/dashboard` | `/studio` | Custom dashboard view: numbers, quick actions, recently edited, drafts and scheduled, unread messages, site status, activity |
| `#/projects`, `#/writing` (search, status tabs, bulk actions, row menu) | `/studio/collections/projects`, `…/writing` | Payload list view, styled; custom row actions (Duplicate, Feature on Home, View on site) |
| Editor (title, slug lock, rich text, side panel, autosave, Publish / Update site, preview) | `/studio/collections/<c>/<id>` | Payload edit view: Lexical rich text with our blocks, drafts + autosave, scheduled publish, live preview, SEO fields |
| `#/videos` and video drawer | `/studio/videos` | Custom view: direct upload to Bunny with a signed URL, progress, chapters, .vtt captions, poster, embed code, "used in" check |
| `#/messages` (inbox, filters, thread, templates, lead, archive) | `/studio/messages` | Custom view over `leads` + `messages`; replies by email (Resend). WhatsApp chats stay in the WhatsApp app at launch |
| `#/assistant` (try a question, run 40 tests, limit, model, knowledge) | `/studio/assistant` | Custom view over `agent-settings`, eval runs and `chunks` status |
| `#/settings` (profile, availability, links, resume, skills, Home picks, backup) | `/studio/globals/site-settings` | Payload global edit view with grouped tabs and a save bar |
| `#/security` (passkeys, backup codes, sign-in history, sign out everywhere) | `/studio/security` | Custom view over `users`, `passkeys`, `sign-ins` |

Undo after delete: Payload trash (soft delete) with a 6-second "Undo" toast; items are emptied from trash after 30 days.

## 3. Phases

Each phase ends with a gate. The next phase starts only when the gate passes and the owner has looked at it.

### Phase 0: Project setup

1. Create the Next.js 16 + Payload 3 app in `portfolio/` with pnpm, TypeScript strict, ESLint and Prettier.
2. Create accounts the owner controls: GitHub repo, Neon (Postgres), Vercel. Later phases add Cloudflare R2, Bunny, Resend, Upstash, Sentry.
3. `src/config/env.ts` with validation, `.env.example`, folder structure from system-design.md section 5.
4. CI: typecheck, lint, unit tests, build on every pull request. Preview deploy per branch.
5. Copy the fonts (Marcellus, DM Sans, JetBrains Mono) into `public/fonts`, self-hosted.

**Gate:** `pnpm dev` shows an empty page and `/studio` login on `localhost:3000`; CI is green; a preview URL works.

**Phase 0 result (20 Dec 2026):**

| Item | Status |
| --- | --- |
| App created: Next.js 16.4, Payload 3.97, React 19.2, TypeScript strict | Done |
| Studio at `/studio` (folder `src/app/(payload)/studio`), `noindex`, GraphQL off | Done |
| Folder structure from system-design.md section 5; Payload config in `src/payload.config.ts`, collections in `src/cms/collections` | Done |
| Local database: Postgres 17 + pgvector in Docker on port 5434 (`pnpm db:up`); port 5433 is used by another project | Done |
| `src/config/env.ts` checks every variable at startup; `.env.example` lists them; `.env` is git-ignored | Done |
| ESLint + Prettier, type check, unit and integration tests (4 passing), production build | Done, all pass |
| CI (type check, lint, format, tests with Postgres, build) and CodeQL on every push and pull request | Done, green |
| Public repo [Abhi956967/portfolio](https://github.com/Abhi956967/portfolio), commits use the GitHub noreply email | Done |
| Owner account in Studio | Owner creates it at `localhost:3000/studio` |
| GitHub security (section below) | Done |
| Vercel preview URL | Next: owner signs up for Vercel with the GitHub account |
| Fonts copied to `public/fonts` | Moved to phase 1, with the design tokens |

**GitHub setup (20 Dec 2026):**

| Setting | Value |
| --- | --- |
| `main` branch ruleset "Protect main" | No direct push, no force push, no delete; pull request required; CI `check` and CodeQL must pass and be up to date; squash merge only; linear history |
| Secret scanning and push protection | On: a commit with a key or token is refused |
| Dependabot | Alerts and security fix PRs on; weekly version updates (`.github/dependabot.yml`) |
| CodeQL | JavaScript/TypeScript and Actions, on every push, pull request and weekly |
| Private vulnerability reporting | On; `SECURITY.md` explains how to report |
| Actions token | Read-only by default; workflows ask only for what they need |
| Other | Wiki and projects off, branches deleted after merge, `CODEOWNERS`, pull request template |
| Git on this laptop | The repo pushes as `Abhi956967` through a repo-only credential helper; the other GitHub accounts on the laptop are untouched |

### Phase 1: Design system in code

1. Move every colour, font size, spacing step, radius and shadow from `styles.css` into `styles/tokens.css` for both themes (Ivory Gold, Midnight Sapphire).
2. Theme switch with no flash on load (script in `<head>`), saved in localStorage, same key for site and Studio.
3. Build the shared pieces: Header (glass, gold line, shrink and hide on scroll, sliding nav indicator, status badge), Footer, buttons, pills, chips, cards, skip link, focus ring, phone menu.
4. Motion helpers: reveal on scroll, reduced-motion support.

**Gate:** a `/dev/kit` page shows every piece in both themes and matches the mock-up side by side.

### Phase 2: Public pages with sample data

1. Build Home section by section in the order of the mock-up, using typed sample data in `tests/fixtures/` (the same sample text as the mock-up).
2. Build `/projects`, `/projects/[slug]`, `/writing`, `/writing/[slug]`, `/resume`, `/privacy`, `not-found`.
3. Ctrl K menu, WhatsApp button, Ask AI panel (canned answers for now), contact form (no sending yet).
4. SEO basics: titles, descriptions, canonical, share images, sitemap, robots.

**Gate:** each page matches its mock-up at 1440, 768 and 375 px in both themes (Playwright screenshots); Lighthouse mobile 90+; no horizontal scroll; keyboard works everywhere.

### Phase 3: Content model and publishing

1. Payload collections and globals from system-design.md section 6, with access rules (public reads published only).
2. Drafts, versions, autosave, scheduled publish, trash.
3. Seed script that loads the mock-up's sample projects, writing, videos, settings and skills.
4. Public pages read from Payload at build time; publish, unpublish and delete refresh the right pages by tag.

**Gate:** edit a project in the default Payload admin → Publish → the change shows on `/projects` and Home within seconds; unpublish hides it; drafts never show publicly.

### Phase 4: Studio to match the mock-up

1. Studio theme and shell (sidebar, top bar, + New, Ctrl K, light/dark).
2. Owner login: passkey first, 6-digit code as backup, lock after 5 wrong tries, 7-day session, sign-in history.
3. Dashboard, list views with bulk actions and row menu, editor side panel, preview, Undo toast.
4. Settings global with the save bar; Home picks; skills editor; resume upload.
5. Security page.

**Gate:** every Studio flow tested in the mock-up (create, autosave, publish, edit then "Update site", delete then Undo, search, settings save showing on Home) works for real; screens match `studio.html` at 1440, 768 and 375 px.

### Phase 5: Media and video

1. Images: direct upload to R2 with signed URLs; sizes generated; alt text required.
2. Videos: direct upload to Bunny, progress, processing status, chapters, .vtt captions, poster, embed block for the editor; warn before deleting a video in use.
3. The site video player plays Bunny streams with chapters and captions.

**Gate:** upload a real 200 MB screen recording from Studio, add chapters, embed it in a project, and play it on the site on a phone.

### Phase 6: Contact and messages

1. Contact form: Zod validation, Turnstile, rate limit, store lead and message, emails to owner and visitor (Resend), idempotency key.
2. Studio Messages inbox: filters, thread, reply by email, templates, lead, archive, delete with Undo.
3. WhatsApp at launch: the floating button only (prefilled message, QR on desktop). Clicks are counted, no API.

**Gate:** a test message from the site arrives in the inbox and by email; a reply from Studio reaches the sender; spam is blocked by the rate limit.

### Phase 7: AI assistant

1. On publish: split content into chunks, embed, store in `chunks` (pgvector). On unpublish: remove.
2. `POST /api/v1/chat`: retrieve, answer only from sources with citations, refuse when no source, streaming, rate limit, daily budget.
3. Site: Ask AI panel with source chips. Studio: assistant page (try a question, run the 40-question test set, monthly limit, model, knowledge status, "Update now").
4. promptfoo evals in CI when the agent code changes.

**Gate:** at least 37 of 40 test questions pass; off-topic and injection questions are refused; spend stops at the monthly limit.

### Phase 8: Hardening and launch

1. Security headers and CSP, secret scanning, dependency audit, OWASP checklist.
2. Rate limits everywhere (system-design.md section 10), nightly backup to R2 with a rehearsed restore.
3. Error tracking, uptime check, cookie-free analytics, alerts.
4. Accessibility pass (axe + manual), final Lighthouse.
5. Domain `abhishekmaurya.dev` on Cloudflare DNS → Vercel; `/studio` set to `noindex`.

**Gate:** launch checklist all ticked; restore from backup works in under 1 hour.

### Phase 9: Content sprint

Replace all sample text, `[X]` numbers and placeholder projects with real work through Studio. No code changes needed. Masked customer data only.

## 4. How each step is done

1. One branch per step (`feat/home-hero`), small pull requests.
2. Open the mock-up and the real page side by side at 1440, 768 and 375 px, light and dark, before opening the pull request.
3. Tests with the code: unit for logic, Playwright for every user flow, screenshot test per page.
4. CI must be green. The owner reviews the preview link, then it merges.
5. Every decision that changes the mock-up is written in `design-and-mockup.md`; every technical decision gets a short ADR in `docs/adr/`.

## 5. What the owner needs to do

| When | What |
| --- | --- |
| Before phase 0 | Create or confirm the GitHub account and say if the repo is public or private |
| Phase 0 | Sign up for Neon and Vercel with your own email; I guide each step |
| Phase 4 | Register your passkey (fingerprint or face) on your laptop and phone |
| Phase 5 | Sign up for Cloudflare R2 and Bunny Stream; set spend limits |
| Phase 6 | Sign up for Resend; verify the domain email |
| Phase 7 | Add an LLM API key with a monthly cap |
| Phase 8 | Buy `abhishekmaurya.dev` on Cloudflare |
| Phase 9 | Real project text, numbers, demo videos, resume PDF |

## 6. Open questions before phase 0

- Is the GitHub repo public (good for recruiters to see the code) or private? system-design.md assumes public with a secret scanner.
- Node version: Node 24 LTS (installed on the laptop; decided 20 Dec 2026).

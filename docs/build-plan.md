# Portfolio: build plan

Written 20 Dec 2026, re-ordered the same day after a direction review with the owner. This is the step-by-step plan to turn the approved mock-ups into the real site.

**Progress:** Phase 0 done (20 Dec 2026). Next: phase 1, and the content track starts now in parallel.

## Direction (agreed 20 Dec 2026)

1. **Real content is the product.** Recruiters judge the work, not the look. Content work (projects, permissions, demos) runs in parallel from today, not at the end.
2. **Ship in three releases, not one big launch.** v1 goes live as soon as the public site, a simple Studio and the contact form work with real content. Video and custom Studio screens come in v2, the AI assistant in v3.
3. **Build and check everything locally first.** Paid services are bought only when a release is ready. Each outside service sits behind an adapter with a local stand-in, so going online means changing `.env`, not code.
4. **The public-site mock-up is the contract; the Studio mock-up is an idea.** Public pages match `index.html` and its pages. Studio is Payload's own admin with our colours and fonts; a screen is customised only when it clearly earns the work.
5. **No company project goes public without written permission** from the company, even with customer data masked.
6. **Stop and flag.** If a request conflicts with an agreed decision, grows the scope, adds cost or risk, or looks wrong, Claude stops before writing code, explains why and gives options.

| Mock-up (reference) | Becomes (real app) |
| --- | --- |
| `http://localhost:4173/index.html` and the pages it links to | The public site at `abhishekmaurya.dev` (in development: `http://localhost:3000`). Built to match at 1440, 768 and 375 px, light and dark |
| `http://localhost:4173/studio.html` | Studio at `/studio`: Payload admin with our theme. The mock-up shows the flows to support, not pixels to copy |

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
| Ask AI buttons and slide-in chat with source chips (v3; hidden until then) | every page | `features/agent/AgentPanel.tsx` | answers from `/api/v1/chat` |
| WhatsApp floating button and panel | every page | `features/whatsapp/WhatsAppButton.tsx` | `site-settings.whatsapp` number and message |
| Resume preview overlay and PDF | `/resume` + overlay | `features/resume/` | `site-settings.resume` (PDF in R2) |
| `projects.html` (filters with counts, search, pagination) | `/projects` | `features/projects/ProjectList.tsx`, `filters.ts` | `projects` |
| `case-study.html` (hero, demo player, problem, how it works, what broke, results, WhatsApp) | `/projects/[slug]` | `features/case-study/` | one `projects` item |
| `writing.html` (topic and type filters, year headings, pagination) | `/writing` | `features/writing/WritingList.tsx` | `writing` |
| `article.html` (contents, copy buttons, share) | `/writing/[slug]` | `features/writing/Article.tsx`, `Toc.tsx`, `CodeBlock.tsx` | one `writing` item |
| `styles.css` | all | `styles/tokens.css` (colours, fonts, spacing), `styles/globals.css`, component CSS modules | none |
| `app.js` | all | split into the client components above; no global script | none |


The table below lists every Studio screen from the mock-up and the release it belongs to. v1 uses Payload's built-in screens (styled); custom views come in v2 only where they earn the work.

### Studio

| Mock-up screen (`studio.html#/…`) | Release | How it is built |
| --- | --- | --- |
| Sign in | v1 | Payload's login with our theme: email + long password, lock after 5 wrong tries. Passkey and 6-digit code: v2, after a small test proves they fit Payload's auth |
| Shell: sidebar, top bar, light/dark | v1 | Payload admin with our colours, fonts and logo (CSS variables + custom logo/icon components) |
| `#/projects`, `#/writing` lists | v1 | Payload list views: search, filters, bulk publish and delete are built in |
| Editor (title, slug, rich text, side panel, autosave, publish, preview, schedule) | v1 | Payload edit view: Lexical rich text, drafts + autosave, scheduled publish, live preview, SEO fields in the sidebar |
| `#/settings` (profile, availability, links, resume, skills, Home picks) | v1 | Payload global `site-settings` with tabs |
| Images and resume PDF | v1 | Payload uploads; local folder in development, R2 when online |
| `#/messages` inbox | v1 basic, v2 custom | v1: Payload list of `leads` + `messages`, reply by email from your mail app. v2: the two-pane inbox with templates |
| `#/dashboard` | v2 | Custom dashboard: drafts, recent edits, unread messages. Visitor numbers only after an analytics tool is chosen |
| `#/videos` and drawer | v2 | Custom upload view (Bunny when online), chapters, captions, poster |
| Undo after delete | v2 | Payload trash, if the small test confirms it works as needed |
| `#/security` | v2 | Passkeys, backup codes, sign-in history |
| `#/assistant` | v3 | Try a question, test set, monthly limit, knowledge status |
| Ctrl K search inside Studio | Later | Nice to have |

## 3. Phases

Each phase ends with a gate the owner checks before the next one starts. Everything up to the "go live" phase of a release runs on `localhost`.

### Phase 0: Project setup

1. Create the Next.js 16 + Payload 3 app in `portfolio/` with pnpm, TypeScript strict, ESLint and Prettier.
2. Create the GitHub repo. Online accounts (database, hosting, email, storage) wait until a release is ready to go live.
3. `src/config/env.ts` with validation, `.env.example`, folder structure from system-design.md section 5.
4. CI: typecheck, lint, unit tests, build on every pull request.

**Gate:** `pnpm dev` shows an empty page and `/studio` login on `localhost:3000`; CI is green.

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
| Hosting and preview URL | Moved to phase 6 (local first) |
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

### Content track (starts now, runs beside phases 1–5)

This is owner work with Claude helping. It decides how good the site is.

1. Pick the 3–5 best projects. For each: the problem, what you built, your role, the result with a real number.
2. For each company project: get written permission (email is enough) for what you may show. No permission = describe it without names, or leave it out.
3. Record one short demo per project (screen recording, 1–3 minutes). Mask any customer data.
4. Write the About text, the skills list as it really is, and update the resume PDF.
5. Pick 2–3 writing pieces to publish first.

**Gate (before v1 goes live):** at least 3 real projects with numbers, permissions in hand, the resume, and the About text.

## Release v1: the site goes live

### Phase 1: Design system in code

1. Move every colour, font size, spacing step, radius and shadow from `styles.css` into `styles/tokens.css` for both themes. Self-host the fonts in `public/fonts`.
2. Theme switch with no flash on load, saved in localStorage.
3. Shared pieces: header (glass, gold line, shrink and hide on scroll, sliding nav indicator, status badge), footer, buttons, pills, chips, cards, skip link, focus ring, phone menu.
4. Reveal-on-scroll with reduced-motion support.

**Gate:** a `/dev/kit` page shows every piece in both themes and matches the mock-up side by side.

### Phase 2: Public pages

1. Home, section by section in the mock-up's order, then `/projects`, `/projects/[slug]`, `/writing`, `/writing/[slug]`, `/resume`, `/privacy`, `not-found`.
2. Ctrl K menu, WhatsApp button, phone menu. The Ask AI buttons are hidden until v3.
3. Demo video player with chapters (Home demo section and case studies). In v1 it plays a short MP4 uploaded in Studio as a normal file (local folder, R2 when online). Bunny streaming comes in v2.
4. SEO basics: titles, descriptions, canonical, share images, sitemap, robots.

Pages use typed sample data first, then switch to Payload in phase 3.

**Gate:** each page matches its mock-up at 1440, 768 and 375 px in both themes; Lighthouse mobile 90+; no horizontal scroll; keyboard works everywhere.

### Phase 3: Content model, publishing and Studio v1

1. Collections and globals for v1: `users`, `projects`, `writing`, `media`, `leads`, `messages`, `site-settings`, `home`, `about`. Access rules: the public reads published items only.
2. Drafts, versions, autosave, scheduled publish, live preview.
3. Studio theme: our colours, fonts and logo on Payload's admin; `noindex`; login locks after 5 wrong tries.
4. Public pages read from Payload at build time; publish, unpublish and delete refresh the right pages.
5. Seed script with the mock-up's sample content, replaced by real content as the content track delivers it.

**Gate:** in Studio, create a project → Publish → it shows on `/projects` and Home; unpublish hides it; drafts never show publicly; settings changes (badge, skills, contact facts) show on the site.

### Phase 4: Contact form

1. Contact form: validation, spam check (Turnstile test keys locally), rate limit, store the lead and message.
2. Emails to owner and visitor through an email adapter: Mailpit (local inbox in Docker) in development, Resend when online.
3. Messages appear in Studio as a list.

**Gate:** a message sent from the site shows in Studio and in Mailpit; spam is blocked by the rate limit.

### Phase 5: v1 hardening (still local)

1. Security headers, rate limits on public routes, dependency audit, OWASP checklist for v1.
2. `pnpm build && pnpm start` locally behaves like production; error pages; backup and restore script tested against the local database.
3. Accessibility pass and final Lighthouse.

**Gate:** v1 checklist ticked locally.

### Phase 6: v1 goes live

1. Decide hosting first (see open questions): Vercel Hobby is for non-commercial use; if the site will bring freelance or consulting work, use a plan that allows it.
2. Free accounts first: Neon (database) and the host; a preview deploy, checked end to end.
3. Buy `abhishekmaurya.dev`; DNS; verify the domain for email (Resend free tier); Turnstile live keys; R2 for images and v1 demo MP4s (keep each under about 50 MB). Rate limits keep using Postgres.
4. Real content in, final check on a phone, go live.

**Gate:** the site is live on the domain with real content; contact form email arrives; Studio works online.

## Release v2: video and a better Studio

### Phase 7: Video

Move demo videos from simple uploads to Bunny Stream (adaptive streaming, processing status), direct upload with a signed URL, captions, poster, embed block, "used in" check before delete.

**Gate:** a real demo video uploaded to Bunny from Studio plays smoothly on the site on a phone.

### Phase 8: Studio custom screens

Only the screens that earn the work, each confirmed with the owner first: dashboard, two-pane inbox, passkey login with a 6-digit backup code (after a small proof test), undo via trash (after a small proof test), security page.

**Gate:** each chosen screen works for real and the owner uses it.

## Release v3: AI assistant

### Phase 9: AI assistant

1. On publish: chunk, embed, store in pgvector; remove on unpublish.
2. `POST /api/v1/chat`: answers only from published content with sources, refuses when it has none, rate limit, daily budget, hard monthly cap at the provider.
3. Site: Ask AI panel with source chips. Studio: test page, monthly limit, knowledge status.
4. A 40-question test set, run before every change to the assistant.

**Gate:** at least 37 of 40 test questions pass; off-topic and trick questions are refused; spend stops at the cap. Only then is it switched on for visitors.

## 4. How each step is done

1. One branch per step, small pull requests; `main` is protected and needs green CI.
2. Public pages: open the mock-up and the real page side by side at 1440, 768 and 375 px, light and dark, before the pull request.
3. Tests where they protect real flows: login, publish and unpublish, access rules, contact form, and later the assistant. Unit tests for logic. Screenshot tests for the public pages only. No coverage percentage target.
4. The owner checks the preview, then it merges.
5. Design changes go in `design-and-mockup.md`; technical decisions get a short ADR in `docs/adr/`.

## 5. Local stand-ins for outside services

| Online service | Local stand-in | When it goes online |
| --- | --- | --- |
| Neon (Postgres) | Docker Postgres + pgvector, port 5434 | Phase 6 |
| Cloudflare R2 (images, files) | Local `media/` folder through Payload's storage | Phase 6 |
| Resend (email) | Mailpit in Docker (a local inbox) | Phase 6 |
| Cloudflare Turnstile | Cloudflare's public test keys | Phase 6 |
| Hosting (Vercel or other) | `pnpm build && pnpm start` | Phase 6 |
| Bunny Stream (video) | v1: MP4 uploads (local folder, then R2) in the site's own player | Phase 7 |
| Upstash Redis (rate limits) | A rate limiter backed by Postgres (works locally and online with no extra service) | Stays on Postgres in v1; Upstash only if traffic needs it |
| LLM API | A real key with a small hard cap, only in phase 9 | Phase 9 |

## 6. What the owner needs to do

| When | What |
| --- | --- |
| Now | Create your Studio account at `localhost:3000/studio` |
| Now (content track) | Pick projects, ask for written permission on company work, record demos, update the resume |
| Before phase 6 | Decide whether the site is only for jobs or also for freelance work (decides hosting) |
| Phase 6 | Sign up for Neon and the host with your GitHub account; buy the domain; verify email |
| Phase 7 | Sign up for Bunny Stream; set a spend limit |
| Phase 9 | Add an LLM API key with a monthly cap |

## 7. Open questions

- **Hosting:** only a job portfolio (Vercel Hobby is fine) or also freelance and consulting (needs a plan that allows commercial use)? Needed before phase 6.
- **Analytics:** which cookie-free tool, if any, feeds the visitor numbers? Needed before the v2 dashboard; v1 can launch without it.
- **Company projects:** which ones can be shown, and how much, once permissions come back.

# Portfolio: project, plan and status

Abhishek Maurya's portfolio at `abhishekmaurya.dev`: a public site that shows real AI/ML and Forward
Deployed Engineer work, and Studio, an owner-only panel at `/studio` to write, upload and publish it.

Read with:

- [design.md](design.md): what it looks like (final design, no history).
- [tech.md](tech.md): how it is built (stack, folders, data, API, security, testing).
- [../CLAUDE.md](../CLAUDE.md): the working rules for every change.

**Status (21 Dec 2026):** Phases 0 and 1 done. Phase 2 (public pages) done in seven PRs: Home part 1,
part 2, demo player, projects, writing, extras, and SEO with accessibility. One gate item is open:
Lighthouse mobile performance is 90–94 on inner pages but 61–85 on Home, held back by the hero's
endless motion (voice bars and gold shine). Accessibility, Best Practices and SEO score 100 on every
page. Phase 3 (content model and Studio v1) is done: PR 1 added the `projects` and `writing`
collections, PR 2 the `site-settings`, `home`, `about` and `resume` globals, PR 3 `pnpm seed`
with the sample content, and PR 4a moved every public page onto Studio data, refreshed on publish.
PR 4b added draft and live preview, and PR 5 gave Studio the site's colours, fonts and AM logo, locked the
login after 5 wrong tries and checked the Phase 3 gate in the browser tests. Phase 4 (contact form) is done
in three PRs: PR 1 added the Postgres rate limiter, first used on the Studio login per IP; PR 2 made the
Home email form send for real (Turnstile, 5 an hour per IP) and showed messages in Studio under Inbox;
PR 3 emails the owner and sends the visitor a fixed note, through Mailpit locally, and checks the gate.
Phase 5 (v1 hardening) runs in three PRs: PR 1 adds the security headers, a static-friendly CSP and the
120-a-minute limit on /api; PR 2 adds error pages, hides X-Powered-By, and `pnpm db:backup` and
`pnpm db:restore` (tested in CI); PR 3 adds the dependency audit to CI, an OWASP Top 10 checklist,
heading fixes (accessibility 100 on every page) and a faster hero: its text shows from the first paint
and the endless motion starts once the page has loaded. In a real browser Home's LCP is now about
0.4 s, but Lighthouse's simulated mobile score stays 79–84 on Home (inner pages 85–92), because it
counts all of the page's JavaScript before the first paint; deciding what to do about that is open. The content track runs in
parallel.

## 1. Direction (agreed 20 Dec 2026)

1. **Real content is the product.** Recruiters judge the work, not the look. Content work (projects,
   permissions, demos) runs in parallel from today, not at the end.
2. **Ship in three releases.** v1 goes live as soon as the public site, a simple Studio and the
   contact form work with real content. Video and custom Studio screens come in v2, the AI assistant in
   v3.
3. **Build and check everything locally first.** Paid services are bought only when a release is
   ready. Each outside service sits behind an adapter with a local stand-in, so going online means
   changing `.env`, not code.
4. **The public-site mock-up is the contract; the Studio mock-up is an idea.** Public pages match
   `design/mockups/index.html` and its pages. Studio is Payload's own admin with our colours and fonts;
   a screen is customised only when it clearly earns the work.
5. **No company project goes public without written permission** from the company, even with customer
   data masked.
6. **Stop and flag.** If a request conflicts with an agreed decision, grows the scope, adds cost or
   risk, or looks wrong, Claude stops before writing code, explains why and gives options.

| Mock-up (reference)                                           | Becomes (real app)                                                                        |
| ------------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| `http://localhost:4173/index.html` and the pages it links to | The public site (in development `http://localhost:3000`), matched at 1440, 768 and 375 px |
| `http://localhost:4173/studio.html`                          | Studio at `/studio`: Payload admin with our theme. Flows to support, not pixels to copy   |

## 2. Releases and phases

Each phase ends with a gate the owner checks before the next one starts. Everything up to the "go
live" phase of a release runs on `localhost`.

### Phase 0: project setup (done 20 Dec 2026)

Next.js 16 + Payload 3 app, Studio at `/studio`, local Postgres on port 5434, settings checked at
startup, ESLint + Prettier, unit and integration tests, CI and CodeQL, public GitHub repo with branch
protection and security features. Details in [tech.md](tech.md).

### Content track (starts now, beside phases 1–5)

Owner work, with Claude helping. It decides how good the site is.

1. Pick the 3–5 best projects. For each: the problem, what you built, your role, the result with a
   real number.
2. For each company project: get written permission (email is enough) for what you may show. No
   permission means describe it without names, or leave it out.
3. Record one short demo per project (screen recording, 1–3 minutes). Mask any customer data.
4. Write the About text and the real skills list, and update the resume PDF.
5. Pick 2–3 writing pieces to publish first.

**Gate (before v1 goes live):** at least 3 real projects with numbers, permissions in hand, the resume
and the About text.

### Release v1: the site goes live

**Phase 1: design system in code**

1. Move every colour, font size, spacing step, radius and shadow from the mock-up's `styles.css` into
   the Tailwind theme in `src/styles/globals.css` for both themes (colours are already there).
   Self-host the fonts.
2. Theme switch with no flash on load, saved in `localStorage`.
3. Shared pieces: header, footer, buttons, pills, chips, cards, skip link, focus ring, phone menu.
4. Reveal on scroll, with reduced-motion support.

Gate: a `/dev/kit` page shows every piece in both themes and matches the mock-up side by side.

**Phase 2: public pages**

1. Home, section by section in the mock-up's order, then `/projects`, `/projects/[slug]`, `/writing`,
   `/writing/[slug]`, `/resume`, `/privacy` and the 404 page.
2. Ctrl K menu, WhatsApp button, phone menu. The Ask AI buttons stay hidden until v3.
3. Demo video player with chapters. In v1 it plays a short MP4 uploaded in Studio as a normal file
   (local folder, R2 when online).
4. SEO basics: titles, descriptions, canonical, share images, sitemap, robots.

Pages use typed sample data first, then switch to Payload in phase 3.

Gate: each page matches its mock-up at 1440, 768 and 375 px in both themes; Lighthouse mobile 90+; no
sideways scroll; keyboard works everywhere.

**Phase 3: content model, publishing and Studio v1**

1. Collections and globals for v1: `users`, `media`, `projects`, `writing`, `site-settings`, `home`,
   `about`, `resume`. The public reads published items only. (`leads` and `messages` moved to
   phase 4, with the form that fills them.)
2. Drafts, versions, autosave, scheduled publish, live preview.
3. Studio theme: our colours, fonts and logo; `noindex`; login locks after 5 wrong tries. (The per-IP
   login limit comes in phase 4 with the shared rate limiter.)
4. Public pages read from Payload; publish, unpublish and delete refresh the right pages.
5. Seed script with the mock-up's sample content, replaced by real content as it arrives.

Gate: in Studio, create a project and publish it; it shows on `/projects` and Home. Unpublish hides it,
drafts never show publicly, and settings changes (badge, skills, contact facts) show on the site.

**Phase 4: contact form**

1. `leads` and `messages` collections. Validation, spam check (Turnstile test keys locally), rate
   limit, store the lead and the message. The same rate limiter also guards the Studio login per IP.
2. Emails to owner and visitor through the email adapter: Mailpit locally, Resend when online. The
   visitor gets a short fixed note that never repeats their text.
3. Messages appear in Studio as a list.

Gate: a message sent from the site shows in Studio and in Mailpit; repeated sends are blocked by the
rate limit.

**Phase 5: v1 hardening (still local)**

1. Security headers, rate limits on public routes, dependency audit, OWASP checklist.
2. `pnpm build && pnpm start` behaves like production; error pages; backup and restore tested against
   the local database.
3. Accessibility pass and final Lighthouse.

Gate: v1 checklist ticked locally.

**Phase 6: v1 goes live**

1. Decide hosting first (see open questions).
2. Free accounts first: Neon (database) and the host; a preview deploy checked end to end.
3. Buy the domain; DNS; verify the domain for email (Resend); Turnstile live keys; R2 for images and v1
   demo MP4s (each under about 50 MB).
4. Real content in, final check on a phone, go live.

Gate: the site is live on the domain with real content; the contact email arrives; Studio works online.

### Release v2: video and a better Studio

**Phase 7: video.** Move demo videos to Bunny Stream: direct upload with a signed URL, processing
status, captions, poster, embed block, "used in" check before delete. Gate: a real demo uploaded from
Studio plays smoothly on a phone.

**Phase 8: Studio custom screens.** Only the screens that earn the work, each confirmed with the owner
first: dashboard, two-pane inbox, passkey login with a 6-digit backup code (after a proof test), undo
via trash (after a proof test), security page. Gate: each chosen screen works and the owner uses it.

### Release v3: AI assistant

**Phase 9: AI assistant**

1. On publish: chunk, embed, store in pgvector; remove on unpublish.
2. `POST /api/v1/chat`: answers only from published content with sources, refuses when it has none,
   rate limit, daily budget, hard monthly cap at the provider.
3. Site: Ask AI panel with source chips. Studio: test page, monthly limit, knowledge status.
4. A 40-question test set, run before every change to the assistant.

Gate: at least 37 of 40 test questions pass, off-topic and trick questions are refused, and spend stops
at the cap. Only then is it switched on for visitors.

## 3. Studio screens by release

| Mock-up screen (`studio.html#/…`)                   | Release            | How it is built                                                                     |
| ---------------------------------------------------- | ------------------ | ----------------------------------------------------------------------------------- |
| Sign in                                              | v1                 | Payload login with our theme: email and long password, lock after 5 wrong tries     |
| Shell: sidebar, top bar, light/dark                  | v1                 | Payload admin with our colours, fonts and logo                                      |
| Projects and Writing lists                           | v1                 | Payload list views: search, filters, bulk publish and delete                        |
| Editor (rich text, autosave, publish, schedule, SEO) | v1                 | Payload edit view with Lexical, drafts, autosave, scheduled publish, live preview   |
| Settings (profile, availability, links, skills…)     | v1                 | Payload global `site-settings` with tabs                                            |
| Images and resume PDF                                | v1                 | Payload uploads: local folder, R2 when online                                       |
| Messages                                             | v1 basic, v2 custom | v1: Payload list of leads and messages, reply from the mail app. v2: two-pane inbox |
| Dashboard                                            | v2                 | Drafts, recent edits, unread messages. Visitor numbers only after analytics is chosen |
| Videos                                               | v2                 | Custom upload view on Bunny, chapters, captions, poster                             |
| Undo after delete                                    | v2                 | Payload trash, if the proof test passes                                             |
| Security                                             | v2                 | Passkeys, backup codes, sign-in history                                             |
| AI assistant                                         | v3                 | Try a question, test set, monthly limit, knowledge status                           |
| Ctrl K inside Studio                                 | Later              | Nice to have                                                                        |

## 4. What the owner needs to do

| When                | What                                                                                     |
| ------------------- | ---------------------------------------------------------------------------------------- |
| Now                 | Create your Studio account at `localhost:3000/studio`                                    |
| Now (content track) | Pick projects, ask for written permission on company work, record demos, update the resume |
| Before phase 6      | Decide whether the site is only for jobs or also for freelance work (decides hosting)    |
| Phase 6             | Sign up for Neon and the host; buy the domain; verify email                              |
| Phase 7             | Sign up for Bunny Stream and set a spend limit                                           |
| Phase 9             | Add an LLM API key with a monthly cap                                                    |

## 5. Open questions

- **Hosting:** only a job portfolio (Vercel Hobby is fine) or also freelance and consulting (needs a
  plan that allows commercial use)? Needed before phase 6.
- **Analytics:** which cookie-free tool, if any? Needed before the v2 dashboard; v1 can launch without it.
- **Company projects:** which ones can be shown, and how much, once permissions come back.
- **Assistant model:** which LLM the v3 assistant uses.

## 6. Decision log

Newest first. Full history of each decision is in git.

| Date        | Decision                                                                                                      | Why                                                                  |
| ----------- | ------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------- |
| 20 Dec 2026 | `/resume`, `/privacy` and the 404 page have no mock-up, so they are built from existing parts (page hero, article text). Until the number and the PDF exist, the WhatsApp QR box and link wait, and Download PDF says "PDF coming soon"; the resume shows sample placeholders | Agreed before PR 6; no QR package until there is a number |
| 20 Dec 2026 | Unknown addresses go to a catch-all route that calls `notFound()`, so the 404 page has the site's header and footer | Two root layouts (site and Studio) rule out an app-wide not-found file; avoids Next's experimental `global-not-found` |
| 20 Dec 2026 | Design system in code: tokens in `globals.css`, fonts self-hosted with `next/font`, `/dev/kit` only in development | One source for every value; no calls to Google; the kit is a working page, not part of the site |
| 20 Dec 2026 | Code rule: clean, readable, optimised, no repeated logic; performance and data-structure plan in tech.md | The owner reads and edits the code himself |
| 20 Dec 2026 | Latest stack: TypeScript 6, React 19.3, Vitest 5 on Vite 8, Tailwind CSS v4 for the public site, config files in TypeScript | Match the owner's other projects and avoid an upgrade or restyle later. TypeScript 7 and Next.js 16.5 wait (see tech.md) |
| 20 Dec 2026 | Schema changes ship as migration files from now on; tests use a separate `portfolio_test` database; the site reads Studio data only through the Payload config and generated types | Avoid a risky first migration at go-live and keep test runs away from real local content |
| 20 Dec 2026 | Simpler structure: `src/` has `app`, `site`, `studio`, `server`, `lib`, `styles`; three docs plus `CLAUDE.md` | The old layout spread one feature over many folders and docs         |
| 20 Dec 2026 | Until Studio has the real articles, every article shows one sample body marked "(Sample article.)"; its video slot says "coming soon" | Same approach as case studies: layout tested now, no fake video |
| 20 Dec 2026 | Until Studio has the real write-ups, every case study shows one sample body marked "Sample content"; the "Ask about this project" button waits for v3 | Pages and layout are tested now; no button for a feature that does not exist yet |
| 20 Dec 2026 | Until a recording exists, the demo player shows a "coming soon" frame (no fake animation); audio strip hidden | No throwaway work; visitors are not shown an animation as if it were a video |
| 20 Dec 2026 | v1 demo player plays MP4 uploads; Bunny in v2                                                                 | v1 needs a working demo without a paid video service                 |
| 20 Dec 2026 | Rate limits stored in Postgres in v1; Upstash only if traffic needs it                                        | No extra service, works locally and online                           |
| 20 Dec 2026 | Three releases (v1 site, v2 video and Studio screens, v3 assistant); content track starts now                 | Ship real work sooner; the assistant needs content to answer from    |
| 20 Dec 2026 | Local stand-ins for every outside service until a release goes live                                           | No spend before there is something to launch                         |
| 20 Dec 2026 | Written permission before any company project goes public                                                     | Masking data is not enough                                           |
| 20 Dec 2026 | Studio v1 is Payload's admin with our theme; custom screens in v2 only where they earn the work               | The Studio mock-up is an idea, not a contract                        |
| 20 Dec 2026 | Passkey and 6-digit code login moved to v2, after a proof test                                                | Payload has no built-in second factor                                |
| 20 Dec 2026 | Tests on real flows; screenshot tests for public pages only; no coverage target                               | Protect what matters without busywork                                |
| 20 Dec 2026 | Domain bought with v1                                                                                         | Needed to verify the contact-form email                              |
| 20 Dec 2026 | ESLint + Prettier instead of Biome                                                                            | Windows Application Control blocks Biome's program on the laptop     |
| 20 Dec 2026 | Local Postgres on port 5434                                                                                   | Port 5433 belongs to another project                                 |
| 20 Dec 2026 | Studio is not linked from the public site; opened from a bookmark                                             | Visitors don't need it; a link shows attackers the login page        |
| 20 Dec 2026 | Design final: public mock-up and `studio.html` approved                                                       | Owner sign-off                                                       |
| 20 Dec 2026 | Share images drawn in code with `next/og`: one site card, and the same card with title for case studies and writing | No design tool or new package; titles stay in step with the content |
| 20 Dec 2026 | Favicon and Apple touch icon: the AM monogram                                                                 | Same mark as the header                                              |
| 20 Dec 2026 | axe test on every public page in both themes; fails on serious or critical WCAG 2.2 AA issues                | Catches regressions in CI, not by hand                               |
| 20 Dec 2026 | Endless animations and looping timers pause while their section is off screen                                | Less work for motion nobody sees; the look stays as in the mock-up   |
| 20 Dec 2026 | `leads` and `messages` move from phase 3 to phase 4                                                           | Built with the contact form that fills them; nothing ships empty     |
| 20 Dec 2026 | Resume content lives in a `resume` global in Studio                                                           | The owner updates it without a code change                           |
| 20 Dec 2026 | Case studies use one Studio field group per page section; articles use Lexical rich text with three blocks (callout, code, video clip) | Case study pages keep the mock-up layout; articles stay free to write |
| 20 Dec 2026 | Globals save straight to the live site, with the last 20 saves kept; no drafts                              | Settings changes should show at once; history allows an undo         |
| 20 Dec 2026 | Demo chapters belong to the project; Home picks which project's demo it plays                                | Home and the case study show the same player and chapters            |
| 20 Dec 2026 | `pnpm seed` fills only empty spots and never runs in production                                            | Safe to rerun; real content is never overwritten by samples          |
| 21 Dec 2026 | Live preview reloads the real page on each save or autosave (server rendered), shown for projects, writing, Home and About; it opens with the Live Preview button | One way to render pages; no second copy of the page logic in the browser |
| 21 Dec 2026 | Phase 5 in three PRs: security headers and limits; production run and backup; audit, accessibility and Lighthouse | Each PR stays small enough to check in one sitting |
| 21 Dec 2026 | Static-friendly CSP: no nonce, inline scripts allowed; everything else closed (scripts and frames only from the site and Turnstile) | A nonce would make every public page render per request: slower and costlier, for little gain on a site with no user content |
| 21 Dec 2026 | The 120-a-minute /api limit skips image files and never blocks the signed-in owner | A page asks for many images; Studio autosave and lists must never hit a wall |
| 21 Dec 2026 | `pnpm audit --prod --audit-level=high` runs on every PR | A known high or critical problem in a shipped package stops the PR; Dependabot proposes the fix |
| 21 Dec 2026 | The hero's text shows from the first paint (a small rise, no fade from invisible); endless motion starts after load, when the browser is idle | The hero text is Home's largest content, and motion competed with the first paint on slow phones |
| 21 Dec 2026 | Backups run `pg_dump` from the database's own Docker image and keep the database and `media/` together; restore goes to a new database unless `--replace`, which backs up first; a CI test restores and compares row counts | Tools always match the server; a restore can never wipe data by mistake; a backup nobody has restored is not a backup |
| 21 Dec 2026 | The error page reuses the 404 page's parts (no mock-up) | Same rule as the 404, resume and privacy pages |
| 21 Dec 2026 | Contact emails go to the email in Site settings (Reply-To the visitor); none is sent when that field is empty. A failed email never fails the message, which is already in Studio | One place for the owner's address; a stored message is never lost to a mail problem |
| 21 Dec 2026 | Turnstile's public test keys are used everywhere until launch, browser tests included | Same code path as live; tests need the internet |
| 21 Dec 2026 | Studio inbox: "Inbox › Contacts" (one row per person, with their messages) and "Inbox › Messages"; plain Payload lists | Flags (unread, lead, archived) sit on the person; the two-pane inbox is v2 |
| 21 Dec 2026 | Phase 4 in three PRs: rate limiter (and the per-IP login limit); form, `leads`, `messages` and Turnstile; emails | Small PRs; the limiter comes first because both the form and the login need it |
| 21 Dec 2026 | The visitor's email is a short fixed note that never repeats what they wrote | Anyone can type someone else's address; a note with no visitor text cannot carry spam |
| 21 Dec 2026 | Turnstile loads only when the email form opens | Visitors who never write call no third party, and Home stays as fast |
| 21 Dec 2026 | The per-IP login limit counts every try before the password check and gives correct sign-ins back | Parallel guesses cannot slip through; the owner's own sign-ins never use it up |
| 21 Dec 2026 | The per-IP Studio login limit moves to phase 4 and uses the rate limiter built for the contact form; PR 5 ships the account lock (5 wrong tries, 15 minutes) and the 14-character password | Build the limiter once; the account lock already stops password guessing |
| 21 Dec 2026 | Studio theme: Payload's grey scale is remixed from the site's colours (Ivory Gold light, Sapphire dark), headings in Marcellus, body in DM Sans, the AM monogram as logo | Studio and site look like one product with a small CSS file, no custom screens |
| 21 Dec 2026 | Draft preview needs the Studio login and ends on sign out; a "Draft preview · Exit" bar shows while it is on | Drafts stay private even if the draft-mode cookie is left in a browser |
| 21 Dec 2026 | Phase 3 PR 4 split: 4a pages read Studio and refresh on publish; 4b draft and live preview (`@payloadcms/live-preview-react`) | Smaller PRs to review; owner choice |
| 21 Dec 2026 | A publish, unpublish, delete or settings save refreshes the whole public site, not single tags | Every page carries the quick menu (all titles) and settings, so almost any change touches every page; the site is small |
| 21 Dec 2026 | Case study sections left empty in Studio are hidden; the demo shows when a project has a video or planned chapters (new field: planned demo length) | Real write-ups can start small; no empty headings |
| 21 Dec 2026 | The sample "Sample content" and "(Sample article.)" labels are gone; the "How it works" note on case studies is dropped (it was one project's text) | Pages now show each item's own Studio content |
| 19 Dec 2026 | Contact is direct contact only; the assistant opens from its own buttons                                      | Contact is for reaching the owner                                    |
| 19 Dec 2026 | English-only site copy                                                                                        | Professional audience                                                |
| 18 Dec 2026 | WhatsApp at launch is a button that opens WhatsApp with a prefilled message; no bot                           | The bot is a separate n8n project                                    |
| 18 Dec 2026 | Stack: Next.js 16, Payload 3 in the same app, Postgres + pgvector, pnpm, one app (no monorepo)                | One codebase, one deploy                                             |
| 18 Dec 2026 | Budget about ₹170–200 a month plus the domain                                                                 | Owner's limit                                                        |

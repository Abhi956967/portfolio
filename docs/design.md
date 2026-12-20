# Portfolio: design

The final design. The approved mock-ups in `design/mockups/` are the reference; this file says what
they decide. For the plan see [PROJECT.md](PROJECT.md); for the build see [tech.md](tech.md).

## 1. The mock-ups

Plain HTML, CSS and JS, no build step. Open them with the `mockups` entry in `.claude/launch.json`, or:

```powershell
python -m http.server 4173 --bind 127.0.0.1 --directory design/mockups
```

| File                                                     | What it is                                                     |
| -------------------------------------------------------- | -------------------------------------------------------------- |
| `index.html`                                             | Home                                                           |
| `projects.html`, `case-study.html`                       | All projects; one sample case study                            |
| `writing.html`, `article.html`                           | Writing list; one sample article                               |
| `styles.css`, `app.js`                                   | Shared look and behaviour of the public pages                  |
| `studio.html`, `studio.css`, `studio.js`                 | Working Studio mock-up (saves to `localStorage`, sends nothing) |

How they are used:

- **Public mock-up = the contract.** Each public page is built to match at 1440, 768 and 375 px, light
  and dark.
- **Studio mock-up = the idea.** It shows the flows the owner needs. The real Studio is Payload's admin
  with our colours, fonts and logo (see [PROJECT.md](PROJECT.md), section 3).
- The "Aa" font button in the bottom-left corner is a mock-up tool only.

Useful URL options: `?static=1` (no motion), `?t=ivory` or `?t=sapphire` (theme), `?play=70` (demo
player at 70 s), `?ask=...` (assistant question), `?pal=1` (quick menu), `?resume=1` (resume preview),
`?wa=1` (WhatsApp panel). Studio: `?skip=1` skips sign-in.

## 2. Rules for the design

- Premium and calm, but professional: it must read as the work of a developer and FDE.
- Simple, clear English. Every clickable thing says what it does.
- Strict alignment: one layout per section, all edges on the same grid. Think "reliable business
  software".
- Compact: tight spacing, small labels, no big empty boxes. The page must not look empty, but use
  visuals rather than more text.
- The visitor understands the page without many clicks.
- No real customer data on screen.

## 3. Theme and colours

Three colours only: ivory, navy and gold. Gold is used in few places.

| Token         | Ivory Gold (light, default) | Midnight Sapphire (dark) |
| ------------- | --------------------------- | ------------------------ |
| `--bg`        | `#FAF7F0`                   | `#060A14`                |
| `--surface`   | `#FFFFFF`                   | `#0B1120`                |
| `--line`      | `#E6DFD0`                   | `#1B2540`                |
| `--text`      | `#101B33`                   | `#EEF1F8`                |
| `--muted`     | `#5A6276`                   | `#9AA6BE`                |
| `--accent`    | `#8C6A2A`                   | `#CDAF74`                |
| `--accent-2`  | `#101B33`                   | `#F0DFB6`                |
| `--on-accent` | `#FFFFFF`                   | `#0A0F1C`                |

- In code these are a Tailwind theme in `src/styles/globals.css`: classes such as `bg-bg`,
  `bg-surface`, `text-muted`, `text-accent`, `border-line`. `data-theme` on `<html>` switches the set.
- A moon/sun button in the header switches theme; the visitor's choice is saved, with no flash on load.
- Depth: soft long shadows under cards and a light paper grain.
- Motion: slow and calm (`cubic-bezier(.2, .7, .1, 1)`). Content is never hidden if an animation
  fails, and motion respects "reduce motion".

## 4. Type

| Use            | Font                                                             |
| -------------- | ---------------------------------------------------------------- |
| Headings       | Marcellus (no italic, so highlighted words differ by colour only) |
| Body text      | DM Sans                                                          |
| Code, tech tags | JetBrains Mono                                                  |

Sizes at 1440 px: hero heading 56 px, section heading 32 px, card heading 21 px. Small caps use
`.10em` letter spacing. Text is never smaller than 10.5 px. Fonts are self-hosted in the real site.
In code the sizes are Tailwind classes: `text-display`, `text-title`, `text-h3`, `text-lede`,
`text-body`, `text-note`, `text-tag`, and `caps` for small capitals. Radius, shadows and motion are
tokens too (`rounded-card`, `shadow-card`, `ease-calm`). `/dev/kit` shows all of them in both themes
while developing.

## 5. Spacing and layout

One 8 px spacing scale.

| Item                                 | Value                           |
| ------------------------------------ | ------------------------------- |
| Page side padding                    | `clamp(20px, 4vw, 48px)`        |
| Gap between sections                 | 40 px                           |
| Gap between cards                    | 12 px                           |
| Padding inside cards                 | 28 px (phone 22 px)             |
| Header height                        | 68 px, shrinks to 58 px on scroll |
| Main button height                   | 48 px                           |
| Filter chips                         | 32 px                           |
| Skill pills                          | 30 px (phone 28 px)             |

Screen sizes: phone under 640 px, tablet 640–1023 px, laptop 1024 px and up. Below 1024 px the header
menu becomes a button that opens a full-width sheet.

Section layout: a header row on top (number, title, note or "See all" link on the right), then content
at full width. No sideways scroll at any size; a code block may scroll inside its own box.

## 6. Shared pieces (every public page)

- **Header:** thin gold line at the very top; a glass bar that turns solid with a soft shadow on
  scroll and hides when scrolling down past 480 px. AM monogram with a gold ring, the name in
  Marcellus, the role "AI/ML · Forward Deployed Engineer" in small caps. Links (Work, All projects,
  Writing, About, Contact) in a rounded glass capsule with a sliding pill under the current one. Right
  side: green "Open to work" badge (1280 px and wider), light/dark, Resume button. Below 901 px the
  role line is hidden; on phone the name is smaller and Resume becomes an icon.
- **Footer:** brand on the left, two link columns on the right; bottom row with copyright and domain
  on the left and "Back to top ↑" on the right. Below 901 px the brand takes its own row and shows the
  monogram only. **No Studio link anywhere on the site.**
- **Quick menu (Ctrl K):** jump to any Home section, page, project or piece of writing, open the
  resume, open WhatsApp, switch theme. Type to filter (best match first), arrows to move, Enter to go.
  No header button (owner decision); the phone menu has a "Quick menu" button.
- **WhatsApp button:** 56 px, bottom right, real WhatsApp logo, a typed tip on hover; opens a panel
  with a QR code and "Open WhatsApp Web instead". On a phone it opens WhatsApp directly once the
  number is set. It moves up (64 px, 96 px on phone) so it never covers the footer's last line.
- **Resume preview:** the header's Resume button opens a sheet with the resume page, Download PDF and
  Close (Ctrl, Cmd or Shift click still goes to `/resume`). The resume page is white in both themes.
- **Ask AI (v3):** one slide-in chat window (full screen on phone) with suggested questions and source
  chips under every answer. Opened by the hero "✦ Ask my AI" button, "Ask about this project" on case
  studies and the quick menu. Hidden on the live site until v3.
- **Keyboard:** "Skip to content" link, gold focus ring for keyboard users only. Overlays take focus
  when they open and give it back when they close.
- **Motion:** endless animations (voice bars, rings, shine, call flow steps) pause while their section
  is off screen, and stop for visitors who ask for reduced motion.
- **Share image (1200 × 630):** Ivory paper, a 10 px gold top line, the role or a page label in gold
  caps, the name or page title in Marcellus, the tagline or page summary in muted text, and a footer
  row with the monogram, name and domain. Case studies and writing get the same card with their own
  label, title and summary. Its colours are copies of the Ivory theme in `src/site/share/share-image.tsx`
  (the image tool cannot read CSS variables): change them together with `globals.css`.
- **Icons:** the AM monogram, gold ring and letters on navy, as the 32 px favicon and the 180 px Apple
  touch icon.

## 7. Home (`index.html`)

Hero: eyebrow "Voice agents · RAG · Automation · Evals", headline "I build AI agents that work in the
real world.", one-line intro, buttons View projects and Contact me (plus Ask my AI in v3). On the right
a live agent screen: a moving voice wave and a sample call transcript.

| #   | Section             | What it shows                                                                    |
| --- | ------------------- | -------------------------------------------------------------------------------- |
| 01  | At a glance         | Photo, proof numbers, India dot with live IST time, "Now building", activity grid |
| 02  | Featured demo       | Video player with chapters (8 of 12 columns), details and chapter list on the right, "Listen to a sample call" strip |
| 03  | Selected projects   | 3 cards with a small visual, tags and a metrics line; the whole card opens the case study |
| 04  | How a call flows    | 6 steps from lead form to CRM that light up in turn                              |
| 05  | How I work          | Discover, Prototype, Pilot, Production                                           |
| 06  | Tested, not guessed | Score ring, 4 bars, 40-question pass/fail grid                                   |
| 07  | Skills and tools    | 8 labelled rows of small pills (two columns on laptop); no logos                 |
| 08  | Engineering notes   | 3 latest writing cards                                                           |
| 09  | About me            | Statement and three points (8 columns), "My path so far" timeline card (4 columns) |
| 10  | Contact             | "Have a project or a role in mind? Let's talk.", reply time, based in (live IST), open to, resume link; card with WhatsApp, Email (opens a short form in place), LinkedIn, GitHub |

Until a demo recording exists, section 02 shows the framed screen with "Demo video coming soon", the
controls are disabled and the "Listen to a sample call" strip is hidden; the screen stays flat (no
tilt). The right column then holds the project details and the chapter list.

Until sending is wired in phase 3, the email form says plainly that nothing was sent and points to
WhatsApp or LinkedIn. At the bottom of Home the header marks Contact, because that section is too short
to reach the middle of the screen.

## 8. Other public pages

- **Projects (`projects.html`):** proof numbers, filter by kind with counts, 6 per page with
  pagination (no search box on this page; Ctrl K searches everything). A card says "Watch video"
  and opens the case study at its demo only once that video can play; until then it says "Read
  case study"
- **Case study (`case-study.html`):** crumbs, title, intro and four facts (role, months, team size,
  year); then the demo player, the problem, how it works (steps with tech tags), what broke (problem,
  how it was found, the fix), the result, and a "next project" card (the last project leads to the
  first). A project without a video has no demo section, and the sections are numbered from 01. The
  "Ask about this project" button arrives with the assistant in v3.
- **Writing (`writing.html`):** latest two on top, search (title or topic), type and topic filters,
  list by year (a year heading starts each year on the page), 8 per page.
- **Article (`article.html`):** contents (sticky beside the text from 1024 px, pills above it below),
  code blocks with copy, video slot ("coming soon" until a clip exists), previous (older) and next
  (newer). Code blocks stay dark in both themes (`code-bg`, `code-ink`, `code-line`).
- **Resume, Privacy and 404 (no mock-up):** built from the page hero and the article text style.
  `/resume` shows the same white resume page as the preview, with Download PDF. `/privacy` is a short
  plain-words note. The 404 page says the link may be old, with Go home, View projects and Search the
  site (opens the quick menu).

## 9. Studio look

Payload's admin with our theme: the same colours and fonts as the site, the AM logo on the login page
and sidebar, light and dark. The flows to support, from `studio.html`:

- Write and edit projects and writing with autosave, preview, schedule and publish.
- Lists with search, status filter and bulk publish or delete.
- Upload images, the resume PDF and demo videos.
- Settings: profile, availability badge, contact links, skills, Home picks.
- Messages from the contact form.
- Later: dashboard, two-pane inbox, videos, security, assistant (see [PROJECT.md](PROJECT.md)).

Studio changes show on the site: publish and unpublish, edits, the header badge, contact facts and
skills all come from Studio data, not from code.

## 10. Copy rules

- Simple, professional English. No Hindi words in site text or sample data.
- Every button and link says what it does ("View projects", "Download resume").
- Numbers in sample content stay in `[X]` form until real numbers arrive.
- No customer or company names without written permission.

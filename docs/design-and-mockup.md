# Portfolio: design decisions and mock-up status

Saved 19 Dec 2026, last updated 20 Dec 2026.

**Status: design is final (20 Dec 2026).** The owner approved the public site mock-up (Home, Projects, Writing, Article, Case study) and the Studio mock-up (`studio.html`) as the design to build. Older explorations, reference screenshots and research notes were removed from the project. The next phase is the real build, following [build-plan.md](build-plan.md), [system-design.md](system-design.md) and the plan doc "Abhishek's portfolio: end-to-end plan v2".

**What is kept (the source of truth):**

| File | What it is |
| --- | --- |
| `design/mockups/index.html` | Home page |
| `design/mockups/projects.html`, `writing.html`, `article.html`, `case-study.html` | The other public pages, linked from Home |
| `design/mockups/styles.css`, `app.js` | Shared look and behaviour of the public pages |
| `design/mockups/studio.html`, `studio.css`, `studio.js` | Studio, the owner panel (section 22). The flows to support, not pixels to copy (section 23) |
| `docs/design-and-mockup.md` | This file: every design decision |
| `docs/system-design.md` | How it is built: stack, data, API, security |
| `docs/build-plan.md` | The order of work: mock-up to code map, phases 0–9 with gates |

The sections below are the decision history, oldest first. Where two sections disagree, the later one wins.

For hosting, stack, budget and setup decisions see [system-design.md](system-design.md).

## 1. How to open the mock-up

The mock-up is plain HTML, CSS and JS in `design/mockups/`. No build step.

```powershell
python -m http.server 4173 --bind 127.0.0.1 --directory design/mockups
```

Then open `http://localhost:4173`. In the Claude app the same server is the `mockups` entry in `.claude/launch.json`.

| File | What it is |
| --- | --- |
| `index.html` | Home page, all 10 sections |
| `case-study.html` | One sample case study (Outbound voice agent) |
| `studio.html` + `studio.css` + `studio.js` | Working mock-up of the owner panel (Studio), see section 22 |
| `projects.html` | All projects: filter by kind, 6 per page, pagination |
| `writing.html` | Writing: latest two, search, type and topic filters, list by year, 8 per page |
| `article.html` | One sample article: contents, code block with copy, video slot, previous / next |
| `styles.css` | All styles, both themes, all font pairs |
| `app.js` | All behaviour for Home and the case study |

Useful URL options for checking: `?static=1` (no motion), `?t=ivory` or `?t=sapphire` (theme), `?f=marcellus` (font), `?play=70` (demo player at 70 s), `?ask=...` (assistant question), `?pal=1` (quick menu open), `?resume=1` (resume preview open), `?wa=1` (WhatsApp panel open). Studio: `?tab=messages`, `?tab=assistant`, `?edit=1`.

## 2. The look (agreed)

| Item | Decision |
| --- | --- |
| Light mode (default) | **Ivory Gold**: ivory background `#FAF7F0`, white cards, navy text `#101B33`, gold accent `#8C6A2A` |
| Dark mode | **Midnight Sapphire**: navy background `#060A14`, gold accent `#CDAF74` |
| Switch | A moon/sun button in the top bar. The visitor chooses. |
| Fonts | Marcellus (headings) + DM Sans (text) + JetBrains Mono (tech tags). Chosen by the owner. |
| Colour rule | Three colours only: ivory, navy, gold. Gold is used in few places. |
| Depth | Soft long shadows under cards, light paper grain |
| Motion | Slow and calm. Content is never hidden if an animation fails; motion respects "reduce motion". |

The font switcher bar at the bottom of the mock-up is a mock-up tool only. It still offers Cormorant, Playfair, Bodoni and Instrument for comparison.

Rejected along the way: emerald and ivory looks from the first canvas, Noir Gold, Forest, Oxblood, Espresso, Obsidian Platinum, Pearl Blue, Sand Bronze, Porcelain Green, and the giant name in the footer.

## 3. Rules the owner gave for the design

- Premium and luxury, but professional. He is a developer and FDE; the site must read that way.
- Simple, clear English. Every clickable thing must say what it does.
- Strict alignment and order. Think "reliable business software".
- The page must not look empty, but do not fill it with more text. Use visuals.
- The visitor should not have to click many things to understand the page.
- No real customer data on screen. Real project content comes later in a content sprint.

## 4. Home page: what is in the mock-up

Top bar: AM monogram and name, menu (Overview, Projects, Process, Skills, About, Contact), `Ctrl K` quick menu button, light/dark switch, Resume button. A thin gold line shows scroll progress and the current section is marked in the menu.

Hero: role line, headline "I build AI agents that work in the real world.", one-line intro, two buttons (View projects, Contact me). On the right a **live agent screen**: moving voice wave and a sample call transcript that keeps going.

| # | Section | What it shows | What works in the mock-up |
| --- | --- | --- | --- |
| 01 | At a glance | Photo slot, big numbers, India dot with live IST time, "Now building", GitHub-style activity grid | Clock is live; the rest is sample |
| 02 | Featured demo | Video player with 4 scenes and 4 chapters, then a "Listen to a sample call" strip | Play, pause, seek, chapter buttons. Runs at 8x speed. The call strip animates but has no sound. |
| 03 | Selected projects | 3 large cards, each with a small visual (voice call, document answer, WhatsApp chat), tags and a metrics line | Hover lifts the card and shows "Watch preview"; click opens the case study |
| 04 | How a call flows | 6 steps from Lead form to CRM with a moving dot | Steps light up in turn; hover picks a step |
| 05 | How I work | Discover, Prototype, Pilot, Production | Static |
| 06 | Tested, not guessed | Score ring, 4 bars, 40-question pass/fail grid | Bars animate in |
| 07 | Skills and tools | 12 tool logos | Hover |
| 08 | Engineering notes | 3 article cards with pattern covers | Hover only; no article pages yet |
| 09 | About me | Statement, 3 short columns, 4-point career timeline | Static |
| 10 | Contact | AI assistant card and a direct card (WhatsApp, Email, LinkedIn, GitHub) | Assistant answers 3 sample questions and says "I won't guess" for anything else. "Write a message" opens a form that shows a success state. |

Other pieces:

- **WhatsApp button** (bottom right): green button with the real WhatsApp logo, a typed hint on hover, and a panel with a QR placeholder and "Open WhatsApp Web instead". At launch this only opens WhatsApp with a prefilled message. No bot.
- **Quick menu** (`Ctrl K`): jump to any section, open the resume, open WhatsApp, switch theme, open Studio.
- **Resume preview**: the Resume button opens a preview sheet with a Download PDF button.
- **Footer**: brand line, site links, connect links, copyright, "Back to top" (Studio link removed, see section 21).

## 5. Case study page

Hero with crumbs, title, intro and four facts (role, months, team size, year). Then: 01 The demo with chapters, 02 The problem, 03 How it works (5 steps with tech tags), 04 What broke (problem, how I found it, the fix), 05 The result, and a "next project" card.

This page was built before the latest Home additions. Its demo frame is still a static picture, not the working player.

## 6. Studio (owner panel) sample

- **Projects**: four summary numbers, project list with a Draft/Published switch, and an editor (title, summary, tools, case study text, video drop zone, "Show on the Home page", "Hide customer names", Publish, Save draft).
- **Messages**: contact form messages and assistant questions in one list.
- **AI assistant**: last test score, questions this month, spend and monthly limit, "Run the 40 tests", on/off and auto-stop switches.

The real Studio will be Payload CMS at `/studio` with passkey sign-in. This page only shows the idea; the real screens will look like Payload.

## 7. What is sample or fake in the mock-up

Everything inside the frames is sample content:

- All numbers in `[X]` or `[N]` form, "620 ms reply", "Lead score 8 / 10", the test results and the GitHub grid.
- The call transcript, the four video scenes, project names and descriptions, note titles, Studio messages.
- Assistant answers are fixed text in `app.js`, not a model.
- The contact form sends nothing. The Studio upload uploads nothing.
- Tool logos load from `cdn.simpleicons.org`; the real site should keep them inside the project.
- WhatsApp number and QR code are placeholders.

## 8. What was checked

- Desktop 1440 px, light: every Home section, the case study first screen, Studio (list, editor, assistant tab).
- Desktop, dark: hero, overview grid, demo player, call flow, test results, logos, contact.
- Phone 375 px, light: hero, agent screen, overview grid, projects, demo, call sample, call flow, test results, timeline, logos, Studio list. No sideways scroll.
- By real clicks: video play and pause, call sample, assistant answer, Studio Draft to Published, Studio upload.

Not checked: dark mode on a phone, the lower part of the case study in the new themes, the Studio Messages tab, keyboard-only use, and the other font pairs with the new sections. On a phone the Studio "Edit" button is hidden.

## 9. Open points for the next discussion

Suggested by Claude, not decided:

1. Home is long (10 sections). Option: move "How a call flows" into the case study, merge "How I work" into "About", and move a smaller "Tested" block next to the AI assistant. That gives 7 sections.
2. Put the working video player on the case study page too.
3. Marcellus has no italic, so highlighted words differ by colour only. Accept this or pick another heading font.
4. Should "Engineering notes" be in the first launch, or added later? It needs real articles.
5. Should the GitHub grid show real data from the start (it needs a public GitHub profile with activity)?

Ideas offered earlier and not built: hover-to-play real video on project cards, a "try it" live demo of one agent, `llms.txt` and a resume JSON for AI tools, a portfolio MCP server, a subtle moving background.

Needed from the owner before the real build: WhatsApp number, one-line pitch, real skills list, real project details and numbers, photo, GitHub and LinkedIn links, resume PDF, and the domain purchase.

Still open from the plan: how company names appear on case studies, which AI model the assistant uses, and the content sprint.

## 10. Docs that are out of date

- `system-design.md`: the functional requirements, API and webhook sections still describe a WhatsApp wizard on the Meta Cloud API. Section 16 has the current decision (button only at launch, n8n bot later as a separate project).
- The plan doc "Abhishek's portfolio: end-to-end plan v2" (Claude Doc) still describes the Meta wizard and the first three looks.
- The first canvas "Portfolio mock-ups: three looks" is replaced by `design/mockups/`.

## 11. Next steps after the discussion

1. Settle the open points in section 9.
2. Update the out-of-date docs in section 10.
3. Start the real project: `git init`, GitHub repo `portfolio`, Next.js + Payload setup, and design tokens taken from `styles.css`.

## 12. Pages pass (19 Dec 2026, later)

- **Screen sizes**: phone under 640 px, tablet 640 to 1023 px, laptop 1024 px and up. Below 1024 px the top menu becomes a menu button that opens a full-width sheet (links, Resume, Quick menu, Light / dark).
- **Tablet layouts**: projects and notes in 2 columns, call flow in 3, test results 2 + 1, logos in 4, both contact cards side by side.
- **Top menu** is now: Work, All projects, Writing, About, Contact. Footer links match.
- **Home** has "See all projects" and "See all writing" links; note cards open the article page.
- **Case study** now uses the same working video player as Home.
- Checked with no sideways scroll at 375, 768, 1024 and 1440 px on all six pages. Filters, search and page buttons tested by clicks at 768 px.
- CSS and JS links carry `?v=` numbers so the browser loads new files; raise the number after an edit.

## 13. Compact pass (19 Dec 2026, later)

The owner felt the page had too much empty space and things looked too big. Agreed plan: cut about 30–35%, keep some breathing room, and use one 8 px spacing scale.

| Item | Before | After |
| --- | --- | --- |
| Gap between sections | 128 px | 72 px (tablet 56, phone 48) |
| Hero heading (laptop) | 74 px | 56 px |
| Section heading | 40 px | 32 px |
| Card heading | 26 px | 21 px |
| Project card | 566 px | 430 px |
| At a glance grid | 460 px | 296 px |
| Padding inside cards | 40 px | 28 px (phone 22) |
| Tool logo boxes | 129 px | 92 px |
| Home page at 1440 px | 7,632 px | 5,851 px (−23%) |

All changes are in the "Compact pass" block at the end of `styles.css`. Checked at 375, 768, 1024 and 1440 px: no sideways scroll and no clipped cards on any of the six pages.

The Home page ended at 5,851 px, above the 5,000–5,300 px first estimated. The rest of the height is the demo video (16:9) and content, not spacing. Shortening further means removing or merging sections (see open point 1 in section 9).

## 14. Tight pass (19 Dec 2026, later still)

Owner feedback: still too much space, letters spread wide, skills too big, filters and footer take too much room, top bar has empty space. The fixes were based on a look at compact portfolios on Dribbble, Figma and Lovable (notes since removed).

| Item | Before | After |
| --- | --- | --- |
| Small caps letter spacing | .22em | .10em |
| Top bar height | 76 px | 60 px |
| Main button height | 60 px | 48 px |
| Section gap (laptop / tablet / phone) | 72 / 56 / 48 | 56 / 48 / 40 |
| Gap between cards | 16 px | 12 px |
| Skills | 12 boxes, 92 px tall | pills, 38 px tall |
| Filter chips | 40 px | 32 px |
| Footer | 3 spread columns | brand left, 2 columns together right |
| Home at 1440 / 768 / 375 | 5,851 / 8,539 / 10,947 | 5,246 / 7,751 / 10,084 |

Checked all six pages at 375, 768, 1024 and 1440 px: no sideways scroll, nothing clipped. Rules are in the "Tight pass" block at the end of `styles.css` (cache version `styles.css?v=15`).

## 15. No-empty-bands pass (19 Dec 2026)

The owner said empty space was everywhere, not just in the footer. A script measured every empty vertical band over 44 px on each page at 1440 px and they were closed:

| Where | Before | After |
| --- | --- | --- |
| Last content → footer (all pages) | 181 px | ~76 px |
| Between sections | 52–85 px | 45–65 px (section gap 40 px) |
| Case study: numbers → video | 118 px | 78 px |
| Case study "What broke" rows | 57 px gaps | ~30 px |
| Home at 1440 / 768 / 375 | 5,246 / 7,751 / 10,084 | 4,907 / 7,506 / 9,878 |
| Case study at 1440 | 3,151 | 2,735 |

Causes: the footer had a 96–144 px top margin, and the video player was scaled to 95%, which left an empty frame around it. The big empty area left inside the article video is the video placeholder itself; a real video will fill it.

Note: the owner's screenshot showed old CSS from the browser cache. After changes, reload with Ctrl+F5. Cache version is now `styles.css?v=17`. Checked all six pages at 375/768/1024/1440: no sideways scroll, nothing clipped.

## 16. Self-review pass: one layout, aligned footer (19 Dec 2026)

The owner asked me to look at the page myself like a visitor and fix what looks wrong, not only what he points out. What I found and fixed:

1. **Two layouts were mixed.** Some sections had the heading on top, others had it in a left column that stayed empty below. Now every section uses one layout: a header row on top (number, title, note on the right), then content at full width. All left and right edges line up.
2. **Tilted player and hero console.** The 3D tilt made their edges sit off the grid. Both are flat now.
3. **Featured demo.** The video is on the left (8 of 12 columns). Its details sit on the right: title, case-study link, chapter list and the call sample. Its height roughly halved. On tablet and phone everything stacks.
4. **"See all projects / writing"** moved from under the cards into the section header row.
5. **Footer.** The logo row lines up with the column headings, and the description lines up with the first link. Links are 14 px with 3 px spacing. The bottom line is one row: copyright and domain on the left, Studio and "Back to top ↑" on the right. There is no empty space under it.
6. **WhatsApp button.** Standard 56 px. It moves up when the footer's last line comes on screen, so it never covers it.
7. **Mock-up font bar.** Now a small "Aa" button in the bottom-left corner that opens on click. It is a mock-up tool only and is not part of the real site.

| Page height (px) | 1440 | 768 | 375 |
| --- | --- | --- | --- |
| Home | 4,540 | 7,100 | 9,571 |
| Case study | 2,695 | 3,643 | 4,154 |

All six pages were checked at 375, 768, 1024 and 1440 px: no sideways scroll, nothing clipped. Cache versions: `styles.css?v=22`, `app.js?v=7`.

## 17. Ask my AI window + About rebuilt (19 Dec 2026)

**Owner's idea:** the AI assistant should be a button. Clicking it opens a real conversation, instead of a small input box inside the Contact card.

**What was built:**

- **One chat window for the whole site.** It slides in from the right on laptop and tablet, and opens full screen on phone.
  - Header: AM mark, "Ask about my work", and a green "AI assistant · answers from my projects and resume" line.
  - Body: a greeting, then the chat bubbles. Every answer ends with **source chips** that link to the page the answer came from (Case study, Skills, Contact…).
  - Below the chat: 4 suggested questions, a typing box with a send button, and a small "Tested: [X]% on 40 questions" line.
  - Closes with Esc, the × button or a click outside. Focus returns to the button that opened it.
- **Ways to open it** (any element with `data-ask`):
  - Hero: a third button, "✦ Ask my AI", next to View projects and Contact me.
  - Contact card: the 3 question chips ask that question at once. "Start a conversation" opens an empty chat.
  - Case study: "✦ Ask about this project" opens the chat with an "Asking about: Outbound voice agent" strip.
  - Ctrl K menu: "Ask my AI a question".
  - URL: `?ask=…&about=…` opens it with a question.
- **Contact card** now shows a small sample exchange (a question, then an answer with a source), so the card's purpose is clear before anyone clicks. The direct-contact card got a "I reply within a day" line, and its rows fill the card height.
- Project cards are whole links, so a button cannot go inside them. The "Ask about this" button lives on each case study page instead.

**About, rebuilt** (the one-layout pass had stretched it too wide):

- Left, 8 of 12 columns: the statement at 22–30 px and the three points (What I do / How I work / What I care about).
- Right, 4 columns: a "My path so far" card with a vertical timeline.
- Tablet and phone stack the two parts.

Checked at 375, 768, 1024 and 1440 px, light and dark: no overflow, nothing clipped. Home at 1440 px: 4,676 px. Cache versions: `styles.css?v=26`, `app.js?v=9`.

## 18. Contact is direct contact only (19 Dec 2026)

Owner decision: remove the AI assistant card from Contact. Contact is only for reaching him. The AI stays available through the hero button "✦ Ask my AI", the case-study button and the Ctrl K menu.

New Contact layout:

- **Left (7 of 12 columns):**
  - "Have a project or a role in mind? *Let's talk.*"
  - One short line: "Tell me what you are building and where it is stuck. A short message is enough."
  - Three facts in a row: Reply time (within a day), Based in (India, with live IST time), Open to ([full-time roles, FDE projects], a placeholder for the owner).
  - A "Download resume →" link.
- **Right (5 columns):** a "Message me directly." card with WhatsApp, Email (opens the short form in place), LinkedIn and GitHub.
- Header note: "WhatsApp, email, LinkedIn or GitHub."

Fixes found while checking:

- When the email form opened, the left text moved to the middle and left an empty band above it. It now stays at the top.
- On phone, jumping to a section from the menu hid its heading under the top bar. All sections now stop 76 px below the top.

Checked at 375, 768 and 1440 px, light and dark. No overflow. Home at 1440 px: 4,514 px. Cache versions: `styles.css?v=28`, `app.js?v=10`.

## 19. Premium header + final optimise pass (19 Dec 2026)

**Header (all pages except Studio):**

- Thin gold line across the very top. Glass bar that starts almost clear and turns solid, with a soft shadow, once you scroll. It shrinks from 68 to 58 px.
- Hides when scrolling down past 480 px. Comes back on any scroll up, or when a keyboard user tabs into it.
- Brand: AM monogram with a gold gradient ring (turns on hover), the name in Marcellus, and the role "AI/ML · Forward Deployed Engineer" in small caps below it.
- Links sit in a rounded glass capsule. A white pill with a short gold underline slides under the link you hover and rests on the current section or page. On inner pages, Writing and All projects are marked as current, including on an article or case study.
- Right side: green "Open to work" status with a soft pulse (only 1280 px and wider, sample text), Ctrl K, light/dark, and a solid gold/navy Resume button.
- Tablet: the link capsule is hidden and the menu button opens the sheet. Phone: the role line is hidden and Resume shrinks to an icon, so the bar never wraps.
- The hero eyebrow changed to "Voice agents · RAG · Automation · Evals" so it no longer repeats the role from the header.

**Optimise pass:**

- Clear gold focus ring for keyboard users on every link, button and field. Mouse clicks do not show it.
- "Skip to content" link on the first Tab press.
- Images load lazily.
- Automatic check on 6 pages at 1440, 768 and 375 px found no broken links, no duplicate ids, no JS errors and no unnamed buttons. Text is at least 10.5 px. The only element wider than the screen is the code block in the article on phone, which scrolls inside its own box on purpose.

Cache versions: `styles.css?v=31`, `app.js?v=12`.

- Later the same day: the Ctrl K button was removed from the header (owner decision; Studio already sits in the footer). The Ctrl+K shortcut and the phone menu's "Quick menu" still open the quick menu. `app.js?v=13`.

## 20. Skills grouped + English-only copy (19 Dec 2026)

**Skills and tools** is now 8 labelled rows of small pills (two columns on laptop, one on tablet and phone). Logos were removed so nothing breaks if an icon CDN is down. It is still a sample list: the owner keeps only what he really uses.

- Languages and data: Python, SQL, Pandas, NumPy, Polars, TypeScript
- Machine learning: scikit-learn, PyTorch, TensorFlow, XGBoost, Hugging Face, Feature engineering, Time-series forecasting
- Deep learning and NLP: Transformers, Fine-tuning (LoRA), Embeddings, Text classification, NER, Computer vision
- LLMs and agents: OpenAI API, Claude API, LangChain, LangGraph, LlamaIndex, Tool calling, Structured outputs
- RAG and search: pgvector, Qdrant, Pinecone, Hybrid search, Re-ranking, Chunking strategies
- Voice AI: Speech to text, Text to speech, Whisper, SIP and telephony, WebRTC, Turn detection
- Evals and MLOps: LLM evals, Ragas, LangSmith, MLflow, Weights & Biases, A/B testing, Monitoring
- Backend and cloud: FastAPI, Node.js, PostgreSQL, Redis, Docker, AWS, GCP, GitHub Actions, n8n, WhatsApp Cloud API

**English only (owner rule):** site copy uses no Hindi words. The sample call lines are now in English ("Hello! Am I speaking with Rohan?", "Yes, speaking."). "Hindi + English" became "Multilingual", and "in Hindi or English" became "in the lead's language". Titles changed to "Accent speech test set" and "Two languages in one call". The code sample uses "like" instead of "matlab".

Cache versions: `styles.css?v=32`, `app.js?v=14`.

## 21. Studio is not linked from the public site (20 Dec 2026)

Owner decision: the "Studio (owner)" link was removed from every footer, and "Open Studio" was removed from the Ctrl K menu. Visitors do not need it, and a public link shows attackers where the login page is. The owner opens `/studio` from a bookmark. In the mock-up, `studio.html` still opens directly. The footer bottom row is now: copyright and domain on the left, "Back to top ↑" on the right. `app.js?v=15`.

How content is managed (agreed): everything goes through Studio (Payload CMS) at `/studio`. Only the owner can sign in, with a passkey and an authenticator app as backup. In Studio he adds, edits, publishes and deletes articles, notes, projects and demo videos with no code changes. Videos upload to the video host (Bunny or Cloudflare). Publishing updates the site at once and refreshes the AI assistant's knowledge. Full details are in `system-design.md`.

## 22. Studio mock-up, fully working (20 Dec 2026)

`studio.html` was rebuilt as a working owner panel. Files: `studio.html` (shell), `studio.css`, `studio.js`. Everything is saved in the browser (`localStorage` key `studio-v1`). Nothing is sent anywhere. The public mock-up pages read the same key, so what you publish in Studio shows up on the site.

**Screens**
- **Sign in:** passkey (fingerprint animation) or a 6-digit authenticator code. In the mock-up any code works except `000000`, which shows the wrong-code message; 5 wrong tries lock it. `?skip=1` skips sign-in. Sign-in lasts for the browser tab session.
- **Dashboard:** greeting, 4 numbers, 4 quick actions (new project, article, note, upload video), recently edited, drafts and scheduled, unread messages, site status, activity.
- **Projects / Writing:** a table with search, status filter (All, Published, Drafts, Scheduled), type filter (Writing), sort, and select-many to publish, move to draft or delete. Each row's ⋯ menu has: Edit, Preview, View on the site, Duplicate, Publish or Move to draft, Feature on Home, and Delete.
- **Editor:**
  - Title, web address (made from the title, can be edited), summary.
  - Text editor toolbar: H2, H3, bold, italic, link, lists, quote, code block, image, video, undo and redo. It also shows word count and read time.
  - Side panel:
    - Status: Draft, Published or Scheduled with a date.
    - Type and topic (writing), or category, year and tools (projects).
    - Project results (latency, accuracy, cost).
    - Feature on Home and Hide customer names switches.
    - Cover image, demo video picker.
    - Search title and description, with character counts and a Google-style preview.
  - Saves automatically ("Saved · just now"). Ctrl S also saves. Editing a live item shows "Published · edited" and the button becomes "Update site".
  - An empty new item is removed when you leave it.
- **Delete:** always asks first, then shows "Undo" for 6 seconds.
- **Videos:**
  - Drop or choose real video files. The real length is read from the file, then the video goes Uploading % → Processing → Ready, with automatic captions.
  - The details drawer has: title, "Used in", chapters (add or remove), captions (.vtt), poster frame, embed code with Copy, and Delete. Delete warns which pages use the video.
- **Messages:**
  - Contact form and WhatsApp in one inbox, with Inbox, Unread, Leads and Archived filters and search.
  - Each thread shows the WhatsApp 24-hour reply window, has quick reply templates, and sends with Ctrl Enter.
  - A thread can be marked as a lead, archived (with undo) or deleted (with undo).
- **AI assistant:**
  - Try a question. The answer comes only from published content, with sources. If nothing matches, it says so and does not guess.
  - Run the 40 tests, with an animated pass/fail grid and the failures listed.
  - Switches for on/off, sources and monthly limit; a monthly limit field; a model choice.
  - A Knowledge list that shows which published items need an update, with "Update now".
- **Settings:**
  - Sections: profile and photo, availability (the header badge on/off and its text), contact links, resume PDF, skills editor, Home page picks, backup download and reset.
  - Changes wait in a "Save changes / Discard" bar. You get a warning if you leave without saving.
- **Security:** passkeys (add or remove; at least one is always kept), backup codes, sign-in history including a blocked attempt, protection status, "Sign out everywhere", activity log.
- **Everywhere:**
  - Ctrl K search across content, videos, messages and actions.
  - A "+ New" menu and the light/dark switch.
  - On phone, the sidebar becomes a slide-in menu, tables become cards, and the inbox shows the list or one thread.

**What changes on the public site** (from `app.js`, only if Studio has saved something):
- Header: the status badge text, or the badge hidden; the role line.
- Contact: the reply time and "Open to".
- The skills list.
- Resume button hidden if switched off.
- Projects and writing: hidden when moved to draft or deleted, and renamed or re-summarised when edited.
- New items published in Studio appear at the top of the Projects or Writing page, and the filter counts update.

**Checked:**
- Laptop 1440 px, tablet 768 px and phone 375 px, light and dark. No sideways scroll on any Studio screen.
- These were run for real:
  - Create, type, autosave, publish, edit then "Update site".
  - Delete then Undo, search, and the empty-draft cleanup.
  - Settings saved and showing on Home.
  - A new project showing on the Projects page.
  - Reply sent; palette search to a message.
  - Wrong code, then correct code.
- No script errors. The test data was cleared afterwards.

The real Studio will be Payload CMS, as in `system-design.md`. This mock-up shows the screens and flows to build.

## 23. How the mock-ups are used in the build (20 Dec 2026)

- **Public site mock-up = the contract.** Every public page is built to match `index.html` and its pages at 1440, 768 and 375 px, light and dark.
- **Studio mock-up = the idea.** It shows which flows the owner needs (write, publish, upload, settings, messages). The real Studio is Payload's admin with our colours, fonts and logo. Custom screens (dashboard, two-pane inbox, videos, security, assistant) come in v2 or v3, and only where they earn the work. See `build-plan.md`, section 2.
- **Ask AI buttons** stay in the design but are hidden on the live site until the assistant passes its tests (v3).

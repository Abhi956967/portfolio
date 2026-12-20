# abhishekmaurya.dev

Personal portfolio: a public site and Studio, the owner-only panel at `/studio`. Next.js 16, Payload 3, Postgres.

## Run it locally

Needs Node 24, pnpm 10 and Docker Desktop.

```bash
pnpm install
cp .env.example .env        # then set PAYLOAD_SECRET to 32+ random characters
pnpm db:up                  # local Postgres + pgvector on port 5434
pnpm dev                    # http://localhost:3000 and http://localhost:3000/studio
```

The first visit to `/studio` asks you to create the owner account.

## Checks

```bash
pnpm typecheck
pnpm lint
pnpm format:check
pnpm test:int               # unit + integration (needs the database)
pnpm test:e2e               # Playwright (starts the dev server)
pnpm build
```

## Where things are

- `design/mockups/` – the approved mock-ups. Every page is built to match them.
- `docs/build-plan.md` – the order of work, phase by phase.
- `docs/system-design.md` – stack, data model, API, security.
- `docs/design-and-mockup.md` – design decisions.

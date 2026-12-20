# abhishekmaurya.dev

Personal portfolio: a public site and Studio, the owner-only panel at `/studio`. Next.js 16, React 19, TypeScript 6,
Tailwind CSS v4, Payload 3, Postgres.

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
pnpm check:quick            # while working: types, lint, unit tests
pnpm check                  # before every commit: adds format, integration tests (needs the database), build
pnpm test:e2e               # browser tests: production build on port 3001, test database, installed Chrome
```

## Where things are

- `CLAUDE.md` – the working rules for every change.
- `docs/PROJECT.md` – what we build and why, the release plan, status and decision log.
- `docs/design.md` – the final design.
- `docs/tech.md` – stack, folder map, data, API, security, testing.
- `design/mockups/` – the approved mock-ups. Every public page is built to match them.
- `src/app` routes · `src/site` public site · `src/studio` Studio (Payload) · `src/server` outside
  services · `src/lib` helpers · `src/styles` Tailwind and the design theme.

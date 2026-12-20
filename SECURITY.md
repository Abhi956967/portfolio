# Security

This is the code for a personal portfolio site and its owner-only admin panel (Studio).

## Reporting a problem

Please do not open a public issue for a security problem. Use GitHub's
**Report a vulnerability** button on the Security tab of this repository.
You will get a reply within a few days.

## What is in scope

- The public site and its API routes under `/api/v1`
- Studio at `/studio` (login, access rules, uploads)

Secrets are never stored in this repository. Configuration comes from environment variables
listed in `.env.example`.

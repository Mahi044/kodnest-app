# KodNestCareers Monorepo (Scaffold)

This repository is a local-first modular monolith for KodNestCareers, using a pnpm workspace layout with a Next.js web app, a worker process, shared packages, and local infra via Docker.

## Getting started (local scaffold)

1. Install pnpm (if not already installed).
2. Copy `.env.example` to `.env` and adjust as needed.
3. Start local infra (Postgres, Redis, Mailpit):

   ```bash
   pnpm docker:up
   ```

4. Application packages, web app, and worker are scaffolded only. Business logic, schemas, and real implementations are intentionally not added yet.

## Workspace layout (high level)

- `apps/web` - Next.js web application (scaffold)
- `apps/worker` - background worker and queues (scaffold)
- `packages` - shared modules (db, domain modules, ai gateway, events, shared utilities, config)
- `infra` - docker and scripts for local infra
- `docs` - PRD, architecture, runbooks, testing notes
- `assets` - brand and fonts
- `output` - generated artifacts (for example PDFs)
- `tmp` - temporary files (for example working PDFs)


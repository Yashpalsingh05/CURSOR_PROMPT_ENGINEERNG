# Support Ticket Management System

Internal support-ticket workflow application built for the JS AI Capability Exercise.

## Architecture

React + Vite frontend → Express API → service/domain layer → Prisma → PostgreSQL.

## Prerequisites

Node.js 20+, npm, and PostgreSQL 15+.

## Setup

```bash
cp .env.example .env
npm install
npm run db:generate
npm run db:migrate -- --name init
npm run db:seed
npm run dev
```

The API runs on port 3000 and the Vite UI on port 5173. `DATABASE_URL` and optional `PORT` are the supported environment variables.

## Commands

```bash
npm run typecheck
npm run lint
npm test
npm run build
npm run test:coverage
```

## API Overview

`POST /api/tickets`, `GET /api/tickets`, `GET /api/tickets/:id`, `PATCH /api/tickets/:id`, `PATCH /api/tickets/:id/status`, and `POST /api/tickets/:id/comments`.

See `api-contract.md`, `test-strategy.md`, and `database/setup-notes.md`.

## Known Limitations

Authentication, authorization, pagination, user management, comment editing, and deployment are intentionally out of scope. A running PostgreSQL instance is required for migrations and the live application.

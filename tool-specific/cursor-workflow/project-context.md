# Support Ticket Management System — Project Context

## Assessment Source of Truth

`JS - AI_Assesment_Project (1).md` is the source of truth for this assessment. The selected Core project is the Support Ticket Management System. The lifecycle artifacts, project rules, and implementation must remain traceable to that brief.

## Current Repository Baseline

The repository is greenfield. At the start of Phase 0, it contained only the assessment brief and Git metadata: no application source, package manifest or lockfile, database, tests, configuration, README, environment files, or previous commits.

## Technology Decision

Because there is no existing compatible stack to preserve, the project will use:

| Area | Decision | Rationale |
| --- | --- | --- |
| Frontend | React + TypeScript + Vite | The assessment's preferred frontend; fast local development with typed UI code. |
| Backend | Node.js + TypeScript + Express | The assessment's preferred backend; straightforward REST API layering. |
| Database | PostgreSQL | The assessment's preferred persistent relational database. |
| ORM | Prisma | Typed schema, migrations, and seed workflow for PostgreSQL. |
| Testing | Vitest, React Testing Library, Supertest | Supports unit, component, and API integration testing with a TypeScript-oriented workflow. |
| Package manager | npm | Selected when the Node workspace is initialized; a lockfile will be committed. |

No dependencies or application tooling are initialized in Phase 0. Versions and executable scripts will be documented when installed.

## Core Scope

- Seeded users only; no user-management UI or authentication.
- Create, list, view, and edit tickets.
- Search tickets by keyword and filter by status.
- Assign or reassign tickets to seeded users.
- Add ticket comments.
- Persist data across restart.
- Validate all input in the backend and present meaningful frontend errors.
- Enforce status changes in a dedicated backend business layer.

## Ticket State Machine

Only these transitions are valid:

```text
OPEN        → IN_PROGRESS
IN_PROGRESS → RESOLVED
RESOLVED    → CLOSED
OPEN        → CANCELLED
IN_PROGRESS → CANCELLED
```

Every other transition must be rejected by the backend. `CLOSED` and `CANCELLED` are terminal states. The frontend may prevent obviously invalid choices but cannot be the authority.

## Engineering Constraints

- Work phase-by-phase and stop after each phase for review/commit.
- Do not create Git commits unless explicitly authorized.
- Favor a clean, tested Core over optional Stretch features.
- Keep routes, controllers, services/business rules, repositories, validators, middleware, errors, and types separated.
- Do not hardcode or commit secrets; use an environment example with placeholders.
- Record actual prompts, outcomes, corrections, and validation evidence. Do not fabricate test or debugging results.
- Add tests with behavior changes, prioritizing deterministic business-rule and state-machine coverage.

## Intended Architecture

```text
React frontend
      ↓ HTTP
Express routes/controllers
      ↓
Services and domain rules
      ↓
Repositories / Prisma
      ↓
PostgreSQL
```

## Phase Traceability

| Phase | Status | Evidence |
| --- | --- | --- |
| 0 — Project baseline | Complete pending review | `candidate-info.md`, `tool-workflow.md`, this document |
| 1 — Requirement analysis | Pending | `requirements-analysis.md`, `acceptance-criteria.md` |
| 2 — Architecture and design | Pending | Design, API, data model, UI, and task artifacts |
| 3–15 — Implementation through final audit | Pending | To be created incrementally and validated per phase |

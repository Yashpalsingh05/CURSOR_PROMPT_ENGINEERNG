# Cursor Specification — Support Ticket Management Core

## Goal

Build a local full-stack application for internal users to manage support tickets. The deliverable must show thoughtful AI-assisted engineering across requirements, design, implementation, testing, debugging, review, and documentation.

## In Scope

- Seeded `User` records only.
- Persistent `Ticket` and `Comment` records with required relationships.
- Ticket create, list, detail, and permitted-field update.
- Status changes through a dedicated, backend-enforced state machine.
- Ticket comments.
- Keyword search and status filter, including their combination.
- Backend validation and meaningful frontend loading, empty, and error states.
- Database migrations, seed data, setup documentation, and meaningful automated tests.

## Out of Scope for Core

- Authentication or authorization.
- User management.
- Pagination, sorting, advanced filters, Docker, CI, Swagger/OpenAPI, and other Stretch features.
- Comment editing/deletion and ticket deletion.

## Status Rule

```text
OPEN        → IN_PROGRESS | CANCELLED
IN_PROGRESS → RESOLVED    | CANCELLED
RESOLVED    → CLOSED
CLOSED      → (none)
CANCELLED   → (none)
```

The backend business layer is the sole source of truth. Generic ticket update cannot modify a ticket status.

## Traceability

| Spec area | Requirement IDs | Acceptance criteria |
| --- | --- | --- |
| Ticket lifecycle | REQ-STATUS-001, REQ-STATUS-002 | AC-STATUS-001 through AC-STATUS-007 |
| Ticket management | REQ-TICKET-001 through REQ-TICKET-004 | AC-TICKET-001 through AC-TICKET-004 |
| Comments | REQ-COMMENT-001 | AC-COMMENT-001 through AC-COMMENT-002 |
| Search/filter | REQ-SEARCH-001, REQ-FILTER-001 | AC-SEARCH-001 through AC-FILTER-002 |
| Persistence/validation | REQ-PERSIST-001, REQ-VALIDATION-001 | AC-PERSIST-001 through AC-PERSIST-003; AC-VALIDATION-001 through AC-VALIDATION-002 |
| User experience | REQ-UI-001 | AC-ERROR-002, AC-STATUS-007, AC-TEST-004 |

## Constraints

- React + TypeScript + Vite frontend; Express + TypeScript backend; PostgreSQL + Prisma persistence.
- Use npm and commit its lockfile once packages are installed.
- Keep frontend API communication separate from presentation; separate backend routes, controllers, services, repositories, validators, middleware, errors, and types.
- Do not commit secrets or fabricate validation/test/debugging evidence.
- Complete and validate one assessment phase at a time.

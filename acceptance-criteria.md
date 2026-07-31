# Acceptance Criteria

## Tickets

- [ ] AC-TICKET-001 — A user can create a ticket through the UI with title, description, priority, creator, and optional assignee. (`REQ-TICKET-001`)
- [ ] AC-TICKET-002 — A user can view tickets persisted in the database. (`REQ-TICKET-002`, `REQ-PERSIST-001`)
- [ ] AC-TICKET-003 — A user can open a ticket detail view showing its fields, timestamps, and comments. (`REQ-TICKET-003`)
- [ ] AC-TICKET-004 — A user can edit title, description, priority, and assignee; the generic update path cannot alter status. (`REQ-TICKET-004`, `REQ-STATUS-001`)

## Ticket Workflow

- [ ] AC-STATUS-001 — The backend accepts `OPEN → IN_PROGRESS`. (`REQ-STATUS-002`)
- [ ] AC-STATUS-002 — The backend accepts `IN_PROGRESS → RESOLVED`. (`REQ-STATUS-002`)
- [ ] AC-STATUS-003 — The backend accepts `RESOLVED → CLOSED`. (`REQ-STATUS-002`)
- [ ] AC-STATUS-004 — The backend accepts `OPEN → CANCELLED` and `IN_PROGRESS → CANCELLED`. (`REQ-STATUS-002`)
- [ ] AC-STATUS-005 — The backend rejects every transition not listed above with a clear client error. (`REQ-STATUS-001`, `REQ-STATUS-002`)
- [ ] AC-STATUS-006 — `CLOSED` and `CANCELLED` cannot transition to any other state. (`REQ-STATUS-002`)
- [ ] AC-STATUS-007 — The frontend only presents likely valid actions where practical and displays backend transition errors if returned. (`REQ-UI-001`)

## Comments

- [ ] AC-COMMENT-001 — A user can add a non-empty comment to an existing ticket with a valid seeded author. (`REQ-COMMENT-001`)
- [ ] AC-COMMENT-002 — Ticket details include comments with author and creation time. (`REQ-TICKET-003`, `REQ-COMMENT-001`)

## Search and Filtering

- [ ] AC-SEARCH-001 — A keyword search returns matching tickets case-insensitively by title or description. (`REQ-SEARCH-001`)
- [ ] AC-FILTER-001 — A status filter returns only tickets with the requested valid status. (`REQ-FILTER-001`)
- [ ] AC-FILTER-002 — Search and status filtering work together and return an empty state when nothing matches. (`REQ-SEARCH-001`, `REQ-FILTER-001`, `REQ-UI-001`)

## Validation and Errors

- [ ] AC-VALIDATION-001 — Missing, empty, or whitespace-only required ticket/comment fields are rejected by the backend. (`REQ-VALIDATION-001`)
- [ ] AC-VALIDATION-002 — Invalid priorities, statuses, identifiers, and user references are rejected by the backend. (`REQ-VALIDATION-001`)
- [ ] AC-ERROR-001 — API failures use consistent HTTP status codes and safe, meaningful response messages. (`REQ-VALIDATION-001`)
- [ ] AC-ERROR-002 — The frontend provides meaningful loading, empty, and error states for list, create, and detail flows. (`REQ-UI-001`)

## Persistence and Data

- [ ] AC-PERSIST-001 — PostgreSQL migrations create the schema and enforce relationships/constraints. (`REQ-PERSIST-001`)
- [ ] AC-PERSIST-002 — Seed data provides multiple users, tickets in distinct statuses/priorities, assigned and unassigned tickets, and comments. (`REQ-USER-001`, `REQ-PERSIST-001`)
- [ ] AC-PERSIST-003 — Data remains available after the API restarts. (`REQ-PERSIST-001`)

## Testing

- [ ] AC-TEST-001 — Unit tests cover every valid transition, representative invalid transitions, and terminal states without using a database. (`REQ-STATUS-002`)
- [ ] AC-TEST-002 — API integration tests prove valid transitions succeed and invalid/terminal transitions fail, including persisted state assertions. (`REQ-STATUS-001`, `REQ-STATUS-002`)
- [ ] AC-TEST-003 — Integration tests cover ticket creation, listing, search/filter, detail, update, comments, validation, and not-found paths. (`REQ-TICKET-001`–`REQ-COMMENT-001`)
- [ ] AC-TEST-004 — Frontend component tests cover primary user behavior, loading, empty, and error states. (`REQ-UI-001`)

## Documentation

- [ ] AC-DOC-001 — README documents prerequisites, setup, environment variables, database migration/seed, run commands, tests, and known limitations.
- [ ] AC-DOC-002 — Lifecycle documents, Cursor workflow artifacts, and truthful AI prompt history are present and traceable.
- [ ] AC-DOC-003 — No secrets, credentials, or private keys are committed.

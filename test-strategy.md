# Test Strategy

Unit tests protect the pure status state machine: all five permitted transitions, representative invalid transitions, and terminal states. API integration tests use Express with isolated in-memory repository data to assert HTTP status, response errors, and state updates. Frontend behavior is structured for RTL testing; a full live-database integration run remains required once PostgreSQL is available.

Tests avoid ordering dependencies. Validation, no-result search/filter, missing tickets, invalid user references, and UI error paths are the next coverage priorities.

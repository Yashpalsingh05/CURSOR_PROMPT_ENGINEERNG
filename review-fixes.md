# Review Fixes

- Accepted: dedicated `TicketService.changeStatus` calls pure `canTransition`.
- Accepted: generic update validation has no status field.
- Accepted: errors map to safe API responses.
- Deferred: live PostgreSQL integration test execution and additional frontend component tests require a database service and more UI test fixtures.

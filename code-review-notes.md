# AI-Assisted Code Review Notes

- Suggestion: place transition logic in API controller. **Rejected**: the pure domain service is the testable backend source of truth.
- Suggestion: allow status in generic ticket update. **Rejected**: it bypasses the required workflow endpoint.
- Suggestion: add authentication. **Rejected**: it is optional Stretch scope.
- Finding accepted: return safe standardized errors rather than Prisma/database messages.

Remaining review limitation: the UI is intentionally compact and needs additional component tests and accessibility refinement before a production use case.

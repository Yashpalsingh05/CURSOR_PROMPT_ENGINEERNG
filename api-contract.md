# API Contract

All successful responses use `{ "data": ... }`; failures use `{ "error": { "code", "message" } }`.

| Method | Path | Purpose |
| --- | --- | --- |
| POST | `/api/tickets` | Create with title, description, priority, createdById, optional assignedToId |
| GET | `/api/tickets?search=&status=` | List with optional case-insensitive title/description search and status |
| GET | `/api/tickets/:id` | Get ticket including comments |
| PATCH | `/api/tickets/:id` | Update title, description, priority, assignedToId only |
| PATCH | `/api/tickets/:id/status` | Change using `{ status }`; invalid transitions return 409 |
| POST | `/api/tickets/:id/comments` | Add `{ message, createdById }` |

Required text is trimmed and cannot be blank. Invalid enum/shape data returns 400; unknown tickets return 404; unknown user references return 422.

# Data Model

`User(id, name, email unique, role)` is seeded. `Ticket(id, title, description, priority enum, status enum, assignedToId nullable FK, createdById FK, createdAt, updatedAt)` has creator and optional assignee relations. `Comment(id, ticketId FK, message, createdById FK, createdAt)` belongs to a ticket and author.

Ticket status is indexed for filtering; ticket creation date supports ordered listing; comments are indexed by ticket. Deleting a ticket cascades its comments; an assignee is set null when removed; creators/comment authors are restricted.

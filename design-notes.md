# Design Notes

The frontend has presentation components and an API service. The Express API parses and validates requests, delegates business decisions to `TicketService`, and persists through `PrismaTicketRepository`.

`canTransition` is a pure domain rule. Only `TicketService.changeStatus` applies it; generic ticket update deliberately omits status.

Errors use `{ error: { code, message } }`; validation returns 400, missing tickets 404, invalid user references 422, and invalid transitions 409. Database foreign keys, enums, indexes, and Prisma parameterization provide persistence integrity.

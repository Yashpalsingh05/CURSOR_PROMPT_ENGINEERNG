import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../../src/backend/app";
import type { CreateCommentInput, CreateTicketInput, Ticket, TicketStatus, UpdateTicketInput, User } from "../../src/backend/types/domain";
import type { TicketRepository } from "../../src/backend/repositories/ticket-repository";

const user: User = { id: "user-agent-1", name: "Asha", email: "asha@example.test", role: "AGENT" };
class MemoryRepository implements TicketRepository {
  ticket: Ticket = { id: "ticket-1", title: "Login fails", description: "Cannot sign in", priority: "HIGH", status: "OPEN", assignedTo: null, createdBy: user, createdAt: new Date(), updatedAt: new Date(), comments: [] };
  async findUser(id: string) { return id === user.id ? user : null; }
  async create(input: CreateTicketInput) { return { ...this.ticket, ...input, id: "ticket-2", createdBy: user }; }
  async list(search?: string, status?: TicketStatus) { return [this.ticket].filter((ticket) => (!status || ticket.status === status) && (!search || ticket.title.toLowerCase().includes(search.toLowerCase()))); }
  async findById(id: string) { return id === this.ticket.id ? this.ticket : null; }
  async update(id: string, input: UpdateTicketInput) { this.ticket = { ...this.ticket, ...input }; return this.ticket; }
  async updateStatus(id: string, status: TicketStatus) { this.ticket = { ...this.ticket, status }; return this.ticket; }
  async addComment(ticketId: string, input: CreateCommentInput) { this.ticket.comments!.push({ id: "comment-1", ticketId, message: input.message, createdBy: user, createdAt: new Date() }); return this.ticket; }
}
describe("ticket API integration", () => {
  it("persists valid workflow changes through the API repository", async () => {
    const repository = new MemoryRepository(); const app = createApp(repository);
    for (const status of ["IN_PROGRESS", "RESOLVED", "CLOSED"]) {
      const response = await request(app).patch("/api/tickets/ticket-1/status").send({ status });
      expect(response.status).toBe(200); expect(response.body.data.status).toBe(status);
    }
    expect(repository.ticket.status).toBe("CLOSED");
  });
  it("rejects an invalid status transition", async () => {
    const app = createApp(new MemoryRepository());
    const response = await request(app).patch("/api/tickets/ticket-1/status").send({ status: "RESOLVED" });
    expect(response.status).toBe(409); expect(response.body.error.code).toBe("INVALID_STATUS_TRANSITION");
  });
  it("validates comment text and supports search/filter", async () => {
    const app = createApp(new MemoryRepository());
    expect((await request(app).post("/api/tickets/ticket-1/comments").send({ message: "   ", createdById: user.id })).status).toBe(400);
    expect((await request(app).get("/api/tickets?search=login&status=OPEN")).body.data).toHaveLength(1);
  });
});

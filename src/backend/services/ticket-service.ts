import { AppError } from "../errors/app-error";
import type { TicketRepository } from "../repositories/ticket-repository";
import type { CreateCommentInput, CreateTicketInput, TicketStatus, UpdateTicketInput } from "../types/domain";
import { canTransition } from "./ticket-status-service";

export class TicketService {
  constructor(private readonly repository: TicketRepository) {}
  async create(input: CreateTicketInput) {
    await this.requireUser(input.createdById, "creator");
    if (input.assignedToId) await this.requireUser(input.assignedToId, "assignee");
    return this.repository.create(input);
  }
  list(search?: string, status?: TicketStatus) { return this.repository.list(search, status); }
  async get(id: string) { return this.requireTicket(id); }
  async update(id: string, input: UpdateTicketInput) {
    await this.requireTicket(id);
    if (input.assignedToId) await this.requireUser(input.assignedToId, "assignee");
    return this.repository.update(id, input);
  }
  async changeStatus(id: string, nextStatus: TicketStatus) {
    const ticket = await this.requireTicket(id);
    if (!canTransition(ticket.status, nextStatus)) {
      throw new AppError(409, "INVALID_STATUS_TRANSITION", `Cannot transition from ${ticket.status} to ${nextStatus}`);
    }
    return this.repository.updateStatus(id, nextStatus);
  }
  async addComment(id: string, input: CreateCommentInput) {
    await this.requireTicket(id);
    await this.requireUser(input.createdById, "comment author");
    return this.repository.addComment(id, input);
  }
  private async requireTicket(id: string) {
    const ticket = await this.repository.findById(id);
    if (!ticket) throw new AppError(404, "TICKET_NOT_FOUND", "Ticket was not found");
    return ticket;
  }
  private async requireUser(id: string, relationship: string) {
    const user = await this.repository.findUser(id);
    if (!user) throw new AppError(422, "INVALID_USER_REFERENCE", `The selected ${relationship} does not exist`);
    return user;
  }
}

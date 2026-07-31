import { PrismaClient } from "@prisma/client";
import type { CreateCommentInput, CreateTicketInput, Ticket, TicketStatus, UpdateTicketInput, User } from "../types/domain";

export interface TicketRepository {
  findUser(id: string): Promise<User | null>;
  create(input: CreateTicketInput): Promise<Ticket>;
  list(search?: string, status?: TicketStatus): Promise<Ticket[]>;
  findById(id: string): Promise<Ticket | null>;
  update(id: string, input: UpdateTicketInput): Promise<Ticket>;
  updateStatus(id: string, status: TicketStatus): Promise<Ticket>;
  addComment(ticketId: string, input: CreateCommentInput): Promise<Ticket>;
}

const include = { assignedTo: true, createdBy: true, comments: { include: { createdBy: true }, orderBy: { createdAt: "asc" as const } } };

export class PrismaTicketRepository implements TicketRepository {
  constructor(private readonly prisma = new PrismaClient()) {}
  findUser(id: string) { return this.prisma.user.findUnique({ where: { id } }); }
  create(input: CreateTicketInput) { return this.prisma.ticket.create({ data: input, include }); }
  list(search?: string, status?: TicketStatus) {
    return this.prisma.ticket.findMany({
      where: {
        ...(status ? { status } : {}),
        ...(search ? { OR: [{ title: { contains: search, mode: "insensitive" } }, { description: { contains: search, mode: "insensitive" } }] } : {}),
      }, include, orderBy: { createdAt: "desc" },
    });
  }
  findById(id: string) { return this.prisma.ticket.findUnique({ where: { id }, include }); }
  update(id: string, input: UpdateTicketInput) { return this.prisma.ticket.update({ where: { id }, data: input, include }); }
  updateStatus(id: string, status: TicketStatus) { return this.prisma.ticket.update({ where: { id }, data: { status }, include }); }
  async addComment(ticketId: string, input: CreateCommentInput) {
    await this.prisma.comment.create({ data: { ticketId, ...input } });
    return this.prisma.ticket.findUniqueOrThrow({ where: { id: ticketId }, include });
  }
}

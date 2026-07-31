export const ticketStatuses = ["OPEN", "IN_PROGRESS", "RESOLVED", "CLOSED", "CANCELLED"] as const;
export const ticketPriorities = ["LOW", "MEDIUM", "HIGH", "URGENT"] as const;
export type TicketStatus = (typeof ticketStatuses)[number];
export type TicketPriority = (typeof ticketPriorities)[number];

export interface User { id: string; name: string; email: string; role: string }
export interface Comment { id: string; ticketId: string; message: string; createdBy: User; createdAt: Date }
export interface Ticket {
  id: string; title: string; description: string; priority: TicketPriority; status: TicketStatus;
  assignedTo: User | null; createdBy: User; createdAt: Date; updatedAt: Date; comments?: Comment[];
}
export interface CreateTicketInput { title: string; description: string; priority: TicketPriority; createdById: string; assignedToId?: string | null }
export interface UpdateTicketInput { title?: string; description?: string; priority?: TicketPriority; assignedToId?: string | null }
export interface CreateCommentInput { message: string; createdById: string }

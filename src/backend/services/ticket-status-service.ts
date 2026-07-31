import type { TicketStatus } from "../types/domain";

const transitions: Record<TicketStatus, readonly TicketStatus[]> = {
  OPEN: ["IN_PROGRESS", "CANCELLED"],
  IN_PROGRESS: ["RESOLVED", "CANCELLED"],
  RESOLVED: ["CLOSED"],
  CLOSED: [],
  CANCELLED: [],
};

export function canTransition(currentStatus: TicketStatus, nextStatus: TicketStatus): boolean {
  return transitions[currentStatus].includes(nextStatus);
}

export function allowedTransitions(status: TicketStatus): readonly TicketStatus[] {
  return transitions[status];
}

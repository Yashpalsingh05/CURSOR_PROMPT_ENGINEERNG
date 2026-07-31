import { z } from "zod";
import { ticketPriorities, ticketStatuses } from "../types/domain";

const id = z.string().min(1, "A valid identifier is required");
const text = (label: string) => z.string().trim().min(1, `${label} is required`);

export const createTicketSchema = z.object({
  title: text("Title").max(160),
  description: text("Description").max(5000),
  priority: z.enum(ticketPriorities),
  createdById: id,
  assignedToId: id.nullish(),
});
export const updateTicketSchema = z.object({
  title: text("Title").max(160).optional(),
  description: text("Description").max(5000).optional(),
  priority: z.enum(ticketPriorities).optional(),
  assignedToId: id.nullish(),
}).refine((data) => Object.keys(data).length > 0, "At least one editable field is required");
export const statusSchema = z.object({ status: z.enum(ticketStatuses) });
export const commentSchema = z.object({ message: text("Message").max(2000), createdById: id });
export const listQuerySchema = z.object({
  search: z.string().trim().max(160).optional().transform((value) => value || undefined),
  status: z.enum(ticketStatuses).optional(),
});

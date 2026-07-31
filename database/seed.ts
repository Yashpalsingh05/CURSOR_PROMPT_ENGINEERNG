import "dotenv/config";
import { PrismaClient, TicketPriority, TicketStatus, UserRole } from "@prisma/client";

const prisma = new PrismaClient();
async function main() {
  const [asha, liam, maya] = await Promise.all([
    prisma.user.upsert({ where: { email: "asha.patel@example.test" }, update: {}, create: { id: "user-agent-1", name: "Asha Patel", email: "asha.patel@example.test", role: UserRole.AGENT } }),
    prisma.user.upsert({ where: { email: "liam.chen@example.test" }, update: {}, create: { id: "user-agent-2", name: "Liam Chen", email: "liam.chen@example.test", role: UserRole.AGENT } }),
    prisma.user.upsert({ where: { email: "maya.rao@example.test" }, update: {}, create: { id: "user-manager-1", name: "Maya Rao", email: "maya.rao@example.test", role: UserRole.MANAGER } }),
  ]);
  const existing = await prisma.ticket.findFirst({ where: { title: "VPN access fails after sign-in" } });
  if (!existing) {
    const ticket = await prisma.ticket.create({ data: { title: "VPN access fails after sign-in", description: "VPN disconnects immediately after authentication.", priority: TicketPriority.HIGH, status: TicketStatus.IN_PROGRESS, createdById: asha.id, assignedToId: liam.id } });
    await prisma.comment.create({ data: { ticketId: ticket.id, createdById: liam.id, message: "I am checking the identity-provider logs." } });
    await prisma.ticket.create({ data: { title: "Request a new monitor", description: "Need a second monitor for development work.", priority: TicketPriority.LOW, status: TicketStatus.OPEN, createdById: maya.id } });
    await prisma.ticket.create({ data: { title: "Account deprovisioned", description: "Former contractor account is no longer needed.", priority: TicketPriority.MEDIUM, status: TicketStatus.CLOSED, createdById: maya.id, assignedToId: asha.id } });
  }
}
main().finally(() => prisma.$disconnect());

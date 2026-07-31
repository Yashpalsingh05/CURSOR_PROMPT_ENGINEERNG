import cors from "cors";
import express, { type NextFunction, type Request, type Response } from "express";
import { ZodError } from "zod";
import { AppError } from "./errors/app-error";
import { PrismaTicketRepository, type TicketRepository } from "./repositories/ticket-repository";
import { TicketService } from "./services/ticket-service";
import { commentSchema, createTicketSchema, listQuerySchema, statusSchema, updateTicketSchema } from "./validators/ticket-validators";

export function createApp(repository: TicketRepository = new PrismaTicketRepository()) {
  const app = express();
  const tickets = new TicketService(repository);
  app.use(cors());
  app.use(express.json());
  app.get("/api/health", (_req, res) => res.json({ data: { status: "ok" } }));
  app.post("/api/tickets", async (req, res, next) => { try { res.status(201).json({ data: await tickets.create(createTicketSchema.parse(req.body)) }); } catch (error) { next(error); } });
  app.get("/api/tickets", async (req, res, next) => { try { const { search, status } = listQuerySchema.parse(req.query); res.json({ data: await tickets.list(search, status) }); } catch (error) { next(error); } });
  app.get("/api/tickets/:id", async (req, res, next) => { try { res.json({ data: await tickets.get(req.params.id) }); } catch (error) { next(error); } });
  app.patch("/api/tickets/:id", async (req, res, next) => { try { res.json({ data: await tickets.update(req.params.id, updateTicketSchema.parse(req.body)) }); } catch (error) { next(error); } });
  app.patch("/api/tickets/:id/status", async (req, res, next) => { try { res.json({ data: await tickets.changeStatus(req.params.id, statusSchema.parse(req.body).status) }); } catch (error) { next(error); } });
  app.post("/api/tickets/:id/comments", async (req, res, next) => { try { res.status(201).json({ data: await tickets.addComment(req.params.id, commentSchema.parse(req.body)) }); } catch (error) { next(error); } });
  app.use((_req, _res, next) => next(new AppError(404, "NOT_FOUND", "Endpoint was not found")));
  app.use((error: unknown, _req: Request, res: Response, _next: NextFunction) => {
    void _next;
    if (error instanceof ZodError) return res.status(400).json({ error: { code: "VALIDATION_ERROR", message: "Request validation failed", details: error.flatten() } });
    if (error instanceof AppError) return res.status(error.statusCode).json({ error: { code: error.code, message: error.message } });
    return res.status(500).json({ error: { code: "INTERNAL_ERROR", message: "An unexpected error occurred" } });
  });
  return app;
}

export type Status = "OPEN" | "IN_PROGRESS" | "RESOLVED" | "CLOSED" | "CANCELLED";
export type Priority = "LOW" | "MEDIUM" | "HIGH" | "URGENT";
export interface User { id: string; name: string; email: string; role: string }
export interface Ticket { id: string; title: string; description: string; priority: Priority; status: Status; assignedTo: User | null; createdBy: User; createdAt: string; updatedAt: string; comments?: { id: string; message: string; createdBy: User; createdAt: string }[] }
export class ApiError extends Error { constructor(message: string) { super(message); } }

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(path, { headers: { "Content-Type": "application/json" }, ...init });
  const body = await response.json();
  if (!response.ok) throw new ApiError(body.error?.message ?? "Request failed");
  return body.data;
}
export const api = {
  list: (search?: string, status?: string) => request<Ticket[]>(`/api/tickets?${new URLSearchParams({ ...(search ? { search } : {}), ...(status ? { status } : {}) })}`),
  get: (id: string) => request<Ticket>(`/api/tickets/${id}`),
  create: (data: object) => request<Ticket>("/api/tickets", { method: "POST", body: JSON.stringify(data) }),
  update: (id: string, data: object) => request<Ticket>(`/api/tickets/${id}`, { method: "PATCH", body: JSON.stringify(data) }),
  status: (id: string, status: Status) => request<Ticket>(`/api/tickets/${id}/status`, { method: "PATCH", body: JSON.stringify({ status }) }),
  comment: (id: string, message: string) => request<Ticket>(`/api/tickets/${id}/comments`, { method: "POST", body: JSON.stringify({ message, createdById: "user-agent-1" }) }),
};

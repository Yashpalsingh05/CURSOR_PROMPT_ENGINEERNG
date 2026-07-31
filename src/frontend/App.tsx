import { FormEvent, useEffect, useState } from "react";
import { ApiError, api, type Priority, type Status, type Ticket } from "./services/api";
import "./styles.css";

const priorities: Priority[] = ["LOW", "MEDIUM", "HIGH", "URGENT"];
const statusLabels: Record<Status, string> = { OPEN: "Open", IN_PROGRESS: "In Progress", RESOLVED: "Resolved", CLOSED: "Closed", CANCELLED: "Cancelled" };
const allowed: Record<Status, Status[]> = { OPEN: ["IN_PROGRESS", "CANCELLED"], IN_PROGRESS: ["RESOLVED", "CANCELLED"], RESOLVED: ["CLOSED"], CLOSED: [], CANCELLED: [] };

export default function App() {
  const [items, setItems] = useState<Ticket[]>([]); const [selected, setSelected] = useState<Ticket | null>(null);
  const [search, setSearch] = useState(""); const [status, setStatus] = useState(""); const [loading, setLoading] = useState(true); const [error, setError] = useState("");
  const load = async () => { setLoading(true); setError(""); try { setItems(await api.list(search, status)); } catch (e) { setError(e instanceof ApiError ? e.message : "Unable to load tickets"); } finally { setLoading(false); } };
  useEffect(() => { void load(); }, [status]);
  const create = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault(); const data = new FormData(event.currentTarget); setError("");
    try { const ticket = await api.create({ title: data.get("title"), description: data.get("description"), priority: data.get("priority"), createdById: "user-agent-1", assignedToId: data.get("assignedToId") || null }); event.currentTarget.reset(); await load(); setSelected(ticket); } catch (e) { setError(e instanceof ApiError ? e.message : "Unable to create ticket"); }
  };
  const refreshDetail = async (id: string) => { try { const ticket = await api.get(id); setSelected(ticket); await load(); } catch (e) { setError(e instanceof Error ? e.message : "Unable to refresh ticket"); } };
  return <main>
    <header><h1>Support Tickets</h1><p>Internal support workflow</p></header>
    <section className="panel"><h2>Create ticket</h2><form onSubmit={create}><input name="title" placeholder="Title" required /><textarea name="description" placeholder="Describe the problem" required /><select name="priority" defaultValue="MEDIUM">{priorities.map((value) => <option key={value}>{value}</option>)}</select><select name="assignedToId" defaultValue=""><option value="">Unassigned</option><option value="user-agent-1">Asha Patel</option><option value="user-agent-2">Liam Chen</option></select><button>Create ticket</button></form></section>
    <section className="panel"><div className="toolbar"><input aria-label="Search tickets" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search title or description" /><button onClick={() => void load()}>Search</button><select aria-label="Filter by status" value={status} onChange={(e) => setStatus(e.target.value)}><option value="">All statuses</option>{Object.entries(statusLabels).map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select></div>{error && <p role="alert">{error}</p>}{loading ? <p>Loading tickets…</p> : items.length === 0 ? <p>No tickets match the current search.</p> : <ul className="ticket-list">{items.map((ticket) => <li key={ticket.id}><button className="ticket" onClick={() => void refreshDetail(ticket.id)}><strong>{ticket.title}</strong><span>{statusLabels[ticket.status]} · {ticket.priority} · {ticket.assignedTo?.name ?? "Unassigned"}</span></button></li>)}</ul>}</section>
    {selected && <section className="panel"><h2>{selected.title}</h2><p>{selected.description}</p><p><b>Status:</b> {statusLabels[selected.status]} · <b>Priority:</b> {selected.priority}</p><div>{allowed[selected.status].map((next) => <button key={next} onClick={() => void api.status(selected.id, next).then(() => refreshDetail(selected.id)).catch((e: Error) => setError(e.message))}>{statusLabels[next]}</button>)}</div><CommentForm ticket={selected} onSaved={refreshDetail} /><h3>Comments</h3>{selected.comments?.length ? <ul>{selected.comments.map((comment) => <li key={comment.id}><b>{comment.createdBy.name}:</b> {comment.message}</li>)}</ul> : <p>No comments yet.</p>}</section>}
  </main>;
}
function CommentForm({ ticket, onSaved }: { ticket: Ticket; onSaved: (id: string) => Promise<void> }) {
  const [message, setMessage] = useState(""); const [error, setError] = useState("");
  const submit = async (event: FormEvent) => { event.preventDefault(); try { await api.comment(ticket.id, message); setMessage(""); await onSaved(ticket.id); } catch (e) { setError(e instanceof Error ? e.message : "Unable to add comment"); } };
  return <form onSubmit={submit}><h3>Add comment</h3><textarea aria-label="Comment message" value={message} onChange={(e) => setMessage(e.target.value)} required />{error && <p role="alert">{error}</p>}<button>Add comment</button></form>;
}

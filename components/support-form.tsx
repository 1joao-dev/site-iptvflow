"use client";
import { useState } from "react";
import { CheckCircle2, LoaderCircle, Send } from "lucide-react";
import { getSupabaseBrowserClient } from "@/lib/supabase-browser";
export default function SupportForm() {
  const [form, setForm] = useState({ name: "", email: "", topic: "Dúvida sobre planos", message: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");
  function update(field: keyof typeof form, value: string) { setForm((old) => ({ ...old, [field]: value })); }
  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault(); setStatus("loading"); setFeedback("");
    try {
      let accessToken = "";
      try { const { data: { session } } = await getSupabaseBrowserClient().auth.getSession(); accessToken = session?.access_token || ""; } catch { /* Guest support remains available. */ }
      const response = await fetch("/api/support", {
        method: "POST",
        headers: { "Content-Type": "application/json", ...(accessToken ? { "Authorization": `Bearer ${accessToken}` } : {}) },
        body: JSON.stringify(form),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Não foi possível enviar sua solicitação.");
      setStatus("success"); setFeedback("Solicitação recebida! Nossa equipe poderá retornar pelo e-mail informado.");
      setForm({ name: "", email: "", topic: "Dúvida sobre planos", message: "" });
    } catch (error) {
      setStatus("error"); setFeedback(error instanceof Error ? error.message : "Ocorreu um erro. Tente novamente.");
    }
  }
  return <form onSubmit={submit}>
    <div className="grid-2" style={{ gap: 14 }}><div className="form-field"><label htmlFor="support-name">Seu nome</label><input id="support-name" className="input" required minLength={2} maxLength={80} value={form.name} onChange={(e) => update("name", e.target.value)} placeholder="Como podemos chamar você?"/></div><div className="form-field"><label htmlFor="support-email">E-mail</label><input id="support-email" className="input" type="email" required maxLength={160} value={form.email} onChange={(e) => update("email", e.target.value)} placeholder="voce@email.com"/></div></div>
    <div className="form-field"><label htmlFor="support-topic">Assunto</label><select id="support-topic" className="input" value={form.topic} onChange={(e) => update("topic", e.target.value)}><option>Dúvida sobre planos</option><option>Pagamento e pedido</option><option>Instalação e compatibilidade</option><option>Suporte técnico</option><option>Outro assunto</option></select></div>
    <div className="form-field"><label htmlFor="support-message">Como podemos ajudar?</label><textarea id="support-message" className="input" required minLength={10} maxLength={2000} value={form.message} onChange={(e) => update("message", e.target.value)} placeholder="Conte um pouco mais sobre o que aconteceu..."/></div>
    <button className="btn btn-primary" type="submit" disabled={status === "loading"}>{status === "loading" ? <LoaderCircle size={16} className="animate-spin"/> : <Send size={16}/>} Enviar solicitação</button>
    {feedback && <p role="status" style={{ display: "flex", gap: 8, alignItems: "center", color: status === "success" ? "#b8ff6a" : "#ff9e9e", fontSize: 12, marginTop: 14 }}>{status === "success" && <CheckCircle2 size={16}/ >}{feedback}</p>}
  </form>;
}

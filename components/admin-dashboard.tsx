"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Activity, CheckCircle2, Clock3, CreditCard, LogOut, RefreshCw, ShieldCheck, Ticket, Users } from "lucide-react";
import { getSupabaseBrowserClient } from "@/lib/supabase-browser";

type Customer = { id: string; full_name: string | null; email: string | null; created_at: string };
type Order = { id: string; user_id: string | null; plan_name: string; amount_total: number | null; currency: string | null; payment_status: string; fulfillment_status: string; created_at: string };
type Subscription = { id: string; user_id: string; plan_name: string; status: string; starts_at: string | null; expires_at: string | null; duration_hours: number | null };
type TicketRow = { id: string; name: string; email: string; topic: string; message: string; status: string; created_at: string };
const fmtDate = (v: string | null) => v ? new Date(v).toLocaleDateString("pt-BR") : "—";
const fmtMoney = (v: number | null, c: string | null) => v == null ? "—" : (v / 100).toLocaleString("pt-BR", { style: "currency", currency: (c || "brl").toUpperCase() });
const stateLabel: Record<string,string> = { pending_activation: "Aguardando ativação", active: "Ativo", expired: "Expirado", cancelled: "Cancelado", paid: "Pago", pending: "Pendente", awaiting_delivery: "Aguardando entrega", open: "Aberto", in_progress: "Em atendimento", closed: "Concluído" };

export default function AdminDashboard() {
  const router = useRouter();
  const [adminEmail, setAdminEmail] = useState("");
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [subscriptions, setSubscriptions] = useState<Subscription[]>([]);
  const [tickets, setTickets] = useState<TicketRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [working, setWorking] = useState("");

  async function loadData() {
    setError("");
    const supabase = getSupabaseBrowserClient();
    const { data: { user }, error: authError } = await supabase.auth.getUser();
    if (authError || !user) { router.replace("/admin/login"); return; }
    const { data: role, error: roleError } = await supabase.from("user_roles").select("role").eq("user_id", user.id).maybeSingle();
    if (roleError || role?.role !== "admin") { await supabase.auth.signOut(); router.replace("/admin/login"); return; }
    setAdminEmail(user.email || "");
    const [c, o, s, t] = await Promise.all([
      supabase.from("profiles").select("id,full_name,email,created_at").order("created_at", { ascending: false }).limit(200),
      supabase.from("orders").select("id,user_id,plan_name,amount_total,currency,payment_status,fulfillment_status,created_at").order("created_at", { ascending: false }).limit(200),
      supabase.from("subscriptions").select("id,user_id,plan_name,status,starts_at,expires_at,duration_hours").order("created_at", { ascending: false }).limit(200),
      supabase.from("support_tickets").select("id,name,email,topic,message,status,created_at").order("created_at", { ascending: false }).limit(100),
    ]);
    const failed = c.error || o.error || s.error || t.error;
    if (failed) throw failed;
    setCustomers(c.data || []); setOrders(o.data || []); setSubscriptions(s.data || []); setTickets(t.data || []);
  }

  useEffect(() => {
    let active = true;
    loadData().catch((err) => { if (active) setError(err instanceof Error ? err.message : "Falha ao carregar o painel."); }).finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);

  async function logout() { const supabase = getSupabaseBrowserClient(); await supabase.auth.signOut(); router.replace("/"); router.refresh(); }

  async function activateSubscription(item: Subscription, status: string) {
    setWorking(item.id); setError("");
    try {
      const supabase = getSupabaseBrowserClient();
      const update: Record<string, string | null> = { status };
      if (status === "active" && item.status !== "active") {
        const start = new Date();
        update.starts_at = start.toISOString();
        update.expires_at = item.duration_hours == null ? null : new Date(start.getTime() + item.duration_hours * 60 * 60 * 1000).toISOString();
      }
      const { error: updateError } = await supabase.from("subscriptions").update(update).eq("id", item.id);
      if (updateError) throw updateError;
      await loadData();
    } catch (err) { setError(err instanceof Error ? err.message : "Não foi possível atualizar o plano."); }
    finally { setWorking(""); }
  }

  async function updateTicket(item: TicketRow, status: string) {
    setWorking(item.id); setError("");
    try {
      const supabase = getSupabaseBrowserClient();
      const { error: updateError } = await supabase.from("support_tickets").update({ status }).eq("id", item.id);
      if (updateError) throw updateError;
      await loadData();
    } catch (err) { setError(err instanceof Error ? err.message : "Não foi possível atualizar o chamado."); }
    finally { setWorking(""); }
  }

  if (loading) return <section className="page-hero"><div className="container"><div className="card" style={{ textAlign: "center", padding: 40 }}><RefreshCw className="animate-spin" style={{ margin: "0 auto", color: "#45e5ff" }}/><p className="muted">Validando acesso administrativo...</p></div></div></section>;

  return <section className="page-hero"><div className="container" style={{ maxWidth: 1180 }}>
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 18, flexWrap: "wrap" }}><div><div className="eyebrow"><ShieldCheck size={13}/> PAINEL ADMINISTRATIVO</div><h1 style={{ fontSize: "clamp(2.4rem,5vw,4rem)" }}>Controle total do <span className="gradient-text">FLOW.</span></h1><p className="lead">Bem-vindo, {adminEmail}. Gerencie clientes, pedidos, ativações e suporte.</p></div><button className="btn btn-secondary" onClick={logout}><LogOut size={16}/> Sair</button></div>
    {error && <div className="notice" role="alert" style={{ marginTop: 20, color: "#ffb0b0" }}>{error}</div>}
    <div className="grid-3" style={{ marginTop: 28 }}>
      {[[Users,"Clientes",customers.length],[CreditCard,"Pedidos",orders.length],[Activity,"Planos ativos",subscriptions.filter(x=>x.status==="active").length]].map(([Icon,label,value]: any) => <div className="card" key={label}><div className="icon-box"><Icon size={21}/></div><div style={{ color: "#8292a8", fontSize: 11, marginTop: 18 }}>{label}</div><div style={{ fontSize: 32, fontWeight: 900, marginTop: 5 }}>{value}</div></div>)}
    </div>
    <div style={{ marginTop: 42 }}><h2 style={{ fontSize: 24, marginBottom: 16 }}>Clientes cadastrados</h2><div className="card" style={{ padding: 0, overflowX: "auto" }}><table style={{ width: "100%", minWidth: 620, borderCollapse: "collapse", fontSize: 12 }}><thead><tr style={{ color: "#8fa1b8", textAlign: "left", background: "rgba(255,255,255,.025)" }}>{["Nome","E-mail","Cadastro","Identificador"].map(x=><th key={x} style={{ padding: 14 }}>{x}</th>)}</tr></thead><tbody>{customers.map(c=><tr key={c.id} style={{ borderTop: "1px solid rgba(148,163,184,.12)" }}><td style={{ padding: 14, fontWeight: 800 }}>{c.full_name || "Cliente"}</td><td style={{ padding: 14 }}>{c.email}</td><td style={{ padding: 14, color: "#91a1b8" }}>{fmtDate(c.created_at)}</td><td style={{ padding: 14, color: "#71839b", fontSize: 10 }}>{c.id.slice(0,8)}…</td></tr>)}</tbody></table>{!customers.length && <p className="muted" style={{ padding: 18, fontSize: 12 }}>Nenhum cliente cadastrado.</p>}</div></div>
    <div style={{ marginTop: 42 }}><h2 style={{ fontSize: 24, marginBottom: 16 }}>Assinaturas e ativações</h2><div style={{ display: "grid", gap: 12 }}>{subscriptions.map(item=><article className="card" key={item.id} style={{ display: "grid", gridTemplateColumns: "1fr auto", gap: 16, alignItems: "center" }}><div><div className="pill"><Clock3 size={12}/>{stateLabel[item.status] || item.status}</div><h3 style={{ fontSize: 17, margin: "12px 0 5px" }}>{item.plan_name}</h3><p className="muted" style={{ fontSize: 11, margin: 0 }}>Cliente: {customers.find(c=>c.id===item.user_id)?.email || item.user_id.slice(0,8)} · Vencimento: {item.duration_hours == null ? "Vitalício" : fmtDate(item.expires_at)}</p></div><select className="input" aria-label="Status da assinatura" disabled={working===item.id} value={item.status} onChange={(e)=>activateSubscription(item,e.target.value)} style={{ width: 190, padding: 10, fontSize: 11 }}><option value="pending_activation">Aguardando ativação</option><option value="active">Ativo / ativar agora</option><option value="expired">Expirado</option><option value="cancelled">Cancelado</option></select></article>)}{!subscriptions.length && <div className="card"><p className="muted" style={{ fontSize: 12, margin: 0 }}>As compras pagas aparecerão aqui aguardando ativação.</p></div>}</div></div>
    <div style={{ marginTop: 42 }}><h2 style={{ fontSize: 24, marginBottom: 16 }}>Pedidos recentes</h2><div className="card" style={{ padding: 0, overflowX: "auto" }}><table style={{ width: "100%", minWidth: 650, borderCollapse: "collapse", fontSize: 12 }}><thead><tr style={{ color: "#8fa1b8", textAlign: "left", background: "rgba(255,255,255,.025)" }}>{["Plano","Cliente","Pagamento","Entrega","Valor"].map(x=><th key={x} style={{ padding: 14 }}>{x}</th>)}</tr></thead><tbody>{orders.map(o=><tr key={o.id} style={{ borderTop: "1px solid rgba(148,163,184,.12)" }}><td style={{ padding: 14, fontWeight: 800 }}>{o.plan_name}</td><td style={{ padding: 14, color: "#91a1b8" }}>{customers.find(c=>c.id===o.user_id)?.email || "—"}</td><td style={{ padding: 14 }}><span className="pill">{stateLabel[o.payment_status] || o.payment_status}</span></td><td style={{ padding: 14 }}>{stateLabel[o.fulfillment_status] || o.fulfillment_status}</td><td style={{ padding: 14 }}>{fmtMoney(o.amount_total,o.currency)}</td></tr>)}</tbody></table>{!orders.length && <p className="muted" style={{ padding: 18, fontSize: 12 }}>Nenhum pedido registrado.</p>}</div></div>
    <div style={{ marginTop: 42 }}><h2 style={{ fontSize: 24, marginBottom: 16 }}>Central de chamados</h2><div style={{ display: "grid", gap: 12 }}>{tickets.map(t=><article className="card" key={t.id}><div style={{ display: "flex", justifyContent: "space-between", gap: 14, flexWrap: "wrap" }}><div><div className="pill"><Ticket size={12}/>{stateLabel[t.status] || t.status}</div><h3 style={{ fontSize: 16, margin: "12px 0 5px" }}>{t.topic}</h3><p className="muted" style={{ fontSize: 11, margin: 0 }}>{t.name} · {t.email} · {fmtDate(t.created_at)}</p></div><select className="input" aria-label="Status do chamado" disabled={working===t.id} value={t.status} onChange={(e)=>updateTicket(t,e.target.value)} style={{ width: 180, padding: 10, fontSize: 11, alignSelf: "start" }}><option value="open">Aberto</option><option value="in_progress">Em atendimento</option><option value="closed">Concluído</option></select></div><p style={{ color: "#b6c4d6", fontSize: 12, lineHeight: 1.7, margin: "14px 0 0", whiteSpace: "pre-wrap" }}>{t.message}</p></article>)}{!tickets.length && <div className="card"><p className="muted" style={{ fontSize: 12, margin: 0 }}>Nenhum chamado recebido.</p></div>}</div></div>
    <div className="notice" style={{ marginTop: 28 }}><CheckCircle2 size={15} style={{ display: "inline", marginRight: 7, verticalAlign: "middle" }}/> A confirmação de pagamento é automática pelo Stripe. A ativação do plano é controlada por este painel até a integração com o provedor de serviço.</div>
  </div></section>;
}

"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { CalendarClock, CheckCircle2, Clock3, CreditCard, LogOut, RefreshCw, ShieldCheck, UserRound } from "lucide-react";
import { getSupabaseBrowserClient } from "@/lib/supabase-browser";

type Profile = { full_name: string | null; email: string | null; created_at: string };
type Order = { id: string; plan_name: string; amount_total: number | null; currency: string | null; payment_status: string; fulfillment_status: string; created_at: string };
type Subscription = { id: string; plan_name: string; status: string; starts_at: string | null; expires_at: string | null; duration_hours: number | null };
const date = (value: string | null) => value ? new Date(value).toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit", year: "numeric" }) : "A definir";
const money = (value: number | null, currency: string | null) => value == null ? "—" : (value / 100).toLocaleString("pt-BR", { style: "currency", currency: (currency || "brl").toUpperCase() });
const statusLabel: Record<string, string> = { pending_activation: "Aguardando ativação", active: "Ativo", expired: "Expirado", cancelled: "Cancelado", paid: "Pago", pending: "Pendente", awaiting_delivery: "Aguardando entrega" };

export default function AccountDashboard() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [profile, setProfile] = useState<Profile | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [subscriptions, setSubscriptions] = useState<Subscription[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let mounted = true;
    async function load() {
      try {
        const supabase = getSupabaseBrowserClient();
        const { data: { user }, error: userError } = await supabase.auth.getUser();
        if (userError || !user) { router.replace("/login?next=/minha-conta"); return; }
        if (!mounted) return;
        setEmail(user.email || "");
        const [profileResult, orderResult, subscriptionResult] = await Promise.all([
          supabase.from("profiles").select("full_name,email,created_at").eq("id", user.id).maybeSingle(),
          supabase.from("orders").select("id,plan_name,amount_total,currency,payment_status,fulfillment_status,created_at").eq("user_id", user.id).order("created_at", { ascending: false }).limit(30),
          supabase.from("subscriptions").select("id,plan_name,status,starts_at,expires_at,duration_hours").eq("user_id", user.id).order("created_at", { ascending: false }).limit(20),
        ]);
        if (profileResult.error) throw profileResult.error;
        if (orderResult.error) throw orderResult.error;
        if (subscriptionResult.error) throw subscriptionResult.error;
        if (!mounted) return;
        setProfile(profileResult.data);
        setOrders(orderResult.data || []);
        setSubscriptions(subscriptionResult.data || []);
      } catch (err) {
        if (mounted) setError(err instanceof Error ? err.message : "Não foi possível carregar sua conta.");
      } finally { if (mounted) setLoading(false); }
    }
    load();
    return () => { mounted = false; };
  }, [router]);

  async function logout() {
    const supabase = getSupabaseBrowserClient();
    await supabase.auth.signOut();
    router.replace("/");
    router.refresh();
  }

  if (loading) return <section className="page-hero"><div className="container" style={{ maxWidth: 900 }}><div className="card" style={{ textAlign: "center", padding: 40 }}><RefreshCw className="animate-spin" style={{ margin: "0 auto", color: "#45e5ff" }}/><p className="muted">Carregando sua área do cliente...</p></div></div></section>;

  return <section className="page-hero"><div className="container" style={{ maxWidth: 1080 }}>
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 18, flexWrap: "wrap" }}><div><div className="eyebrow"><span className="eyebrow-dot"/> ÁREA DO CLIENTE</div><h1 style={{ fontSize: "clamp(2.4rem,5vw,4rem)" }}>Bem-vindo ao seu <span className="gradient-text">FLOW.</span></h1><p className="lead">Aqui você acompanha suas compras, seus planos e os dados da sua conta.</p></div><button className="btn btn-secondary" onClick={logout}><LogOut size={16}/> Sair da conta</button></div>
    {error && <div className="notice" style={{ marginTop: 20, color: "#ffb0b0" }}>{error}</div>}
    <div className="grid-2" style={{ marginTop: 28 }}>
      <div className="card"><div className="icon-box"><UserRound size={20}/></div><h2 style={{ fontSize: 18, margin: "16px 0 6px" }}>{profile?.full_name || "Cliente IPTV FLOW"}</h2><p className="muted" style={{ fontSize: 12 }}>{profile?.email || email}</p><div className="rule" style={{ margin: "18px 0" }}/><div style={{ display: "flex", justifyContent: "space-between", gap: 12, fontSize: 11 }}><span className="muted">Cliente desde</span><strong>{date(profile?.created_at || null)}</strong></div></div>
      <div className="card"><div className="icon-box"><ShieldCheck size={20}/></div><h2 style={{ fontSize: 18, margin: "16px 0 6px" }}>Sua conta protegida</h2><p className="muted" style={{ fontSize: 12, lineHeight: 1.7 }}>Seu histórico é vinculado ao seu usuário. Entre sempre com o mesmo e-mail para localizar suas compras.</p><Link href="/recuperar-senha" className="nav-link">Alterar ou recuperar senha</Link></div>
    </div>
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, flexWrap: "wrap", marginTop: 42 }}><h2 style={{ fontSize: 24, margin: 0 }}>Meus planos</h2><Link href="/planos" className="btn btn-primary">Comprar ou renovar <RefreshCw size={15}/></Link></div>
    {subscriptions.length ? <div className="grid-2" style={{ marginTop: 18 }}>{subscriptions.map((item) => <article className="card" key={item.id}><div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10 }}><span className="pill"><CalendarClock size={13}/>{item.duration_hours == null ? "Vitalício" : item.duration_hours >= 24 ? `${item.duration_hours / 24} dia(s)` : `${item.duration_hours} horas`}</span><span className="pill" style={{ color: item.status === "active" ? "#b8ff6a" : "#b8c9dd" }}>{statusLabel[item.status] || item.status}</span></div><h3 style={{ fontSize: 20, margin: "18px 0 12px" }}>{item.plan_name}</h3><div style={{ display: "grid", gap: 8, color: "#8fa1b8", fontSize: 11 }}><div style={{ display: "flex", justifyContent: "space-between" }}><span>Início</span><strong style={{ color: "#e7eff8" }}>{date(item.starts_at)}</strong></div><div style={{ display: "flex", justifyContent: "space-between" }}><span>Vencimento</span><strong style={{ color: "#e7eff8" }}>{item.duration_hours == null ? "Sem vencimento" : date(item.expires_at)}</strong></div></div></article>)}</div> : <div className="card" style={{ marginTop: 18, textAlign: "center", padding: 30 }}><Clock3 size={24} color="#45e5ff" style={{ margin: "0 auto" }}/><h3 style={{ margin: "12px 0 6px" }}>Você ainda não tem planos</h3><p className="muted" style={{ fontSize: 12 }}>Quando concluir uma compra, ela aparecerá aqui vinculada à sua conta.</p><Link href="/planos" className="btn btn-primary" style={{ marginTop: 10 }}>Conhecer planos</Link></div>}
    <h2 style={{ fontSize: 24, margin: "42px 0 18px" }}>Histórico de compras</h2>
    {orders.length ? <div className="card" style={{ overflowX: "auto", padding: 0 }}><table style={{ width: "100%", borderCollapse: "collapse", minWidth: 620, fontSize: 12 }}><thead><tr style={{ color: "#8fa1b8", textAlign: "left", background: "rgba(255,255,255,.025)" }}>{["Plano","Data","Pagamento","Valor"].map((x) => <th key={x} style={{ padding: 15, fontWeight: 700 }}>{x}</th>)}</tr></thead><tbody>{orders.map((order) => <tr key={order.id} style={{ borderTop: "1px solid rgba(148,163,184,.12)" }}><td style={{ padding: 15, fontWeight: 800 }}>{order.plan_name}</td><td style={{ padding: 15, color: "#94a3b8" }}>{date(order.created_at)}</td><td style={{ padding: 15 }}><span className="pill">{statusLabel[order.payment_status] || order.payment_status}</span></td><td style={{ padding: 15 }}>{money(order.amount_total, order.currency)}</td></tr>)}</tbody></table></div> : <p className="muted" style={{ fontSize: 12 }}>Nenhuma compra registrada até o momento.</p>}
    <div className="notice" style={{ marginTop: 24 }}><CreditCard size={15} style={{ display: "inline", verticalAlign: "middle", marginRight: 7 }}/> Após a confirmação do pagamento, o pedido é vinculado automaticamente à sua conta. A ativação do serviço pode depender da validação operacional.</div>
  </div></section>;
}

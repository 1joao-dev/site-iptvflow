"use client";
import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Search, ShieldCheck } from "lucide-react";
type Order = { paymentStatus?: string; amountTotal?: number; currency?: string; customerEmail?: string; planName?: string };
export default function AccountPage() {
  const [sessionId, setSessionId] = useState(""); const [status, setStatus] = useState(""); const [order, setOrder] = useState<Order | null>(null); const [loading, setLoading] = useState(false);
  async function lookup(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault(); setLoading(true); setStatus(""); setOrder(null);
    try { const response = await fetch("/api/order?session_id=" + encodeURIComponent(sessionId.trim())); const data = await response.json(); if (!response.ok) throw new Error(data.error || "Pedido não encontrado."); setOrder(data); }
    catch (error) { setStatus(error instanceof Error ? error.message : "Não foi possível consultar o pedido."); } finally { setLoading(false); }
  }
  return <section className="page-hero" style={{ minHeight: "70vh" }}><div className="container" style={{ maxWidth: 760 }}><div className="eyebrow"><span className="eyebrow-dot"/> ÁREA DO CLIENTE</div><h1>Acompanhe seu <span className="gradient-text">pedido.</span></h1><p className="lead">Informe o identificador da sessão de pagamento recebido após a compra para consultar a situação da transação.</p>
    <div className="card" style={{ marginTop: 34 }}><div className="icon-box"><Search size={21}/></div><h2 style={{ fontSize: 20, margin: "18px 0 8px" }}>Consultar pedido</h2><form onSubmit={lookup}><div className="form-field"><label htmlFor="session-id">ID da sessão de pagamento</label><input id="session-id" className="input" required value={sessionId} onChange={(e) => setSessionId(e.target.value)} placeholder="cs_test_..."/></div><button className="btn btn-primary" disabled={loading} type="submit">{loading ? "Consultando..." : "Consultar pedido"} <ArrowUpRight size={16}/></button></form>
      {status && <p role="alert" style={{ color: "#ff9e9e", fontSize: 12, marginTop: 16 }}>{status}</p>}
      {order && <div className="notice" style={{ marginTop: 20 }}><div style={{ display: "flex", alignItems: "center", gap: 8, color: "#b8ff6a", fontWeight: 800 }}><ShieldCheck size={16}/> Pedido localizado</div><p style={{ margin: "10px 0 4px" }}>Plano: <strong>{order.planName || "IPTV FLOW"}</strong></p><p style={{ margin: "4px 0" }}>Pagamento: <strong>{order.paymentStatus || "Em processamento"}</strong></p>{order.customerEmail && <p style={{ margin: "4px 0" }}>E-mail: {order.customerEmail}</p>}{typeof order.amountTotal === "number" && <p style={{ margin: "4px 0" }}>Valor: {(order.amountTotal / 100).toLocaleString("pt-BR", { style: "currency", currency: (order.currency || "brl").toUpperCase() })}</p>}</div>}
    </div><p className="muted" style={{ fontSize: 11, marginTop: 18 }}>Não compartilhe o ID do pedido com terceiros. Ele permite consultar informações da sua compra.</p><Link href="/suporte" className="nav-link" style={{ display: "inline-block", marginTop: 14 }}>Precisa de ajuda? Acesse o suporte.</Link></div></section>;
}

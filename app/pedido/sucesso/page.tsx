import Link from "next/link";
import { CheckCircle2, ArrowRight, MailCheck } from "lucide-react";
export default async function SuccessPage({ searchParams }: { searchParams: Promise<{ session_id?: string }> }) {
  const params = await searchParams; const sessionId = params.session_id || "";
  return <section className="page-hero" style={{ minHeight: "70vh" }}><div className="container" style={{ maxWidth: 760, textAlign: "center" }}>
    <div style={{ width: 76, height: 76, borderRadius: 24, display: "grid", placeItems: "center", margin: "0 auto 24px", color: "#07111a", background: "linear-gradient(135deg,#b8ff6a,#45e5ff)", boxShadow: "0 0 55px rgba(69,229,255,.2)" }}><CheckCircle2 size={38}/></div>
    <div className="eyebrow"><span className="eyebrow-dot"/> CHECKOUT FINALIZADO</div><h1 style={{ fontSize: "clamp(2.5rem,6vw,4.5rem)" }}>Obrigado por escolher o <span className="gradient-text">FLOW.</span></h1><p className="lead" style={{ margin: "0 auto" }}>Sua compra foi enviada para validação. A confirmação definitiva depende da notificação segura do provedor de pagamento.</p>
    {sessionId && <div className="card" style={{ margin: "30px auto", textAlign: "left", maxWidth: 600 }}><div style={{ display: "flex", alignItems: "center", gap: 10, color: "#b8ff6a", fontWeight: 800, fontSize: 12 }}><MailCheck size={18}/> Guarde seu identificador</div><p className="muted" style={{ fontSize: 11, lineHeight: 1.7 }}>Use este código na área Minha Conta para consultar o pagamento. Não compartilhe com terceiros.</p><code style={{ display: "block", overflowWrap: "anywhere", color: "#bcefff", fontSize: 11, padding: 13, borderRadius: 12, background: "rgba(0,0,0,.25)" }}>{sessionId}</code></div>}
    <div style={{ display: "flex", justifyContent: "center", gap: 12, flexWrap: "wrap", marginTop: 28 }}><Link href="/minha-conta" className="btn btn-primary">Acompanhar pedido <ArrowRight size={16}/></Link><Link href="/suporte" className="btn btn-secondary">Preciso de ajuda</Link></div>
  </div></section>;
}

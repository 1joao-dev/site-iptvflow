import AuthForm from "@/components/auth-form";
import Link from "next/link";
import { ArrowLeft, Play } from "lucide-react";
export default function LoginPage() {
  return <section className="page-hero" style={{ minHeight: "75vh" }}><div className="container" style={{ maxWidth: 540 }}><Link href="/" className="nav-link" style={{ display: "inline-flex", alignItems: "center", gap: 8 }}><ArrowLeft size={14}/> Voltar ao início</Link><div className="card" style={{ marginTop: 24, padding: "clamp(24px,5vw,38px)" }}><div className="icon-box"><Play size={20} fill="currentColor"/></div><div className="eyebrow" style={{ marginTop: 22 }}>ÁREA DO CLIENTE</div><h1 style={{ fontSize: 36, margin: "14px 0 8px" }}>Entre no seu <span className="gradient-text">FLOW.</span></h1><p className="muted" style={{ fontSize: 12, lineHeight: 1.7, marginBottom: 24 }}>Acesse seu histórico de compras, seus planos e o suporte.</p><AuthForm mode="login"/></div></div></section>;
}

import AuthForm from "@/components/auth-form";
import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "lucide-react";
export default function AdminLoginPage() {
  return <section className="page-hero" style={{ minHeight: "75vh" }}><div className="container" style={{ maxWidth: 540 }}><Link href="/" className="nav-link" style={{ display: "inline-flex", alignItems: "center", gap: 8 }}><ArrowLeft size={14}/> Voltar ao site</Link><div className="card" style={{ marginTop: 24, padding: "clamp(24px,5vw,38px)" }}><div className="icon-box"><ShieldCheck size={20}/></div><div className="eyebrow" style={{ marginTop: 22 }}>ACESSO RESTRITO</div><h1 style={{ fontSize: 36, margin: "14px 0 8px" }}>Administração <span className="gradient-text">FLOW.</span></h1><p className="muted" style={{ fontSize: 12, lineHeight: 1.7, marginBottom: 24 }}>Entre com uma conta previamente autorizada pelo proprietário do sistema.</p><AuthForm mode="admin"/></div></div></section>;
}

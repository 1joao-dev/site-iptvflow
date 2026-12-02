import AuthForm from "@/components/auth-form";
import Link from "next/link";
import { ArrowLeft, UserPlus } from "lucide-react";
export default function RegisterPage() {
  return <section className="page-hero" style={{ minHeight: "75vh" }}><div className="container" style={{ maxWidth: 540 }}><Link href="/" className="nav-link" style={{ display: "inline-flex", alignItems: "center", gap: 8 }}><ArrowLeft size={14}/> Voltar ao início</Link><div className="card" style={{ marginTop: 24, padding: "clamp(24px,5vw,38px)" }}><div className="icon-box"><UserPlus size={20}/></div><div className="eyebrow" style={{ marginTop: 22 }}>CRIE SUA CONTA</div><h1 style={{ fontSize: 36, margin: "14px 0 8px" }}>Seu acesso. Seu <span className="gradient-text">FLOW.</span></h1><p className="muted" style={{ fontSize: 12, lineHeight: 1.7, marginBottom: 24 }}>Cadastre-se uma vez para comprar e acompanhar todos os seus pedidos em um só lugar.</p><AuthForm mode="signup"/></div></div></section>;
}

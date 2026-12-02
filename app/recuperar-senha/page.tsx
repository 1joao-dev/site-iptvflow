import PasswordRecoveryForm from "@/components/password-recovery-form";
import Link from "next/link";
import { ArrowLeft, KeyRound } from "lucide-react";
export default function RecoveryPage() {
  return <section className="page-hero" style={{ minHeight: "70vh" }}><div className="container" style={{ maxWidth: 520 }}><Link href="/login" className="nav-link" style={{ display: "inline-flex", alignItems: "center", gap: 8 }}><ArrowLeft size={14}/> Voltar ao login</Link><div className="card" style={{ marginTop: 24, padding: 34 }}><div className="icon-box"><KeyRound size={20}/></div><h1 style={{ fontSize: 32, margin: "20px 0 8px" }}>Recuperar <span className="gradient-text">senha.</span></h1><p className="muted" style={{ fontSize: 12, lineHeight: 1.7, marginBottom: 24 }}>Informe o e-mail da sua conta para receber um link seguro de redefinição.</p><PasswordRecoveryForm/></div></div></section>;
}

import ResetPasswordForm from "@/components/reset-password-form";
export default function ResetPasswordPage() {
  return <section className="page-hero" style={{ minHeight: "70vh" }}><div className="container" style={{ maxWidth: 520 }}><div className="card" style={{ padding: 34 }}><div className="eyebrow"><span className="eyebrow-dot"/> SEGURANÇA DA CONTA</div><h1 style={{ fontSize: 32, margin: "20px 0 8px" }}>Crie uma nova <span className="gradient-text">senha.</span></h1><p className="muted" style={{ fontSize: 12, lineHeight: 1.7, marginBottom: 24 }}>Escolha uma senha forte que você ainda não utiliza em outros serviços.</p><ResetPasswordForm/></div></div></section>;
}

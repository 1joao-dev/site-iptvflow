import Link from "next/link";
import { ArrowUpRight, Play, ShieldCheck } from "lucide-react";
export default function SiteFooter() {
  return <footer className="footer"><div className="container">
    <div className="footer-grid">
      <div><Link href="/" style={{ display: "inline-flex", alignItems: "center", gap: 10 }}><span className="icon-box" style={{ width: 38, height: 38, borderRadius: 12 }}><Play size={16} fill="currentColor"/></span><strong style={{ fontSize: 16, letterSpacing: ".12em" }}>IPTV <span style={{ color: "#45e5ff" }}>FLOW</span></strong></Link><p className="muted" style={{ fontSize: 12, lineHeight: 1.8, maxWidth: 300, marginTop: 18 }}>Uma experiência digital simples, conectada e com suporte quando você precisar.</p><div className="pill" style={{ marginTop: 8 }}><ShieldCheck size={13}/> Ambiente de compra protegido</div></div>
      <div><strong style={{ fontSize: 12 }}>Explorar</strong><div className="footer-links" style={{ marginTop: 18 }}><Link href="/">Início</Link><Link href="/planos">Planos</Link><Link href="/como-funciona">Como funciona</Link><Link href="/minha-conta">Minha conta</Link><Link href="/cadastro">Criar conta</Link></div></div>
      <div><strong style={{ fontSize: 12 }}>Atendimento</strong><div className="footer-links" style={{ marginTop: 18 }}><Link href="/suporte">Central de suporte</Link><Link href="/suporte#faq">Perguntas frequentes</Link><Link href="/suporte#contato">Fale conosco</Link></div></div>
      <div><strong style={{ fontSize: 12 }}>Informações</strong><div className="footer-links" style={{ marginTop: 18 }}><Link href="/termos">Termos de uso</Link><Link href="/privacidade">Privacidade</Link><Link href="/cancelamento">Cancelamento e reembolso</Link><Link href="/admin/login">Acesso administrativo</Link></div></div>
    </div>
    <div className="rule" style={{ margin: "38px 0 20px" }}/>
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16, flexWrap: "wrap", color: "#65758b", fontSize: 10 }}><span>© {new Date().getFullYear()} IPTV FLOW. Todos os direitos reservados.</span><span style={{ display: "inline-flex", alignItems: "center", gap: 7 }}>Feito para fluir <ArrowUpRight size={12}/></span></div>
    <p style={{ color: "#536278", fontSize: 9, lineHeight: 1.7, marginTop: 16, maxWidth: 800 }}>A operação deve disponibilizar somente conteúdos e serviços para os quais possua autorização e direitos de distribuição. Disponibilidade, compatibilidade e condições comerciais devem ser confirmadas antes da contratação.</p>
  </div></footer>;
}

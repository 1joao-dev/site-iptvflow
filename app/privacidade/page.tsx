import Link from "next/link";
import { ArrowLeft } from "lucide-react";
export default function PrivacyPage() {
  return <section className="page-hero"><div className="container" style={{ maxWidth: 850 }}>
    <Link href="/" className="nav-link" style={{ display: "inline-flex", alignItems: "center", gap: 8 }}><ArrowLeft size={14}/> Voltar ao início</Link>
    <div className="eyebrow" style={{ marginTop: 28 }}>INFORMAÇÕES LEGAIS</div><h1>Política de <span className="gradient-text">privacidade.</span></h1>
    <p className="muted" style={{ fontSize: 11 }}>Modelo inicial — revisar com os dados reais do controlador, operadores e canais de contato antes da publicação.</p>
    <div className="card" style={{ marginTop: 28 }}>
      <h2>1. Dados tratados</h2><p className="muted">O site poderá tratar nome, e-mail, dados necessários para identificar pedidos, mensagens enviadas ao suporte e informações técnicas básicas de navegação.</p>
      <h2>2. Finalidades</h2><p className="muted">Os dados serão utilizados para processar contratações, confirmar pagamentos, prestar suporte, prevenir fraude, cumprir obrigações legais e melhorar a operação do site.</p>
      <h2>3. Pagamentos</h2><p className="muted">Os dados de pagamento são tratados pelo provedor de checkout. O site não deve solicitar nem armazenar número completo de cartão, código de segurança ou senhas bancárias.</p>
      <h2>4. Compartilhamento</h2><p className="muted">Dados poderão ser compartilhados com prestadores necessários à operação, como hospedagem, banco de dados, processamento de pagamentos e envio de e-mails, limitados às finalidades informadas e às obrigações aplicáveis.</p>
      <h2>5. Segurança e retenção</h2><p className="muted">A operação deverá adotar controles técnicos e administrativos adequados, restringir o acesso aos dados e mantê-los apenas pelo período necessário às finalidades ou exigências legais.</p>
      <h2>6. Direitos do titular</h2><p className="muted">O titular poderá solicitar informações e exercer os direitos previstos na LGPD, observadas as hipóteses legais e a verificação de identidade.</p>
      <h2>7. Contato e controlador</h2><p className="muted">Antes da publicação, preencher a razão social/nome do controlador, CNPJ/CPF quando aplicável e um canal oficial para solicitações de privacidade. Até lá, use a <Link href="/suporte" style={{ color: "#75eaff" }}>Central de Suporte</Link>.</p>
    </div>
  </div></section>;
}

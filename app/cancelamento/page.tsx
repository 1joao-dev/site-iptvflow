import Link from "next/link";
import { ArrowLeft } from "lucide-react";
export default function CancellationPage() {
  return <section className="page-hero"><div className="container" style={{ maxWidth: 850 }}>
    <Link href="/" className="nav-link" style={{ display: "inline-flex", alignItems: "center", gap: 8 }}><ArrowLeft size={14}/> Voltar ao início</Link>
    <div className="eyebrow" style={{ marginTop: 28 }}>INFORMAÇÕES LEGAIS</div><h1>Cancelamento e <span className="gradient-text">reembolso.</span></h1>
    <p className="muted" style={{ fontSize: 11 }}>Modelo inicial — a política final deve refletir a operação real e respeitar a legislação de defesa do consumidor.</p>
    <div className="card" style={{ marginTop: 28 }}>
      <h2>1. Como solicitar</h2><p className="muted">Para solicitar cancelamento, registrar uma cobrança ou pedir análise de reembolso, acesse a <Link href="/suporte" style={{ color: "#75eaff" }}>Central de Suporte</Link> e informe o e-mail da compra e o identificador do pedido.</p>
      <h2>2. Análise do pedido</h2><p className="muted">A equipe deverá confirmar a identidade do solicitante, verificar o status da transação e analisar o caso conforme as condições apresentadas no checkout e a legislação aplicável.</p>
      <h2>3. Prazo e forma de estorno</h2><p className="muted">Quando aprovado, o reembolso será solicitado ao provedor de pagamento. O prazo para o crédito aparecer depende do meio de pagamento e das regras da instituição financeira.</p>
      <h2>4. Direito de arrependimento</h2><p className="muted">Esta política não limita direitos assegurados pela legislação, inclusive as regras aplicáveis às contratações realizadas fora do estabelecimento comercial. As condições específicas devem ser revisadas juridicamente antes da publicação.</p>
      <h2>5. Transparência</h2><p className="muted">As condições de cancelamento, renovação, duração e eventual reembolso devem ser exibidas de forma clara antes da confirmação da compra.</p>
    </div>
  </div></section>;
}

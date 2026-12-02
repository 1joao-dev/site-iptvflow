import Link from "next/link";
import { ArrowLeft } from "lucide-react";
export default function TermsPage() {
  return <section className="page-hero"><div className="container" style={{ maxWidth: 850 }}>
    <Link href="/" className="nav-link" style={{ display: "inline-flex", alignItems: "center", gap: 8 }}><ArrowLeft size={14}/> Voltar ao início</Link>
    <div className="eyebrow" style={{ marginTop: 28 }}>INFORMAÇÕES LEGAIS</div><h1>Termos de <span className="gradient-text">uso.</span></h1>
    <p className="muted" style={{ fontSize: 11 }}>Modelo inicial — deve ser revisado e completado pela operação antes da publicação comercial.</p>
    <div className="card" style={{ marginTop: 28 }}>
      <h2>1. Aceitação</h2><p className="muted">Ao navegar ou contratar pelo site IPTV FLOW, o usuário declara que leu estas condições e as políticas complementares. Se não concordar, não deverá concluir a contratação.</p>
      <h2>2. Descrição do serviço</h2><p className="muted">A descrição, disponibilidade, compatibilidade, duração, preço e condições de cada plano serão aquelas apresentadas no momento da contratação e confirmadas no checkout.</p>
      <h2>3. Uso permitido e direitos</h2><p className="muted">A plataforma deverá oferecer exclusivamente serviços, sinais e conteúdos que a operação esteja legalmente autorizada a disponibilizar. O usuário compromete-se a utilizar o serviço de acordo com a legislação aplicável e não compartilhar credenciais de forma não autorizada.</p>
      <h2>4. Pagamento e confirmação</h2><p className="muted">Os pagamentos são processados pelo provedor indicado no checkout. Um pedido só será considerado pago após confirmação válida do provedor. A página de retorno, isoladamente, não comprova a liquidação da transação.</p>
      <h2>5. Entrega e suporte</h2><p className="muted">Prazos, método de entrega, dispositivos compatíveis e horários de suporte deverão ser informados antes da compra. O usuário deve fornecer dados corretos para viabilizar o atendimento.</p>
      <h2>6. Disponibilidade</h2><p className="muted">A experiência pode depender de conexão com a internet, equipamento, sistema operacional e serviços de terceiros. A operação deverá informar limitações conhecidas e não prometer disponibilidade ininterrupta sem base técnica.</p>
      <h2>7. Contato</h2><p className="muted">Para dúvidas ou solicitações, utilize a <Link href="/suporte" style={{ color: "#75eaff" }}>Central de Suporte</Link>.</p>
    </div>
  </div></section>;
}

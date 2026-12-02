import Link from "next/link";
import { Bot, Clock3, Headphones, MessageCircle, ShieldQuestion } from "lucide-react";
import SupportForm from "@/components/support-form";
import WhatsAppLink from "@/components/whatsapp-link";
const faqs = [
  ["Como escolho o melhor plano?", "Compare os períodos na página Planos. Se ainda estiver em dúvida, envie uma solicitação com o dispositivo que pretende utilizar para receber orientação."],
  ["Como funciona a confirmação do pagamento?", "O checkout confirma a transação e o sistema registra o pedido por meio de uma notificação segura do provedor de pagamento. A confirmação exibida na tela não substitui a validação do pedido."],
  ["Quando recebo as instruções de acesso?", "As instruções são enviadas conforme o fluxo de entrega configurado pela operação. O prazo e o procedimento devem ser informados antes da contratação."],
  ["Meu dispositivo é compatível?", "A compatibilidade varia conforme o modelo, sistema operacional e aplicativo autorizado. Informe marca e modelo ao suporte antes de contratar."],
  ["Preciso de ajuda depois da compra?", "Sim. Abra uma solicitação nesta página e informe o e-mail utilizado na contratação e o identificador do pedido, se disponível."],
];
export default function SupportPage() {
  return <>
    <section className="page-hero"><div className="container"><div className="eyebrow"><span className="eyebrow-dot"/> CENTRAL DE ATENDIMENTO</div><h1>Estamos aqui<br/>para <span className="gradient-text">ajudar.</span></h1><p className="lead">Encontre respostas rápidas ou envie uma solicitação para nossa equipe. Queremos deixar sua experiência mais simples.</p></div></section>
    <section className="section-tight" style={{ paddingTop: 8 }}><div className="container grid-2" style={{ alignItems: "start" }}>
      <div className="card" id="contato"><div className="icon-box"><Headphones size={22}/></div><h2 style={{ fontSize: 23, margin: "20px 0 8px" }}>Abra um chamado</h2><p className="muted" style={{ fontSize: 12, lineHeight: 1.8, marginBottom: 24 }}>Descreva sua dúvida com o máximo de detalhes possível. Não envie senhas ou dados completos de cartão.</p><SupportForm/></div>
      <div style={{ display: "grid", gap: 16 }}><div className="card"><div className="icon-box"><Bot size={22}/></div><h3 style={{ fontSize: 18, margin: "18px 0 8px" }}>Assistente FLOW</h3><p className="muted" style={{ fontSize: 12, lineHeight: 1.8 }}>Use o botão flutuante no canto da tela para tirar dúvidas iniciais sobre planos, pagamento e configuração.</p><div className="pill"><span className="status-dot"/> Disponível no site</div></div>
      <div className="card"><div className="icon-box"><MessageCircle size={22}/></div><h3 style={{ fontSize: 18, margin: "18px 0 8px" }}>Atendimento humano</h3><p className="muted" style={{ fontSize: 12, lineHeight: 1.8 }}>Converse com a equipe pelo canal oficial ou deixe uma solicitação para retorno.</p><WhatsAppLink/><Link href="#contato" className="nav-link" style={{ display: "inline-block", marginTop: 14 }}>Prefiro enviar um chamado</Link></div>
      <div className="notice"><Clock3 size={15} style={{ display: "inline", marginRight: 7, verticalAlign: "middle" }}/> Horários e prazos de atendimento devem ser informados pela operação antes da publicação.</div></div>
    </div></section>
    <section className="section" id="faq"><div className="container"><div className="eyebrow"><ShieldQuestion size={13}/> DÚVIDAS FREQUENTES</div><h2 className="section-title">Respostas sem <span className="gradient-text">complicação.</span></h2><div style={{ maxWidth: 850, marginTop: 30 }}>{faqs.map(([q, a]) => <details className="faq-item" key={q}><summary>{q}<span style={{ color: "#45e5ff", fontSize: 20 }}>+</span></summary><p>{a}</p></details>)}</div></div></section>
  </>;
}

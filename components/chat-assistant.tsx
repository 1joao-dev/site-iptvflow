"use client";
import { AnimatePresence, motion } from "framer-motion";
import { Bot, MessageCircle, Send, X } from "lucide-react";
import { useState } from "react";
import Link from "next/link";
type Message = { from: "bot" | "user"; text: string };
const quick = ["Quais são os planos?", "Como faço para ativar?", "Quais dispositivos são compatíveis?", "Como falar com o suporte?"];
function answerFor(text: string) {
  const value = text.toLowerCase();
  if (/plano|preço|valor|assinar/.test(value)) return "Você pode comparar as opções na página Planos. Valores e disponibilidade são confirmados antes do pagamento.";
  if (/ativ|instal|começar/.test(value)) return "Depois da confirmação do pedido, siga as instruções enviadas no fluxo de contratação. Se precisar, nossa Central de Suporte orienta a configuração.";
  if (/dispositivo|tv|celular|iphone|android/.test(value)) return "A compatibilidade depende do aplicativo e do serviço contratado. Consulte Como funciona e informe seu modelo ao suporte antes de contratar.";
  if (/pag|cartão|pix|compra/.test(value)) return "O checkout é realizado em ambiente seguro. Assim que o pagamento for confirmado, o pedido será registrado.";
  if (/suporte|atendente|humano|ajuda/.test(value)) return "Acesse a Central de Suporte para abrir uma solicitação e receber atendimento individual.";
  return "Posso ajudar com planos, pagamento, ativação e compatibilidade. Para uma dúvida específica, abra uma solicitação na Central de Suporte.";
}
export default function ChatAssistant() {
  const [open, setOpen] = useState(false); const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([{ from: "bot", text: "Olá! 👋 Sou o assistente IPTV FLOW. Como posso ajudar você hoje?" }]);
  function send(text: string) { const clean = text.trim(); if (!clean) return; setMessages((old) => [...old, { from: "user", text: clean }, { from: "bot", text: answerFor(clean) }]); setInput(""); }
  return <>
    <AnimatePresence>{open && <motion.section className="chat-panel glass" initial={{ opacity: 0, y: 18, scale: .96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 12, scale: .96 }} aria-label="Assistente virtual">
      <div className="chat-head"><span className="icon-box" style={{ width: 40, height: 40, borderRadius: 13 }}><Bot size={20} /></span><div style={{ flex: 1 }}><strong style={{ fontSize: 13 }}>FLOW Assistant</strong><div style={{ color: "#8fa6bb", fontSize: 10, marginTop: 4 }}><span className="status-dot" style={{ marginRight: 6 }} />Assistente virtual</div></div><button aria-label="Fechar assistente" onClick={() => setOpen(false)} style={{ background: "transparent", border: 0, color: "#9aabc0" }}><X size={18} /></button></div>
      <div className="chat-body">{messages.map((m, i) => <div key={i} className={m.from === "user" ? "chat-message user" : "chat-message"}>{m.text}</div>)}</div>
      <div className="chat-quick">{quick.map((q) => <button key={q} onClick={() => send(q)}>{q}</button>)}</div>
      <form onSubmit={(e) => { e.preventDefault(); send(input); }} style={{ display: "flex", gap: 8, padding: "0 16px 16px", background: "#0c1422" }}><input className="input" aria-label="Digite sua dúvida" placeholder="Digite sua dúvida..." value={input} onChange={(e) => setInput(e.target.value)} style={{ padding: "11px 12px", fontSize: 12 }} /><button className="btn btn-primary" aria-label="Enviar mensagem" style={{ padding: "0 13px" }}><Send size={15} /></button></form>
      <div style={{ padding: "0 16px 16px", background: "#0c1422", fontSize: 10, color: "#687b92" }}>Assistente automatizado para dúvidas iniciais. Para suporte individual, <Link href="/suporte" onClick={() => setOpen(false)} style={{ color: "#75eaff" }}>abra uma solicitação</Link>.</div>
    </motion.section>}</AnimatePresence>
    <button className="chat-launcher" onClick={() => setOpen(!open)} aria-label={open ? "Fechar assistente" : "Abrir assistente"}>{open ? <X size={23} /> : <MessageCircle size={23} />}</button>
  </>;
}

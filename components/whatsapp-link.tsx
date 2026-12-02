import { MessageCircle } from "lucide-react";
export default function WhatsAppLink({ message = "Olá! Vim pelo site IPTV FLOW e gostaria de atendimento.", label = "Falar pelo WhatsApp" }: { message?: string; label?: string }) {
  const number = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "").replace(/\D/g, "");
  if (!number) return <p className="muted" style={{ fontSize: 11, lineHeight: 1.7 }}>Canal de WhatsApp aguardando configuração do número oficial.</p>;
  return <a className="btn btn-secondary" href={`https://wa.me/${number}?text=${encodeURIComponent(message)}`} target="_blank" rel="noreferrer"><MessageCircle size={16}/> {label}</a>;
}

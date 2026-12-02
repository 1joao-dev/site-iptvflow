import { NextRequest, NextResponse } from "next/server";
import { getSupabaseAdmin } from "@/lib/supabase-admin";
import { Resend } from "resend";
export const runtime = "nodejs";
export async function POST(request: NextRequest) {
  try {
    const body = await request.json(); const name = String(body.name || "").trim(); const email = String(body.email || "").trim().toLowerCase();
    const topic = String(body.topic || "Outro assunto").trim(); const message = String(body.message || "").trim();
    if (name.length < 2 || name.length > 80) return NextResponse.json({ error: "Informe seu nome." }, { status: 400 });
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 160) return NextResponse.json({ error: "Informe um e-mail válido." }, { status: 400 });
    if (message.length < 10 || message.length > 2000) return NextResponse.json({ error: "A mensagem deve ter entre 10 e 2.000 caracteres." }, { status: 400 });
    const supabase = getSupabaseAdmin(); const { data, error } = await supabase.from("support_tickets").insert({ name, email, topic, message }).select("id").single();
    if (error) throw error;
    if (process.env.RESEND_API_KEY && process.env.RESEND_FROM_EMAIL && process.env.SUPPORT_NOTIFICATION_EMAIL) {
      const resend = new Resend(process.env.RESEND_API_KEY);
      await resend.emails.send({ from: process.env.RESEND_FROM_EMAIL, to: process.env.SUPPORT_NOTIFICATION_EMAIL, subject: `Novo chamado IPTV FLOW — ${topic}`, text: `Novo chamado #${data.id}\nNome: ${name}\nE-mail: ${email}\nAssunto: ${topic}\n\n${message}` });
    }
    return NextResponse.json({ ok: true, ticketId: data.id });
  } catch (error) { console.error("support_ticket_error", error); return NextResponse.json({ error: "Central de chamados ainda não configurada. Entre em contato com o administrador do site." }, { status: 503 }); }
}

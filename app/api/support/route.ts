import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { getSupabaseAdmin } from "@/lib/supabase-admin";
import { Resend } from "resend";
export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const name = String(body.name || "").trim();
    const email = String(body.email || "").trim().toLowerCase();
    const topic = String(body.topic || "Outro assunto").trim();
    const message = String(body.message || "").trim();
    if (name.length < 2 || name.length > 80) return NextResponse.json({ error: "Informe seu nome." }, { status: 400 });
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 160) return NextResponse.json({ error: "Informe um e-mail válido." }, { status: 400 });
    if (message.length < 10 || message.length > 2000) return NextResponse.json({ error: "A mensagem deve ter entre 10 e 2.000 caracteres." }, { status: 400 });

    let userId: string | null = null;
    const authHeader = request.headers.get("authorization") || "";
    const token = authHeader.startsWith("Bearer ") ? authHeader.slice(7) : "";
    if (token) {
      const url = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
      const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
      if (!url || !key) return NextResponse.json({ error: "Autenticação temporariamente indisponível." }, { status: 503 });
      const authClient = createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
      const { data: { user }, error } = await authClient.auth.getUser(token);
      if (error || !user) return NextResponse.json({ error: "Sua sessão expirou. Entre novamente." }, { status: 401 });
      userId = user.id;
    }

    const supabase = getSupabaseAdmin();
    const { data, error } = await supabase.from("support_tickets")
      .insert({ user_id: userId, name, email, topic, message }).select("id").single();
    if (error) throw error;

    if (process.env.RESEND_API_KEY && process.env.RESEND_FROM_EMAIL && process.env.SUPPORT_NOTIFICATION_EMAIL) {
      const resend = new Resend(process.env.RESEND_API_KEY);
      await resend.emails.send({
        from: process.env.RESEND_FROM_EMAIL,
        to: process.env.SUPPORT_NOTIFICATION_EMAIL,
        subject: `Novo chamado IPTV FLOW — ${topic}`,
        text: `Novo chamado #${data.id}\nNome: ${name}\nE-mail: ${email}\nAssunto: ${topic}\n\n${message}`,
      });
    }
    return NextResponse.json({ ok: true, ticketId: data.id });
  } catch (error) {
    console.error("support_ticket_error", error);
    return NextResponse.json({ error: "Central de chamados ainda não configurada. Tente novamente mais tarde." }, { status: 503 });
  }
}

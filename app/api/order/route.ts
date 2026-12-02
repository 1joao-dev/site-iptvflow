import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { getStripe } from "@/lib/stripe";
import { getPlan } from "@/lib/plans";
export const runtime = "nodejs";

export async function GET(request: NextRequest) {
  const sessionId = request.nextUrl.searchParams.get("session_id");
  const authHeader = request.headers.get("authorization") || "";
  const token = authHeader.startsWith("Bearer ") ? authHeader.slice(7) : "";
  const supabaseUrl = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
  const publishableKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!sessionId || !sessionId.startsWith("cs_") || !token || !supabaseUrl || !publishableKey) {
    return NextResponse.json({ error: "Sessão inválida. Entre na sua conta para consultar o pedido." }, { status: 401 });
  }
  try {
    const authClient = createClient(supabaseUrl, publishableKey, { auth: { persistSession: false, autoRefreshToken: false } });
    const { data: { user }, error: authError } = await authClient.auth.getUser(token);
    if (authError || !user) return NextResponse.json({ error: "Sua sessão expirou. Entre novamente." }, { status: 401 });
    const session = await getStripe().checkout.sessions.retrieve(sessionId);
    if ((session.metadata?.user_id || session.client_reference_id) !== user.id) {
      return NextResponse.json({ error: "Pedido não localizado para esta conta." }, { status: 404 });
    }
    return NextResponse.json({
      paymentStatus: session.payment_status === "paid" ? "Pagamento confirmado" : "Pagamento pendente",
      amountTotal: session.amount_total,
      currency: session.currency || "brl",
      customerEmail: session.customer_details?.email || session.customer_email || null,
      planName: getPlan(session.metadata?.plan_id || "")?.name || session.metadata?.plan_name || "IPTV FLOW",
    });
  } catch (error) {
    console.error("order_lookup_error", error);
    return NextResponse.json({ error: "Pedido não localizado. Confira o código e tente novamente." }, { status: 404 });
  }
}

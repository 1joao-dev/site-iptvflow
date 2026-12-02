import { NextRequest, NextResponse } from "next/server";
import { getStripe } from "@/lib/stripe";
import { getPlan } from "@/lib/plans";
export const runtime = "nodejs";
export async function GET(request: NextRequest) {
  const sessionId = request.nextUrl.searchParams.get("session_id");
  if (!sessionId || !sessionId.startsWith("cs_")) return NextResponse.json({ error: "Informe um identificador de pedido válido." }, { status: 400 });
  try {
    const session = await getStripe().checkout.sessions.retrieve(sessionId);
    return NextResponse.json({
      paymentStatus: session.payment_status === "paid" ? "Pagamento confirmado" : "Pagamento pendente",
      amountTotal: session.amount_total, currency: session.currency || "brl",
      customerEmail: session.customer_details?.email || session.customer_email || null,
      planName: getPlan(session.metadata?.plan_id || "")?.name || session.metadata?.plan_name || "IPTV FLOW",
    });
  } catch (error) { console.error("order_lookup_error", error); return NextResponse.json({ error: "Pedido não localizado. Confira o código e tente novamente." }, { status: 404 }); }
}

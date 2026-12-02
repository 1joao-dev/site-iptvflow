import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";
import { getStripe } from "@/lib/stripe";
import { getSupabaseAdmin } from "@/lib/supabase-admin";
import { Resend } from "resend";
import { getPlan } from "@/lib/plans";
export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  const signature = request.headers.get("stripe-signature");
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!signature || !secret) return NextResponse.json({ error: "Webhook não configurado." }, { status: 400 });
  let event: Stripe.Event;
  try {
    const rawBody = await request.text();
    event = getStripe().webhooks.constructEvent(rawBody, signature, secret);
  } catch (error) {
    console.error("stripe_signature_error", error);
    return NextResponse.json({ error: "Assinatura inválida." }, { status: 400 });
  }

  if (event.type === "checkout.session.completed" || event.type === "checkout.session.async_payment_succeeded") {
    const session = event.data.object as Stripe.Checkout.Session;
    if (session.payment_status === "paid") {
      try {
        const supabase = getSupabaseAdmin();
        const planId = session.metadata?.plan_id || "unknown";
        const plan = getPlan(planId);
        const userId = session.metadata?.user_id || session.client_reference_id || null;

        const { data: existingOrder, error: lookupError } = await supabase.from("orders")
          .select("id,fulfillment_status").eq("stripe_session_id", session.id).maybeSingle();
        if (lookupError) throw lookupError;

        const { data: order, error } = await supabase.from("orders").upsert({
          stripe_session_id: session.id,
          stripe_payment_intent_id: typeof session.payment_intent === "string" ? session.payment_intent : null,
          user_id: userId,
          customer_email: session.customer_details?.email || session.customer_email || null,
          customer_name: session.customer_details?.name || null,
          plan_id: planId,
          plan_name: plan?.name || session.metadata?.plan_name || "Plano IPTV FLOW",
          amount_total: session.amount_total,
          currency: session.currency,
          payment_status: "paid",
          fulfillment_status: existingOrder?.fulfillment_status || "pending_activation",
          updated_at: new Date().toISOString(),
        }, { onConflict: "stripe_session_id" }).select("id").single();
        if (error || !order) throw error || new Error("Pedido não foi registrado.");

        if (userId && plan) {
          const { error: subscriptionError } = await supabase.from("subscriptions").insert({
            order_id: order.id,
            user_id: userId,
            plan_id: plan.id,
            plan_name: plan.name,
            duration_hours: plan.durationHours,
            status: "pending_activation",
            starts_at: null,
            expires_at: null,
          });
          if (subscriptionError && subscriptionError.code !== "23505") throw subscriptionError;
        }

        const email = session.customer_details?.email || session.customer_email;
        if (email && process.env.RESEND_API_KEY && process.env.RESEND_FROM_EMAIL) {
          const resend = new Resend(process.env.RESEND_API_KEY);
          await resend.emails.send({
            from: process.env.RESEND_FROM_EMAIL,
            to: email,
            subject: "Pagamento confirmado — IPTV FLOW",
            text: `Olá, ${session.customer_details?.name || "cliente"}. Recebemos a confirmação do seu pedido ${session.id}. Plano: ${plan?.name || "IPTV FLOW"}. O pedido já está vinculado à sua conta e aguarda a ativação operacional.`,
          });
        }
      } catch (error) {
        console.error("order_persist_error", error);
        return NextResponse.json({ error: "Não foi possível registrar o pedido." }, { status: 500 });
      }
    }
  }
  return NextResponse.json({ received: true });
}

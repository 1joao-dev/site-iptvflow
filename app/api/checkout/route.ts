import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { getStripe } from "@/lib/stripe";
import { getPlan } from "@/lib/plans";
export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  try {
    const authHeader = request.headers.get("authorization") || "";
    const token = authHeader.startsWith("Bearer ") ? authHeader.slice(7) : "";
    const supabaseUrl = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
    const publishableKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
    if (!token || !supabaseUrl || !publishableKey) {
      return NextResponse.json({ error: "Entre na sua conta para contratar um plano." }, { status: 401 });
    }
    const authClient = createClient(supabaseUrl, publishableKey, { auth: { persistSession: false, autoRefreshToken: false } });
    const { data: { user }, error: authError } = await authClient.auth.getUser(token);
    if (authError || !user) return NextResponse.json({ error: "Sua sessão expirou. Entre novamente." }, { status: 401 });

    const body = await request.json();
    const plan = getPlan(String(body.planId || ""));
    if (!plan) return NextResponse.json({ error: "Plano inválido." }, { status: 400 });
    const priceId = process.env[`STRIPE_PRICE_${plan.id.toUpperCase()}`];
    if (!priceId) return NextResponse.json({ error: "O preço deste plano ainda não foi configurado. Fale com o suporte." }, { status: 503 });

    const stripe = getStripe();
    const configuredUrl = process.env.NEXT_PUBLIC_SITE_URL;
    if (!configuredUrl) return NextResponse.json({ error: "URL pública do site não configurada." }, { status: 500 });
    let origin: string;
    try {
      const parsed = new URL(configuredUrl);
      if (process.env.NODE_ENV === "production" && parsed.protocol !== "https:") throw new Error("A URL de produção precisa usar HTTPS.");
      origin = parsed.origin;
    } catch {
      return NextResponse.json({ error: "URL pública do site inválida. Configure NEXT_PUBLIC_SITE_URL." }, { status: 500 });
    }

    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      line_items: [{ price: priceId, quantity: 1 }],
      customer_creation: "always",
      billing_address_collection: "auto",
      allow_promotion_codes: true,
      client_reference_id: user.id,
      metadata: { user_id: user.id, plan_id: plan.id, plan_name: plan.name, plan_duration: plan.duration },
      success_url: `${origin}/pedido/sucesso?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/planos?cancelado=1`,
    });
    return NextResponse.json({ url: session.url });
  } catch (error) {
    console.error("checkout_error", error);
    return NextResponse.json({ error: error instanceof Error ? error.message : "Não foi possível iniciar o checkout." }, { status: 500 });
  }
}

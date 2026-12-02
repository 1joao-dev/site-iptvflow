import Stripe from "stripe";
let client: Stripe | null = null;
export function getStripe() { const key = process.env.STRIPE_SECRET_KEY; if (!key) throw new Error("Pagamentos ainda não configurados: STRIPE_SECRET_KEY ausente."); if (!client) client = new Stripe(key); return client; }

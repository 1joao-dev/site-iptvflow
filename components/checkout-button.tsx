"use client";
import { useState } from "react";
import { ArrowUpRight, LoaderCircle } from "lucide-react";
import { getSupabaseBrowserClient } from "@/lib/supabase-browser";

export default function CheckoutButton({ planId, label = "Contratar plano" }: { planId: string; label?: string }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  async function checkout() {
    setLoading(true); setError("");
    try {
      const supabase = getSupabaseBrowserClient();
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) {
        window.location.assign(`/login?next=${encodeURIComponent("/planos")}`);
        return;
      }
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json", "Authorization": `Bearer ${session.access_token}` },
        body: JSON.stringify({ planId }),
      });
      const data = await response.json();
      if (!response.ok || !data.url) throw new Error(data.error || "Não foi possível iniciar o pagamento.");
      window.location.assign(data.url);
    } catch (err) { setError(err instanceof Error ? err.message : "Erro ao iniciar checkout."); }
    finally { setLoading(false); }
  }
  return <div><button className="btn btn-primary" onClick={checkout} disabled={loading} style={{ width: "100%" }}>{loading ? <LoaderCircle size={16} className="animate-spin" /> : <>{label} <ArrowUpRight size={16} /></>}</button>{error && <p role="alert" style={{ color: "#ff9e9e", fontSize: 11, lineHeight: 1.6, marginTop: 10 }}>{error}</p>}</div>;
}

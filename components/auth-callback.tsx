"use client";
import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { LoaderCircle } from "lucide-react";
import { getSupabaseBrowserClient } from "@/lib/supabase-browser";

export default function AuthCallback() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [error, setError] = useState("");
  useEffect(() => {
    let active = true;
    async function finish() {
      try {
        const supabase = getSupabaseBrowserClient();
        const code = searchParams.get("code");
        if (code) {
          const { error: exchangeError } = await supabase.auth.exchangeCodeForSession(code);
          if (exchangeError) throw exchangeError;
        }
        const { data: { session } } = await supabase.auth.getSession();
        if (!session) throw new Error("Não foi possível validar o link. Solicite um novo e-mail.");
        const requested = searchParams.get("next") || "/minha-conta";
        const next = requested.startsWith("/") && !requested.startsWith("//") ? requested : "/minha-conta";
        router.replace(next);
        router.refresh();
      } catch (err) {
        if (active) setError(err instanceof Error ? err.message : "Não foi possível validar o acesso.");
      }
    }
    finish();
    return () => { active = false; };
  }, [router, searchParams]);
  return <div className="card" style={{ textAlign: "center", padding: 36 }}><div className="icon-box" style={{ margin: "0 auto 18px" }}><LoaderCircle size={22} className="animate-spin"/></div><h2 style={{ fontSize: 20 }}>Validando seu acesso</h2><p className="muted" style={{ fontSize: 12 }}>{error || "Só um instante. Estamos confirmando seu e-mail com segurança."}</p>{error && <a href="/login" className="btn btn-primary" style={{ marginTop: 12 }}>Voltar ao login</a>}</div>;
}

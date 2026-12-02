"use client";
import { FormEvent, useState } from "react";
import Link from "next/link";
import { ArrowRight, LoaderCircle, Mail } from "lucide-react";
import { getSupabaseBrowserClient } from "@/lib/supabase-browser";

export default function PasswordRecoveryForm() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setLoading(true); setError(""); setMessage("");
    try {
      const supabase = getSupabaseBrowserClient();
      const { error: resetError } = await supabase.auth.resetPasswordForEmail(email.trim().toLowerCase(), {
        redirectTo: `${window.location.origin}/auth/callback?next=/redefinir-senha`,
      });
      if (resetError) throw resetError;
      setMessage("Se o e-mail estiver cadastrado, você receberá um link para redefinir a senha.");
    } catch (err) { setError(err instanceof Error ? err.message : "Não foi possível enviar o e-mail."); }
    finally { setLoading(false); }
  }
  return <form onSubmit={submit} style={{ display: "grid", gap: 15 }}>
    <div className="form-field"><label htmlFor="recovery-email">E-mail cadastrado</label><div style={{ position: "relative" }}><Mail size={16} style={{ position: "absolute", left: 14, top: 15, color: "#71839b" }}/><input id="recovery-email" className="input" type="email" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="voce@email.com" style={{ paddingLeft: 42 }}/></div></div>
    <button className="btn btn-primary" type="submit" disabled={loading}>{loading ? <LoaderCircle size={16} className="animate-spin"/> : <>Enviar link de recuperação <ArrowRight size={16}/></>}</button>
    {message && <p className="notice" role="status">{message}</p>}
    {error && <p role="alert" style={{ color: "#ff9e9e", fontSize: 12 }}>{error}</p>}
    <Link href="/login" className="nav-link" style={{ textAlign: "center" }}>Voltar para o login</Link>
  </form>;
}

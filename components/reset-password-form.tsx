"use client";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, LoaderCircle } from "lucide-react";
import { getSupabaseBrowserClient } from "@/lib/supabase-browser";

export default function ResetPasswordForm() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setError(""); setMessage("");
    if (password !== confirm) { setError("As senhas não são iguais."); return; }
    if (password.length < 8 || !/[A-Z]/.test(password) || !/[a-z]/.test(password) || !/[0-9]/.test(password) || !/[^A-Za-z0-9]/.test(password)) {
      setError("Use pelo menos 8 caracteres, com maiúscula, minúscula, número e símbolo."); return;
    }
    setLoading(true);
    try {
      const supabase = getSupabaseBrowserClient();
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) throw new Error("O link de recuperação expirou. Solicite um novo e-mail.");
      const { error: updateError } = await supabase.auth.updateUser({ password });
      if (updateError) throw updateError;
      setMessage("Senha atualizada. Redirecionando para sua conta...");
      setTimeout(() => router.replace("/minha-conta"), 900);
    } catch (err) { setError(err instanceof Error ? err.message : "Não foi possível atualizar a senha."); }
    finally { setLoading(false); }
  }
  return <form onSubmit={submit} style={{ display: "grid", gap: 15 }}>
    <div className="form-field"><label htmlFor="new-password">Nova senha</label><input id="new-password" className="input" type="password" autoComplete="new-password" minLength={8} required value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Crie uma senha forte"/></div>
    <div className="form-field"><label htmlFor="confirm-password">Confirmar nova senha</label><input id="confirm-password" className="input" type="password" autoComplete="new-password" minLength={8} required value={confirm} onChange={(e) => setConfirm(e.target.value)} placeholder="Digite novamente"/></div>
    <button className="btn btn-primary" type="submit" disabled={loading}>{loading ? <LoaderCircle size={16} className="animate-spin"/> : <>Salvar nova senha <ArrowRight size={16}/></>}</button>
    {message && <p className="notice" role="status">{message}</p>}
    {error && <p role="alert" style={{ color: "#ff9e9e", fontSize: 12 }}>{error}</p>}
  </form>;
}

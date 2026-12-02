"use client";
import { FormEvent, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowRight, Eye, EyeOff, LoaderCircle, LockKeyhole, ShieldCheck, UserRound } from "lucide-react";
import { getSupabaseBrowserClient } from "@/lib/supabase-browser";
type Mode = "login" | "signup" | "admin";
export default function AuthForm({ mode }: { mode: Mode }) {
  const router = useRouter(); const searchParams = useSearchParams();
  const isSignup = mode === "signup"; const isAdmin = mode === "admin";
  const [name,setName] = useState(""); const [email,setEmail] = useState(""); const [password,setPassword] = useState("");
  const [show,setShow] = useState(false); const [loading,setLoading] = useState(false); const [message,setMessage] = useState(""); const [error,setError] = useState("");
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setLoading(true); setError(""); setMessage("");
    try {
      const supabase = getSupabaseBrowserClient();
      if (isSignup) {
        if (password.length < 8 || !/[A-Z]/.test(password) || !/[a-z]/.test(password) || !/[0-9]/.test(password) || !/[^A-Za-z0-9]/.test(password)) throw new Error("Use pelo menos 8 caracteres, com maiúscula, minúscula, número e símbolo.");
        const { data, error: signupError } = await supabase.auth.signUp({ email: email.trim().toLowerCase(), password, options: { data: { full_name: name.trim() }, emailRedirectTo: `${window.location.origin}/auth/callback?next=/minha-conta` } });
        if (signupError) throw signupError;
        if (data.session) { router.replace("/minha-conta"); router.refresh(); }
        else setMessage("Cadastro criado! Confira seu e-mail e confirme o endereço para liberar o acesso.");
        return;
      }
      const { data, error: loginError } = await supabase.auth.signInWithPassword({ email: email.trim().toLowerCase(), password });
      if (loginError || !data.user) throw loginError || new Error("Não foi possível entrar.");
      const { data: role, error: roleError } = await supabase.from("flow_user_roles").select("role").eq("user_id", data.user.id).maybeSingle();
      if (roleError) throw new Error("Não foi possível validar seu perfil de acesso.");
      const admin = role?.role === "admin";
      if (isAdmin && !admin) { await supabase.auth.signOut(); throw new Error("Esta conta não possui permissão administrativa."); }
      if (!isAdmin && admin) router.replace("/admin");
      else { const requested = searchParams.get("next"); router.replace(requested && requested.startsWith("/") && !requested.startsWith("//") ? requested : "/minha-conta"); }
      router.refresh();
    } catch (err) { setError(err instanceof Error ? err.message : "Ocorreu um erro. Tente novamente."); }
    finally { setLoading(false); }
  }
  return <form onSubmit={submit} style={{ display:"grid",gap:15 }}>
    {isSignup && <div className="form-field"><label htmlFor="auth-name">Nome completo</label><div style={{position:"relative"}}><UserRound size={16} style={{position:"absolute",left:14,top:15,color:"#71839b"}}/><input id="auth-name" className="input" autoComplete="name" required minLength={2} maxLength={100} value={name} onChange={e=>setName(e.target.value)} placeholder="Seu nome" style={{paddingLeft:42}}/></div></div>}
    <div className="form-field"><label htmlFor="auth-email">E-mail de acesso</label><input id="auth-email" className="input" type="email" autoComplete="email" autoCapitalize="none" required maxLength={160} value={email} onChange={e=>setEmail(e.target.value)} placeholder="voce@email.com"/></div>
    <div className="form-field"><label htmlFor="auth-password">Senha</label><div style={{position:"relative"}}><LockKeyhole size={16} style={{position:"absolute",left:14,top:15,color:"#71839b"}}/><input id="auth-password" className="input" type={show?"text":"password"} autoComplete={isSignup?"new-password":"current-password"} required minLength={8} value={password} onChange={e=>setPassword(e.target.value)} placeholder="Sua senha" style={{paddingLeft:42,paddingRight:48}}/><button type="button" aria-label={show?"Ocultar senha":"Mostrar senha"} onClick={()=>setShow(!show)} style={{position:"absolute",right:13,top:12,color:"#8292a8",border:0,background:"transparent",padding:3}}>{show?<EyeOff size={17}/>:<Eye size={17}/>}</button></div>{isSignup && <p style={{color:"#72849b",fontSize:10,lineHeight:1.6,margin:0}}>Mínimo de 8 caracteres, incluindo maiúscula, minúscula, número e símbolo.</p>}</div>
    <button className="btn btn-primary" type="submit" disabled={loading} style={{width:"100%",marginTop:4}}>{loading?<LoaderCircle size={17} className="animate-spin"/>:<>{isSignup?"Criar minha conta":isAdmin?"Entrar no painel":"Entrar na minha conta"} <ArrowRight size={16}/></>}</button>
    {message && <p role="status" className="notice" style={{margin:0}}>{message}</p>}
    {error && <p role="alert" style={{color:"#ff9e9e",fontSize:12,lineHeight:1.6,margin:0}}>{error}</p>}
    {!isSignup && !isAdmin && <Link href="/recuperar-senha" className="nav-link" style={{textAlign:"center"}}>Esqueci minha senha</Link>}
    {!isAdmin && <div style={{textAlign:"center",color:"#8192a9",fontSize:12}}>{isSignup?"Já possui uma conta?":"Ainda não tem cadastro?"} <Link href={isSignup?"/login":"/cadastro"} style={{color:"#8ceeff",fontWeight:800}}>{isSignup?"Fazer login":"Criar conta"}</Link></div>}
    {isAdmin && <div className="notice"><ShieldCheck size={15} style={{display:"inline",marginRight:7,verticalAlign:"middle"}}/>Área restrita. Somente contas previamente autorizadas podem acessar a administração.</div>}
  </form>;
}

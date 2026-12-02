"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X, Play, UserRound } from "lucide-react";
import { useState } from "react";
const links = [{ href: "/", label: "Início" }, { href: "/planos", label: "Planos" }, { href: "/como-funciona", label: "Como funciona" }, { href: "/suporte", label: "Suporte" }];
export default function SiteHeader() {
  const pathname = usePathname(); const [open, setOpen] = useState(false);
  return <header style={{ position: "sticky", top: 0, zIndex: 50, background: "rgba(7,10,18,.78)", backdropFilter: "blur(22px)", borderBottom: "1px solid rgba(148,163,184,.11)" }}>
    <div className="container" style={{ height: 76, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 24 }}>
      <Link href="/" onClick={() => setOpen(false)} style={{ display: "flex", alignItems: "center", gap: 11 }}>
        <span style={{ width: 38, height: 38, display: "grid", placeItems: "center", borderRadius: 12, color: "#07111a", background: "linear-gradient(135deg,#a5f5ff,#45e5ff)", boxShadow: "0 0 28px rgba(69,229,255,.24)" }}><Play size={17} fill="currentColor"/></span>
        <span style={{ display: "grid", lineHeight: 1 }}><strong style={{ fontSize: 16, letterSpacing: ".12em", fontWeight: 950 }}>IPTV <span style={{ color: "#45e5ff" }}>FLOW</span></strong><small style={{ color: "#71839b", fontSize: 8, letterSpacing: ".24em", marginTop: 5 }}>ENTERTAINMENT EXPERIENCE</small></span>
      </Link>
      <nav className="desktop-nav" style={{ display: "flex", alignItems: "center", gap: 30 }}>{links.map((l) => <Link key={l.href} href={l.href} className={pathname === l.href ? "nav-link active" : "nav-link"}>{l.label}</Link>)}</nav>
      <div className="desktop-nav" style={{ display: "flex", alignItems: "center", gap: 16 }}><Link href="/login" className="nav-link" style={{ display: "inline-flex", alignItems: "center", gap: 7 }}><UserRound size={14}/> Entrar</Link><Link href="/planos" className="btn btn-primary" style={{ padding: "11px 15px", fontSize: 12 }}>Assinar agora <ArrowUpRight size={15}/></Link></div>
      <button className="mobile-menu btn btn-secondary" aria-label={open ? "Fechar menu" : "Abrir menu"} onClick={() => setOpen(!open)} style={{ padding: 10 }}>{open ? <X size={20}/> : <Menu size={20}/>}</button>
    </div>
    <AnimatePresence>{open && <motion.nav initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} style={{ overflow: "hidden", padding: "0 16px 16px", gap: 8 }} className="mobile-menu">
      {links.map((l) => <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className="nav-link" style={{ padding: 13, borderRadius: 12, background: pathname === l.href ? "rgba(69,229,255,.08)" : "rgba(255,255,255,.025)" }}>{l.label}</Link>)}
      <Link href="/login" onClick={() => setOpen(false)} className="nav-link" style={{ padding: 13 }}>Entrar na conta</Link><Link href="/cadastro" onClick={() => setOpen(false)} className="btn btn-secondary">Criar conta</Link><Link href="/planos" onClick={() => setOpen(false)} className="btn btn-primary">Ver planos <ArrowUpRight size={16}/></Link>
    </motion.nav>}</AnimatePresence>
  </header>;
}

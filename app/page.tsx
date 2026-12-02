import Link from "next/link";
import { ArrowRight, ArrowUpRight, CirclePlay, Headphones, MonitorSmartphone, ShieldCheck, Sparkles, Zap } from "lucide-react";
const highlights = [
  { icon: MonitorSmartphone, title: "Conecte seus dispositivos", text: "Consulte a compatibilidade e receba orientação para configurar sua experiência." },
  { icon: Zap, title: "Fluxo simples", text: "Escolha seu plano, finalize a contratação e acompanhe a confirmação do pedido." },
  { icon: Headphones, title: "Suporte de verdade", text: "Conte com uma central de ajuda para dúvidas de acesso, pagamento e configuração." },
];
export default function HomePage() {
  return <>
    <section className="hero"><div className="container hero-grid">
      <div className="hero-copy"><div className="eyebrow"><span className="eyebrow-dot" /> A NOVA EXPERIÊNCIA IPTV FLOW</div>
        <h1 className="display-title">Entre no <span className="gradient-text">fluxo.</span><br />A experiência<br />começa aqui.</h1>
        <p className="lead">Uma plataforma feita para deixar tudo mais simples: conheça os planos, contrate com segurança e tenha suporte em cada etapa.</p>
        <div className="hero-actions"><Link href="/planos" className="btn btn-primary">Explorar planos <ArrowUpRight size={17} /></Link><Link href="/como-funciona" className="btn btn-secondary"><CirclePlay size={17} /> Como funciona</Link></div>
        <div className="hero-meta"><div><strong>01</strong><span>Escolha seu plano</span></div><div><strong>02</strong><span>Pagamento protegido</span></div><div><strong>03</strong><span>Acompanhe seu pedido</span></div></div>
      </div>
      <div className="visual-stage" aria-label="Ilustração da experiência IPTV FLOW"><div className="visual-orbit" />
        <div className="float-chip one"><span style={{ color: "#8ca2bb" }}>EXPERIÊNCIA</span><b>Conectada <span style={{ color: "#b8ff6a" }}>●</span></b></div>
        <div className="float-chip two"><span style={{ color: "#8ca2bb" }}>FLOW STATUS</span><b>Seu próximo play</b></div>
        <div className="visual-core"><div className="core-top"><span>IPTV FLOW / PLAYER</span><span style={{ color: "#b8ff6a" }}>● ONLINE</span></div>
          <div className="core-screen"><div style={{ position: "absolute", inset: "auto 0 0", height: "55%", background: "linear-gradient(transparent,rgba(69,229,255,.08))" }} /><div className="play-orb"><CirclePlay size={42} strokeWidth={1.6} /></div><div style={{ position: "absolute", bottom: 15, left: 17, right: 17, display: "flex", justifyContent: "space-between", color: "#a4b7cc", fontSize: 9, letterSpacing: ".13em" }}><span>STREAM YOUR WAY</span><span>FLOW 01</span></div></div>
          <div className="core-bottom"><div><div style={{ color: "#8da1b9", fontSize: 9, letterSpacing: ".13em" }}>SUA EXPERIÊNCIA</div><strong style={{ display: "block", fontSize: 19, marginTop: 5 }}>No seu ritmo.</strong></div><div className="core-bars"><i/><i/><i/><i/><i/></div></div>
          <div style={{ marginTop: 18, height: 3, borderRadius: 9, background: "rgba(148,163,184,.15)", overflow: "hidden" }}><div style={{ width: "68%", height: "100%", background: "linear-gradient(90deg,#477bff,#45e5ff)", boxShadow: "0 0 14px #45e5ff" }} /></div>
        </div>
      </div>
    </div></section>
    <section className="section-tight"><div className="container"><div className="rule" /><div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 20, flexWrap: "wrap", padding: "26px 0" }}><div className="feature-row"><ShieldCheck size={17}/> Checkout em ambiente seguro</div><div className="feature-row"><Zap size={17}/> Contratação simples</div><div className="feature-row"><Headphones size={17}/> Central de atendimento</div><div className="feature-row"><MonitorSmartphone size={17}/> Experiência multiplataforma</div></div><div className="rule" /></div></section>
    <section className="section"><div className="container"><div style={{ maxWidth: 690, marginBottom: 36 }}><div className="eyebrow"><span className="eyebrow-dot" /> FEITO PARA FLUIR</div><h2 className="section-title">Tudo o que você precisa.<br/><span className="gradient-text">Sem complicar.</span></h2><p className="lead">Da escolha do plano ao suporte depois da contratação, cada etapa foi pensada para ser clara, rápida e intuitiva.</p></div>
      <div className="grid-3">{highlights.map((item, index) => { const Icon = item.icon; return <article className="card" key={item.title}><div className="icon-box"><Icon size={22}/></div><div style={{ color: "#60748d", fontSize: 10, fontWeight: 900, letterSpacing: ".16em", marginTop: 25 }}>0{index + 1} / FLOW</div><h3 style={{ fontSize: 19, margin: "10px 0", letterSpacing: "-.03em" }}>{item.title}</h3><p className="muted" style={{ fontSize: 13, lineHeight: 1.8, margin: 0 }}>{item.text}</p></article>; })}</div>
    </div></section>
    <section className="section-tight"><div className="container"><div className="glass" style={{ borderRadius: 30, padding: "clamp(26px,5vw,54px)", display: "grid", gridTemplateColumns: "1fr auto", alignItems: "center", gap: 30, position: "relative", overflow: "hidden" }}><div style={{ position: "absolute", width: 320, height: 320, borderRadius: "50%", right: -80, top: -180, background: "rgba(69,229,255,.13)", filter: "blur(70px)" }}/><div style={{ position: "relative" }}><div className="eyebrow"><Sparkles size={13}/> SUA PRÓXIMA EXPERIÊNCIA</div><h2 className="section-title" style={{ marginTop: 18 }}>Pronto para entrar<br/>no <span className="gradient-text">FLOW?</span></h2><p className="muted" style={{ fontSize: 13, lineHeight: 1.8, maxWidth: 560 }}>Veja as opções disponíveis e encontre o plano que combina com você.</p></div><Link href="/planos" className="btn btn-primary" style={{ position: "relative", whiteSpace: "nowrap" }}>Ver planos <ArrowRight size={17}/></Link></div></div></section>
  </>;
}

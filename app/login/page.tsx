import AuthForm from "@/components/auth-form";
import Link from "next/link";
import {
  ArrowLeft,
  CirclePlay,
  Headphones,
  ShieldCheck,
  Sparkles,
  Zap,
} from "lucide-react";

const benefits = [
  {
    icon: ShieldCheck,
    title: "Sua conta protegida",
    description: "Acesse seus dados com segurança.",
  },
  {
    icon: Zap,
    title: "Tudo em um só lugar",
    description: "Consulte planos, pedidos e ativações.",
  },
  {
    icon: Headphones,
    title: "Suporte sempre por perto",
    description: "Conte com nossa central de atendimento.",
  },
];

export default function LoginPage() {
  return (
    <section className="auth-page">
      <div className="container auth-container">
        <Link href="/" className="auth-back">
          <ArrowLeft size={15} />
          Voltar para o início
        </Link>

        <div className="auth-layout">
          <div className="auth-story">
            <div className="eyebrow">
              <span className="eyebrow-dot" />
              ÁREA DO CLIENTE
            </div>

            <h1 className="auth-headline">
              Seu próximo play começa no{" "}
              <span className="gradient-text">FLOW.</span>
            </h1>

            <p className="lead auth-copy">
              Entre na sua conta para acompanhar seus pedidos, consultar seus
              planos e ter tudo o que precisa sempre à mão.
            </p>

            <div className="auth-benefits">
              {benefits.map(({ icon: Icon, title, description }) => (
                <div className="auth-benefit" key={title}>
                  <span className="auth-benefit-icon">
                    <Icon size={19} />
                  </span>
                  <span>
                    <strong>{title}</strong>
                    <small>{description}</small>
                  </span>
                </div>
              ))}
            </div>

            <div className="auth-visual" aria-hidden="true">
              <div className="auth-visual-orbit" />
              <div className="auth-screen">
                <div className="auth-screen-top">
                  <span>IPTV FLOW / ACCOUNT</span>
                  <span className="auth-screen-status">
                    <i />
                    ACESSO SEGURO
                  </span>
                </div>
                <div className="auth-play">
                  <CirclePlay size={48} strokeWidth={1.4} />
                </div>
                <div className="auth-screen-bottom">
                  <span>SUA EXPERIÊNCIA, NO SEU RITMO</span>
                  <strong>
                    FLOW<span>.</span>
                  </strong>
                </div>
              </div>
            </div>
          </div>

          <div className="auth-panel card">
            <div className="auth-panel-heading">
              <div className="icon-box">
                <Sparkles size={21} />
              </div>
              <div>
                <span className="auth-kicker">BEM-VINDO DE VOLTA</span>
                <h2>Entre na sua conta</h2>
                <p>Informe seus dados para continuar.</p>
              </div>
            </div>

            <AuthForm mode="login" />

            <div className="auth-security">
              <ShieldCheck size={15} />
              Seus dados são utilizados somente para proteger e gerenciar seu
              acesso.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import type { Metadata } from "next";
import "./globals.css";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";
import ChatAssistant from "@/components/chat-assistant";

export const metadata: Metadata = {
  title: "IPTV FLOW | Sua experiência, no seu ritmo",
  description: "Conheça a IPTV FLOW: planos, suporte e uma experiência simples para conectar seus dispositivos.",
  applicationName: "IPTV FLOW",
  openGraph: { title: "IPTV FLOW", description: "Entre no fluxo. Sua experiência de entretenimento em um só lugar.", type: "website" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pt-BR"><body><div className="site-shell"><SiteHeader /><main>{children}</main><SiteFooter /><ChatAssistant /></div></body></html>;
}

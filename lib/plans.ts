export type Plan = {
  id: "24h" | "7d" | "30d" | "90d" | "365d" | "lifetime";
  name: string;
  duration: string;
  durationHours: number | null;
  description: string;
  priceLabel: string;
  featured?: boolean;
  features: string[];
};

const common = ["Atendimento pela Central FLOW", "Histórico vinculado à sua conta", "Orientação de configuração para dispositivos compatíveis"];

export const plans: Plan[] = [
  { id: "24h", name: "FLOW 24H", duration: "24 horas", durationHours: 24, description: "Uma opção rápida para experimentar o serviço autorizado.", priceLabel: "Consulte o valor", features: ["Acesso por 24 horas após ativação", ...common] },
  { id: "7d", name: "FLOW WEEK", duration: "7 dias", durationHours: 168, description: "Flexibilidade para aproveitar durante a semana.", priceLabel: "Consulte o valor", features: ["Acesso por 7 dias após ativação", ...common] },
  { id: "30d", name: "FLOW MONTH", duration: "30 dias", durationHours: 720, description: "O plano mensal para manter sua experiência em dia.", priceLabel: "Consulte o valor", featured: true, features: ["Acesso por 30 dias após ativação", ...common, "Opção de renovação"] },
  { id: "90d", name: "FLOW QUARTER", duration: "90 dias", durationHours: 2160, description: "Mais tranquilidade com um período estendido.", priceLabel: "Consulte o valor", features: ["Acesso por 90 dias após ativação", ...common, "Opção de renovação"] },
  { id: "365d", name: "FLOW YEAR", duration: "1 ano", durationHours: 8760, description: "Um ano de experiência com acompanhamento pela sua conta.", priceLabel: "Consulte o valor", features: ["Acesso por 365 dias após ativação", ...common, "Opção de renovação"] },
  { id: "lifetime", name: "FLOW VITALÍCIO", duration: "Vitalício", durationHours: null, description: "Condição de acesso sem prazo de expiração, conforme os termos contratados.", priceLabel: "Consulte o valor", features: ["Acesso sem vencimento programado", ...common, "Condições descritas no checkout"] },
];

export function getPlan(id: string) { return plans.find((plan) => plan.id === id); }

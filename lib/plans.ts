export type Plan = { id: "mensal" | "trimestral" | "anual"; name: string; duration: string; description: string; priceLabel: string; featured?: boolean; features: string[] };
export const plans: Plan[] = [
  { id: "mensal", name: "FLOW Start", duration: "30 dias", description: "Para conhecer a experiência e começar com flexibilidade.", priceLabel: "Consulte o valor", features: ["Acesso pelo período contratado", "Orientação inicial de configuração", "Suporte para dúvidas", "Renovação opcional"] },
  { id: "trimestral", name: "FLOW Plus", duration: "90 dias", description: "Mais tranquilidade para aproveitar sem se preocupar todo mês.", priceLabel: "Consulte o valor", featured: true, features: ["Tudo do FLOW Start", "Período estendido", "Prioridade no atendimento", "Ajuda com dispositivos compatíveis"] },
  { id: "anual", name: "FLOW Max", duration: "12 meses", description: "A opção de longo prazo para quem já conhece o serviço.", priceLabel: "Consulte o valor", features: ["Tudo do FLOW Plus", "Maior período de cobertura", "Suporte de configuração", "Condições especiais de renovação"] },
];
export function getPlan(id: string) { return plans.find((plan) => plan.id === id); }

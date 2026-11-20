// Mocks tipados para funcionalidades sem endpoint no backend — TODO.
// Ver docs/API_MAP.md. Substituir pelas chamadas reais quando existirem.
import type { Subscription } from "@/types/subscription"

export const mockDelay = <T>(value: T, ms = 400) =>
  new Promise<T>(resolve => setTimeout(() => resolve(value), ms))

export const subscriptionMock: Subscription = {
  currentPlanId: "free",
  plans: [
    {
      id: "free",
      name: "Gratuito",
      tagline: "Para experimentar o essencial",
      price: { monthly: 0, annual: 0 },
      badge: null,
      features: [
        "Metas de calorias e macros calculadas",
        "Registro de peso e hidratação",
        "1 plano de treino ativo",
        "Histórico dos últimos 7 dias",
      ],
    },
    {
      id: "pro",
      name: "Pro",
      tagline: "O Movfit completo, sem digitar metas",
      price: { monthly: 29.9, annual: 19.9 },
      badge: "Mais popular",
      features: [
        "Tudo do Gratuito",
        "Planos de treino gerados e ilimitados",
        "Busca completa TACO + Open Food Facts + USDA",
        "Recálculo automático de metas a cada mudança de peso",
        "Histórico e gráficos sem limite",
        "Lembretes de treino, água e refeições",
      ],
    },
    {
      id: "performance",
      name: "Performance",
      tagline: "Para quem treina com acompanhamento",
      price: { monthly: 59.9, annual: 39.9 },
      badge: null,
      features: [
        "Tudo do Pro",
        "Periodização automática de cargas",
        "Relatório mensal de evolução",
        "Exportação de dados para o seu treinador",
        "Suporte prioritário",
      ],
    },
  ],
}

export const FAQ = [
  {
    question: "Posso cancelar quando quiser?",
    answer:
      "Sim. Você mantém o acesso até o fim do período já pago e seus dados continuam salvos.",
  },
  {
    question: "O que acontece com meus planos de treino?",
    answer:
      "No Gratuito você mantém um plano ativo. Os outros ficam arquivados, não são apagados.",
  },
  {
    question: "As metas mudam de plano para plano?",
    answer:
      "Não. O cálculo de calorias, macros e água é o mesmo para todos — o Pro só recalcula automaticamente.",
  },
]

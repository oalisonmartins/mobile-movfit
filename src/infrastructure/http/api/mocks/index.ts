// Mocks tipados para funcionalidades sem endpoint no backend — TODO.
// Ver docs/API_MAP.md. Substituir pelas chamadas reais quando existirem.
import type { Subscription } from "@/shared/contracts/subscription"

export function mockDelay<T>(value: T, ms = 400) {
  return new Promise<T>(resolve => {
    return setTimeout(() => {
      resolve(value)
    }, ms)
  })
}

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
      badge: "Mais escolhido",
      features: [
        "Planos de treino gerados e ilimitados",
        "Metas recalculadas a cada mudança de peso",
        "Histórico e gráficos sem limite",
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
        "Exportação para o seu treinador",
      ],
    },
  ],
}

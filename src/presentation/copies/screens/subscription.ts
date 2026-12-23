const SUBSCRIPTION_COPY = {
  title: "Assinatura",
  back: "Voltar",
  headline: "Treine e coma sem digitar metas",
  describeCurrent: (plan: string) => {
    return `Você está no ${plan}. Cancele quando quiser.`
  },
  billingLabel: "Cobrança",
  billing: [
    { value: "monthly", label: "Mensal" },
    { value: "annual", label: "Anual · até 33% off" },
  ],
  perMonth: "/mês",
  describeAnnualCharge: (total: string) => {
    return `${total} cobrados por ano`
  },
  monthlyCharge: "Cobrado todo mês",
  describeSubscribe: (plan: string) => {
    return `Assinar ${plan}`
  },
  current: "Plano atual",
  footer:
    "Perguntas sobre cobrança e cancelamento ficam em Configurações › Ajuda.",
  soon: "Pagamentos chegam em breve ao Movfit.",
} as const

export { SUBSCRIPTION_COPY }

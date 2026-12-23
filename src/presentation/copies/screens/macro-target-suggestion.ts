const MACRO_TARGET_SUGGESTION_COPY = {
  rowTitle: "Ajuste sugerido na sua meta",
  rowDescription: "Pela sua evolução das últimas semanas",
  title: "Ajuste sugerido na sua meta",
  spendingMore: "Seu corpo está gastando mais do que o previsto.",
  spendingLess: "Seu corpo está gastando menos do que o previsto.",
  current: "Atual",
  suggested: "Nova meta",
  caloriesUnit: "kcal",
  describeComparison: (current: string, suggested: string) => {
    return `De ${current} para ${suggested} kcal por dia`
  },
  observedPace: "Seu ritmo real",
  expectedPace: "Ritmo esperado",
  basedOn: "Com base em",
  describeIntakeBase: (weighIns: number, loggedDays: number) => {
    return `${weighIns} pesagens e ${loggedDays} dias de alimentação`
  },
  describeWeightBase: (weighIns: number, days: number) => {
    return `${weighIns} pesagens em ${days} dias`
  },
  note: "Ao aceitar, as porções das suas dietas se ajustam sozinhas. Os alimentos continuam os mesmos.",
  accept: "Usar nova meta",
  keep: "Manter a atual",
  accepted: "Meta atualizada. Suas dietas já foram ajustadas.",
  kept: "Tudo certo, sua meta continua a mesma.",
  unavailable: "Essa sugestão não está mais disponível.",
} as const

export { MACRO_TARGET_SUGGESTION_COPY }

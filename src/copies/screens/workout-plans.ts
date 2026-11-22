const WORKOUT_PLANS_COPY = {
  title: "Meus planos",
  newPlan: "Criar novo plano",
  current: "Em uso",
  activeLabel: "Em uso",
  describePrevious: (count: number) => `Anteriores · ${count}`,
  defaultPlanName: "Plano sem nome",
  describeCurrentMeta: (trainingDays: number, goal: string, since: string) =>
    `${trainingDays} ${trainingDays === 1 ? "treino" : "treinos"} por semana · ${goal.toLowerCase()} · desde ${since}`,
  describePreviousMeta: (trainingDays: number, date: string) =>
    `${trainingDays} por semana · ${date}`,
  empty: {
    title: "Nenhum plano ainda",
    description:
      "Os planos que você montar ficam guardados aqui para consultar ou voltar a usar.",
    action: "Montar meu plano",
  },
} as const

export { WORKOUT_PLANS_COPY }

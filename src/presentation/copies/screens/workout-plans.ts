const WORKOUT_PLANS_COPY = {
  title: "Meus planos",
  newPlan: "Criar novo plano",
  current: "Em uso",
  activeLabel: "Em uso",
  describePrevious: (count: number) => {
    return `Anteriores · ${count}`
  },
  defaultPlanName: "Plano sem nome",
  describeCurrentMeta: (workoutDays: number, goal: string, since: string) => {
    return `${workoutDays} ${workoutDays === 1 ? "treino" : "treinos"} por semana · ${goal.toLowerCase()} · desde ${since}`
  },
  describePreviousMeta: (workoutDays: number, date: string) => {
    return `${workoutDays} por semana · ${date}`
  },
  empty: {
    title: "Nenhum plano ainda",
    description:
      "Os planos que você montar ficam guardados aqui para consultar ou voltar a usar.",
    action: "Montar meu plano",
  },
} as const

export { WORKOUT_PLANS_COPY }

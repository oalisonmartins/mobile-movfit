const PROFILE_COPY = {
  title: "Perfil",
  back: "Voltar",
  describeSummary: (goal: string, plan: string) => {
    return `${goal} · plano ${plan}`
  },
  stats: {
    label: "Seus números",
    streak: (count: number) => {
      return count === 1 ? "dia de sequência" : "dias de sequência"
    },
    workouts: (count: number) => {
      return count === 1 ? "treino feito" : "treinos feitos"
    },
    dietDays: (count: number) => {
      return count === 1 ? "dia com dieta" : "dias com dieta"
    },
  },
  pro: {
    title: "Conheça o Pro",
    description: "Metas recalculadas sozinhas e histórico sem limite",
  },
  rows: {
    preferences: "Metas e preferências",
    subscription: "Assinatura",
    settings: "Configurações",
    changePassword: "Alterar senha",
  },
  describeCalories: (calories: string) => {
    return `${calories} kcal`
  },
} as const

export { PROFILE_COPY }

const WEEKLY_SUMMARY_COPY = {
  title: "Sua semana",
  share: "Compartilhar semana",
  previousWeek: "Semana anterior",
  nextWeek: "Próxima semana",
  describeRange: (start: string, end: string) => `${start} a ${end}`,
  areas: {
    workout: "Treino",
    diet: "Dieta",
    hydration: "Água",
    weight: "Peso",
  },
  describeCount: (done: number, total: number) => `${done} de ${total}`,
  workoutsDone: "treinos feitos",
  dietDays: "dias na meta de calorias",
  describeHydrationAverage: (target: string) =>
    `média por dia · meta ${target}`,
  describeWeightDelta: (delta: string) => `${delta} desde a semana passada`,
  noWeightDelta: "sem registro na semana passada",
  noWeight: "Sem pesagem",
  noWeightDescription: "registre para acompanhar",
  legend: "Barras: segunda a domingo. Cheia = meta do dia batida.",
  headlines: {
    allOnTrack: "Semana redonda.",
    noneOnTrack: "Semana para retomar o ritmo.",
    describeMixed: (onTrack: string, behind: string) =>
      `${onTrack} em dia, ${behind.toLowerCase()} atrás.`,
  },
  describeWorkoutSentence: (done: number, total: number) =>
    `Você fez ${done} de ${total} ${total === 1 ? "treino" : "treinos"}.`,
  describeDietSentence: (days: number) =>
    `Dieta na meta em ${days === 1 ? "1 dia" : `${days} dias`}.`,
  todayLink: {
    title: "Sua semana até aqui",
    describe: (done: number, total: number, dietDays: number) =>
      `${done} de ${total} treinos · dieta na meta em ${dietDays === 1 ? "1 dia" : `${dietDays} dias`}`,
  },
  describeShare: (headline: string, details: string) =>
    `${headline} ${details} #Movfit`,
} as const

export { WEEKLY_SUMMARY_COPY }

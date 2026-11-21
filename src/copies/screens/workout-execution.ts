const WORKOUT_EXECUTION_COPY = {
  title: "Treino",
  notFound: "Treino não encontrado",
  notFoundDescription: "Esse dia não tem exercícios no plano ativo.",
  needOneSet: "Conclua ao menos uma série para salvar o treino",
  header: {
    leave: "Sair do treino",
    exercises: "Exercícios do treino",
    describeElapsed: (minutes: number, seconds: number) =>
      `Tempo de treino ${minutes} ${minutes === 1 ? "minuto" : "minutos"} e ${seconds} ${seconds === 1 ? "segundo" : "segundos"}`,
    describeProgress: (done: number, total: number) =>
      `${done} de ${total} exercícios concluídos`,
  },
  exercise: {
    describePosition: (
      exercise: number,
      exercises: number,
      doneSets: number,
      sets: number,
    ) =>
      `Exercício ${exercise} de ${exercises} · ${doneSets} de ${sets} ${sets === 1 ? "série" : "séries"}`,
    guide: "Orientações de execução",
  },
  target: {
    title: "Meta de hoje",
    describeLabel: (headline: string, difference: string | null) =>
      `Meta de hoje: ${headline}${difference ? `, ${difference}` : ""}`,
    describeDifference: (value: number, unit: string) =>
      `${value > 0 ? "mais" : "menos"} ${Math.abs(value)} ${unit}`,
    collapseHint: "Toque para recolher",
    expandHint: "Toque para ver o motivo e as últimas sessões",
    firstTime: "Primeira vez neste exercício.",
  },
} as const

export { WORKOUT_EXECUTION_COPY }

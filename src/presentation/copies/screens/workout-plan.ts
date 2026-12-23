const WORKOUT_PLAN_COPY = {
  back: "Voltar",
  edit: "Editar plano",
  noPlanTitle: "Você ainda não tem um plano de treino",
  noPlanDescription:
    "Crie o seu primeiro plano para ver a semana e acompanhar o seu progresso.",
  create: "Criar plano de treino",
  notFound: "Plano de treino não encontrado",
  defaultName: "Plano sem nome",
  describeMeta: (
    workoutDays: number,
    goal: string,
    createdAt: string | null,
  ) => {
    return [
      `${workoutDays} ${workoutDays === 1 ? "treino" : "treinos"} por semana`,
      goal.toLowerCase(),
      createdAt ? `criado em ${createdAt}` : null,
    ]
      .filter(part => {
        return part !== null
      })
      .join(" · ")
  },
  thisWeek: "Esta semana",
  previewWeek: "Como fica a semana",
  describeDone: (done: number, total: number) => {
    return `${done} de ${total} feitos`
  },
  describeWorkouts: (total: number) => {
    return `${total} ${total === 1 ? "treino" : "treinos"}`
  },
  rest: "Descanso",
  doneToday: "Feito hoje",
  done: "Feito",
  missed: "Não feito",
  describeDayLabel: (
    day: string,
    letter: string | null,
    name: string,
    status: string | null,
  ) => {
    return [
      day,
      letter ? `treino ${letter}, ${name}` : "descanso",
      status?.toLowerCase(),
    ]
      .filter(Boolean)
      .join(", ")
  },
  musclesTitle: "Séries por músculo na semana",
  describeMusclesSummary: (inRange: number, total: number, below: number) => {
    return [
      `${inRange} de ${total} músculos estão na faixa ideal.`,
      below > 0
        ? `${below} ${below === 1 ? "fica" : "ficam"} abaixo de 10 séries.`
        : null,
    ]
      .filter(Boolean)
      .join(" ")
  },
  describeRangeLabel: (minimum: number, maximum: number) => {
    return `faixa ideal ${minimum} a ${maximum}`
  },
  describeSources: (sources: string) => {
    return `Vem de: ${sources}`
  },
  describeSource: (letter: string, sets: number) => {
    return `treino ${letter} ${sets}`
  },
  noSources: "Nenhum treino trabalha este músculo",
  musclesHint: "Toque num músculo para ver de quais treinos vêm as séries.",
  noWorkoutDays: "Este plano não tem dias de treino",
  use: "Usar este plano",
  useHint: "O plano atual vai para Anteriores, sem perder o histórico.",
  activated: "Plano em uso",
} as const

export { WORKOUT_PLAN_COPY }

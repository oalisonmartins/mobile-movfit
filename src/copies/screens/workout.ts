const WORKOUT_COPY = {
  loading: "Carregando seu treino",
  edit: "Editar plano",
  more: "Mais opções do plano",
  describeEyebrow: (planName: string) => `Treino · ${planName}`,
  defaultPlanName: "Meu plano",
  eyebrow: "Treino",
  describeWeekProgress: (completed: number, total: number) =>
    `${completed} de ${total} ${total === 1 ? "treino" : "treinos"}`,
  weekLabel: "Semana",
  trailStatus: {
    done: "feito",
    missed: "não feito",
  },
  describeTrailDay: (dayLabel: string, plan: string, status: string | null) =>
    status ? `${dayLabel}: ${plan}, ${status}` : `${dayLabel}: ${plan}`,
  describeTrainingPlan: (letter: string, name: string) =>
    `treino ${letter}, ${name}`,
  rest: "descanso",
  todaySuffix: ", hoje",
  today: "Hoje",
  hero: {
    describeOverline: (dayLabel: string, letter: string) =>
      `${dayLabel} · Treino ${letter}`,
    describeDoneOverline: (dayLabel: string, letter: string) =>
      `Feito ${dayLabel.toLowerCase()} · Treino ${letter}`,
    inProgress: "Treino em andamento",
    describeFocus: (muscles: string) => `Foco em ${muscles}`,
    describeNext: (label: string) => `Próximo treino: ${label}`,
    restTitle: "Dia de descanso",
    restDescription: "Seu corpo também treina quando recupera.",
    describeExercises: (count: number) =>
      count === 1 ? "exercício" : "exercícios",
    duration: "duração",
    describeSets: (count: number) => (count === 1 ? "série" : "séries"),
    start: "Começar treino",
    startOther: "Iniciar este treino",
    resume: "Continuar treino",
    summary: "Ver resumo",
    share: "Compartilhar treino",
    describeDetails: (letter: string) => `Ver treino ${letter}`,
  },
  next: {
    describeLabel: (when: string) => `Próximo · ${when}`,
    describeAccessibility: (letter: string, name: string, when: string) =>
      `Próximo treino ${letter}, ${name}, ${when}`,
  },
  menu: {
    label: "Opções do plano",
    describeDescription: (trainingDays: number, goal: string) =>
      `${trainingDays} ${trainingDays === 1 ? "treino" : "treinos"} por semana · ${goal.toLowerCase()}`,
    plan: "Ver o plano da semana",
    history: "Histórico de treinos",
    plans: "Meus planos",
    preferences: "Preferências de treino",
  },
  empty: {
    title: "Você ainda não tem um plano",
    description:
      "Escolha os dias e os exercícios da sua semana. Depois é só ajustar quando quiser.",
    scratch: "Montar meu plano",
    plans: "Ver meus planos",
  },
} as const

export { WORKOUT_COPY }

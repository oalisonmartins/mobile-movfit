const WORKOUT_COPY = {
  loading: "Carregando seu treino",
  edit: "Editar plano",
  more: "Mais opções do plano",
  describeEyebrow: (planName: string) => {
    return `Treino · ${planName}`
  },
  defaultPlanName: "Meu plano",
  eyebrow: "Treino",
  describeWeekProgress: (completed: number, total: number) => {
    return `${completed} de ${total} ${total === 1 ? "treino" : "treinos"}`
  },
  weekLabel: "Semana",
  trailStatus: {
    done: "feito",
    missed: "não feito",
  },
  describeTrailDay: (dayLabel: string, plan: string, status: string | null) => {
    return status ? `${dayLabel}: ${plan}, ${status}` : `${dayLabel}: ${plan}`
  },
  describeWorkoutPlan: (letter: string, name: string) => {
    return `treino ${letter}, ${name}`
  },
  rest: "descanso",
  todaySuffix: ", hoje",
  today: "Hoje",
  hero: {
    describeOverline: (dayLabel: string, letter: string) => {
      return `${dayLabel} · Treino ${letter}`
    },
    describeDoneOverline: (dayLabel: string, letter: string) => {
      return `Feito ${dayLabel.toLowerCase()} · Treino ${letter}`
    },
    inProgress: "Treino em andamento",
    describeFocus: (muscles: string) => {
      return `Foco em ${muscles}`
    },
    describeNext: (label: string) => {
      return `Próximo treino: ${label}`
    },
    restTitle: "Dia de descanso",
    restDescription: "Seu corpo também treina quando recupera.",
    describeExercises: (count: number) => {
      return count === 1 ? "exercício" : "exercícios"
    },
    duration: "duração",
    describeSets: (count: number) => {
      return count === 1 ? "série" : "séries"
    },
    start: "Começar treino",
    startOther: "Iniciar este treino",
    resume: "Continuar treino",
    summary: "Ver resumo",
    share: "Compartilhar treino",
    describeDetails: (letter: string) => {
      return `Ver treino ${letter}`
    },
  },
  next: {
    describeLabel: (when: string) => {
      return `Próximo · ${when}`
    },
    describeAccessibility: (letter: string, name: string, when: string) => {
      return `Próximo treino ${letter}, ${name}, ${when}`
    },
  },
  menu: {
    label: "Opções do plano",
    describeDescription: (workoutDays: number, goal: string) => {
      return `${workoutDays} ${workoutDays === 1 ? "treino" : "treinos"} por semana · ${goal.toLowerCase()}`
    },
    plan: "Ver o plano da semana",
    history: "Histórico de treinos",
    plans: "Meus planos",
    preferences: "Preferências de treino",
  },
  empty: {
    title: "Você ainda não tem um plano",
    description:
      "A gente monta um plano para o seu nível, rotina e objetivo. Depois é só ajustar quando quiser.",
    scratch: "Gerar meu plano",
    plans: "Ver meus planos",
  },
} as const

export { WORKOUT_COPY }

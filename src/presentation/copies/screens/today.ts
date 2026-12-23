const TODAY_COPY = {
  loading: "Carregando o seu dia",
  goals: {
    eat: "Comer",
    drink: "Beber",
    train: "Treinar",
    describeTarget: (target: string) => {
      return `de ${target}`
    },
    workoutDone: "Feito",
    workoutPending: "Hoje",
    restDay: "Descanso",
    noPlan: "Sem plano",
    restDayDescription: "Dia de recuperar",
    noPlanDescription: "Crie seu plano",
  },
  now: "Agora",
  later: "Ainda hoje",
  nextAction: {
    describeMeal: (name: string, time: string) => {
      return `${name}, às ${time}`
    },
    describeMealDetails: (foodsCount: number, calories: string) => {
      return `${foodsCount === 1 ? "1 alimento" : `${foodsCount} alimentos`} do plano · ${calories} kcal`
    },
    logMeal: (name: string) => {
      return `Registrar ${name.toLowerCase()} do plano`
    },
    describeWorkout: (letter: string, name: string) => {
      return `Treino ${letter} · ${name}`
    },
    workoutDetails: "É dia de treino. Bora?",
    startWorkout: "Ver treino de hoje",
    hydrationTitle: "Hora de beber água",
    describeHydrationDetails: (remaining: string) => {
      return `Faltam ${remaining} para a meta`
    },
    addHydration: (amount: string) => {
      return `Beber ${amount}`
    },
    doneTitle: "Tudo em dia",
    doneDetails: "Metas de hoje cumpridas. Aproveite o descanso.",
  },
  agenda: {
    hydration: "Água",
    describeHydrationRemaining: (remaining: string) => {
      return `Faltam ${remaining} para a meta`
    },
    hydrationDone: "Meta de hoje batida",
    describeWorkout: (letter: string) => {
      return `Treino ${letter}`
    },
    describeWorkoutDone: (time: string) => {
      return `Concluído às ${time}`
    },
    workoutPending: "Ainda não feito",
    startWorkout: "Começar",
    weight: "Pesagem",
    weightOff: "Lembrete desligado",
    today: "Hoje",
    tomorrow: "Amanhã",
  },
  firstDay: {
    welcome: (name: string) => {
      return `Bem-vindo, ${name}`
    },
    eyebrow: "Seu primeiro dia",
    title: "Três passos para começar",
    description: "Esta lista some quando você terminar.",
    diet: "Crie sua primeira dieta",
    dietDescription: "Monte as refeições do seu dia",
    hydration: "Beber o primeiro copo",
    hydrationDescription: "Registre na tela de hidratação",
    workout: "Crie seu primeiro plano de treino",
    workoutDescription: "Escolha os dias e os exercícios da semana",
    weekSummaryHint: "O resumo da semana aparece aqui a partir de segunda.",
    done: "feito",
    pending: "pendente",
  },
  mealLogged: (name: string) => {
    return `${name} registrado como planejado`
  },
  hydrationAdded: (amount: string) => {
    return `${amount} registrados`
  },
  notificationsLabel: (count: number) => {
    return count === 0
      ? "Notificações"
      : `Notificações, ${count === 1 ? "1 nova" : `${count} novas`}`
  },
} as const

export { TODAY_COPY }

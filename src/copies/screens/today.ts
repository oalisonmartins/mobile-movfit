const TODAY_COPY = {
  loading: "Carregando o seu dia",
  goals: {
    eat: "Comer",
    drink: "Beber",
    train: "Treinar",
    describeTarget: (target: string) => `de ${target}`,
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
    describeMeal: (name: string, time: string) => `${name}, às ${time}`,
    describeMealDetails: (foodsCount: number, calories: string) =>
      `${foodsCount === 1 ? "1 alimento" : `${foodsCount} alimentos`} do plano · ${calories} kcal`,
    logMeal: (name: string) => `Registrar ${name.toLowerCase()} do plano`,
    describeWorkout: (letter: string, name: string) =>
      `Treino ${letter} · ${name}`,
    workoutDetails: "É dia de treino. Bora?",
    startWorkout: "Ver treino de hoje",
    waterTitle: "Hora de beber água",
    describeWaterDetails: (remaining: string) =>
      `Faltam ${remaining} para a meta`,
    addWater: (amount: string) => `Beber ${amount}`,
    doneTitle: "Tudo em dia",
    doneDetails: "Metas de hoje cumpridas. Aproveite o descanso.",
  },
  agenda: {
    water: "Água",
    describeWaterRemaining: (remaining: string) =>
      `Faltam ${remaining} para a meta`,
    waterDone: "Meta de hoje batida",
    describeWorkout: (letter: string) => `Treino ${letter}`,
    describeWorkoutDone: (time: string) => `Concluído às ${time}`,
    workoutPending: "Ainda não feito",
    startWorkout: "Começar",
    weight: "Pesagem",
    weightOff: "Lembrete desligado",
    today: "Hoje",
    tomorrow: "Amanhã",
  },
  firstDay: {
    welcome: (name: string) => `Bem-vindo, ${name}`,
    eyebrow: "Seu primeiro dia",
    title: "Três toques para começar",
    description: "Esta lista some quando você terminar.",
    breakfast: "Registrar o café da manhã",
    breakfastDescription: "Leva uns 10 segundos",
    water: "Beber o primeiro copo",
    describeWater: (amount: string) => `Toque no copo para somar ${amount}`,
    describeWorkout: (weekDay: string) => `Ver o treino de ${weekDay}`,
    workoutFallback: "Ver seu treino",
    describeWorkoutDetails: (letter: string, name: string) =>
      `Treino ${letter} · ${name}`,
    workoutFallbackDescription: "Conheça o plano da semana",
    weekSummaryHint: "O resumo da semana aparece aqui a partir de segunda.",
    done: "feito",
    pending: "pendente",
  },
  mealLogged: (name: string) => `${name} registrado como planejado`,
  waterAdded: (amount: string) => `${amount} registrados`,
  notificationsLabel: (count: number) =>
    count === 0
      ? "Notificações"
      : `Notificações, ${count === 1 ? "1 nova" : `${count} novas`}`,
} as const

export { TODAY_COPY }

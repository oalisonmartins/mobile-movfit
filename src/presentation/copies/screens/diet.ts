const DIET_COPY = {
  loading: "Carregando sua dieta",
  defaultDietName: "Minha dieta",
  edit: "Editar dieta",
  more: "Mais opções da dieta",
  newRecipe: "Nova receita",
  tabs: {
    label: "Dieta",
    today: "Hoje",
    recipes: "Receitas",
  },
  describeDietLabel: (dietName: string) => {
    return `Dieta · ${dietName}`
  },
  describeDayType: (isWorkoutDay: boolean, delta: string) => {
    return isWorkoutDay
      ? `Dia de treino · +${delta} kcal em carboidrato`
      : `Dia de descanso · −${delta} kcal em carboidrato`
  },
  openTarget: "Ver como sua meta é calculada",
  remaining: "kcal restantes",
  over: "kcal acima",
  describeConsumed: (consumed: string, target: string) => {
    return `${consumed} consumidas de ${target} kcal`
  },
  describeBudget: (remaining: string, label: string, consumed: string) => {
    return `${remaining} ${label}. ${consumed}`
  },
  macros: {
    proteins: "Proteína",
    carbohydrates: "Carbo",
    fats: "Gordura",
  },
  describeMacro: (name: string, consumed: string, target: string) => {
    return `${name}: ${consumed} de ${target}`
  },
  logFood: "Registrar alimento",
  scan: "Escanear código de barras",
  daysLabel: "Dia",
  describeDay: (label: string, isLogged: boolean) => {
    return isLogged ? `${label}, com registros` : label
  },
  todayPrefix: "Hoje",
  mealStatus: {
    describeLogged: (count: number) => {
      return `Registrado · ${count} ${count === 1 ? "alimento" : "alimentos"}`
    },
    describeNext: (calories: string) => {
      return `Próxima · ${calories} kcal no plano`
    },
    describeCurrent: (calories: string) => {
      return `Agora · ${calories} kcal no plano`
    },
    describeMissed: (calories: string) => {
      return `Não registrado · ${calories} kcal no plano`
    },
    describePlanned: (calories: string) => {
      return `${calories} kcal no plano`
    },
    noPlan: "Sem alimentos no plano",
  },
  describeMealLabel: (name: string, time: string, status: string) => {
    return `${name}, ${time}. ${status}`
  },
  logFromPlan: "Registrar do plano",
  addFood: "Adicionar alimento",
  describeAddFoodTo: (mealName: string) => {
    return `Adicionar alimento em ${mealName}`
  },
  describeReorderFood: (foodName: string) => {
    return `Reordenar ${foodName}`
  },
  describeEntryDetail: (
    amount: string,
    proteins: string,
    carbs: string,
    fats: string,
  ) => {
    return `${amount} · P ${proteins} · C ${carbs} · G ${fats}`
  },
  describeLoggedFood: (foodName: string) => {
    return `${foodName} registrado`
  },
  describeLoggedMeal: (mealName: string) => {
    return `${mealName} registrado como planejado`
  },
  describeAddedFood: (foodName: string) => {
    return `${foodName} adicionado`
  },
  describeLoggingOn: (date: string) => {
    return `Registrando em ${date}`
  },
  logError: "Não foi possível registrar",
  empty: {
    label: "Dieta",
    title: "Nenhuma dieta ainda",
    describe: (calories: string) => {
      return `Monte suas refeições uma vez e registre cada uma com um toque. Sua meta é ${calories} kcal por dia.`
    },
    describeWithoutGoal:
      "Monte suas refeições uma vez e registre cada uma com um toque.",
    createDiet: "Montar uma dieta",
    openHistory: "Ver minhas dietas",
  },
  menu: {
    label: "Opções da dieta",
    edit: "Editar dieta",
    history: "Minhas dietas",
    preferences: "Metas e preferências",
    deactivate: "Desativar dieta",
    describe: (calories: string, mealsCount: number, since: string) => {
      return `${calories} kcal · ${mealsCount} ${mealsCount === 1 ? "refeição" : "refeições"} · desde ${since}`
    },
  },
  deactivate: {
    title: "Desativar a dieta atual?",
    description:
      "Você deixa de acompanhar as refeições desta dieta. Suas metas continuam calculadas e você pode montar outra quando quiser.",
    confirm: "Desativar",
    success: "Dieta desativada",
  },
} as const

export { DIET_COPY }

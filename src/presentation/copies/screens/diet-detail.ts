const DIET_DETAIL_COPY = {
  back: "Voltar",
  defaultDietName: "Dieta sem nome",
  describeMealsCount: (count: number) => {
    return `${count} ${count === 1 ? "refeição" : "refeições"}`
  },
  describeCreatedAt: (date: string) => {
    return `Criada em ${date}`
  },
  inUse: "Em uso",
  caloriesPerDay: "kcal por dia",
  macros: {
    proteins: "Proteína",
    carbohydrates: "Carbo",
    fats: "Gordura",
  },
  gap: {
    describeBelow: (target: string, difference: string) => {
      return `Sua meta hoje é ${target} kcal: esta dieta fica ${difference} kcal abaixo.`
    },
    describeAbove: (target: string, difference: string) => {
      return `Sua meta hoje é ${target} kcal: esta dieta fica ${difference} kcal acima.`
    },
    describeWithin: (target: string) => {
      return `Perto da sua meta de hoje, ${target} kcal.`
    },
  },
  meals: "Refeições",
  describeMealMeta: (time: string, foodsCount: number) => {
    return `${time} · ${foodsCount} ${foodsCount === 1 ? "alimento" : "alimentos"}`
  },
  describeMealLabel: (name: string, meta: string, calories: string) => {
    return `${name}, ${meta}, ${calories} kcal`
  },
  describeFoodMeta: (amount: string, calories: string) => {
    return `${amount} · ${calories} kcal`
  },
  use: "Usar esta dieta",
  useHint: "A dieta atual vai para Anteriores, sem perder o histórico.",
  edit: "Editar dieta",
  activated: "Dieta em uso",
  remove: "Excluir dieta",
  removeConfirm: {
    title: "Excluir esta dieta?",
    description:
      "As refeições planejadas dela são apagadas. Os registros que você já fez continuam no histórico.",
    confirm: "Excluir",
    removed: "Dieta excluída",
    error: "Não foi possível excluir a dieta",
  },
  confirm: {
    describeTitle: (isBelow: boolean) => {
      return isBelow
        ? "Usar uma dieta abaixo da sua meta?"
        : "Usar uma dieta acima da sua meta?"
    },
    describeDescription: (name: string, calories: string, target: string) => {
      return `${name} tem ${calories} kcal. Sua meta atual é ${target} kcal.`
    },
    describeDescriptionWithGoal: (
      name: string,
      calories: string,
      target: string,
      goal: string,
    ) => {
      return `${name} tem ${calories} kcal. Sua meta atual é ${target} kcal, calculada para ${goal.toLowerCase()}.`
    },
    thisDiet: "Esta dieta",
    yourGoal: "Sua meta",
    useAnyway: "Usar mesmo assim",
    adjust: "Ajustar antes de usar",
    cancel: "Cancelar",
  },
} as const

export { DIET_DETAIL_COPY }

const DIET_HISTORY_COPY = {
  title: "Minhas dietas",
  newDiet: "Nova dieta",
  current: "Em uso",
  activeLabel: "Em uso",
  describePrevious: (count: number) => {
    return `Anteriores · ${count}`
  },
  defaultDietName: "Dieta sem nome",
  describeCalories: (calories: string) => {
    return `${calories} kcal`
  },
  describeMealsCount: (count: number) => {
    return `${count} ${count === 1 ? "refeição" : "refeições"}`
  },
  describeCurrentMeta: (
    meals: string,
    proteins: string,
    carbs: string,
    fats: string,
  ) => {
    return `${meals} · P ${proteins} g · C ${carbs} g · G ${fats} g`
  },
  describePreviousMeta: (meals: string, date: string) => {
    return `${meals} · ${date}`
  },
  empty: {
    title: "Nenhuma dieta ainda",
    description:
      "As dietas que você montar ficam guardadas aqui para consultar ou voltar a usar.",
    action: "Montar uma dieta",
  },
} as const

export { DIET_HISTORY_COPY }

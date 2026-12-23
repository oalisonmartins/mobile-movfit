const ADD_FOOD_COPY = {
  title: "Adicionar alimento",
  close: "Fechar",
  mealSelector: "Refeição",
  searchPlaceholder: "Arroz, frango, banana…",
  searchLabel: "Buscar alimento",
  scan: "Escanear código de barras",
  describePlanTitle: (mealName: string) => {
    return `Do seu plano para o ${mealName.toLowerCase()}`
  },
  logAll: "Registrar todos",
  describeLogPlanned: (foodName: string) => {
    return `Registrar ${foodName}`
  },
  recents: "Recentes",
  suggestions: "Sugestões",
  describeResults: (term: string) => {
    return `Resultados para “${term}”`
  },
  describeQuickAdd: (foodName: string) => {
    return `Adicionar ${foodName}`
  },
  describeFoodMeta: (
    amount: string,
    proteins: string,
    carbs: string,
    fats: string,
  ) => {
    return `${amount} · P ${proteins} · C ${carbs} · G ${fats}`
  },
  describePlannedMeta: (amount: string, calories: string) => {
    return `${amount} · ${calories} kcal`
  },
  noResults: "Nenhum alimento encontrado",
  noResultsHint: "Tente um termo mais curto ou o nome sem a marca.",
  describeAdded: (foodName: string) => {
    return `${foodName} adicionado`
  },
  describeLoggedFood: (foodName: string) => {
    return `${foodName} registrado`
  },
  describeLoggedMeal: (mealName: string) => {
    return `${mealName} registrado como planejado`
  },
  logError: "Não foi possível registrar",
} as const

const PRODUCT_SHEET_COPY = {
  portion: "Porção",
  decrease: "Diminuir porção",
  increase: "Aumentar porção",
  calories: "kcal",
  proteins: "Proteína",
  carbs: "Carbo",
  fats: "Gordura",
  describeAddTo: (mealName: string) => {
    return `Adicionar ao ${mealName.toLowerCase()}`
  },
  add: "Adicionar",
} as const

export { ADD_FOOD_COPY, PRODUCT_SHEET_COPY }

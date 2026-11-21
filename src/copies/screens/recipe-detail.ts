const RECIPE_DETAIL_COPY = {
  back: "Voltar",
  edit: "Editar receita",
  more: "Mais opções da receita",
  describeAlsoInDiet: (mealNames: string) =>
    `também no ${mealNames.toLowerCase()} da sua dieta`,
  inDiet: "Na sua dieta",
  facts: {
    calories: "kcal",
    proteins: "Proteína",
    carbs: "Carbo",
    fats: "Gordura",
  },
  describeIngredients: (count: number, portion: string) =>
    `${count} ${count === 1 ? "ingrediente" : "ingredientes"} · valores de ${portion} ${portion === "1" ? "porção" : "porções"}`,
  portions: "Porções",
  describePortionLabel: (portion: string) => `${portion} porção`,
  describeLogTo: (mealName: string, calories: string) =>
    `Registrar no ${mealName.toLowerCase()} · ${calories} kcal`,
  describeLog: (calories: string) => `Registrar · ${calories} kcal`,
  describeLogged: (recipeName: string) => `${recipeName} registrada`,
  logError: "Não foi possível registrar",
  menu: {
    title: "Receita",
    archive: "Arquivar receita",
    archiveHint: "Some da lista, mas continua nas dietas",
    remove: "Apagar receita",
    archived: "Receita arquivada",
  },
  removeConfirm: {
    title: "Apagar esta receita?",
    description: "Ela sai das suas receitas e não pode ser recuperada.",
    confirm: "Apagar",
    removed: "Receita apagada",
  },
} as const

export { RECIPE_DETAIL_COPY }

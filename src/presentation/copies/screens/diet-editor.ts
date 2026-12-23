const DIET_EDITOR_COPY = {
  newTitle: "Nova dieta",
  editTitle: "Editar dieta",
  cancelNew: "Cancelar",
  cancelEdit: "Cancelar edição",
  nameLabel: "Nome da dieta",
  namePlaceholder: "Ex.: Cutting de verão",
  plannedVersusGoal: "Planejado × meta diária",
  describeTarget: (target: string) => {
    return ` / ${target} kcal`
  },
  describeRemaining: (remaining: string) => {
    return `Faltam ${remaining} kcal para fechar o dia.`
  },
  describeExceeded: (exceeded: string) => {
    return `${exceeded} kcal acima da meta do dia.`
  },
  onTarget: "Na meta",
  noTarget: "Sem meta calculada ainda.",
  meals: "Refeições",
  addMeal: "Adicionar refeição",
  addFood: "Alimento",
  addRecipe: "Receita",
  describeAddFood: (mealName: string) => {
    return `Adicionar alimento ao ${mealName}`
  },
  describeAddRecipe: (mealName: string) => {
    return `Adicionar receita ao ${mealName}`
  },
  describeMealSettings: (mealName: string) => {
    return `Ajustar ${mealName}`
  },
  describeToggleMeal: (mealName: string, isExpanded: boolean) => {
    return isExpanded
      ? `Recolher ${mealName}`
      : `Mostrar alimentos de ${mealName}`
  },
  describeMealMeta: (time: string, itemsCount: number) => {
    return `${time} · ${itemsCount} ${itemsCount === 1 ? "item" : "itens"}`
  },
  describeKcal: (calories: string) => {
    return `${calories} kcal`
  },
  describeFoodAmount: (amount: string) => {
    return amount
  },
  describeReorderFood: (name: string) => {
    return `Reordenar ${name}`
  },
  describeRemoveFood: (foodName: string) => {
    return `Remover ${foodName}`
  },
  describeRemovedFood: (foodName: string) => {
    return `${foodName} removido`
  },
  undo: "Desfazer",
  calculating: "Calculando a quantidade…",
  automaticAmount: "Quantidade calculada pelo app",
  lockAmount: (foodName: string) => {
    return `Fixar a quantidade de ${foodName}`
  },
  unlockAmount: (foodName: string) => {
    return `Deixar o app calcular a quantidade de ${foodName}`
  },
  fixedAmount: "fixada por você",
  automaticHint:
    "O app calcula as quantidades com ✦ para fechar a meta. Quer manter uma quantidade sua? Toque no cadeado para fixar.",
  describeRemainingWithMacros: (remaining: string, macros: string) => {
    return `Faltam ${remaining} kcal para fechar o dia: ${macros}.`
  },
  describeGramsOf: (grams: string, macro: string) => {
    return `${grams} g de ${macro}`
  },
  dayMacroNames: {
    proteinsInGrams: "proteína",
    carbohydratesInGrams: "carbo",
    fatsInGrams: "gordura",
  },
  mealStatus: {
    onTarget: "Na meta",
    describeMissingCalories: (calories: string) => {
      return `faltam ${calories} kcal`
    },
    describeExceededCalories: (calories: string) => {
      return `passou ${calories} kcal`
    },
    missingMacro: {
      proteinsInGrams: "falta proteína",
      carbohydratesInGrams: "falta carboidrato",
      fatsInGrams: "falta gordura",
    },
    exceededMacro: {
      proteinsInGrams: "proteína acima da meta",
      carbohydratesInGrams: "carboidrato acima da meta",
      fatsInGrams: "gordura acima da meta",
    },
    missingSource: {
      MISSING_PROTEIN_SOURCE: "falta uma fonte de proteína",
      MISSING_CARBOHYDRATE_SOURCE: "falta uma fonte de carboidrato",
      MISSING_FAT_SOURCE: "falta uma fonte de gordura",
    },
    fixedAmountsExceedTarget: "as quantidades fixadas passam da meta",
  },
  macros: {
    labels: {
      proteinsInGrams: "Proteína",
      carbohydratesInGrams: "Carbo",
      fatsInGrams: "Gordura",
    },
    onTarget: "na meta",
    describeMissing: (grams: string) => {
      return `faltam ${grams} g`
    },
    describeExceeded: (grams: string) => {
      return `passou ${grams} g`
    },
  },
  guidance: {
    missingSource: {
      MISSING_PROTEIN_SOURCE: "Falta uma fonte de proteína",
      MISSING_CARBOHYDRATE_SOURCE: "Falta uma fonte de carboidrato",
      MISSING_FAT_SOURCE: "Falta uma fonte de gordura",
    },
    missing: "Para fechar a refeição",
    pickSuggestion:
      "Adicione uma destas opções. O app ajusta as quantidades para fechar a refeição.",
    addAnyFood:
      "Adicione mais um alimento. O app ajusta as quantidades para fechar a refeição.",
    fixedAmountsTitle: "As quantidades fixadas passam da meta",
    fixedAmountsDescription:
      "Toque no cadeado de um alimento para o app voltar a calcular a quantidade dele.",
    exceededTitle: "Esta refeição passou da meta",
    exceededDescription:
      "Remova um alimento ou solte um cadeado para o app reduzir as quantidades.",
  },
  suggestionReasons: {
    CLOSES_PROTEIN_GAP: "cobre a proteína que falta",
    CLOSES_CARBOHYDRATE_GAP: "cobre o carboidrato que falta",
    CLOSES_FAT_GAP: "cobre a gordura que falta",
    CLOSES_CALORIE_GAP: "cobre as calorias que faltam",
    ADDS_FIBER: "acrescenta fibras",
  },
  fromHistory: "você já come",
  suggestionOutcomes: {
    ON_TARGET: "Com ele, a refeição bate a meta",
    CLOSE: "Com ele, falta pouco para a meta",
  },
  addSuggestion: (foodName: string) => {
    return `Adicionar ${foodName}`
  },
  rename: {
    title: "Nome da dieta",
    save: "Salvar",
    untitled: "Dar um nome à dieta",
    describeButton: (name: string) => {
      return `Renomear dieta ${name}`
    },
  },
  describeConflict: "Pode não combinar com suas restrições",
  describeUnrecognizedLabels: (labels: string) => {
    return `O app não reconhece: ${labels}. Confira os alimentos por conta própria.`
  },
  saveNew: "Salvar dieta",
  saveEdit: "Salvar alterações",
  created: "Dieta criada",
  updated: "Dieta atualizada",
  reviewFields: "Revise os campos destacados",
  duplicatedFood: "Esse alimento já está nesta refeição",
  duplicatedIngredient: "Esse ingrediente já está nesta receita",
  addToMeal: "Adicionar à refeição",
  addToRecipe: "Adicionar à receita",
  noActiveDiet: "Você não tem uma dieta ativa para editar",
  addMealSheet: {
    title: "Adicionar refeição",
    description: "Escolha uma refeição ou crie outra.",
    createMeal: "Criar refeição",
    allUsed: "Todas as refeições sugeridas já estão na dieta.",
  },
  mealSettings: {
    timeLabel: "Horário",
    timePlaceholder: "07:00",
    save: "Salvar",
    remove: "Remover refeição",
    invalidTime: "Horário inválido",
    duplicatedTime: "Horário repetido",
  },
  discard: {
    title: "Descartar alterações?",
    description: "O que você mudou nesta dieta não será salvo.",
    confirm: "Descartar",
  },
} as const

export { DIET_EDITOR_COPY }

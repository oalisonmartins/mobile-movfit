const RECIPE_EDITOR_COPY = {
  newTitle: "Nova receita",
  editTitle: "Editar receita",
  cancel: "Cancelar",
  cover: "Capa",
  addCover: "Adicionar foto de capa",
  changeCover: "Trocar foto de capa",
  coverUpload: {
    tooLarge: "A imagem deve ter até 5 MB.",
    failed: "Não foi possível enviar a foto. Tente de novo.",
  },
  nameLabel: "Nome da receita",
  namePlaceholder: "Ex.: Bowl de grão-de-bico",
  descriptionLabel: "Descrição",
  descriptionPlaceholder: "Descrição (opcional)",
  category: "Categoria",
  ingredients: "Ingredientes",
  addIngredient: "Adicionar ingrediente",
  addToRecipe: "Adicionar à receita",
  noIngredients: "Adicione pelo menos um ingrediente.",
  describeAmountLabel: (name: string) => {
    return `Quantidade de ${name}`
  },
  describeRemove: (name: string) => {
    return `Remover ${name}`
  },
  duplicatedIngredient: "Esse alimento já está na receita",
  portionHint: "1 porção = receita inteira",
  describeTotals: (
    calories: string,
    proteins: string,
    carbs: string,
    fats: string,
  ) => {
    return `${calories} kcal · P ${proteins} · C ${carbs} · G ${fats}`
  },
  submit: "Salvar receita",
  created: "Receita criada",
  updated: "Receita atualizada",
  reviewFields: "Revise os campos destacados",
  errors: {
    name: "Use pelo menos 3 letras no nome",
    ingredients: "Adicione pelo menos um ingrediente",
    amount: "Informe uma quantidade maior que zero",
  },
  discard: {
    title: "Descartar alterações?",
    description: "O que você mudou nesta receita será perdido.",
    confirm: "Descartar",
  },
} as const

export { RECIPE_EDITOR_COPY }

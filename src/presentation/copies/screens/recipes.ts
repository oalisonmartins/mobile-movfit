import type { RecipeCategory } from "@/application/adapters/recipe"

const RECIPE_CATEGORY_LABELS: Record<RecipeCategory, string> = {
  BREAKFAST: "Café da manhã",
  LUNCH: "Almoço",
  SNACK: "Lanche",
  DINNER: "Jantar",
}

const RECIPES_COPY = {
  newRecipe: "Nova receita",
  searchPlaceholder: "Buscar nas suas receitas",
  searchLabel: "Buscar receitas",
  categoryLabel: "Categoria",
  all: "Todas",
  inDiet: "Na dieta",
  describeSummary: (calories: string, proteins: string) => {
    return `${calories} kcal · P ${proteins} g`
  },
  describeCardLabel: (name: string, summary: string, isInDiet: boolean) => {
    return isInDiet ? `${name}, ${summary}, na dieta` : `${name}, ${summary}`
  },
  empty: {
    title: "Nenhuma receita ainda",
    description: "Guarde suas receitas e registre uma porção com um toque.",
    action: "Criar receita",
  },
  noResults: "Nenhuma receita encontrada",
  noResultsHint: "Tente outro nome ou outra categoria.",
} as const

export { RECIPE_CATEGORY_LABELS, RECIPES_COPY }

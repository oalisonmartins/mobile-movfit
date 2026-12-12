import { router } from "expo-router"
import { useState } from "react"
import { RECIPE_CATEGORIES } from "@/constants/recipe-categories"
import {
  RECIPE_CATEGORY_LABELS,
  RECIPES_COPY,
} from "@/presentation/copies/screens/recipes"
import { useActiveDiet } from "@/presentation/hooks/data/diet/use-active-diet"
import { useDietMeals } from "@/presentation/hooks/data/diet/use-diet-meals"
import { useRecipeList } from "@/presentation/hooks/data/recipe/use-recipe-list"
import { useDebouncedValue } from "@/presentation/hooks/use-debounced-value"
import { formatNumber } from "@/utils/numbers/format-number"
import { sumRecipeMacros } from "@/utils/recipes/sum-recipe-macros"

const ALL_CATEGORIES_KEY = "ALL"

const normalize = (value: string) =>
  value
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLocaleLowerCase()

const useRecipes = () => {
  const recipeList = useRecipeList()
  const activeDiet = useActiveDiet()
  const dietMeals = useDietMeals(activeDiet.data?.id ?? "")
  const [term, setTerm] = useState("")
  const debouncedTerm = useDebouncedValue(term.trim())
  const [selectedCategory, setSelectedCategory] = useState(ALL_CATEGORIES_KEY)

  const recipeIdsInDiet = new Set(
    (dietMeals.data ?? []).flatMap(meal =>
      meal.recipes.map(recipe => recipe.recipeId),
    ),
  )
  const allRecipes = recipeList.data?.recipes ?? []
  const filteredRecipes = allRecipes.filter(recipe => {
    const matchesCategory =
      selectedCategory === ALL_CATEGORIES_KEY ||
      recipe.category === selectedCategory
    const matchesTerm =
      debouncedTerm === "" ||
      normalize(recipe.name).includes(normalize(debouncedTerm))

    return matchesCategory && matchesTerm
  })

  const openNewRecipe = () => router.navigate("/recipes/new")

  return {
    isPending: recipeList.isPending,
    error: recipeList.error,
    refresh: () => recipeList.refetch(),
    isEmpty: !recipeList.isPending && allRecipes.length === 0,
    hasNoResults: allRecipes.length > 0 && filteredRecipes.length === 0,
    onNewRecipe: openNewRecipe,
    search: {
      value: term,
      onChangeText: setTerm,
    },
    categoryFilter: {
      options: [
        { key: ALL_CATEGORIES_KEY, label: RECIPES_COPY.all },
        ...RECIPE_CATEGORIES.map(category => ({
          key: category,
          label: RECIPE_CATEGORY_LABELS[category],
        })),
      ],
      selectedKey: selectedCategory,
      onChange: setSelectedCategory,
    },
    recipes: filteredRecipes.map(recipe => {
      const macros = sumRecipeMacros(recipe.ingredientFoods)
      const summary = RECIPES_COPY.describeSummary(
        formatNumber(macros.calories),
        formatNumber(macros.proteins),
      )
      const isInDiet = recipeIdsInDiet.has(recipe.id)

      return {
        id: recipe.id,
        name: recipe.name,
        summary,
        imageUrl: recipe.coverImageUrl,
        category: recipe.category,
        isInDiet,
        accessibilityLabel: RECIPES_COPY.describeCardLabel(
          recipe.name,
          summary,
          isInDiet,
        ),
        onPress: () =>
          router.navigate({
            pathname: "/recipes/[id]",
            params: { id: recipe.id },
          }),
      }
    }),
  }
}

export type RecipesState = ReturnType<typeof useRecipes>

export default useRecipes

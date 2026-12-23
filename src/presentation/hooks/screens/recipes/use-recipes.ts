import { router } from "expo-router"
import { useState } from "react"
import {
  RECIPE_CATEGORIES,
  sumRecipeMacros,
} from "@/application/adapters/recipe"
import { formatNumber } from "@/application/helpers/numbers/format-number"
import { useGetActiveDiet } from "@/application/hooks/data/diet/use-get-active-diet"
import { useGetDietMeals } from "@/application/hooks/data/diet/use-get-diet-meals"
import { useGetRecipeList } from "@/application/hooks/data/recipe/use-get-recipe-list"
import {
  RECIPE_CATEGORY_LABELS,
  RECIPES_COPY,
} from "@/presentation/copies/screens/recipes"
import { useDebouncedValue } from "@/shared/hooks/use-debounced-value"

const ALL_CATEGORIES_KEY = "ALL"

function normalize(value: string) {
  return value
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLocaleLowerCase()
}

export function useRecipes() {
  const recipeList = useGetRecipeList()
  const activeDiet = useGetActiveDiet()
  const dietMeals = useGetDietMeals(activeDiet.data?.id ?? "")
  const [term, setTerm] = useState("")
  const debouncedTerm = useDebouncedValue(term.trim())
  const [selectedCategory, setSelectedCategory] = useState(ALL_CATEGORIES_KEY)

  const recipeIdsInDiet = new Set(
    (dietMeals.data ?? []).flatMap(meal => {
      return meal.recipes.map(recipe => {
        return recipe.recipeId
      })
    }),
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

  function openNewRecipe() {
    router.navigate("/recipes/new")
  }

  return {
    isPending: recipeList.isPending,
    error: recipeList.error,
    refresh: () => {
      return recipeList.refetch()
    },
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
        ...RECIPE_CATEGORIES.map(category => {
          return {
            key: category,
            label: RECIPE_CATEGORY_LABELS[category],
          }
        }),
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
        onPress: () => {
          router.navigate({
            pathname: "/recipes/[id]",
            params: { id: recipe.id },
          })
        },
      }
    }),
  }
}

export type UseRecipesReturn = ReturnType<typeof useRecipes>

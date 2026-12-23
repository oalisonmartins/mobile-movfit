import * as Haptics from "expo-haptics"
import { router, useLocalSearchParams } from "expo-router"
import { useState } from "react"
import { useUnistyles } from "react-native-unistyles"
import {
  DEFAULT_RECIPE_PORTION,
  isRecipeCategory,
  RECIPE_PORTIONS,
  sumRecipeMacros,
} from "@/application/adapters/recipe"
import { formatNumber } from "@/application/helpers/numbers/format-number"
import { formatFoodAmount } from "@/application/helpers/units/format-food-amount"
import { useCreateNutritionEntries } from "@/application/hooks/data/nutrition/use-create-nutrition-entries"
import { useArchiveRecipe } from "@/application/hooks/data/recipe/use-archive-recipe"
import { useDeleteRecipe } from "@/application/hooks/data/recipe/use-delete-recipe"
import { useGetRecipe } from "@/application/hooks/data/recipe/use-get-recipe"
import { LOG_ENTRIES_COPY } from "@/presentation/copies/nutrition/log-entries"
import { RECIPE_DETAIL_COPY } from "@/presentation/copies/screens/recipe-detail"
import { RECIPE_CATEGORY_LABELS } from "@/presentation/copies/screens/recipes"
import { useLoggingMeal } from "@/presentation/hooks/use-logging-meal"
import { toast } from "@/shared/lib/toast"

const MACRO_FRACTION_DIGITS = 1

const MINIMUM_CONSUMED_AMOUNT = 0.01

function toConsumedAmount(amount: number) {
  return Math.max(MINIMUM_CONSUMED_AMOUNT, Math.round(amount * 100) / 100)
}

export function useRecipeDetail() {
  const {
    theme: { colors },
  } = useUnistyles()
  const { id = "" } = useLocalSearchParams<{ id: string }>()
  const recipeQuery = useGetRecipe(id)
  const loggingMeal = useLoggingMeal({})
  const createEntries = useCreateNutritionEntries(
    LOG_ENTRIES_COPY.describePartialLog,
  )
  const archiveRecipe = useArchiveRecipe()
  const deleteRecipe = useDeleteRecipe()
  const [portion, setPortion] = useState<number>(DEFAULT_RECIPE_PORTION)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isRemoveRequested, setIsRemoveRequested] = useState(false)
  const [isRemoveOpen, setIsRemoveOpen] = useState(false)

  const recipe = recipeQuery.data?.recipe
  const unitSystem = recipeQuery.data?.unitSystem ?? "METRIC"
  const { selectedMeal, meals } = loggingMeal
  const macros = sumRecipeMacros(recipe?.ingredientFoods ?? [])
  const scaledCalories = formatNumber(macros.calories * portion)
  const portionLabel =
    RECIPE_PORTIONS.find(option => {
      return option.value === portion
    })?.label ?? ""
  const dietMealNames = meals
    .filter(meal => {
      return meal.recipes.some(item => {
        return item.recipeId === id
      })
    })
    .map(meal => {
      return meal.name
    })
  const categoryLabel =
    recipe && isRecipeCategory(recipe.category)
      ? RECIPE_CATEGORY_LABELS[recipe.category]
      : null

  function describeEyebrow() {
    const alsoInDiet =
      dietMealNames.length > 0
        ? RECIPE_DETAIL_COPY.describeAlsoInDiet(dietMealNames.join(", "))
        : null

    if (categoryLabel && alsoInDiet) {
      return `${categoryLabel} · ${alsoInDiet}`
    }
    if (categoryLabel) {
      return categoryLabel
    }
    if (alsoInDiet) {
      return RECIPE_DETAIL_COPY.inDiet
    }

    return null
  }

  async function logRecipe() {
    if (!recipe) {
      return
    }

    try {
      const consumedAt = loggingMeal.getConsumedAt()

      await createEntries.mutateAsync(
        recipe.ingredientFoods.map(ingredient => {
          return {
            foodId: ingredient.foodId,
            amountConsumed: toConsumedAmount(ingredient.amount * portion),
            consumedAt,
            mealId: selectedMeal?.id,
            dietId: loggingMeal.dietId,
          }
        }),
      )
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success)
      toast.success(RECIPE_DETAIL_COPY.describeLogged(recipe.name))
      router.dismissTo("/active-diet")
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : RECIPE_DETAIL_COPY.logError,
      )
    }
  }

  function archive() {
    setIsMenuOpen(false)
    // Optimistic: the list is already updated, so leave now and only report failures.
    archiveRecipe
      .mutateAsync(id)
      .then(() => {
        return toast.success(RECIPE_DETAIL_COPY.menu.archived)
      })
      .catch((error: Error) => {
        return toast.error(error.message)
      })
    router.back()
  }

  function remove() {
    deleteRecipe
      .mutateAsync(id)
      .then(() => {
        return toast.success(RECIPE_DETAIL_COPY.removeConfirm.removed)
      })
      .catch((error: Error) => {
        return toast.error(error.message)
      })
    setIsRemoveOpen(false)
    router.back()
  }

  const macroColors = colors.progress.macros

  return {
    isPending: recipeQuery.isPending,
    error: recipeQuery.error,
    refresh: () => {
      return recipeQuery.refetch()
    },
    hero: {
      imageUrl: recipe?.coverImageUrl ?? null,
      category: recipe?.category ?? null,
      onBack: router.back,
      onEdit: () => {
        router.navigate({
          pathname: "/recipes/[id]/edit",
          params: { id },
        })
      },
      onMore: () => {
        setIsMenuOpen(true)
      },
    },
    eyebrow: describeEyebrow(),
    name: recipe?.name ?? "",
    description: recipe?.description ?? null,
    facts: [
      {
        key: "calories",
        value: scaledCalories,
        label: RECIPE_DETAIL_COPY.facts.calories,
        color: colors.text.primary,
      },
      {
        key: "proteins",
        value: formatNumber(macros.proteins * portion, MACRO_FRACTION_DIGITS),
        label: RECIPE_DETAIL_COPY.facts.proteins,
        color: macroColors.protein,
      },
      {
        key: "carbs",
        value: formatNumber(macros.carbs * portion, MACRO_FRACTION_DIGITS),
        label: RECIPE_DETAIL_COPY.facts.carbs,
        color: macroColors.carbs,
      },
      {
        key: "fats",
        value: formatNumber(macros.fats * portion, MACRO_FRACTION_DIGITS),
        label: RECIPE_DETAIL_COPY.facts.fats,
        color: macroColors.fat,
      },
    ],
    ingredients: {
      title: RECIPE_DETAIL_COPY.describeIngredients(
        recipe?.ingredientFoods.length ?? 0,
        portionLabel,
      ),
      ingredients: (recipe?.ingredientFoods ?? []).map(
        (ingredient, ingredientIndex) => {
          return {
            key: `${ingredient.foodId}-${ingredientIndex}`,
            name: ingredient.name,
            amountLabel: formatFoodAmount(
              ingredient.amount * portion,
              unitSystem,
            ),
          }
        },
      ),
    },
    portionSelector: {
      options: RECIPE_PORTIONS,
      selectedValue: portion,
      onChange: setPortion,
    },
    logLabel: selectedMeal
      ? RECIPE_DETAIL_COPY.describeLogTo(selectedMeal.name, scaledCalories)
      : RECIPE_DETAIL_COPY.describeLog(scaledCalories),
    isLogging: createEntries.isPending,
    onLog: logRecipe,
    menuSheet: {
      isVisible: isMenuOpen,
      title: recipe?.name ?? RECIPE_DETAIL_COPY.menu.title,
      onArchive: archive,
      onRemove: () => {
        setIsRemoveRequested(true)
        setIsMenuOpen(false)
      },
      onClose: () => {
        setIsMenuOpen(false)
      },
      onDismiss: () => {
        if (!isRemoveRequested) {
          return
        }

        setIsRemoveRequested(false)
        setIsRemoveOpen(true)
      },
    },
    removeSheet: {
      isVisible: isRemoveOpen,
      isLoading: deleteRecipe.isPending,
      onClose: () => {
        setIsRemoveOpen(false)
      },
      onConfirm: remove,
    },
  }
}

export type UseRecipeDetailReturn = ReturnType<typeof useRecipeDetail>

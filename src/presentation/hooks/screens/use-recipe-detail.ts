import * as Haptics from "expo-haptics"
import { router, useLocalSearchParams } from "expo-router"
import { useState } from "react"
import { useUnistyles } from "react-native-unistyles"
import { isRecipeCategory } from "@/constants/recipe-categories"
import {
  DEFAULT_RECIPE_PORTION,
  RECIPE_PORTIONS,
} from "@/constants/recipe-portions"
import { toast } from "@/infrastructure/lib/toast"
import { RECIPE_DETAIL_COPY } from "@/presentation/copies/screens/recipe-detail"
import { RECIPE_CATEGORY_LABELS } from "@/presentation/copies/screens/recipes"
import { useCreateNutritionEntries } from "@/presentation/hooks/data/nutrition/use-create-nutrition-entries"
import { useArchiveRecipe } from "@/presentation/hooks/data/recipe/use-archive-recipe"
import { useDeleteRecipe } from "@/presentation/hooks/data/recipe/use-delete-recipe"
import { useRecipe } from "@/presentation/hooks/data/recipe/use-recipe"
import { useLoggingMeal } from "@/presentation/hooks/use-logging-meal"
import { formatNumber } from "@/utils/numbers/format-number"
import { sumRecipeMacros } from "@/utils/recipes/sum-recipe-macros"
import { formatFoodAmount } from "@/utils/units/format-food-amount"

const MACRO_FRACTION_DIGITS = 1

const MINIMUM_CONSUMED_AMOUNT = 0.01

const toConsumedAmount = (amount: number) =>
  Math.max(MINIMUM_CONSUMED_AMOUNT, Math.round(amount * 100) / 100)

const useRecipeDetail = () => {
  const {
    theme: { colors },
  } = useUnistyles()
  const { id = "" } = useLocalSearchParams<{ id: string }>()
  const recipeQuery = useRecipe(id)
  const loggingMeal = useLoggingMeal({})
  const createEntries = useCreateNutritionEntries()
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
    RECIPE_PORTIONS.find(option => option.value === portion)?.label ?? ""
  const dietMealNames = meals
    .filter(meal => meal.recipes.some(item => item.recipeId === id))
    .map(meal => meal.name)
  const categoryLabel =
    recipe && isRecipeCategory(recipe.category)
      ? RECIPE_CATEGORY_LABELS[recipe.category]
      : null

  const describeEyebrow = () => {
    const alsoInDiet =
      dietMealNames.length > 0
        ? RECIPE_DETAIL_COPY.describeAlsoInDiet(dietMealNames.join(", "))
        : null

    if (categoryLabel && alsoInDiet) return `${categoryLabel} · ${alsoInDiet}`
    if (categoryLabel) return categoryLabel
    if (alsoInDiet) return RECIPE_DETAIL_COPY.inDiet

    return null
  }

  const logRecipe = async () => {
    if (!recipe) return

    try {
      const consumedAt = loggingMeal.getConsumedAt()

      await createEntries.mutateAsync(
        recipe.ingredientFoods.map(ingredient => ({
          foodId: ingredient.foodId,
          amountConsumed: toConsumedAmount(ingredient.amount * portion),
          consumedAt,
          mealId: selectedMeal?.id,
          dietId: loggingMeal.dietId,
        })),
      )
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success)
      toast.success(RECIPE_DETAIL_COPY.describeLogged(recipe.name))
      router.dismissTo("/diet")
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : RECIPE_DETAIL_COPY.logError,
      )
    }
  }

  const archive = () => {
    setIsMenuOpen(false)
    // Optimistic: the list is already updated, so leave now and only report failures.
    archiveRecipe
      .mutateAsync(id)
      .then(() => toast.success(RECIPE_DETAIL_COPY.menu.archived))
      .catch((error: Error) => toast.error(error.message))
    router.back()
  }

  const remove = () => {
    deleteRecipe
      .mutateAsync(id)
      .then(() => toast.success(RECIPE_DETAIL_COPY.removeConfirm.removed))
      .catch((error: Error) => toast.error(error.message))
    setIsRemoveOpen(false)
    router.back()
  }

  const macroColors = colors.progress.macros

  return {
    isPending: recipeQuery.isPending,
    error: recipeQuery.error,
    refresh: () => recipeQuery.refetch(),
    hero: {
      imageUrl: recipe?.coverImageUrl ?? null,
      category: recipe?.category ?? null,
      onBack: router.back,
      onEdit: () =>
        router.navigate({ pathname: "/recipes/[id]/edit", params: { id } }),
      onMore: () => setIsMenuOpen(true),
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
        (ingredient, ingredientIndex) => ({
          key: `${ingredient.foodId}-${ingredientIndex}`,
          name: ingredient.name,
          amountLabel: formatFoodAmount(
            ingredient.amount * portion,
            unitSystem,
          ),
        }),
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
      onClose: () => setIsMenuOpen(false),
      onDismiss: () => {
        if (!isRemoveRequested) return

        setIsRemoveRequested(false)
        setIsRemoveOpen(true)
      },
    },
    removeSheet: {
      isVisible: isRemoveOpen,
      isLoading: deleteRecipe.isPending,
      onClose: () => setIsRemoveOpen(false),
      onConfirm: remove,
    },
  }
}

export type RecipeDetailState = ReturnType<typeof useRecipeDetail>

export default useRecipeDetail

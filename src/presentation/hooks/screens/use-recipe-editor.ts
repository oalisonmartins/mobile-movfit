import { router, useLocalSearchParams } from "expo-router"
import { useEffect, useRef, useState } from "react"
import { IS_IMAGE_UPLOAD_ENABLED } from "@/constants/features"
import { RECIPE_CATEGORIES } from "@/constants/recipe-categories"
import { FoodSelection } from "@/domain/types/food-selection"
import type {
  RecipeDraft,
  RecipeIngredientDraft,
} from "@/domain/types/recipe-draft"
import { toast } from "@/infrastructure/lib/toast"
import { RECIPE_EDITOR_COPY } from "@/presentation/copies/screens/recipe-editor"
import { RECIPE_CATEGORY_LABELS } from "@/presentation/copies/screens/recipes"
import { useCreateRecipe } from "@/presentation/hooks/data/recipe/use-create-recipe"
import { useRecipe } from "@/presentation/hooks/data/recipe/use-recipe"
import { useUpdateRecipe } from "@/presentation/hooks/data/recipe/use-update-recipe"
import { useCoverImagePicker } from "@/presentation/hooks/use-cover-image-picker"
import { useUnitSystem } from "@/presentation/hooks/use-unit-system"
import { recipeDraftSchema } from "@/presentation/schemas/recipe"
import { scaleMacros } from "@/utils/foods/scale-macros"
import { formatNumber } from "@/utils/numbers/format-number"
import { parseDecimal } from "@/utils/numbers/parse-decimal"
import { buildRecipeInput } from "@/utils/recipes/build-recipe-input"
import { createRecipeDraft } from "@/utils/recipes/create-recipe-draft"
import { sumRecipeDraftMacros } from "@/utils/recipes/sum-recipe-draft-macros"
import { fromGrams } from "@/utils/units/from-grams"
import { toGrams } from "@/utils/units/to-grams"

type Mode = "new" | "edit"

type Errors = {
  name?: string
  ingredients?: string
  amounts: string[]
}

const EMPTY_ERRORS: Errors = { amounts: [] }

const useRecipeEditor = (mode: Mode) => {
  const isNew = mode === "new"
  const { id = "" } = useLocalSearchParams<{ id: string }>()
  const recipeQuery = useRecipe(isNew ? "" : id)
  const createRecipe = useCreateRecipe()
  const updateRecipe = useUpdateRecipe()
  const { unitSystem, units } = useUnitSystem()
  const initialDraftRef = useRef<string | null>(null)
  const [draft, setDraft] = useState<RecipeDraft | null>(null)
  const [errors, setErrors] = useState<Errors>(EMPTY_ERRORS)
  const [isFoodSheetOpen, setIsFoodSheetOpen] = useState(false)
  const [isDiscardOpen, setIsDiscardOpen] = useState(false)

  const isReady = isNew || recipeQuery.isSuccess
  const coverImagePicker = useCoverImagePicker(coverImageUrl =>
    setDraft(currentDraft =>
      currentDraft ? { ...currentDraft, coverImageUrl } : currentDraft,
    ),
  )

  useEffect(() => {
    if (!isReady || draft) return

    const initialDraft = createRecipeDraft(recipeQuery.data?.recipe)

    initialDraftRef.current = JSON.stringify(initialDraft)
    setDraft(initialDraft)
  }, [isReady, draft, recipeQuery.data])

  const updateDraft = (changes: Partial<RecipeDraft>) =>
    setDraft(currentDraft =>
      currentDraft ? { ...currentDraft, ...changes } : currentDraft,
    )

  const ingredients = draft?.ingredients ?? []

  const updateIngredients = (
    update: (current: RecipeIngredientDraft[]) => RecipeIngredientDraft[],
  ) =>
    setDraft(currentDraft =>
      currentDraft
        ? { ...currentDraft, ingredients: update(currentDraft.ingredients) }
        : currentDraft,
    )

  const addIngredient = ({ food, grams }: FoodSelection) => {
    if (ingredients.some(ingredient => ingredient.foodId === food.id)) {
      toast.error(RECIPE_EDITOR_COPY.duplicatedIngredient)
      return
    }

    const macrosPerUnit = scaleMacros(food, toGrams(1, unitSystem))

    updateIngredients(current => [
      ...current,
      {
        foodId: food.id,
        name: food.name,
        amount: String(fromGrams(grams, unitSystem)),
        macrosPerUnit: {
          calories: macrosPerUnit.calories,
          proteins: macrosPerUnit.proteins,
          carbs: macrosPerUnit.carbs,
          fats: macrosPerUnit.fats,
        },
      },
    ])
    setErrors(currentErrors => ({ ...currentErrors, ingredients: undefined }))
    setIsFoodSheetOpen(false)
  }

  const changeAmount = (foodId: string, amount: string) =>
    updateIngredients(current =>
      current.map(ingredient =>
        ingredient.foodId === foodId ? { ...ingredient, amount } : ingredient,
      ),
    )

  const removeIngredient = (foodId: string) =>
    updateIngredients(current =>
      current.filter(ingredient => ingredient.foodId !== foodId),
    )

  const validate = (currentDraft: RecipeDraft) => {
    const result = recipeDraftSchema.safeParse({
      ...currentDraft,
      ingredients: currentDraft.ingredients.map(ingredient => ({
        foodId: ingredient.foodId,
        amount: parseDecimal(ingredient.amount),
      })),
    })

    if (result.success) return EMPTY_ERRORS

    const nextErrors: Errors = { amounts: [] }

    for (const issue of result.error.issues) {
      const [field, ingredientIndex] = issue.path

      if (field === "name") nextErrors.name = issue.message
      if (field === "ingredients" && ingredientIndex === undefined)
        nextErrors.ingredients = issue.message
      if (field === "ingredients" && typeof ingredientIndex === "number") {
        const foodId = currentDraft.ingredients[ingredientIndex]?.foodId

        if (foodId) nextErrors.amounts.push(foodId)
        nextErrors.ingredients = RECIPE_EDITOR_COPY.errors.amount
      }
    }

    return nextErrors
  }

  const submit = () => {
    if (!draft) return

    const nextErrors = validate(draft)

    setErrors(nextErrors)

    if (nextErrors !== EMPTY_ERRORS) {
      toast.error(RECIPE_EDITOR_COPY.reviewFields)
      return
    }

    const input = buildRecipeInput(draft)
    const onError = (error: Error) => toast.error(error.message)

    if (isNew) {
      createRecipe.mutate(input, {
        onSuccess: recipe => {
          toast.success(RECIPE_EDITOR_COPY.created)
          router.replace({
            pathname: "/recipes/[id]",
            params: { id: recipe.id },
          })
        },
        onError,
      })
      return
    }

    updateRecipe.mutate(
      { recipeId: id, recipe: input },
      {
        onSuccess: () => {
          toast.success(RECIPE_EDITOR_COPY.updated)
          router.back()
        },
        onError,
      },
    )
  }

  const isDirty =
    draft !== null && JSON.stringify(draft) !== initialDraftRef.current

  const cancel = () => {
    if (isDirty) {
      setIsDiscardOpen(true)
      return
    }

    router.back()
  }

  const totals = sumRecipeDraftMacros(ingredients)

  return {
    title: isNew ? RECIPE_EDITOR_COPY.newTitle : RECIPE_EDITOR_COPY.editTitle,
    isPending: !isNew && recipeQuery.isPending,
    errorMessage: recipeQuery.error?.message ?? null,
    refresh: () => recipeQuery.refetch(),
    onCancel: cancel,
    cover: {
      imageUrl: draft?.coverImageUrl ?? null,
      category: draft?.category ?? null,
      isUploading: coverImagePicker.isUploading,
      onPress: IS_IMAGE_UPLOAD_ENABLED ? coverImagePicker.pickCover : undefined,
    },
    name: {
      value: draft?.name ?? "",
      error: errors.name,
      onChangeText: (name: string) => {
        updateDraft({ name })
        setErrors(currentErrors => ({ ...currentErrors, name: undefined }))
      },
    },
    description: {
      value: draft?.description ?? "",
      onChangeText: (description: string) => updateDraft({ description }),
    },
    categoryPicker: {
      options: RECIPE_CATEGORIES.map(category => ({
        key: category,
        label: RECIPE_CATEGORY_LABELS[category],
      })),
      selectedKey: draft?.category ?? null,
      onChange: (key: string) => {
        const category = RECIPE_CATEGORIES.find(item => item === key) ?? null

        updateDraft({
          category: category === draft?.category ? null : category,
        })
      },
    },
    ingredientsError: errors.ingredients,
    ingredients: ingredients.map((ingredient, ingredientIndex) => ({
      key: ingredient.foodId,
      name: ingredient.name,
      amount: ingredient.amount,
      unitLabel: units.foodAmount,
      isFirst: ingredientIndex === 0,
      hasError: errors.amounts.includes(ingredient.foodId),
      onChangeAmount: (amount: string) =>
        changeAmount(ingredient.foodId, amount),
      onRemove: () => removeIngredient(ingredient.foodId),
    })),
    onAddIngredient: () => setIsFoodSheetOpen(true),
    totalsLabel: RECIPE_EDITOR_COPY.describeTotals(
      formatNumber(totals.calories),
      formatNumber(totals.proteins),
      formatNumber(totals.carbs),
      formatNumber(totals.fats),
    ),
    isSubmitting:
      createRecipe.isPending ||
      updateRecipe.isPending ||
      coverImagePicker.isUploading,
    onSubmit: submit,
    foodSheet: {
      isVisible: isFoodSheetOpen,
      onClose: () => setIsFoodSheetOpen(false),
      confirmLabel: RECIPE_EDITOR_COPY.addToRecipe,
      onConfirm: addIngredient,
    },
    discardSheet: {
      isVisible: isDiscardOpen,
      onClose: () => setIsDiscardOpen(false),
      onConfirm: () => {
        setIsDiscardOpen(false)
        router.back()
      },
    },
  }
}

export type RecipeEditorState = ReturnType<typeof useRecipeEditor>

export default useRecipeEditor

import { router, useLocalSearchParams } from "expo-router"
import { useEffect, useRef, useState } from "react"
import { scaleMacros } from "@/application/adapters/diet"
import {
  buildRecipeInput,
  createRecipeDraft,
  RECIPE_CATEGORIES,
  sumRecipeDraftMacros,
} from "@/application/adapters/recipe"
import { fromGrams, toGrams } from "@/application/adapters/units"
import { IS_IMAGE_UPLOAD_ENABLED } from "@/application/constants/features"
import { formatNumber } from "@/application/helpers/numbers/format-number"
import { useCreateRecipe } from "@/application/hooks/data/recipe/use-create-recipe"
import { useGetRecipe } from "@/application/hooks/data/recipe/use-get-recipe"
import { useUpdateRecipe } from "@/application/hooks/data/recipe/use-update-recipe"
import { useUnitSystem } from "@/application/hooks/use-unit-system"
import { RECIPE_EDITOR_COPY } from "@/presentation/copies/screens/recipe-editor"
import { RECIPE_CATEGORY_LABELS } from "@/presentation/copies/screens/recipes"
import { useCoverImagePicker } from "@/presentation/hooks/use-cover-image-picker"
import { recipeDraftSchema } from "@/presentation/schemas/recipe"
import { FoodSelection } from "@/shared/contracts/diet"
import type {
  RecipeDraft,
  RecipeIngredientDraft,
} from "@/shared/contracts/recipe"
import { parseDecimal } from "@/shared/helpers/parse-decimal"
import { toast } from "@/shared/lib/toast"

type Mode = "new" | "edit"

type Errors = {
  name?: string
  ingredients?: string
  amounts: string[]
}

const EMPTY_ERRORS: Errors = { amounts: [] }

export function useRecipeEditor(mode: Mode) {
  const isNew = mode === "new"
  const { id = "" } = useLocalSearchParams<{ id: string }>()
  const recipeQuery = useGetRecipe(isNew ? "" : id)
  const createRecipe = useCreateRecipe()
  const updateRecipe = useUpdateRecipe()
  const { unitSystem, units } = useUnitSystem()
  const initialDraftRef = useRef<string | null>(null)
  const [draft, setDraft] = useState<RecipeDraft | null>(null)
  const [errors, setErrors] = useState<Errors>(EMPTY_ERRORS)
  const [isFoodSheetOpen, setIsFoodSheetOpen] = useState(false)
  const [isDiscardOpen, setIsDiscardOpen] = useState(false)

  const isReady = isNew || recipeQuery.isSuccess
  const coverImagePicker = useCoverImagePicker(coverImageUrl => {
    setDraft(currentDraft => {
      return currentDraft ? { ...currentDraft, coverImageUrl } : currentDraft
    })
  })

  useEffect(() => {
    if (!isReady || draft) {
      return
    }

    const initialDraft = createRecipeDraft(recipeQuery.data?.recipe)

    initialDraftRef.current = JSON.stringify(initialDraft)
    setDraft(initialDraft)
  }, [isReady, draft, recipeQuery.data])

  function updateDraft(changes: Partial<RecipeDraft>) {
    setDraft(currentDraft => {
      return currentDraft ? { ...currentDraft, ...changes } : currentDraft
    })
  }

  const ingredients = draft?.ingredients ?? []

  function updateIngredients(
    update: (current: RecipeIngredientDraft[]) => RecipeIngredientDraft[],
  ) {
    setDraft(currentDraft => {
      return currentDraft
        ? { ...currentDraft, ingredients: update(currentDraft.ingredients) }
        : currentDraft
    })
  }

  function addIngredient({ food, grams }: FoodSelection) {
    if (
      ingredients.some(ingredient => {
        return ingredient.foodId === food.id
      })
    ) {
      toast.error(RECIPE_EDITOR_COPY.duplicatedIngredient)
      return
    }

    const macrosPerUnit = scaleMacros(food, toGrams(1, unitSystem))

    updateIngredients(current => {
      return [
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
      ]
    })
    setErrors(currentErrors => {
      return { ...currentErrors, ingredients: undefined }
    })
    setIsFoodSheetOpen(false)
  }

  function changeAmount(foodId: string, amount: string) {
    updateIngredients(current => {
      return current.map(ingredient => {
        return ingredient.foodId === foodId
          ? { ...ingredient, amount }
          : ingredient
      })
    })
  }

  function removeIngredient(foodId: string) {
    updateIngredients(current => {
      return current.filter(ingredient => {
        return ingredient.foodId !== foodId
      })
    })
  }

  function validate(currentDraft: RecipeDraft) {
    const result = recipeDraftSchema.safeParse({
      ...currentDraft,
      ingredients: currentDraft.ingredients.map(ingredient => {
        return {
          foodId: ingredient.foodId,
          amount: parseDecimal(ingredient.amount),
        }
      }),
    })

    if (result.success) {
      return EMPTY_ERRORS
    }

    const nextErrors: Errors = { amounts: [] }

    for (const issue of result.error.issues) {
      const [field, ingredientIndex] = issue.path

      if (field === "name") {
        nextErrors.name = issue.message
      }
      if (field === "ingredients" && ingredientIndex === undefined) {
        nextErrors.ingredients = issue.message
      }
      if (field === "ingredients" && typeof ingredientIndex === "number") {
        const foodId = currentDraft.ingredients[ingredientIndex]?.foodId

        if (foodId) {
          nextErrors.amounts.push(foodId)
        }
        nextErrors.ingredients = RECIPE_EDITOR_COPY.errors.amount
      }
    }

    return nextErrors
  }

  function submit() {
    if (!draft) {
      return
    }

    const nextErrors = validate(draft)

    setErrors(nextErrors)

    if (nextErrors !== EMPTY_ERRORS) {
      toast.error(RECIPE_EDITOR_COPY.reviewFields)
      return
    }

    const input = buildRecipeInput(draft)
    function onError(error: Error) {
      return toast.error(error.message)
    }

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

  function cancel() {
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
    refresh: () => {
      return recipeQuery.refetch()
    },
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
        setErrors(currentErrors => {
          return { ...currentErrors, name: undefined }
        })
      },
    },
    description: {
      value: draft?.description ?? "",
      onChangeText: (description: string) => {
        updateDraft({ description })
      },
    },
    categoryPicker: {
      options: RECIPE_CATEGORIES.map(category => {
        return {
          key: category,
          label: RECIPE_CATEGORY_LABELS[category],
        }
      }),
      selectedKey: draft?.category ?? null,
      onChange: (key: string) => {
        const category =
          RECIPE_CATEGORIES.find(item => {
            return item === key
          }) ?? null

        updateDraft({
          category: category === draft?.category ? null : category,
        })
      },
    },
    ingredientsError: errors.ingredients,
    ingredients: ingredients.map((ingredient, ingredientIndex) => {
      return {
        key: ingredient.foodId,
        name: ingredient.name,
        amount: ingredient.amount,
        unitLabel: units.foodAmount,
        isFirst: ingredientIndex === 0,
        hasError: errors.amounts.includes(ingredient.foodId),
        onChangeAmount: (amount: string) => {
          changeAmount(ingredient.foodId, amount)
        },
        onRemove: () => {
          removeIngredient(ingredient.foodId)
        },
      }
    }),
    onAddIngredient: () => {
      setIsFoodSheetOpen(true)
    },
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
      onClose: () => {
        setIsFoodSheetOpen(false)
      },
      confirmLabel: RECIPE_EDITOR_COPY.addToRecipe,
      onConfirm: addIngredient,
    },
    discardSheet: {
      isVisible: isDiscardOpen,
      onClose: () => {
        setIsDiscardOpen(false)
      },
      onConfirm: () => {
        setIsDiscardOpen(false)
        router.back()
      },
    },
  }
}

export type UseRecipeEditorReturn = ReturnType<typeof useRecipeEditor>

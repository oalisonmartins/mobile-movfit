import { useRef, useState } from "react"
import { toast } from "sonner-native"
import type { FoodSelection } from "@/components/common/FoodSheet"
import { useMealTypeOptions } from "@/hooks/use-meal-type-options"
import { useUnitSystem } from "@/hooks/use-unit-system"
import { useCustomMealTypes } from "@/stores/custom-meal-types"
import type { MealDraft, MealRecipeDraft } from "@/types/diet-draft"
import { buildDietInput } from "@/utils/diets/build-diet-input"
import { calculateMealDraftCalories } from "@/utils/diets/calculate-meal-draft-calories"
import { validateDietDraft } from "@/utils/diets/validate-diet-draft"
import type { FoodPickerTarget, Props, Step } from "./types"

type Params = Pick<
  Props,
  "initialName" | "initialMeals" | "initialTypeIds" | "initialStep" | "onSubmit"
>

export const useDietEditor = ({
  initialName,
  initialMeals,
  initialTypeIds,
  initialStep,
  onSubmit,
}: Params) => {
  const { unitSystem } = useUnitSystem()
  const mealKeySequence = useRef(0)
  const recipeKeySequence = useRef(0)
  const [name, setName] = useState(initialName)
  const [meals, setMeals] = useState<MealDraft[]>(initialMeals)
  const [foodPickerTarget, setFoodPickerTarget] =
    useState<FoodPickerTarget | null>(null)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [step, setStep] = useState<Step>(initialStep)
  const [selectedTypeIds, setSelectedTypeIds] =
    useState<string[]>(initialTypeIds)
  const [isCreatingMealType, setIsCreatingMealType] = useState(false)
  const mealTypeOptions = useMealTypeOptions()
  const addCustomMealType = useCustomMealTypes(state => state.add)
  const removeCustomMealType = useCustomMealTypes(state => state.remove)

  const createMealKey = () => {
    mealKeySequence.current += 1

    return `meal-${mealKeySequence.current}`
  }

  const createRecipeKey = () => {
    recipeKeySequence.current += 1

    return `recipe-${recipeKeySequence.current}`
  }

  const toggleMealType = (typeId: string) => {
    setSelectedTypeIds(typeIds =>
      typeIds.includes(typeId)
        ? typeIds.filter(currentTypeId => currentTypeId !== typeId)
        : [...typeIds, typeId],
    )
  }

  const removeCustomMealTypeOption = (typeId: string) => {
    removeCustomMealType(typeId)
    setSelectedTypeIds(typeIds =>
      typeIds.filter(currentTypeId => currentTypeId !== typeId),
    )
  }

  const createMealType = (input: Parameters<typeof addCustomMealType>[0]) => {
    const createdMealType = addCustomMealType(input)

    setSelectedTypeIds(typeIds => [...typeIds, createdMealType.id])
    setIsCreatingMealType(false)
  }

  const continueToBuilder = () => {
    const selectedOptions = mealTypeOptions.filter(option =>
      selectedTypeIds.includes(option.id),
    )

    setMeals(currentMeals => {
      const mealsFromTypes = selectedOptions.map(option => {
        const existingMeal = currentMeals.find(
          meal => meal.typeId === option.id,
        )

        return (
          existingMeal ?? {
            key: createMealKey(),
            typeId: option.id,
            name: option.name,
            time: option.defaultTime,
            foods: [],
            recipes: [],
          }
        )
      })
      const mealsWithoutType = currentMeals.filter(
        meal => meal.typeId === undefined,
      )

      return [...mealsFromTypes, ...mealsWithoutType].sort((first, second) =>
        first.time.localeCompare(second.time),
      )
    })
    setErrors({})
    setStep("builder")
  }

  const updateMeal = (mealKey: string, patch: Partial<MealDraft>) =>
    setMeals(currentMeals =>
      currentMeals.map(meal =>
        meal.key === mealKey ? { ...meal, ...patch } : meal,
      ),
    )

  const removeMeal = (meal: MealDraft) => {
    setMeals(currentMeals =>
      currentMeals.filter(currentMeal => currentMeal.key !== meal.key),
    )

    if (meal.typeId) {
      setSelectedTypeIds(typeIds =>
        typeIds.filter(typeId => typeId !== meal.typeId),
      )
    }
  }

  const updateRecipe = (
    mealKey: string,
    recipeKey: string,
    patch: Partial<MealRecipeDraft>,
  ) =>
    setMeals(currentMeals =>
      currentMeals.map(meal =>
        meal.key === mealKey
          ? {
              ...meal,
              recipes: meal.recipes.map(recipe =>
                recipe.key === recipeKey ? { ...recipe, ...patch } : recipe,
              ),
            }
          : meal,
      ),
    )

  const addRecipe = (mealKey: string) =>
    setMeals(currentMeals =>
      currentMeals.map(meal =>
        meal.key === mealKey
          ? {
              ...meal,
              recipes: [
                ...meal.recipes,
                { key: createRecipeKey(), name: "", ingredients: [] },
              ],
            }
          : meal,
      ),
    )

  const removeRecipe = (mealKey: string, recipeKey: string) =>
    setMeals(currentMeals =>
      currentMeals.map(meal =>
        meal.key === mealKey
          ? {
              ...meal,
              recipes: meal.recipes.filter(recipe => recipe.key !== recipeKey),
            }
          : meal,
      ),
    )

  const addFoodToTarget = ({ food, grams }: FoodSelection) => {
    const target = foodPickerTarget

    if (!target) return

    const meal = meals.find(currentMeal => currentMeal.key === target.mealKey)

    if (!meal) {
      setFoodPickerTarget(null)
      return
    }

    const foodDraft = {
      foodId: food.id,
      name: food.name,
      grams,
      caloriesPer100g: food.macros.caloriesPer100g,
    }

    if (target.recipeKey) {
      const recipe = meal.recipes.find(
        currentRecipe => currentRecipe.key === target.recipeKey,
      )

      if (
        recipe?.ingredients.some(ingredient => ingredient.foodId === food.id)
      ) {
        toast.error("Esse ingrediente já está nesta receita")
        return
      }

      updateRecipe(meal.key, target.recipeKey, {
        ingredients: [...(recipe?.ingredients ?? []), foodDraft],
      })
      setFoodPickerTarget(null)
      return
    }

    if (meal.foods.some(currentFood => currentFood.foodId === food.id)) {
      toast.error("Esse alimento já está nesta refeição")
      return
    }

    updateMeal(meal.key, { foods: [...meal.foods, foodDraft] })
    setFoodPickerTarget(null)
  }

  const submit = () => {
    const nextErrors = validateDietDraft(meals)

    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) {
      toast.error("Revise os campos destacados")
      return
    }

    onSubmit(buildDietInput({ name, meals, unitSystem }))
  }

  const totalCalories = meals.reduce(
    (total, meal) => total + calculateMealDraftCalories(meal),
    0,
  )

  return {
    name,
    setName,
    meals,
    errors,
    step,
    setStep,
    selectedTypeIds,
    mealTypeOptions,
    isCreatingMealType,
    setIsCreatingMealType,
    foodPickerTarget,
    setFoodPickerTarget,
    totalCalories,
    toggleMealType,
    removeCustomMealTypeOption,
    createMealType,
    continueToBuilder,
    updateMeal,
    removeMeal,
    updateRecipe,
    addRecipe,
    removeRecipe,
    addFoodToTarget,
    submit,
  }
}

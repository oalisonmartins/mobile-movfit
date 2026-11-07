import type { ReactNode } from "react"
import type { MealDraft } from "@/types/diet-draft"
import type { DietInput } from "@/types/diet-input"

export type Step = "types" | "builder"

export interface FoodPickerTarget {
  mealKey: string
  recipeKey?: string
}

export type Props = {
  title: string
  initialName: string
  initialMeals: MealDraft[]
  initialTypeIds: string[]
  initialStep: Step
  mealsPerDay: number
  submitLabel: string
  isSubmitting: boolean
  notice?: ReactNode
  onCancel: () => void
  onSubmit: (input: DietInput) => void
}

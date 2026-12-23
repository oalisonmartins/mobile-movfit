import type { UnitSystem } from "@/application/adapters/profile"

interface FoodAmountInput {
  initial: number
  step: number
  min: number
  max: number
  presets: readonly number[]
}

export const FOOD_AMOUNT_INPUT: Record<UnitSystem, FoodAmountInput> = {
  METRIC: {
    initial: 100,
    step: 10,
    min: 1,
    max: 2000,
    presets: [50, 100, 150, 200],
  },
  IMPERIAL: { initial: 4, step: 1, min: 1, max: 70, presets: [2, 4, 6, 8] },
}

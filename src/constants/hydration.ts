import type { UnitSystem } from "@/domain/enums/profile"

export const DASHBOARD_QUICK_HYDRATION_AMOUNTS: Record<
  UnitSystem,
  readonly number[]
> = {
  METRIC: [250, 500],
  IMPERIAL: [8, 16],
}

export const CUSTOM_HYDRATION_SUGGESTIONS: Record<
  UnitSystem,
  readonly number[]
> = {
  METRIC: [150, 350, 1000],
  IMPERIAL: [5, 12, 32],
}

export const CUSTOM_HYDRATION_AMOUNT_RANGE: Record<
  UnitSystem,
  { min: number; max: number }
> = {
  METRIC: { min: 10, max: 3000 },
  IMPERIAL: { min: 0.5, max: 100 },
}

export const BOTTLE_GOAL_LEVEL = 0.79 as const

export const MILLILITERS_PER_LITER = 1000 as const
export const LITER_FRACTION_DIGITS = 2 as const

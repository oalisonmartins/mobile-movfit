import type { UnitSystem } from "@/application/adapters/profile"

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

export const BOTTLE_GOAL_LEVEL = 0.79 as const

export const LITER_FRACTION_DIGITS = 2 as const

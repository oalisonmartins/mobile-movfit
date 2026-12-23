import type { UnitSystem } from "@/shared/enums/profile"

export const CUSTOM_HYDRATION_AMOUNT_RANGE: Record<
  UnitSystem,
  { min: number; max: number }
> = {
  METRIC: { min: 10, max: 3000 },
  IMPERIAL: { min: 0.5, max: 100 },
}

export const MILLILITERS_PER_LITER = 1000 as const

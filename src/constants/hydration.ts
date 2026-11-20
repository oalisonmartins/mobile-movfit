import type { UnitSystem } from "@/enums/profile"

export const DASHBOARD_QUICK_WATER_AMOUNTS: Record<
  UnitSystem,
  readonly number[]
> = {
  METRIC: [250, 500],
  IMPERIAL: [8, 16],
}

export const CUSTOM_WATER_SUGGESTIONS: Record<UnitSystem, readonly number[]> = {
  METRIC: [150, 350, 1000],
  IMPERIAL: [5, 12, 32],
}

export const CUSTOM_WATER_AMOUNT_RANGE: Record<
  UnitSystem,
  { min: number; max: number }
> = {
  METRIC: { min: 10, max: 3000 },
  IMPERIAL: { min: 0.5, max: 100 },
}

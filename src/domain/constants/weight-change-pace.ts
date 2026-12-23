import type { Goal, WeightChangePace } from "@/shared/enums/profile"

export const WEEKLY_WEIGHT_CHANGE_RATE: Partial<
  Record<Goal, Record<WeightChangePace, number>>
> = {
  LOSE_FAT: { SLOW: -0.005, MODERATE: -0.0075, FAST: -0.01 },
  GAIN_MUSCLE: { SLOW: 0.0025, MODERATE: 0.0035, FAST: 0.005 },
}

export const BODY_FAT_PERCENTAGE_RANGE = { min: 3, max: 60 } as const

export const WEEKLY_CARDIO_MINUTES_RANGE = { min: 0, max: 1500 } as const

export const TARGET_DATE_MAX_YEARS = 2

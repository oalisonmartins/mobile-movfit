export const GOALS = [
  "LOSE_FAT",
  "GAIN_MUSCLE",
  "RECOMPOSITION",
  "MAINTENANCE",
] as const

export const BIOLOGICAL_SEXES = ["MALE", "FEMALE"] as const

export const ACTIVITY_LEVELS = [
  "SEDENTARY",
  "LIGHTLY_ACTIVE",
  "MODERATELY_ACTIVE",
  "VERY_ACTIVE",
  "EXTREMELY_ACTIVE",
] as const

export const UNIT_SYSTEMS = ["METRIC", "IMPERIAL"] as const

export type Goal = (typeof GOALS)[number]
export type BiologicalSex = (typeof BIOLOGICAL_SEXES)[number]
export type ActivityLevel = (typeof ACTIVITY_LEVELS)[number]
export type UnitSystem = (typeof UNIT_SYSTEMS)[number]

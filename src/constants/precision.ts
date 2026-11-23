import type { MacroTargetMissingData } from "@/enums/macro-target"

export const PRECISION_FIELDS = [
  "bodyFatPercentage",
  "weightChangePace",
  "targetDate",
  "sweatLevel",
  "trainingStyle",
  "weeklyCardioMinutes",
] as const

export type PrecisionField = (typeof PRECISION_FIELDS)[number]

export const MISSING_DATA_FIELD: Partial<
  Record<MacroTargetMissingData, PrecisionField>
> = {
  BODY_FAT_PERCENTAGE: "bodyFatPercentage",
  TRAINING_STYLE: "trainingStyle",
  WEIGHT_CHANGE_PACE: "weightChangePace",
}

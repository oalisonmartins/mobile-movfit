import type {
  ConfidenceLevel,
  MacroTargetMissingData,
} from "@/application/adapters/macro-target"
import type { ToneName } from "@/shared/theme"

export const CONFIDENCE_LEVEL_TONES: Record<ConfidenceLevel, ToneName> = {
  LOW: "neutral",
  MEDIUM: "info",
  HIGH: "success",
}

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

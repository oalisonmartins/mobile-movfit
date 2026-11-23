export const CONFIDENCE_LEVELS = ["LOW", "MEDIUM", "HIGH"] as const

export const MACRO_TARGET_MISSING_DATA = [
  "BODY_FAT_PERCENTAGE",
  "DAILY_STEPS",
  "TRAINING_STYLE",
  "WEIGHT_CHANGE_PACE",
  "EVOLUTION_CALIBRATION",
] as const

export const CALIBRATION_METHODS = ["INTAKE_BALANCE", "WEIGHT_TREND"] as const

export const DAY_TYPES = ["TRAINING", "REST"] as const

export type ConfidenceLevel = (typeof CONFIDENCE_LEVELS)[number]
export type MacroTargetMissingData = (typeof MACRO_TARGET_MISSING_DATA)[number]
export type CalibrationMethod = (typeof CALIBRATION_METHODS)[number]
export type DayType = (typeof DAY_TYPES)[number]

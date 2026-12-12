import type {
  CalibrationMethod,
  ConfidenceLevel,
  MacroTargetMissingData,
} from "@/domain/enums/macro-target"
import type { UnitSystem } from "@/domain/enums/profile"

export interface DailyCalorieTarget {
  calories: number
  carbohydratesInGrams: number
}

export interface MacroTargetValues {
  id: string
  calories: number
  proteinsInGrams: number
  carbohydratesInGrams: number
  fatsInGrams: number
  fibersInGrams: number
  addedSugarsInGrams: number
  totalSugarsInGrams: number
  trainingDay: DailyCalorieTarget | null
  restDay: DailyCalorieTarget | null
}

export interface MacroTargetCalculation {
  basalMetabolicRateInKcal: number
  maintenanceInKcal: number
  expectedWeeklyWeightChange: number
}

export interface MacroTargetConfidence {
  level: ConfidenceLevel
  missingData: MacroTargetMissingData[]
}

export interface MacroTargetSettings {
  allowsEvolutionSuggestions: boolean
  usesTrainingDayTargets: boolean
  isCalibrated: boolean
  calibratedAt: string | null
}

export interface MacroTargetSuggestion {
  id: string
  method: CalibrationMethod
  currentCalories: number
  suggestedCalories: number
  observedWeeklyWeightChange: number
  expectedWeeklyWeightChange: number
  averageDailyIntakeInKcal: number | null
  weighInCount: number
  loggedDaysCount: number
  windowInDays: number
  createdAt: string
}

export interface MacroTarget {
  unitSystem: UnitSystem
  macroTarget: MacroTargetValues
  calculation: MacroTargetCalculation
  confidence: MacroTargetConfidence
  settings: MacroTargetSettings
  pendingSuggestion: MacroTargetSuggestion | null
}

export interface UpdateMacroTargetSettingsInput {
  allowsEvolutionSuggestions?: boolean
  usesTrainingDayTargets?: boolean
}

export type SuggestionDetail = {
  key: string
  label: string
  value: string
}

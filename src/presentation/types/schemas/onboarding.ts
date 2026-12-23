import {
  DraftBodyMeasurementsSchema,
  DraftDietPreferenceSchema,
  DraftProfileSchema,
  DraftWorkoutPreferenceSchema,
} from "@/presentation/schemas"

export type BodyMeasurementRange = {
  min: number
  max: number
}

export type StepValues = Record<string, unknown>

export interface DraftOnboardingSchema {
  profile: DraftProfileSchema
  dietPreference: DraftDietPreferenceSchema
  workoutPreference: DraftWorkoutPreferenceSchema
  bodyMeasurements: DraftBodyMeasurementsSchema
}

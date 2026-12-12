import type { CreateBodyMeasurementLogInput } from "@/domain/types/body-measurement"
import type { CreateDietPreferenceInput } from "@/domain/types/diet"
import type { CreateProfileInput } from "@/domain/types/profile"
import type { CreateWorkoutPreferenceInput } from "@/domain/types/workout"

export interface CompleteOnboardingInput {
  profile: CreateProfileInput
  dietPreference: CreateDietPreferenceInput
  workoutPreference: CreateWorkoutPreferenceInput
  measurements?: CreateBodyMeasurementLogInput["measurements"]
}

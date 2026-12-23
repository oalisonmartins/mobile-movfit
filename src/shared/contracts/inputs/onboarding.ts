import type { CreateBodyMeasurementLogInput } from "@/shared/types/body-measurement"
import type { CreateDietPreferenceInput } from "@/shared/types/diet"
import type { CreateProfileInput } from "@/shared/types/profile"
import type { CreateWorkoutPreferenceInput } from "@/shared/types/workout"

export interface CompleteOnboardingInput {
  profile: CreateProfileInput
  dietPreference: CreateDietPreferenceInput
  workoutPreference: CreateWorkoutPreferenceInput
  measurements?: CreateBodyMeasurementLogInput["measurements"]
}

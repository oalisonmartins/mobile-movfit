import { CreateBodyMeasurementLogInput } from "./body-measurement"
import { CreateDietPreferenceInput } from "./diet"
import { CreateProfileInput } from "./profile"
import { CreateWorkoutPreferenceInput } from "./workout"

export interface StepStatus {
  isCompleted: boolean
  isOptional: boolean
}

export interface OnboardingStatus {
  totalSteps: number
  totalCompletedSteps: number
  totalRemainingSteps: number
  isOnboardingCompleted: boolean
  statusByStep: {
    profile: StepStatus
    dietPreference: StepStatus
    workoutPreference: StepStatus
    bodyMeasurement: StepStatus
  }
}

export interface CompleteOnboardingInput {
  profile: CreateProfileInput
  dietPreference: CreateDietPreferenceInput
  workoutPreference: CreateWorkoutPreferenceInput
  bodyMeasurement?: CreateBodyMeasurementLogInput
}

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
  /** O backend registra o log no dia atual (fuso do profile); `date` não é aceito no onboarding. */
  bodyMeasurement?: Pick<CreateBodyMeasurementLogInput, "measurements">
}

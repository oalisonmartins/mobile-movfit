import type { PaginatedResponse } from "@/infrastructure/http/types/pagination"
import type {
  WorkoutDay,
  WorkoutPlan,
  WorkoutPlanStreak,
  WorkoutPreference,
} from "@/shared/contracts/workout"

export type SerializedWorkoutPlan = Omit<WorkoutPlan, "createdAt"> & {
  createdAt: string
}

export interface WorkoutPlansResponse {
  workoutPlans: SerializedWorkoutPlan[]
}

export interface WorkoutPlanPageResponse
  extends WorkoutPlansResponse,
    PaginatedResponse {}

export interface WorkoutPlanResponse {
  workoutPlan: SerializedWorkoutPlan
}

export interface WorkoutDaysResponse {
  workoutDays: WorkoutDay[]
}

export interface WorkoutPlanStreakResponse {
  streak: WorkoutPlanStreak
}

export interface WorkoutPreferenceResponse {
  workoutPreference: WorkoutPreference
}

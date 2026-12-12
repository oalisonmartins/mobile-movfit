import type {
  EmphasizedMuscle,
  ExperienceLevel,
  SessionsDuration,
  TrainingStyle,
  WeekDay,
} from "@/domain/enums/workout"
import type { PaginatedResponse } from "@/domain/types/pagination"
import type {
  SerializedWorkoutPlan,
  WorkoutDay,
  WorkoutPlanStreak,
  WorkoutPreference,
} from "@/domain/types/workout"
import type { UpdateWorkoutPlanInput } from "@/domain/types/workout-plan-input"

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

export interface GetWorkoutPlanStreakInput {
  workoutPlanId: string
  from?: string
  to?: string
}

export interface UpdateWorkoutPreferenceInput {
  experienceLevel?: ExperienceLevel
  sessionsDuration?: SessionsDuration
  availableWeekDays?: WeekDay[]
  emphasizedMuscles?: EmphasizedMuscle[]
  trainingStyle?: TrainingStyle | null
  weeklyCardioMinutes?: number | null
}

export interface UpdateWorkoutPlanServiceInput {
  workoutPlanId: string
  workoutPlan: UpdateWorkoutPlanInput
}

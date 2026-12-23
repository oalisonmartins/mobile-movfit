import type { WeekDay } from "@/shared/enums/week-day"
import type {
  EmphasizedMuscle,
  ExperienceLevel,
  SessionsDuration,
  TrainingStyle,
} from "@/shared/enums/workout"
import type { UpdateWorkoutPlanInput } from "@/shared/types/workout-plan-input"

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

export interface UpdateWorkoutPlanRequest {
  workoutPlanId: string
  workoutPlan: UpdateWorkoutPlanInput
}

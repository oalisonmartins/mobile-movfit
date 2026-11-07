import { Goal } from "@/enums/profile"
import { EmphasizedMuscle, ExperienceLevel, SessionsDuration, WeekDay } from "@/enums/workout"

export interface WorkoutPreference {
  id: string
  experienceLevel: ExperienceLevel
  sessionsDuration: SessionsDuration
  emphasizedMuscles: EmphasizedMuscle[]
  availableDaysPerWeek: number
  availableTimePerDayInSeconds: number
}

export interface CreateWorkoutPreferenceInput {
  availableDaysPerWeek: number
  availableTimePerDayInSeconds: number
  emphasizedMuscles?: EmphasizedMuscle[]
  experienceLevel: ExperienceLevel
  sessionsDuration: SessionsDuration
}

export interface WorkoutPlannedSet {
  order: number
  typeId: string
}

export interface WorkoutExercise {
  id: string
  name: string
  order: number
  primaryMuscle: EmphasizedMuscle | null
  isBodyweight: boolean
  targetSets: number
  minReps: number
  maxReps: number
  targetRepsInReserve: number | null
  restTimeInSeconds: number
  weightIncrementInKg: number
  sets: WorkoutPlannedSet[]
}

export interface WorkoutDay {
  id: string
  name: string
  isRest: boolean
  estimatedDurationInSeconds: number
  coverImageUrl: string | null
  weekDay: WeekDay
  exercises: WorkoutExercise[]
}

/** O plano não carrega os dias: eles vêm de `GET /workouts/plans/me/:workoutPlanId/days`. */
export interface WorkoutPlan {
  id: string
  name: string
  goal: Goal
  isActive: boolean
  createdAt: Date
}

export type SerializedWorkoutPlan = Omit<WorkoutPlan, "createdAt"> & { createdAt: string }

export type WorkoutStreakDayStatus = "COMPLETED" | "MISSED" | "PENDING" | "REST"

export interface WorkoutPlanStreakDay {
  date: string
  weekDay: WeekDay
  status: WorkoutStreakDayStatus
}

export interface WorkoutPlanStreak {
  from: string
  to: string
  currentStreakInDays: number
  bestStreakInDays: number
  completedDaysCount: number
  missedDaysCount: number
  consistencyPercentage: number | null
  days: WorkoutPlanStreakDay[]
}

export interface WorkoutStreak {
  currentStreakInDays: number
  bestStreakInDays: number
  week: boolean[]
}

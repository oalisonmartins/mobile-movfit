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

export interface WorkoutExercise {
  id: string
  name: string
  order: number
  primaryMuscle: EmphasizedMuscle | null
  isBodyweight: boolean
  targetSets: number
  minReps: number
  maxReps: number
  targetRepsInReserve: number
  restTimeInSeconds: number
  weightIncrementInKg: number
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

export interface WorkoutPlan {
  id: string
  name: string
  goal: Goal
  workoutDays: WorkoutDay[]
}

// TODO: não há endpoint de histórico/streak de treinos no backend (dados locais em stores/workout.ts)
export interface WorkoutStreak {
  currentStreakInDays: number
  bestStreakInDays: number
  week: boolean[]
}

// TODO: substituir pelo modelo WorkoutSession quando houver rota no backend
export interface WorkoutHistoryItem {
  id: string
  name: string
  finishedAt: string
  durationInSeconds: number
  completedSets: number
  totalSets: number
}

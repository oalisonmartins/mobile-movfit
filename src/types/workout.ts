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

export interface WorkoutPlan {
  id: string
  name: string
  goal: Goal
  workoutDays: WorkoutDay[]
}

// TODO: backend ainda não retorna isActive e createdAt no WorkoutPlanPresenter (os campos existem no schema Prisma)
export interface WorkoutPlanDetail extends WorkoutPlan {
  isActive: boolean
  createdAt: string
}

// TODO: contrato proposto para GET /workouts/plans/me, que ainda não existe no backend
export interface WorkoutPlanSummary {
  id: string
  name: string
  goal: Goal
  isActive: boolean
  createdAt: string
  trainingDaysCount: number
}

// TODO: não há endpoint de histórico/streak de treinos no backend (dados locais em stores/workout.ts)
export interface WorkoutStreak {
  currentStreakInDays: number
  bestStreakInDays: number
  week: boolean[]
}

import type { ProgressionRule } from "./progression"

export interface WorkoutSessionSet {
  id: string
  typeId: string
  isPlanned: boolean
  reps: number | null
  weightInKg: number | null
  repsInReserve: number | null
  notes: string | null
  completedAt: string | null
}

export interface WorkoutSessionExercise {
  workoutExerciseId: string
  name: string
  isBodyweight: boolean
  restTimeInSeconds: number
  progression?: ProgressionRule
  sets: WorkoutSessionSet[]
}

export interface WorkoutSession {
  id: string
  workoutPlanId: string
  workoutDayId: string
  name: string
  startedAt: string
  completedAt: string | null
  totalRestedTimeInSeconds: number
  exercises: WorkoutSessionExercise[]
}

export interface RestTimer {
  startedAt: number
  endsAt: number
  durationInSeconds: number
}

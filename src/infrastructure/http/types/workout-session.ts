import type { UnitSystem } from "@/domain/enums/profile"
import type { WorkoutSession } from "@/domain/types/workout-session"

export interface RemoteWorkoutSessionSet {
  id: string
  typeId: string
  isPlanned: boolean
  reps: number | null
  weight: number | null
  repsInReserve: number | null
  notes: string | null
  completedAt: string | null
}

export interface RemoteWorkoutSessionExercise {
  workoutExerciseId: string
  name: string
  isBodyweight: boolean
  restTimeInSeconds: number
  sets: RemoteWorkoutSessionSet[]
}

export interface RemoteWorkoutSession {
  id: string
  clientId: string | null
  workoutPlanId: string
  workoutDayId: string
  name: string
  startedAt: string
  completedAt: string
  totalRestedTimeInSeconds: number
  exercises: RemoteWorkoutSessionExercise[]
}

export interface WorkoutSessionsResponse {
  unitSystem: UnitSystem
  workoutSessions: RemoteWorkoutSession[]
}

export interface WorkoutSessionWithUnitSystem {
  session: WorkoutSession
  unitSystem: UnitSystem
}

export interface RemoteWorkoutSessionWithUnitSystem {
  session: RemoteWorkoutSession
  unitSystem: UnitSystem
}

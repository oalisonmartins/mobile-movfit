import type { EmphasizedMuscle, WeekDay } from "@/enums/workout"
import type { DayDraft } from "./workout-draft"

export interface WorkoutPlannedSetInput {
  typeId: string
}

export interface WorkoutExerciseInput {
  name: string
  order: number
  isBodyweight: boolean
  primaryMuscle?: EmphasizedMuscle
  sets: WorkoutPlannedSetInput[]
  minReps: number
  maxReps: number
  targetRepsInReserve: number
  restTimeInSeconds: number
  weightIncrementInKg: number
}

export interface WorkoutDayInput {
  name: string
  isRest: boolean
  estimatedDurationInSeconds: number
  weekDay: WeekDay
  exercises: WorkoutExerciseInput[]
}

export interface WorkoutPlanInput {
  name: string
  workoutDays: WorkoutDayInput[]
}

export interface UpdateWorkoutExerciseInput extends WorkoutExerciseInput {
  id?: string
}

export interface UpdateWorkoutDayInput extends Omit<WorkoutDayInput, "exercises"> {
  id: string
  coverImageUrl?: string
  exercises: UpdateWorkoutExerciseInput[]
}

export interface UpdateWorkoutPlanInput {
  name: string
  workoutDays: UpdateWorkoutDayInput[]
}

export interface WorkoutPlanSubmission {
  input: WorkoutPlanInput
  days: DayDraft[]
}

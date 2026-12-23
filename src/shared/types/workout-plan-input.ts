import type { WeekDay } from "@/shared/enums/week-day"
import type { EmphasizedMuscle, WorkoutPlanMode } from "@/shared/enums/workout"
import type { DayDraft } from "./workout-draft"

export interface WorkoutPlannedSetInput {
  typeId: string
}

export interface WorkoutExerciseInput {
  name: string
  order: number
  isBodyweight: boolean
  primaryMuscle?: EmphasizedMuscle
  sets?: WorkoutPlannedSetInput[]
  targetSets?: number
  minReps: number
  maxReps: number
  targetRepsInReserve: number
  restTimeInSeconds: number
  weightIncrement: number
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
  mode: WorkoutPlanMode
  workoutDays: WorkoutDayInput[]
}

export interface UpdateWorkoutExerciseInput extends WorkoutExerciseInput {
  id?: string
}

export interface UpdateWorkoutDayInput
  extends Omit<WorkoutDayInput, "exercises"> {
  id: string
  coverImageUrl?: string
  exercises: UpdateWorkoutExerciseInput[]
}

export interface UpdateWorkoutPlanInput {
  name: string
  mode: WorkoutPlanMode
  workoutDays: UpdateWorkoutDayInput[]
}

export interface WorkoutPlanSubmission {
  input: WorkoutPlanInput
  days: DayDraft[]
}

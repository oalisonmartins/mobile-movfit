import type { EmphasizedMuscle, WeekDay } from "@/enums/workout"

export interface RepsRange {
  minReps: number
  maxReps: number
}

export interface ExerciseDraft {
  key: string
  id?: string
  exerciseId?: string
  name: string
  primaryMuscle: EmphasizedMuscle | null
  isBodyweight: boolean
  setTypeIds: string[]
  rest: string
  minReps: string
  maxReps: string
  repsInReserve: string
  weightIncrement: string
}

export interface DayDraft {
  id?: string
  weekDay: WeekDay
  isRest: boolean
  name: string
  minutes: string
  exercises: ExerciseDraft[]
}

export interface WorkoutTemplate {
  name: string
  exercises: ExerciseDraft[]
}

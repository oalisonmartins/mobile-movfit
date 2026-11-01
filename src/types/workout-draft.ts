import { WeekDay } from "@/enums/workout"

export interface ExerciseDraft {
  exerciseId?: string
  name: string
  sets: string
  reps: string
  rest: string
  setTypeId?: string
  notes?: string
}

export interface DayDraft {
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

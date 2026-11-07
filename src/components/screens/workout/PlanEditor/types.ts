import type { ReactNode } from "react"
import type { WorkoutPreference } from "@/types/workout"
import type { DayDraft, ExerciseDraft } from "@/types/workout-draft"
import type { WorkoutPlanSubmission } from "@/types/workout-plan-input"

export type Props = {
  title: string
  initialName: string
  initialDays: DayDraft[]
  preference: WorkoutPreference
  submitLabel: string
  isSubmitting: boolean
  notice?: ReactNode
  onCancel: () => void
  onSubmit: (submission: WorkoutPlanSubmission) => void
}

export interface SetTypeEditor {
  exerciseIndex: number
  setIndex: number
}

export interface UpdateExerciseParams {
  dayIndex: number
  exerciseIndex: number
  patch: Partial<ExerciseDraft>
}

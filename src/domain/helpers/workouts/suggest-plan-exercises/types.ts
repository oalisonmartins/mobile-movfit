import type { GeneratorPreference } from "@/domain/helpers/workouts/generate-workout-plan/types"
import type { WeekDay } from "@/shared/enums/week-day"
import type { EmphasizedMuscle } from "@/shared/enums/workout"
import type { Exercise } from "@/shared/types/exercise"
import type { DayDraft } from "@/shared/types/workout-draft"

export interface SuggestPlanExercisesInput {
  days: DayDraft[]
  weekDay: WeekDay
  preference: Pick<GeneratorPreference, "experienceLevel" | "emphasizedMuscles">
  rejectedExerciseIds: string[]
  catalog: Exercise[]
}

export interface PlanExerciseSuggestion {
  exercise: Exercise
  muscle: EmphasizedMuscle
  weeklySets: number
  targetSets: number
}

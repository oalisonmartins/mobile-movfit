import type { EmphasizedMuscle, WeekDay } from "@/domain/enums/workout"
import type { Exercise } from "@/domain/types/exercise"
import type { DayDraft } from "@/domain/types/workout-draft"
import type { GeneratorPreference } from "@/utils/workouts/generate-workout-plan/types"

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

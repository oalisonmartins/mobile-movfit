import type { SplitDayType } from "@/domain/constants/workout-generator"
import type { Goal, UnitSystem } from "@/shared/enums/profile"
import type { Exercise } from "@/shared/types/exercise"
import type { WorkoutPreference } from "@/shared/types/workout"

export type GeneratorPreference = Pick<
  WorkoutPreference,
  | "experienceLevel"
  | "emphasizedMuscles"
  | "availableDaysPerWeek"
  | "availableWeekDays"
  | "availableTimePerDayInSeconds"
>

export interface GenerateWorkoutPlanInput {
  seed: string
  goal: Goal
  preference: GeneratorPreference
  rejectedExerciseIds: string[]
  catalog: Exercise[]
  unitSystem: UnitSystem
  dayLabels: Record<SplitDayType, string>
}

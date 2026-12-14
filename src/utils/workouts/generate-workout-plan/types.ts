import type { SplitDayType } from "@/constants/workout-generator"
import type { Goal, UnitSystem } from "@/domain/enums/profile"
import type { Exercise } from "@/domain/types/exercise"
import type { WorkoutPreference } from "@/domain/types/workout"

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

import type { Goal } from "@/domain/enums/profile"
import type { EmphasizedMuscle, ExperienceLevel } from "@/domain/enums/workout"

export type SplitDayType =
  | "FULL_BODY"
  | "UPPER"
  | "LOWER"
  | "PUSH"
  | "PULL"
  | "LEGS"

interface SplitDayMuscles {
  muscles: EmphasizedMuscle[]
  optionalMuscles: EmphasizedMuscle[]
}

export const SPLIT_DAY_MUSCLES: Record<SplitDayType, SplitDayMuscles> = {
  FULL_BODY: {
    muscles: [
      "QUADRICEPS",
      "CHEST",
      "BACK",
      "HAMSTRINGS",
      "SHOULDERS",
      "GLUTES",
      "BICEPS",
      "TRICEPS",
      "CALVES",
      "CORE",
    ],
    optionalMuscles: ["FOREARMS", "LOWER_BACK"],
  },
  UPPER: {
    muscles: ["CHEST", "BACK", "SHOULDERS", "BICEPS", "TRICEPS"],
    optionalMuscles: ["FOREARMS"],
  },
  LOWER: {
    muscles: ["QUADRICEPS", "HAMSTRINGS", "GLUTES", "CALVES", "CORE"],
    optionalMuscles: ["LOWER_BACK"],
  },
  PUSH: {
    muscles: ["CHEST", "SHOULDERS", "TRICEPS"],
    optionalMuscles: [],
  },
  PULL: {
    muscles: ["BACK", "BICEPS", "CORE"],
    optionalMuscles: ["FOREARMS", "LOWER_BACK"],
  },
  LEGS: {
    muscles: ["QUADRICEPS", "HAMSTRINGS", "GLUTES", "CALVES"],
    optionalMuscles: ["LOWER_BACK"],
  },
}

export const SPLIT_BY_DAYS_PER_WEEK: Record<number, SplitDayType[]> = {
  1: ["FULL_BODY"],
  2: ["FULL_BODY", "FULL_BODY"],
  3: ["FULL_BODY", "FULL_BODY", "FULL_BODY"],
  4: ["UPPER", "LOWER", "UPPER", "LOWER"],
  5: ["UPPER", "LOWER", "PUSH", "PULL", "LEGS"],
  6: ["PUSH", "PULL", "LEGS", "PUSH", "PULL", "LEGS"],
}

export const MAX_GENERATED_DAYS_PER_WEEK = 6

export const WEEKLY_SETS_TARGET_BY_EXPERIENCE: Record<ExperienceLevel, number> =
  {
    BEGINNER: 10,
    INTERMEDIATE: 14,
    ADVANCED: 18,
  }

export const EMPHASIZED_MUSCLE_EXTRA_SETS = 4

export const REPS_OFFSET_BY_GOAL: Record<Goal, number> = {
  LOSE_FAT: 2,
  GAIN_MUSCLE: 0,
  RECOMPOSITION: 2,
  MAINTENANCE: 0,
}

export const REPS_IN_RESERVE_BY_EXPERIENCE: Record<ExperienceLevel, number> = {
  BEGINNER: 3,
  INTERMEDIATE: 2,
  ADVANCED: 1,
}

export const LARGE_MUSCLES: EmphasizedMuscle[] = [
  "CHEST",
  "BACK",
  "QUADRICEPS",
  "HAMSTRINGS",
  "GLUTES",
]

export const LARGE_MUSCLE_REST_IN_SECONDS = 120

export const SMALL_MUSCLE_REST_IN_SECONDS = 75

export const REST_JITTER_IN_SECONDS = 15

export const SET_DURATION_IN_SECONDS = 40

export const MIN_SETS_PER_MUSCLE_DAY = 2

export const MAX_SETS_PER_EXERCISE = 4

export const MAX_SUGGESTED_EXERCISES = 3

export const MIN_GENERATION_DURATION_IN_MS = 2400

export const GENERATION_STEP_DURATION_IN_MS = 800

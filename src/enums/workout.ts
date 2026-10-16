export const WORKOUT_GOALS = ["HYPERTROPHY", "CUTTING", "FAT_LOSS"] as const

export const EXPERIENCE_LEVELS = ["BEGINNER", "INTERMEDIATE", "ADVANCED"] as const

export const SESSIONS_DURATIONS = ["SHORT", "MEDIUM", "LONG"] as const

export const EMPHASIZED_MUSCLES = [
  "CHEST",
  "BACK",
  "SHOULDERS",
  "BICEPS",
  "TRICEPS",
  "FOREARMS",
  "CORE",
  "GLUTES",
  "QUADRICEPS",
  "HAMSTRINGS",
  "CALVES",
  "LOWER_BACK",
] as const

export const WEEK_DAYS = ["MONDAY", "TUESDAY", "WEDNESDAY", "THURSDAY", "FRIDAY", "SATURDAY", "SUNDAY"] as const

export type WorkoutGoal = (typeof WORKOUT_GOALS)[number]
export type ExperienceLevel = (typeof EXPERIENCE_LEVELS)[number]
export type SessionsDuration = (typeof SESSIONS_DURATIONS)[number]
export type EmphasizedMuscle = (typeof EMPHASIZED_MUSCLES)[number]
export type WeekDay = (typeof WEEK_DAYS)[number]

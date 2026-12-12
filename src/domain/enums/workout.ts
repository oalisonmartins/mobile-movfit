export const EXPERIENCE_LEVELS = [
  "BEGINNER",
  "INTERMEDIATE",
  "ADVANCED",
] as const

export const SESSIONS_DURATIONS = ["SHORT", "MEDIUM", "LONG"] as const

export const TRAINING_STYLES = ["STRENGTH", "CARDIO", "MIXED"] as const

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

export const SET_TYPES = [
  "WARM_UP",
  "FEEDER",
  "NORMAL",
  "DROP_SET",
  "FAILURE",
] as const

export const WORKOUT_PLAN_MODES = ["BASIC", "ADVANCED"] as const

export const WEEK_DAYS = [
  "MONDAY",
  "TUESDAY",
  "WEDNESDAY",
  "THURSDAY",
  "FRIDAY",
  "SATURDAY",
  "SUNDAY",
] as const

export type ExperienceLevel = (typeof EXPERIENCE_LEVELS)[number]
export type SessionsDuration = (typeof SESSIONS_DURATIONS)[number]
export type EmphasizedMuscle = (typeof EMPHASIZED_MUSCLES)[number]
export type WeekDay = (typeof WEEK_DAYS)[number]
export type SetType = (typeof SET_TYPES)[number]
export type WorkoutPlanMode = (typeof WORKOUT_PLAN_MODES)[number]
export type TrainingStyle = (typeof TRAINING_STYLES)[number]

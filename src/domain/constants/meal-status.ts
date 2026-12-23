export type MealStatus =
  | "done"
  | "partial"
  | "current"
  | "next"
  | "upcoming"
  | "missed"

export const MEAL_ON_TARGET_RATIO = 0.9

export const MEAL_CURRENT_WINDOW_IN_SECONDS = 2 * 60 * 60

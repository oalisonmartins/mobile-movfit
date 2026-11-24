import type { DietMeal } from "@/types/diet"
import type { WorkoutDay } from "@/types/workout"

export type NextAction =
  | { kind: "meal"; meal: DietMeal }
  | { kind: "workout"; workoutDay: WorkoutDay }
  | { kind: "hydration" }
  | { kind: "done" }

interface PickNextActionInput {
  nextMeal: DietMeal | null
  nowInSeconds: number
  pendingWorkoutDay: WorkoutDay | null
  isHydrationGoalReached: boolean
}

const SOON_MEAL_WINDOW_IN_SECONDS = 2 * 60 * 60

export const pickNextAction = ({
  nextMeal,
  nowInSeconds,
  pendingWorkoutDay,
  isHydrationGoalReached,
}: PickNextActionInput): NextAction => {
  const isMealSoon =
    nextMeal !== null &&
    nextMeal.scheduledTimeInSeconds - nowInSeconds <=
      SOON_MEAL_WINDOW_IN_SECONDS

  if (nextMeal && isMealSoon) {
    return { kind: "meal", meal: nextMeal }
  }

  if (pendingWorkoutDay) {
    return { kind: "workout", workoutDay: pendingWorkoutDay }
  }

  if (nextMeal) {
    return { kind: "meal", meal: nextMeal }
  }

  if (!isHydrationGoalReached) {
    return { kind: "hydration" }
  }

  return { kind: "done" }
}

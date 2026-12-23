import { SOON_MEAL_WINDOW_IN_SECONDS } from "@/presentation/constants/dashboard/meals"
import { NextAction, PickNextActionInput } from "./types"

export function pickNextAction({
  nextMeal,
  nowInSeconds,
  pendingWorkoutDay,
  isHydrationGoalReached,
}: PickNextActionInput): NextAction {
  const isMealSoon =
    nextMeal !== null &&
    nextMeal.scheduledTimeInSeconds - nowInSeconds <=
      SOON_MEAL_WINDOW_IN_SECONDS

  if (isMealSoon) {
    return {
      kind: "meal",
      meal: nextMeal,
    }
  }

  if (pendingWorkoutDay) {
    return {
      kind: "workout",
      workoutDay: pendingWorkoutDay,
    }
  }

  if (nextMeal) {
    return {
      kind: "meal",
      meal: nextMeal,
    }
  }

  if (!isHydrationGoalReached) {
    return {
      kind: "hydration",
    }
  }

  return {
    kind: "done",
  }
}

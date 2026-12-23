import { DietMeal } from "@/shared/contracts/diet"
import { WorkoutDay } from "@/shared/contracts/workout"

export type NextAction =
  | { kind: "meal"; meal: DietMeal }
  | { kind: "workout"; workoutDay: WorkoutDay }
  | { kind: "hydration" }
  | { kind: "done" }

export type PickNextActionInput = {
  nextMeal: DietMeal | null
  nowInSeconds: number
  pendingWorkoutDay: WorkoutDay | null
  isHydrationGoalReached: boolean
}

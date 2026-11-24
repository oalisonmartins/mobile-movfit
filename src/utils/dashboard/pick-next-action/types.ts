import { DietMeal } from "@/types/diet"
import { WorkoutDay } from "@/types/workout"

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

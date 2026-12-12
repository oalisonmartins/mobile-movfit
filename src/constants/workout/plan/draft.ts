import { DraftWorkoutPlan } from "@/presentation/stores/draft-workout-plan/types"

export const DRAFT_WORKOUT_PLAN_EMPTY_STATE: DraftWorkoutPlan = {
  planId: null,
  name: "",
  mode: "BASIC",
  days: [],
  isStarted: false,
  initialSnapshot: "",
} as const

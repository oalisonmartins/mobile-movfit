import { DraftWorkoutPlan } from "@/presentation/types/stores/draft-workout-plan"

export const DRAFT_WORKOUT_PLAN_EMPTY_STATE = {
  planId: null,
  name: "",
  mode: "BASIC",
  days: [],
  isStarted: false,
  initialSnapshot: "",
} satisfies DraftWorkoutPlan

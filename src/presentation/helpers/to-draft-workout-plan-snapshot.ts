import { DraftWorkoutPlan } from "@/presentation/types/stores/draft-workout-plan"

export function toDraftWorkoutPlanSnapshot({
  name,
  mode,
  days,
}: Pick<DraftWorkoutPlan, "name" | "mode" | "days">) {
  return JSON.stringify({ name, mode, days })
}

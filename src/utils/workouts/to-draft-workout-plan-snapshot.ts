import { DraftWorkoutPlan } from "@/presentation/stores/draft-workout-plan/types"

export const toDraftWorkoutPlanSnapshot = ({
  name,
  mode,
  days,
}: Pick<DraftWorkoutPlan, "name" | "mode" | "days">) => {
  return JSON.stringify({ name, mode, days })
}

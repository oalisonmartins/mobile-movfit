import type { WorkoutPlanSummary } from "@/types/workout"
import { formatInTimezone } from "@/utils/dates/format-in-timezone"

export const describePlanSummary = (plan: WorkoutPlanSummary) => {
  const frequency = `${plan.trainingDaysCount} ${plan.trainingDaysCount === 1 ? "treino" : "treinos"} por semana`

  return `Criado em ${formatInTimezone(new Date(plan.createdAt), "d MMM yyyy")} · ${frequency}`
}

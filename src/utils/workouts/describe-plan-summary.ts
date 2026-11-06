import { GOAL_LABELS } from "@/constants/labels"
import type { WorkoutPlan } from "@/types/workout"
import { formatInTimezone } from "@/utils/dates/format-in-timezone"

/**
 * A lista de planos descreve cada plano apenas com os dados que o próprio plano carrega,
 * como em `describeDietSummary`. A quantidade de dias de treino aparece no detalhe, onde
 * os dias já foram carregados.
 */
export const describePlanSummary = (plan: WorkoutPlan) => {
  return `Criado em ${formatInTimezone(plan.createdAt, "d MMM yyyy")} · ${GOAL_LABELS[plan.goal]}`
}

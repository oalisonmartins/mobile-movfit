import { PlannerNutrients } from "@/domain/types/diet-portion-plan"

export type DescribeRemainingDayMacrosInput = {
  dailyTarget: PlannerNutrients
  totals: PlannerNutrients
}

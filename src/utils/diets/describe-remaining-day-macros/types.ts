import { PlannerNutrients } from "@/types/diet-portion-plan"

export type DescribeRemainingDayMacrosInput = {
  dailyTarget: PlannerNutrients
  totals: PlannerNutrients
}

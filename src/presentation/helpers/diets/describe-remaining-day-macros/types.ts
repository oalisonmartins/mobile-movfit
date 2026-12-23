import { PlannerNutrients } from "@/shared/contracts/diet"

export type DescribeRemainingDayMacrosInput = {
  dailyTarget: PlannerNutrients
  totals: PlannerNutrients
}

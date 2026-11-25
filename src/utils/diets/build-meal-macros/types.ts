import type { NutrientStatus } from "@/enums/meal-planner"

export type DescribeMacroValueInput = {
  status: NutrientStatus
  difference: string
}

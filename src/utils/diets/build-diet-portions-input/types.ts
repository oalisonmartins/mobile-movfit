import { UnitSystem } from "@/enums/profile"
import { DraftMeal } from "@/types/draft-diet"

export type BuildDietPortionsInput = {
  meals: DraftMeal[]
  unitSystem: UnitSystem
}

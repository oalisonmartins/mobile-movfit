import { UnitSystem } from "@/shared/enums/profile"
import { DraftMeal } from "@/shared/types/draft-diet"

export type BuildDietPortionsInput = {
  meals: DraftMeal[]
  unitSystem: UnitSystem
}

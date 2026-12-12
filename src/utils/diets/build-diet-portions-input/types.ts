import { UnitSystem } from "@/domain/enums/profile"
import { DraftMeal } from "@/domain/types/draft-diet"

export type BuildDietPortionsInput = {
  meals: DraftMeal[]
  unitSystem: UnitSystem
}

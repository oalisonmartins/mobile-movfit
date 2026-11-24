import { UnitSystem } from "@/enums/profile"
import { DraftMeal } from "@/types/draft-diet"

export type BuildDietInput = {
  name: string
  meals: DraftMeal[]
  unitSystem: UnitSystem
}

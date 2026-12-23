import { UnitSystem } from "@/shared/enums/profile"
import { DraftMeal } from "@/shared/types/draft-diet"

export type BuildDietInput = {
  name: string
  meals: DraftMeal[]
  unitSystem: UnitSystem
}

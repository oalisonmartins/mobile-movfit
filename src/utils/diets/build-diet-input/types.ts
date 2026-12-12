import { UnitSystem } from "@/domain/enums/profile"
import { DraftMeal } from "@/domain/types/draft-diet"

export type BuildDietInput = {
  name: string
  meals: DraftMeal[]
  unitSystem: UnitSystem
}

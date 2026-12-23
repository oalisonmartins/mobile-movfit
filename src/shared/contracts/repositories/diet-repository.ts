import type {
  PreviewDietPortionsInput,
  UpdateDietInput,
} from "@/shared/contracts/inputs/diet"
import type {
  Diet,
  DietMeal,
  DietPreference,
  DietSummary,
  UpdateDietPreferenceInput,
} from "@/shared/types/diet"
import type { DietInput } from "@/shared/types/diet-input"
import type { DietPortionPlan } from "@/shared/types/diet-portion-plan"

export interface DietRepository {
  activateDiet(dietId: string): Promise<void>
  createDiet(input: DietInput): Promise<Diet>
  deactivateDiet(dietId: string): Promise<void>
  deleteDiet(dietId: string): Promise<void>
  getActiveDiet(): Promise<Diet | null>
  getDietMeals(dietId: string): Promise<DietMeal[]>
  getDietPreference(): Promise<DietPreference>
  getDiet(dietId: string): Promise<Diet>
  getDiets(): Promise<DietSummary[]>
  previewDietPortions(input: PreviewDietPortionsInput): Promise<DietPortionPlan>
  updateDietPreference(input: UpdateDietPreferenceInput): Promise<void>
  updateDiet(input: UpdateDietInput): Promise<Diet>
}

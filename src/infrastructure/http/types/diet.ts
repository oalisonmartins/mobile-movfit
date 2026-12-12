import type {
  DietMeal,
  DietPreference,
  SerializedDiet,
  SerializedDietSummary,
} from "@/domain/types/diet"
import type { DietInput } from "@/domain/types/diet-input"
import type { DietPortionsInput } from "@/domain/types/diet-portion-plan"
import type { PaginatedResponse } from "@/domain/types/pagination"

export interface DietResponse {
  diet: SerializedDiet
}

export interface ActiveDietResponse {
  diet: SerializedDiet | null
}

export interface DietSummariesResponse extends PaginatedResponse {
  diets: SerializedDietSummary[]
}

export interface DietMealsResponse {
  meals: DietMeal[]
}

export interface DietPreferenceResponse {
  dietPreference: DietPreference
}

export interface UpdateDietInput {
  dietId: string
  diet: DietInput
}

export interface PreviewDietPortionsInput {
  portions: DietPortionsInput
  signal?: AbortSignal
}

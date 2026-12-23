import type { PaginatedResponse } from "@/infrastructure/http/types/pagination"
import type {
  Diet,
  DietMeal,
  DietPreference,
  DietSummary,
} from "@/shared/contracts/diet"

export type SerializedDiet = Omit<Diet, "createdAt"> & { createdAt: string }

export type SerializedDietSummary = Omit<DietSummary, "createdAt"> & {
  createdAt: string
}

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

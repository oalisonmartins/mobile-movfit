import type {
  Diet,
  DietSummary,
  SerializedDiet,
  SerializedDietSummary,
} from "@/types/diet"

export const parseDiet = (diet: SerializedDiet): Diet => ({
  ...diet,
  createdAt: new Date(diet.createdAt),
})

export const parseDietSummary = (diet: SerializedDietSummary): DietSummary => ({
  ...diet,
  createdAt: new Date(diet.createdAt),
})

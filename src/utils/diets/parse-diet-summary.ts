import type { DietSummary, SerializedDietSummary } from "@/domain/types/diet"

export const parseDietSummary = (diet: SerializedDietSummary): DietSummary => {
  return {
    ...diet,
    createdAt: new Date(diet.createdAt),
  }
}

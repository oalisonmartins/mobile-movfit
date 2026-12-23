import type { SerializedDietSummary } from "@/infrastructure/http/types/diet"
import type { DietSummary } from "@/shared/contracts/diet"

export function parseDietSummary(diet: SerializedDietSummary): DietSummary {
  return {
    ...diet,
    createdAt: new Date(diet.createdAt),
  }
}

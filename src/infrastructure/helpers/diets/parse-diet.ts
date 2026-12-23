import type { SerializedDiet } from "@/infrastructure/http/types/diet"
import type { Diet } from "@/shared/contracts/diet"

export function parseDiet(diet: SerializedDiet): Diet {
  return {
    ...diet,
    createdAt: new Date(diet.createdAt),
  }
}

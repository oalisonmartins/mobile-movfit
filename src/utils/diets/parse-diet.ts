import type { Diet, SerializedDiet } from "@/types/diet"

export const parseDiet = (diet: SerializedDiet): Diet => {
  return {
    ...diet,
    createdAt: new Date(diet.createdAt),
  }
}

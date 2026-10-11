import { useQuery } from "@tanstack/react-query"

import { api } from "./client"
import { keys } from "./keys"
import type { NutritionProgressItem, NutritionProgressKey } from "./types"

/** Metas diárias (calorias e macros) com o consumido no dia */
export const useNutritionProgress = (day: string) =>
  useQuery({
    queryKey: keys.nutrition.progress(day),
    queryFn: async () =>
      (
        await api.get<{ nutritionProgress: NutritionProgressItem[] }>("/me/nutrition-logs/progress", {
          params: { date: day },
        })
      ).data.nutritionProgress,
  })

export const pickProgress = (items: NutritionProgressItem[] | undefined, key: NutritionProgressKey) =>
  items?.find(item => item.key === key)

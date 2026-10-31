import { useQuery } from "@tanstack/react-query"
import { protectedApi } from "@/lib/axios/protected-api"
import { keys } from "@/lib/query/keys"
import { toApiError } from "@/utils/to-api-error"

export const NUTRITION_PROGRESS_KEYS = [
  "calories",
  "proteins",
  "carbohydrates",
  "fats",
  "fibers",
  "added_sugars",
  "total_sugars",
] as const

export type NutritionProgressKey = (typeof NUTRITION_PROGRESS_KEYS)[number]

export interface NutritionProgressItem {
  key: NutritionProgressKey
  label: string
  unit: string
  target: number
  consumed: number
  progress: number
}

export type NutritionProgressApiResponse = {
  nutritionProgress: NutritionProgressItem[]
}

export const useNutritionProgress = (date: string) => {
  return useQuery({
    queryKey: keys.nutritions.progress(date),
    queryFn: async () => {
      try {
        const {
          data: { nutritionProgress },
        } = await protectedApi.get<NutritionProgressApiResponse>("/me/nutrition-logs/progress", {
          params: { date },
        })

        return nutritionProgress
      } catch (err) {
        throw toApiError(err)
      }
    },
  })
}

export const pickProgress = (items: NutritionProgressItem[] | undefined, key: NutritionProgressKey) => {
  return items?.find(item => item.key === key)
}

import { useQuery } from "@tanstack/react-query"
import { GetNutritionProgressService } from "@/infrastructure/http/services/nutrition/get-nutrition-progress-service"
import { keys } from "@/infrastructure/lib/query/keys"

export type { NutritionProgressItem } from "@/domain/types/nutrition-progress"

export const useNutritionProgress = (date: string) =>
  useQuery({
    queryKey: keys.nutritions.progress(date),
    queryFn: () => new GetNutritionProgressService().execute(date),
  })

import { useQuery } from "@tanstack/react-query"

import { api } from "./client"
import { keys } from "./keys"
import type { Food } from "./types"

/** Busca de alimentos — `term` já deve vir com debounce */
export const useFoodSearch = (term: string) =>
  useQuery({
    queryKey: keys.foods(term),
    queryFn: async () =>
      (
        await api.get<{ foods: Food[] }>("/foods", {
          params: { ...(term ? { name: term } : {}), limit: 20, offset: 0 },
        })
      ).data.foods,
    placeholderData: previous => previous,
    staleTime: 5 * 60_000,
  })

export const scaleMacros = (food: Food, grams: number) => {
  const f = grams / 100
  return {
    calories: food.macros.caloriesPer100g * f,
    proteins: food.macros.proteinsPer100g * f,
    carbs: food.macros.carbsPer100g * f,
    fibers: food.macros.fibersPer100g * f,
  }
}

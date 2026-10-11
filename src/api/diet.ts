import { useMutation, useQuery } from "@tanstack/react-query"

import { addDays } from "@/lib/format"
import { ApiError, api } from "./client"
import { keys } from "./keys"
import { queryClient } from "./queryClient"
import type { ActiveDiet, AddNutritionEntryInput, CreateDietInput, Diet, DietPreference, NutritionEntry } from "./types"

export const useActiveDiet = () =>
  useQuery({
    queryKey: keys.diets.active,
    queryFn: async () => {
      try {
        return (await api.get<{ diet: ActiveDiet }>("/me/diets/active")).data.diet
      } catch (error) {
        if (error instanceof ApiError && error.status === 404) return null
        throw error
      }
    },
  })

export const useDietPreference = () =>
  useQuery({
    queryKey: keys.dietPreference,
    queryFn: async () => (await api.get<{ dietPreference: DietPreference }>("/me/diet-preference")).data.dietPreference,
  })

const invalidateDiet = () =>
  Promise.all([
    queryClient.invalidateQueries({ queryKey: keys.diets.all }),
    queryClient.invalidateQueries({ queryKey: keys.nutrition.all }),
  ])

export const useCreateDiet = () =>
  useMutation({
    mutationFn: async (input: CreateDietInput) => (await api.post<{ diet: Diet }>("/diets", input)).data.diet,
    onSuccess: invalidateDiet,
  })

export const useDeactivateDiet = () =>
  useMutation({
    mutationFn: async () => (await api.patch<{ dietId: string }>("/me/diets")).data,
    onSuccess: invalidateDiet,
  })

/** Entradas de nutrição de um dia. O backend corta o `to` à meia-noite, então enviamos o dia seguinte. */
export const useNutritionEntries = (day: string) =>
  useQuery({
    queryKey: keys.nutrition.entries(day, day),
    queryFn: async () =>
      (
        await api.get<{ nutritionEntries: NutritionEntry[] }>("/me/nutrition-entries", {
          params: { from: day, to: addDays(day, 1) },
        })
      ).data.nutritionEntries.filter(e => e.date.slice(0, 10) === day),
  })

export const useAddNutritionEntry = () =>
  useMutation({
    mutationFn: async (input: AddNutritionEntryInput) => (await api.post("/me/nutrition-entries", input)).data,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: keys.nutrition.all }),
  })
